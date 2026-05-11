import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { UsersModule } from '../users/users.module';
import { JwtAuthModule } from './jwt/jwt-auth.module';

@Module({
  controllers: [AuthController],
  providers: [AuthService],
  
  imports: [UsersModule, JwtAuthModule],
})
export class AuthModule {}
