import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDTO } from './dto/login.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    getHello(body: {
        message: string;
    }): Promise<string>;
    register(data: RegisterDto): Promise<{
        message: string;
        user: any;
    }>;
    login(data: LoginDTO): Promise<{
        message: string;
        token: string;
    }>;
    validateToken(payload: {
        token: string;
    }): Promise<{
        valid: boolean;
        userId: any;
        username: any;
    }>;
}
