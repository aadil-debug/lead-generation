import { NextRequest, NextResponse } from 'next/server';
import db from '@/lib/db';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const businessId = searchParams.get('businessId');

    if (!businessId) {
      return NextResponse.json({ error: 'Business ID is required' }, { status: 400 });
    }

    const leads = db.prepare('SELECT first_name, last_name, email, company, phone, status, score, notes, created_at FROM leads WHERE business_id = ?').all(businessId) as any[];

    if (leads.length === 0) {
      return new NextResponse('No leads found for this business', { status: 404 });
    }

    const headers = ['First Name', 'Last Name', 'Email', 'Company', 'Phone', 'Status', 'Score', 'Notes', 'Created At'];
    const csvContent = [
      headers.join(','),
      ...leads.map(lead => [
        `"${lead.first_name}"`,
        `"${lead.last_name}"`,
        `"${lead.email}"`,
        `"${lead.company}"`,
        `"${lead.phone || ''}"`,
        `"${lead.status}"`,
        lead.score,
        `"${lead.notes || ''}"`,
        `"${lead.created_at}"`
      ].join(','))
    ].join('\n');

    return new NextResponse(csvContent, {
      headers: {
        'Content-Type': 'text/csv',
        'Content-Disposition': `attachment; filename="leads_${businessId}.csv"`
      }
    });
  } catch (error) {
    console.error('Error exporting leads:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
