import { NextResponse } from 'next/server';
import { getMockSpirits } from '@/shared/lib/mock-spirits';
import { SpiritSchema } from '@/entities/spirit';

export async function GET() {
  try {
    const spirits = getMockSpirits();
    const validatedSpirits = spirits.map((spirit) => SpiritSchema.parse(spirit));
    return NextResponse.json(validatedSpirits);
  } catch (error) {
    return NextResponse.json(
      { message: 'Failed to fetch spirits' },
      { status: 500 }
    );
  }
}
