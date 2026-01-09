import { Body, Controller, Post } from "@nestjs/common";
import { UserService } from "../user/user.service";

type SignUpDto = {
  email: string;
  password: string;
};

@Controller("auth")
export class AuthenticationController {
  constructor(private userService: UserService) {}

  @Post("signup")
  async signup(@Body() signUpDto: SignUpDto) {
    // the body is already cleaned
    // check if the email already exists

    if (await this.userService.findUser(signUpDto.email)) {
      throw new Error("Unable to create an account.");
    }

    // TODO: Have authentication service created a UUID

    const createdUser = this.userService.createUser(signUpDto);

    console.log({ createdUser });

    // const { cookie, session } =
    //   this.authenticationService.createSession(createdUser);
    // set session cookie
  }
}
