export type User = {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  birthDate: string | null;
  gender: string | null;
};
export type Credentials = { email: string; password: string };
export type Registration = Credentials & { name: string };
