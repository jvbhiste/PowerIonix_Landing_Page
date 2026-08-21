// Single source of truth for product catalogue, system disciplines, and ordering steps.
// Import from here in products.tsx, application-detail-page.tsx, and anywhere else
// that needs to reference a PowerIonix battery system.

export interface Product {
  id: string;
  /** Short display name — e.g. "24V LFP" */
  voltage: string;
  /** Full display name used in cross-page references — e.g. "24V LFP System" */
  name: string;
  desc: string;
  apps: string[];
  appLinks: { label: string; href: string }[];
}

export const products: Product[] = [
  {
    id: 'product-24v-lfp',
    voltage: '24V LFP',
    name: '24V LFP System',
    desc: 'Suitable for smaller UPS systems, DC power supplies, and light-duty backup applications. Configured as 8S LiFePO₄ cell strings.',
    apps: ['Small UPS', 'DC backup', 'Light industrial'],
    appLinks: [
      { label: 'UPS & Data Centers', href: '/applications/ups-data-centers' },
      { label: 'Marine & Industrial', href: '/applications/marine-industrial' },
    ],
  },
  {
    id: 'product-48v-lfp',
    voltage: '48V LFP',
    name: '48V LFP System',
    desc: 'The standard voltage platform for telecom, large UPS, and stationary storage. Compatible with standard telecom DC power plants and most commercial UPS systems.',
    apps: ['Telecom', 'Data center UPS', 'Solar storage', 'BESS'],
    appLinks: [
      { label: 'Telecommunications', href: '/applications/telecommunications' },
      { label: 'UPS & Data Centers', href: '/applications/ups-data-centers' },
      { label: 'Solar & BESS', href: '/applications/solar-bess' },
    ],
  },
  {
    id: 'product-custom-voltage',
    voltage: 'Custom Voltage',
    name: 'Custom Voltage System',
    desc: 'High-voltage packs for BESS, EV traction, and industrial applications. Configured to specific voltage, capacity, and form-factor requirements.',
    apps: ['Electric vehicles', 'BESS', 'Industrial', 'Marine'],
    appLinks: [
      { label: 'Automotive & Mobility', href: '/applications/automotive-mobility' },
      { label: 'Solar & BESS', href: '/applications/solar-bess' },
      { label: 'Marine & Industrial', href: '/applications/marine-industrial' },
    ],
  },
];

/** Look up a product by its anchor id. Throws in dev if the id is wrong. */
export const productById = new Map<string, Product>(products.map((p) => [p.id, p]));

// ---------------------------------------------------------------------------

export interface SystemDiscipline {
  label: string;
  text: string;
}

export const systemDisciplines: SystemDiscipline[] = [
  {
    label: 'LiFePO₄ cells',
    text: 'Lithium iron phosphate cells selected for cycle life, temperature range, and application duty cycle.',
  },
  {
    label: 'Battery Management System',
    text: 'BMS with cell balancing, protection functions, SoC/SoH estimation, and external communication interfaces.',
  },
  {
    label: 'Mechanical design',
    text: 'Enclosure, busbars, connectors, and mounting designed for the installation environment.',
  },
  {
    label: 'Thermal management',
    text: 'Passive or active thermal management to keep cells within their optimal temperature window.',
  },
  {
    label: 'Serviceability',
    text: "Design for in-field maintenance, replacement, and long-term support throughout the system's working life.",
  },
];

// ---------------------------------------------------------------------------

export interface OrderingStep {
  step: string;
  label: string;
  detail: string;
}

export const orderingSteps: OrderingStep[] = [
  {
    step: '01',
    label: 'Describe your application',
    detail:
      'Tell us the voltage, capacity, backup duration, environment, and any specific standards or interfaces required.',
  },
  {
    step: '02',
    label: 'We review and spec',
    detail: 'PowerIonix reviews your requirements and proposes a system configuration with technical details.',
  },
  {
    step: '03',
    label: 'Quotation and delivery',
    detail: 'We provide a formal quotation. Once confirmed, we proceed to assembly and delivery.',
  },
];

export interface ProductAppLink {
  label: string;
  href: string;
}

export interface VoltagePlatform {
  id: string;
  voltage: string;
  desc: string;
  apps: string[];
  appLinks: ProductAppLink[];
}

export const VOLTAGE_PLATFORMS: VoltagePlatform[] = [
  {
    id: 'product-24v-lfp',
    voltage: '24V LFP',
    desc: 'Suitable for smaller UPS systems, DC power supplies, and light-duty backup applications. Configured as 8S LiFePO₄ cell strings.',
    apps: ['Small UPS', 'DC backup', 'Light industrial'],
    appLinks: [
      { label: 'UPS & Data Centers', href: '/applications/ups-data-centers' },
      { label: 'Marine & Industrial', href: '/applications/marine-industrial' },
    ],
  },
  {
    id: 'product-48v-lfp',
    voltage: '48V LFP',
    desc: 'The standard voltage platform for telecom, large UPS, and stationary storage. Compatible with standard telecom DC power plants and most commercial UPS systems.',
    apps: ['Telecom', 'Data center UPS', 'Solar storage', 'BESS'],
    appLinks: [
      { label: 'Telecommunications', href: '/applications/telecommunications' },
      { label: 'UPS & Data Centers', href: '/applications/ups-data-centers' },
      { label: 'Solar & BESS', href: '/applications/solar-bess' },
    ],
  },
  {
    id: 'product-custom-voltage',
    voltage: 'Custom Voltage',
    desc: 'High-voltage packs for BESS, EV traction, and industrial applications. Configured to specific voltage, capacity, and form-factor requirements.',
    apps: ['Electric vehicles', 'BESS', 'Industrial', 'Marine'],
    appLinks: [
      { label: 'Electric Mobility', href: '/applications/electric-mobility' },
      { label: 'Solar & BESS', href: '/applications/solar-bess' },
      { label: 'Marine & Industrial', href: '/applications/marine-industrial' },
    ],
  },
];
