import { ConflictException, Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import { ClientProxy, RpcException } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';
import { RegisterDto } from './dto/register.dto';
import * as bcrypt from 'bcrypt';
import { LoginDTO } from './dto/login.dto';

@Injectable()
export class AuthService {

  constructor(@Inject("USERS-SERVICE") private readonly usersClient: ClientProxy ) {}

  async login(loginDTO: LoginDTO) {

    const user = await firstValueFrom(this.usersClient.send("find-by-username", loginDTO.username
    ));

    if (!user){
      throw new RpcException({
        statusCode: 401,
        message: "Invalid credentials"
      });
    }

    const isValid = await bcrypt.compare(loginDTO.password, user.password);
    
    if (!isValid) {
      throw new RpcException({
        statusCode: 401,
        message: "Invalid credentials"
      });
    }

    const {password, ...userWihtoutPassword} = user;

    return{
      message: "Login successful",
      user: userWihtoutPassword
    }
  }

  async register(registerDto: RegisterDto) {
    try {
      const hashedPassword = await bcrypt.hash(registerDto.password, 10);

      const user = await firstValueFrom(
        this.usersClient.send('create-user', {
          ...registerDto,
          password: hashedPassword,
        })
      );

      return {
        message: 'User registered successfully',
        user,
      };
    } 
    catch (error) {
      throw new RpcException({
        statusCode: error.statusCode || 500,
        message: error.message || 'Registration failed'
      });
    }
  }

  getHello(body : {message: string}): string {
    return `${body.message}, Hello From Auth Service`;
  }

}

