import Database from 'better-sqlite3';
import { v4 as uuidv4 } from 'uuid';
import path from 'path';

const dbPath = path.join(process.cwd(), 'leadforge.db');
const db = new Database(dbPath);

// Initialize database schema
db.exec(`
  CREATE TABLE IF NOT EXISTS businesses (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    industry TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS leads (
    id TEXT PRIMARY KEY,
    business_id TEXT NOT NULL,
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    email TEXT NOT NULL,
    company TEXT NOT NULL,
    phone TEXT,
    status TEXT DEFAULT 'New',
    score INTEGER DEFAULT 0,
    notes TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (business_id) REFERENCES businesses(id)
  );
`);

export function seed() {
  const businessCount = db.prepare('SELECT COUNT(*) as count FROM businesses').get() as { count: number };
  
  if (businessCount.count === 0) {
    console.log('Seeding initial data...');
    
    const businessId = uuidv4();
    db.prepare('INSERT INTO businesses (id, name, industry) VALUES (?, ?, ?)').run(
      businessId,
      'Acme Corp',
      'Software Development'
    );

    const sampleLeads = [
      { first_name: 'John', last_name: 'Doe', email: 'john@example.com', company: 'Tech Solutions', phone: '555-0101', status: 'New', score: 85 },
      { first_name: 'Jane', last_name: 'Smith', email: 'jane@client.com', company: 'Global Services', phone: '555-0102', status: 'Qualified', score: 92 },
      { first_name: 'Bob', last_name: 'Johnson', email: 'bob@corp.net', company: 'Innovate LLC', phone: '555-0103', status: 'Contacted', score: 65 },
      { first_name: 'Alice', last_name: 'Williams', email: 'alice@startup.io', company: 'NextGen', phone: '555-0104', status: 'New', score: 78 },
      { first_name: 'Charlie', last_name: 'Brown', email: 'charlie@hq.com', company: 'Mainstream Inc', phone: '555-0105', status: 'Closed', score: 95 },
      { first_name: 'David', last_name: 'Miller', email: 'david@agency.com', company: 'Creative Co', phone: '555-0106', status: 'Qualified', score: 88 },
      { first_name: 'Eva', last_name: 'Davis', email: 'eva@it.org', company: 'Systems Pro', phone: '555-0107', status: 'New', score: 45 },
      { first_name: 'Frank', last_name: 'Wilson', email: 'frank@biz.com', company: 'Elite Group', phone: '555-0108', status: 'Contacted', score: 72 },
      { first_name: 'Grace', last_name: 'Taylor', email: 'grace@web.net', company: 'Digital Hub', phone: '555-0109', status: 'New', score: 60 },
      { first_name: 'Henry', last_name: 'Anderson', email: 'henry@cloud.com', company: 'Skyline Tech', phone: '555-0110', status: 'Qualified', score: 82 },
      { first_name: 'Ivy', last_name: 'Thomas', email: 'ivy@data.io', company: 'Insight Corp', phone: '555-0111', status: 'New', score: 55 },
      { first_name: 'Jack', last_name: 'Jackson', email: 'jack@soft.com', company: 'Logic Ltd', phone: '555-0112', status: 'Contacted', score: 68 },
      { first_name: 'Karen', last_name: 'White', email: 'karen@dev.com', company: 'Code Crafters', phone: '555-0113', status: 'New', score: 90 },
      { first_name: 'Leo', last_name: 'Harris', email: 'leo@net.com', company: 'Networkify', phone: '555-0114', status: 'Qualified', score: 87 },
      { first_name: 'Mia', last_name: 'Martin', email: 'mia@app.io', company: 'Appify', phone: '555-0115', status: 'New', score: 75 },
    ];

    const insertLead = db.prepare(`
      INSERT INTO leads (id, business_id, first_name, last_name, email, company, phone, status, score)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    for (const lead of sampleLeads) {
      insertLead.run(
        uuidv4(),
        businessId,
        lead.first_name,
        lead.last_name,
        lead.email,
        lead.company,
        lead.phone,
        lead.status,
        lead.score
      );
    }
    console.log('Seeding complete.');
  }
}

export default db;
