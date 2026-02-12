import type { Occupation } from '../backend';

// Client-side fallback occupations when backend returns empty
export const FALLBACK_OCCUPATIONS: Record<string, Occupation[]> = {
  Korea: [
    {
      name: 'K-pop Idol',
      description: 'A popular music artist in South Korea',
      salary: BigInt(50000),
    },
    {
      name: 'Mochi Maker',
      description: 'A traditional Korean dessert chef',
      salary: BigInt(30000),
    },
  ],
  USA: [
    {
      name: 'Software Engineer',
      description: 'Develops software applications',
      salary: BigInt(80000),
    },
    {
      name: 'Marketing Specialist',
      description: 'Promotes products and brands',
      salary: BigInt(60000),
    },
  ],
  default: [
    {
      name: 'Teacher',
      description: 'Educates and inspires students',
      salary: BigInt(45000),
    },
    {
      name: 'Entrepreneur',
      description: 'Starts and runs your own business',
      salary: BigInt(55000),
    },
    {
      name: 'Artist',
      description: 'Creates art and expresses creativity',
      salary: BigInt(35000),
    },
  ],
};

export function getFallbackOccupations(nationality: string): Occupation[] {
  return FALLBACK_OCCUPATIONS[nationality] || FALLBACK_OCCUPATIONS.default;
}
