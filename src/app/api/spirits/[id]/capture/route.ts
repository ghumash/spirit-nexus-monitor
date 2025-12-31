import { NextResponse } from 'next/server';
import { captureSpirit } from '@/shared/lib/mock-spirits';
import { SpiritSchema } from '@/entities/spirit';

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    
    if (Math.random() < 0.3) {
      return NextResponse.json(
        { message: 'Failed to capture spirit. Please try again.' },
        { status: 500 }
      );
    }

    const spirit = captureSpirit(id);
    const validatedSpirit = SpiritSchema.parse(spirit);
    
    return NextResponse.json(validatedSpirit);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'An error occurred';
    return NextResponse.json({ message }, { status: 400 });
  }
}
