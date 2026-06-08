import { NextRequest, NextResponse } from 'next/server';
import db from '@/lib/db';
import { generateLeads } from '@/lib/lead-generator';

export async function POST(req: NextRequest) {
  try {
    const { businessId, count = 10 } = await req.json();

    if (!businessId) {
      return NextResponse.json({ error: 'Business ID is required' }, { status: 400 });
    }

    const business = db.prepare('SELECT industry FROM businesses WHERE id = ?').get(businessId) as { industry: string } | undefined;
    
    if (!business) {
      return NextResponse.json({ error: 'Business not found' }, { status: 404 });
    }

    const leads = generateLeads(businessId, business.industry, count);

    const insertLead = db.prepare(`
      INSERT INTO leads (id, business_id, first_name, last_name, email, company, phone, status, score, notes)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const transaction = db.transaction((leadsToInsert) => {
      for (const lead of leadsToInsert) {
        insertLead.run(
          lead.id,
          businessId,
          lead.first_name,
          lead.last_name,
          lead.email,
          lead.company,
          lead.phone || null,
          lead.status,
          lead.score,
          lead.notes
        );
      }
    });

    transaction(leads);

    return NextResponse.json({ message: `Successfully generated ${leads.length} leads`, count: leads.length }, { status: 201 });
  } catch (error) {
    console.error('Error generating leads:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
