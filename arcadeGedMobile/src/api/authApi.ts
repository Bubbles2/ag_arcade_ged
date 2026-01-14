import { Buffer } from 'buffer';

let authCredentials: { username: string; password: string } | null = null;

export function setBasicAuthCredentials(username: string, password: string): void {
  if (!username || !password) return;
  authCredentials = { username, password };
}

export function getBasicAuthHeader(): string | null {
  if (!authCredentials) return null;
  const { username, password } = authCredentials;
  const encoded = Buffer.from(`${username}:${password}`).toString('base64');
  return `Basic ${encoded}`;
}

export function clearBasicAuthCredentials(): void {
  authCredentials = null;
}



