import { NextRequest } from 'next/server';
import {
  getRandomSpirit,
  getRandomThreatLevel,
  updateSpiritThreatLevel,
} from '@/shared/lib/mock-spirits';

export async function GET(request: NextRequest) {
  const stream = new ReadableStream({
    start(controller) {
      const encoder = new TextEncoder();

      const send = (data: object) => {
        try {
          const message = `data: ${JSON.stringify(data)}\n\n`;
          controller.enqueue(encoder.encode(message));
        } catch (error) {
          console.error('SSE send error:', error);
        }
      };

      const interval = setInterval(() => {
        try {
          const randomSpirit = getRandomSpirit();
          if (randomSpirit) {
            const newThreatLevel = getRandomThreatLevel();
            updateSpiritThreatLevel(randomSpirit.id, newThreatLevel);
            send({
              type: 'threat-update',
              spiritId: randomSpirit.id,
              newThreatLevel,
            });
          }
        } catch (error) {
          console.error('SSE interval error:', error);
        }
      }, 5000);

      request.signal.addEventListener('abort', () => {
        clearInterval(interval);
        try {
          controller.close();
        } catch (error) {
          console.error('SSE close error:', error);
        }
      });
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive',
      'X-Accel-Buffering': 'no',
    },
  });
}
