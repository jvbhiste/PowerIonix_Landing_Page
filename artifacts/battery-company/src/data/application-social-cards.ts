export const APPLICATION_SOCIAL_CARDS = {
  'ups-data-centers': {
    title: 'LiFePO4 UPS Battery & Data Centre Backup Power India | PowerIonix',
    description:
      'PowerIonix LiFePO4 UPS battery systems for data centres and uninterruptible power supply applications across India. 24V, 48V, and high-voltage LFP strings with Modbus, CANbus, and RS485 BMS interfaces.',
    image: 'https://powerionix.com/og-images/og-ups-data-centers.png',
  },
  telecommunications: {
    title: '48V LiFePO4 Telecom Tower Battery India | PowerIonix',
    description:
      'PowerIonix 48V LFP battery systems for telecom towers, base stations, and exchange buildings across India. High-temperature tolerance, remote monitoring, and long backup hours for outdoor telecom sites.',
    image: 'https://powerionix.com/og-images/og-telecommunications.png',
  },
  'solar-bess': {
    title: 'LFP Solar Battery & BESS India | Behind-the-Meter & Grid Scale | PowerIonix',
    description:
      'PowerIonix LiFePO4 battery energy storage systems for residential, commercial, and industrial solar storage in India. Behind-the-meter BESS and grid-scale LFP battery solutions with long cycle life.',
    image: 'https://powerionix.com/og-images/og-solar-bess.png',
  },
  'electric-mobility': {
    title: 'LFP EV Battery Pack India | E-Rickshaw, AGV & EV Traction | PowerIonix',
    description:
      'PowerIonix LiFePO4 traction battery packs for electric vehicles, e-rickshaws, AGVs, and electric forklifts in India. Custom voltage and form-factor LFP battery systems with vibration-tolerant BMS.',
    image: 'https://powerionix.com/og-images/og-electric-mobility.png',
  },
  'marine-industrial': {
    title: 'Marine LFP Battery & Industrial Backup Power India | PowerIonix',
    description:
      'PowerIonix LiFePO4 marine battery systems and industrial backup power with corrosion-resistant construction, high IP ratings, and custom enclosures for harsh environments across India.',
    image: 'https://powerionix.com/og-images/og-marine-industrial.png',
  },
} as const;

export type ApplicationSocialCardSlug = keyof typeof APPLICATION_SOCIAL_CARDS;