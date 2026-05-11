import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { JwtAuthModule } from '../auth/jwt/jwt-auth.module';
import { JwtAuthGuard } from './jwt.guard';

@Module({
  controllers: [UsersController],
  providers: [UsersService, JwtAuthGuard],
  imports: [JwtAuthModule],
  exports: [UsersService]
})
export class UsersModule {}
