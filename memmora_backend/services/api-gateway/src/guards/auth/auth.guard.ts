import { CanActivate, ExecutionContext, Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom, Observable } from 'rxjs';

@Injectable()
export class AuthGuard implements CanActivate {

  constructor(@Inject("AUTH-SERVICE") private readonly authClient:ClientProxy ) {}

  async canActivate(
    context: ExecutionContext,
  ): Promise<boolean> {
  
    const req = context.switchToHttp().getRequest();
    const authHeader = req.headers['authorization'] as string;
    
    if (!authHeader) {
      throw new UnauthorizedException("Missing token !");
    }
    
    const token = authHeader.split(" ")[1].trim();
    console.log("Token di Auth guard: ", token);

    const res = await firstValueFrom(this.authClient.send("validate-token", {token}));

    if (!res?.valid) {
      throw new UnauthorizedException("Invalid Token !");
    }

    req.user = {
      userId: res.userId,
      username: res.username,
      role: res.role
    };
    
    return true;
  }
}
