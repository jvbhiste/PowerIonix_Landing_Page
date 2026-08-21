import lfpBatteryGraphic from '@assets/0_IMG_8373_1787088142990.jpeg';
import rackBatteryGraphic from '@assets/image_1787141908284.png';

export interface Article {
  id: string;
  tag: string;
  date: string;
  title: string;
  excerpt: string;
  read: string;
  image?: string;
  sourceUrl: string;
  body: string;
}

export const articles: Article[] = [
  {
    id: 'lfp-battery-works',
    tag: 'Power Ionix / LinkedIn',
    date: 'LFP · ENERGY STORAGE',
    title: 'How an LFP battery works',
    excerpt:
      'A clear look at charge, discharge, lithium-ion movement, and why LiFePO₄ supports safer, longer-lasting energy storage.',
    read: '6 min read',
    image: lfpBatteryGraphic,
    sourceUrl:
      'https://www.linkedin.com/posts/power-ionix_lithiumironphosphate-lfp-energystorage-activity-7483978770295750657-SLQH',
    body: 'A lithium iron phosphate battery stores and releases energy through the movement of lithium ions between the anode and cathode. During discharge, lithium ions move toward the cathode to power the connected system. During charge, the process reverses and the cell stores energy for the next cycle.\n\nFor energy storage, LiFePO₄ is valued for thermal stability, long cycle life, cobalt-free chemistry, and dependable performance. Those characteristics make it a strong fit for critical power, telecom, renewable energy, and other applications where safety and service life matter.',
  },
  {
    id: 'lfp-longevity',
    tag: 'Power Ionix / LinkedIn',
    date: 'LFP · BATTERY TECHNOLOGY',
    title: 'Why LFP batteries last longer',
    excerpt:
      'LiFePO₄ chemistry delivers consistent performance, less degradation, and dependable service life for energy-storage systems.',
    read: '3 min read',
    image: rackBatteryGraphic,
    sourceUrl:
      'https://www.linkedin.com/posts/power-ionix_energystorage-lfpbattery-batterytechnology-activity-7495801843395248128-YAjU',
    body: 'Built with Lithium Iron Phosphate (LiFePO₄) chemistry, LFP batteries are designed for consistent, reliable performance over a long service life.\n\nLess degradation means more dependable energy storage, better efficiency, and fewer interruptions for the systems that rely on them. When durability matters, the chemistry is part of the solution.',
  },
  {
    id: 'bms-battery-safety',
    tag: 'Power Ionix / LinkedIn',
    date: 'BMS · BATTERY SAFETY',
    title: 'The BMS behind a dependable battery',
    excerpt:
      'A reliable battery management system turns lithium-ion chemistry into a monitored, protected, and serviceable energy system.',
    read: '3 min',
    sourceUrl:
      'https://www.linkedin.com/posts/power-ionix_lithiumionbattery-bms-batterymanagementsystem-activity-7496058877390635008-uwiy',
    body: 'A battery management system is the control layer that helps a lithium-ion battery operate safely and consistently. It monitors cell voltage, current, temperature, and state of charge so the pack can respond to real operating conditions.\n\nFor LiFePO₄ systems, BMS design is central to cell balancing and protection from overcharge, deep discharge, overcurrent, and abnormal temperatures. In critical applications, those protections work alongside thermal management, mechanical design, testing, and serviceability.\n\nThe right question is not only which cells are inside the battery, but how the entire system is monitored, protected, and supported over its working life.',
  },
];
