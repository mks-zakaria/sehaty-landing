import { API_URL } from './env';

export interface Doctor {
  slug: string;
  name: string;
  specialty: string;
  city: string;
  bio: string;
  rating: number;
  reviewsCount: number;
}

/**
 * Mock doctor directory.
 *
 * In production this is replaced by a fetch against the public API
 * (`${API_URL}/public/doctors/${slug}`). For Phase 0 we return static
 * mock data so the site builds and renders without a live backend.
 */
const MOCK_DOCTORS: Record<string, Doctor> = {
  'dr-amina-benali': {
    slug: 'dr-amina-benali',
    name: 'Dr. Amina Benali',
    specialty: 'Médecin généraliste',
    city: 'Casablanca',
    bio: "Médecin généraliste avec plus de 12 ans d'expérience, le Dr. Benali accompagne ses patients dans une approche de médecine préventive et de proximité.",
    rating: 4.8,
    reviewsCount: 127,
  },
  'dr-youssef-el-idrissi': {
    slug: 'dr-youssef-el-idrissi',
    name: 'Dr. Youssef El Idrissi',
    specialty: 'Cardiologue',
    city: 'Rabat',
    bio: "Cardiologue interventionnel, le Dr. El Idrissi est spécialisé dans le suivi des maladies cardiovasculaires et l'hypertension.",
    rating: 4.9,
    reviewsCount: 203,
  },
  'dr-salma-tazi': {
    slug: 'dr-salma-tazi',
    name: 'Dr. Salma Tazi',
    specialty: 'Pédiatre',
    city: 'Marrakech',
    bio: "Pédiatre passionnée, le Dr. Tazi prend soin de la santé des enfants de la naissance à l'adolescence.",
    rating: 4.7,
    reviewsCount: 89,
  },
};

/**
 * Fetch a single doctor by slug. Async to mirror the real API contract.
 * Returns null when the slug is unknown.
 */
export async function getDoctor(slug: string): Promise<Doctor | null> {
  // Placeholder for the real call:
  // const res = await fetch(`${API_URL}/public/doctors/${slug}`, { next: { revalidate: 3600 } });
  // if (!res.ok) return null;
  // return res.json();
  void API_URL;
  return MOCK_DOCTORS[slug] ?? null;
}

/** Slugs known at build time — used for static generation. */
export async function getDoctorSlugs(): Promise<string[]> {
  return Object.keys(MOCK_DOCTORS);
}
