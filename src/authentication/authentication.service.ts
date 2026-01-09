import { Injectable } from "@nestjs/common";
import type { CreatedUser } from "../user/user.interface";

import {
  generateSecureRandomString,
  generateSessionToken,
  hashSecret,
} from "./authentication.lib";

// TODO: is it worth converting these types to z objects??

type Session = {
  id: string;
  userId: string;
  expiresAt: Date;
};

const SESSION_EXPIRES_IN_SECONDS = 60 * 60 * 24 * 30; // 30 days

@Injectable()
export class AuthenticationService {
  async createSession(createdUser: CreatedUser): Promise<Session> {
    const now = new Date();

    const sessionId = generateSessionToken();
    const session = {
      id: sessionId,
      userId: createdUser.id,
      expiresAt: new Date(now.getTime() + 1000 * SESSION_EXPIRES_IN_SECONDS),
    };

    // TODO: Save session to DB

    return session;
  }
}
