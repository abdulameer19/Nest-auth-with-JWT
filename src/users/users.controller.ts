import { Controller, Get, UseGuards,Req } from '@nestjs/common';
import { UsersService } from './users.service';
import { JwtAuthGuard } from './jwt.guard';
import { GetUser } from '../auth/get-user.decorator';
import type { JwtUser } from '../types/jwt-user.type';

@Controller('users')
export class UsersController {
    constructor(private usersService: UsersService    ) {}


    @UseGuards(JwtAuthGuard)
   @Get('me')
    getMe(@GetUser() user: JwtUser) {
  return this.usersService.findById(user.userId);
}
}
