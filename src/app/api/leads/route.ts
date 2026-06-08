import { NextRequest, NextResponse } from 'next/server';
import db from '@/lib/db';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const businessId = searchParams.get('businessId');
    const status = searchParams.get('status');
    const search = searchParams.get('search');
    const sortBy = searchParams.get('sortBy') || 'created_at';
    const order = searchParams.get('order') || 'DESC';
    const limit = parseInt(searchParams.get('limit') || '50');
    const offset = parseInt(searchParams.get('offset') || '0');

    if (!businessId) {
      return NextResponse.json({ error: 'Business ID is required' }, { status: 400 });
    }

    let query = 'SELECT * FROM leads WHERE business_id = ?';
    let countQuery = 'SELECT COUNT(*) as count FROM leads WHERE business_id = ?';
    const params: any[] = [businessId];
    const countParams: any[] = [businessId];

    if (status) {
      query += ' AND status = ?';
      countQuery += ' AND status = ?';
      params.push(status);
      countParams.push(status);
    }

    if (search) {
      const searchPattern = `%${search}%`;
      const searchFilter = ' AND (first_name LIKE ? OR last_name LIKE ? OR company LIKE ?)';
      query += searchFilter;
      countQuery += searchFilter;
      params.push(searchPattern, searchPattern, searchPattern);
      countParams.push(searchPattern, searchPattern, searchPattern);
    }

    // Validate sortBy and order to prevent SQL injection
    const validSortFields = ['first_name', 'last_name', 'company', 'status', 'score', 'created_at'];
    const finalSortBy = validSortFields.includes(sortBy) ? sortBy : 'created_at';
    const finalOrder = order.toUpperCase() === 'ASC' ? 'ASC' : 'DESC';

    query += ` ORDER BY ${finalSortBy} ${finalOrder} LIMIT ? OFFSET ?`;
    params.push(limit, offset);

    const leads = db.prepare(query).all(...params);
    const total = db.prepare(countQuery).get(...countParams) as { count: number };

    return NextResponse.json({
      leads,
      pagination: {
        total: total.count,
        limit,
        offset
      }
    });
  } catch (error) {
    console.error('Error fetching leads:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
