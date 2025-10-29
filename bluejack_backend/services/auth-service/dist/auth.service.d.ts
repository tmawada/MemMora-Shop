import { ClientProxy } from '@nestjs/microservices';
import { RegisterDto } from './dto/register.dto';
import { LoginDTO } from './dto/login.dto';
import { JwtService } from '@nestjs/jwt';
export declare class AuthService {
    private readonly usersClient;
    private jwtService;
    constructor(usersClient: ClientProxy, jwtService: JwtService);
    login(loginDTO: LoginDTO): Promise<{
        message: string;
        token: string;
    }>;
    register(registerDto: RegisterDto): Promise<{
        message: string;
        user: any;
    }>;
    validateToken(payload: {
        token: string;
    }): Promise<{
        valid: boolean;
        userId: any;
        username: any;
    }>;
    getHello(body: {
        message: string;
    }): string;
}
