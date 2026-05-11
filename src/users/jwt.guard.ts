import { CanActivate, ExecutionContext, Injectable,UnauthorizedException } from '@nestjs/common';
import { Observable } from 'rxjs';
import { Request } from 'express';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from './users.service';

@Injectable()
export class JwtAuthGuard  implements CanActivate {
  constructor (private jwtService: JwtService, private usersService: UsersService) {} 
  async canActivate(
    context: ExecutionContext,
  ): Promise<boolean> {
   const request=context.switchToHttp().getRequest<Request>();
   const authHeader=request.headers['authorization'];

   if (!authHeader) {
     throw new UnauthorizedException('Authorization header is missing');
   }

   const token = authHeader.split(' ')[1];

   try {
     const decoded = this.jwtService.verify(token) as { id: number; email: string };
     if (!decoded.id || typeof decoded.id !== 'number') {
       throw new UnauthorizedException('Invalid token payload');
     }
     const user = await this.usersService.findById(decoded.id);
     if (!user) {
       throw new UnauthorizedException('User not found');
     }
     (request as any).user = { userId: user.id, email: user.email };
     return true;
   } catch (error) {
     throw new UnauthorizedException('Invalid or expired token');
   }
 }
}
