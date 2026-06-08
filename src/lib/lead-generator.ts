import { v4 as uuidv4 } from 'uuid';

export interface Lead {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  company: string;
  phone?: string;
  status: string;
  score: number;
  notes: string;
}

const firstNames = ['James', 'Mary', 'Robert', 'Patricia', 'John', 'Jennifer', 'Michael', 'Linda', 'William', 'Elizabeth', 'David', 'Barbara', 'Richard', 'Susan', 'Joseph', 'Jessica', 'Thomas', 'Sarah', 'Charles', 'Karen'];
const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin'];

const industryData: Record<string, string[]> = {
  'Tech': ['CloudStream', 'DataNexus', 'ByteForge', 'QuantumLogic', 'CyberPulse', 'DevOpsly', 'AI-Scribe', 'NetShield', 'AppVantage', 'SiliconPulse'],
  'Healthcare': ['MedCore', 'HealthPath', 'VitalLink', 'CareGrid', 'BioGenix', 'PulsePoint', 'SafeHealth', 'WellnessWay', 'ClinicalPro', 'OmniCare'],
  'Finance': ['WealthWise', 'CapitalKey', 'FinFlow', 'AssetGuard', 'SecureInvest', 'BankRight', 'PayPulse', 'CreditEdge', 'EquityZen', 'PrimeTrust'],
  'Real Estate': ['UrbanNest', 'PrimePlot', 'MetroAbode', 'SkylineRealty', 'TerraFirm', 'HavenHomes', 'EliteEstates', 'CityDwell', 'OpenDoorway', 'PropLink'],
  'Retail': ['ShopSwift', 'MarketMove', 'TrendWay', 'ValueVista', 'CartConnect', 'StyleSource', 'RetailRise', 'EcoBuy', 'UrbanGoods', 'SelectStore'],
  'Education': ['LearnLoop', 'EduElevate', 'SkillScale', 'MindMeld', 'AcademiaHub', 'KnowledgeKnot', 'TutorTrack', 'WiseWay', 'StudyStream', 'BrightBoost'],
  'Manufacturing': ['BuildRight', 'FactoryFlow', 'AutoMake', 'SteelSturdy', 'PrecisePart', 'IndustrialPulse', 'MegaManufac', 'CraftCore', 'AssemblyAce', 'UnitUnified'],
  'Hospitality': ['StayEase', 'GrandGuest', 'TravelTrust', 'SuiteSavor', 'RestRise', 'VoyageView', 'EliteEscape', 'WelcomWay', 'HarborHub', 'DineDirect'],
  'Legal': ['JusticeJust', 'LawLogic', 'CounselCore', 'VerdictView', 'LegacyLegal', 'FirmFound', 'AdvocateAce', 'StatuteStream', 'EquityEarnest', 'BriefBridge'],
  'Marketing': ['BrandBoost', 'AdVance', 'MarketMagnet', 'GrowthGrid', 'SocialSync', 'CreativeCloud', 'ImpactInsight', 'LeadLogic', 'ViralView', 'PromoPulse']
};

export function generateLeads(businessId: string, businessIndustry: string, count: number = 10): Lead[] {
  const leads: Lead[] = [];
  const companies = industryData[businessIndustry] || ['General Solutions', 'Global Ventures', 'Enterprise Hub'];

  for (let i = 0; i < count; i++) {
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    const company = companies[Math.floor(Math.random() * companies.length)];
    const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}@${company.toLowerCase().replace(/ /g, '')}.com`;
    
    // 80% chance of having a phone number
    const hasPhone = Math.random() > 0.2;
    const phone = hasPhone ? `555-${Math.floor(100 + Math.random() * 900)}-${Math.floor(1000 + Math.random() * 9000)}` : undefined;

    // Scoring logic
    let score = Math.floor(40 + Math.random() * 41); // Base 40-80
    
    // +10 for industry relevance (if it belongs to the target industry)
    // In this mock generator, all generated leads for this call belong to the target industry
    score += 10;

    // +5 for complete contact info
    if (hasPhone) {
      score += 5;
    }

    leads.push({
      id: uuidv4(),
      first_name: firstName,
      last_name: lastName,
      email,
      company,
      phone,
      status: 'New',
      score: Math.min(score, 100),
      notes: `Generated lead for ${businessIndustry} industry.`
    });
  }

  return leads;
}
