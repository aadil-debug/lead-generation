import { NextResponse } from 'next/server';

const industries = [
  'Tech',
  'Healthcare',
  'Finance',
  'Real Estate',
  'Retail',
  'Education',
  'Manufacturing',
  'Hospitality',
  'Legal',
  'Marketing'
];

export async function GET() {
  return NextResponse.json(industries);
}
