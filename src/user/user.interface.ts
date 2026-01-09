export interface IncomingUser {
  email: string;
  password: string;
}

export interface CreatedUser extends IncomingUser {
  id: string;
  createdAt: number;
}
