import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { User } from "./user.entity";
import type { CreatedUser, IncomingUser } from "./user.interface";

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  createUser(user: IncomingUser): CreatedUser {
    const newUser = {
      ...user,
      id: crypto.randomUUID(),
      createdAt: Date.now(),
    };

    this.usersRepository.insert(newUser);

    return newUser;
  }

  findUser(email: string) {
    return this.usersRepository.findBy({ email });
  }

  findAll(): Promise<User[]> {
    return this.usersRepository.find();
  }
}
