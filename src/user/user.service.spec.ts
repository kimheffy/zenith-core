import { Test, TestingModule } from "@nestjs/testing";
import { UserService } from "./user.service";

describe("AuthenticationService", () => {
  let service: UserService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UserService],
    }).compile();

    service = module.get<UserService>(UserService);
  });

  it("should be defined", () => {
    expect(service).toBeDefined();
  });

  it("should be created", () => {
    const user = {
      email: "test@gmail.com",
      password: "abc123",
    };
    expect(service.create(user)).toBe(true);
  });
});
