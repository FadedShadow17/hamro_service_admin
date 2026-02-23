export const ADMIN_CREDENTIALS = {
  username: 'Admin',
  email: 'senioradmin@gmail.com',
  password: 'password',
} as const;

export const USER_ROLES = {
  USER: 'user',
  PROVIDER: 'provider',
  SERVICE_PROVIDER: 'service_provider',
  ADMIN: 'admin',
} as const;

export const KATHMANDU_AREAS = [
  'Baneshwor',
  'Koteshwor',
  'Kalanki',
  'Balaju',
  'Boudha',
  'Kalimati',
  'New Road',
  'Thamel',
  'Chabahil',
  'Maharajgunj',
] as const;

export const CITY = 'Kathmandu' as const;

export const VERIFICATION_STATUS = {
  PENDING: 'pending',
  VERIFIED: 'verified',
} as const;

export const PROVIDER_ROLES = [
  'Plumber',
  'Electrician',
  'Cleaner',
  'Carpenter',
  'Painter',
  'HVAC Technician',
  'Appliance Repair Technician',
  'Gardener/Landscaper',
  'Pest Control Specialist',
  'Water Tank Cleaner',
] as const;
