import { Controller, Get, Post, Body, Session } from '@nestjs/common';
import { UserService } from './user.service';
import { LoginUserDto } from './dto/login-user.dto';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get('init')
  async initData() {
    await this.userService.initData();
    return 'done';
  }

  @Post('login')
  login(@Body() loginUser: LoginUserDto, @Session() session) {
    console.log(loginUser);
    return 'success';
  }
}
