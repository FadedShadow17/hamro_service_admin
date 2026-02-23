import bcrypt from 'bcrypt';
import { ADMIN_CREDENTIALS } from '../config/constants';
import { env } from '../config/env';

export interface AdminCredentials {
  username: string;
  email: string;
  passwordHash: string;
}

let adminCredentials: AdminCredentials | null = null;

export async function getAdminCredentials(): Promise<AdminCredentials> {
  if (!adminCredentials) {
    const passwordHash = await bcrypt.hash(ADMIN_CREDENTIALS.password, env.bcryptSaltRounds);
    adminCredentials = {
      username: ADMIN_CREDENTIALS.username,
      email: ADMIN_CREDENTIALS.email,
      passwordHash,
    };
  }
  return adminCredentials;
}

export async function verifyAdminPassword(password: string): Promise<boolean> {
  const credentials = await getAdminCredentials();
  return bcrypt.compare(password, credentials.passwordHash);
}
