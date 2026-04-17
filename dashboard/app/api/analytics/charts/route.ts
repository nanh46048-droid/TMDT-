import { NextResponse } from 'next/server';
import { analyticsService } from '@/modules/analytics/analyticsService';

export async function GET() {
  const data = await analyticsService.getChartData();
  return NextResponse.json(data);
}
