import { useSyncExternalStore } from 'react';

export type SessionUser = {
  id: number;
  name: string;
  last_name: string;
  email: string;
  phone: string;
  roles: string[];
};

export type Session = {
  token: string;
  user: SessionUser;
} | null;

let session: Session = null;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function setSession(next: Session) {
  session = next;
  listeners.forEach((listener) => listener());
}

export function getToken(): string | null {
  return session?.token ?? null;
}

export function useSession(): Session {
  return useSyncExternalStore(subscribe, () => session);
}
