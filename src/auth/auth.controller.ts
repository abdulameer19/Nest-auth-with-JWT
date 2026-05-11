import { Body, Controller, Post, BadRequestException,Get, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { JwtAuthGuard } from '../users/jwt.guard';
import {SignupDto} from './dto/signup.dto';
@Controller('auth')
export class AuthController {
    constructor(private authService: AuthService) {}

    @Post('signup')
    signup(@Body() body: SignupDto) {
        if (!body || !body.email || !body.password) {
            throw new BadRequestException('Email and password are required');
        }
        return this.authService.signup(body.email, body.password);
    }

    @Post('login')
    login(@Body() body: { email: string; password: string }) {
        if (!body || !body.email || !body.password) {
            throw new BadRequestException('Email and password are required');
        }
        return this.authService.signin(body.email, body.password);
    }
    @UseGuards(JwtAuthGuard)
    @Get('profile')
    getProfile(){
        return { message: 'This is a protected route' };
    }
  
}