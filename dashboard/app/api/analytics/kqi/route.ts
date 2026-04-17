import { NextResponse } from 'next/server';
import { analyticsService } from '@/modules/analytics/analyticsService';

export async function GET() {
  const data = await analyticsService.getKpiSummary();
  return NextResponse.json(data);
}
