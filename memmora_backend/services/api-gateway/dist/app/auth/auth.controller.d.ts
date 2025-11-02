import { ClientProxy } from "@nestjs/microservices";
export declare class AuthController {
    private readonly authClient;
    constructor(authClient: ClientProxy);
    getHello(): Promise<any>;
    register(registerDto: any): Promise<any>;
    login(loginDto: any): Promise<any>;
}
