import { NextRequest, NextResponse } from 'next/server';
import db from '@/lib/db';
import { v4 as uuidv4 } from 'uuid';

export async function GET() {
  try {
    const business = db.prepare('SELECT * FROM businesses LIMIT 1').get();
    return NextResponse.json(business || null);
  } catch (error) {
    console.error('Error fetching business:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const { name, industry } = await req.json();
    
    if (!name || !industry) {
      return NextResponse.json({ error: 'Name and industry are required' }, { status: 400 });
    }

    const id = uuidv4();
    db.prepare('INSERT INTO businesses (id, name, industry) VALUES (?, ?, ?)').run(id, name, industry);
    
    const newBusiness = db.prepare('SELECT * FROM businesses WHERE id = ?').get(id);
    return NextResponse.json(newBusiness, { status: 201 });
  } catch (error) {
    console.error('Error creating business:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const { id, name, industry } = await req.json();
    
    if (!id) {
      return NextResponse.json({ error: 'Business ID is required' }, { status: 400 });
    }

    const updates: string[] = [];
    const params: any[] = [];

    if (name) {
      updates.push('name = ?');
      params.push(name);
    }
    if (industry) {
      updates.push('industry = ?');
      params.push(industry);
    }

    if (updates.length === 0) {
      return NextResponse.json({ error: 'No fields to update' }, { status: 400 });
    }

    params.push(id);
    db.prepare(`UPDATE businesses SET ${updates.join(', ')} WHERE id = ?`).run(...params);
    
    const updatedBusiness = db.prepare('SELECT * FROM businesses WHERE id = ?').get(id);
    return NextResponse.json(updatedBusiness);
  } catch (error) {
    console.error('Error updating business:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
