import { NextRequest, NextResponse } from 'next/server';
import db from '@/lib/db';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const businessId = searchParams.get('businessId');

    if (!businessId) {
      return NextResponse.json({ error: 'Business ID is required' }, { status: 400 });
    }

    const totalLeads = db.prepare('SELECT COUNT(*) as count FROM leads WHERE business_id = ?').get(businessId) as { count: number };
    const avgScore = db.prepare('SELECT AVG(score) as avg FROM leads WHERE business_id = ?').get(businessId) as { avg: number };
    const statusCounts = db.prepare('SELECT status, COUNT(*) as count FROM leads WHERE business_id = ? GROUP BY status').all(businessId) as { status: string, count: number }[];

    const funnel = {
      New: 0,
      Contacted: 0,
      Qualified: 0,
      Closed: 0
    };

    statusCounts.forEach(row => {
      if (row.status in funnel) {
        funnel[row.status as keyof typeof funnel] = row.count;
      }
    });

    return NextResponse.json({
      total: totalLeads.count,
      averageScore: Math.round(avgScore.avg || 0),
      funnel
    });
  } catch (error) {
    console.error('Error fetching lead stats:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
