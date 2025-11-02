import { ClientProxy } from "@nestjs/microservices";
export declare class UsersController {
    private readonly usersClient;
    constructor(usersClient: ClientProxy);
    getHello(): Promise<any>;
    getTotalUser(): Promise<any>;
    getUserById(userId: string): Promise<any>;
    getUserUsername(userId: string): Promise<any>;
    getUser(req: any): Promise<any>;
    updateUser(body: {
        userId: string;
        name?: string;
        username?: string;
        email?: string;
        password?: string;
    }): Promise<any>;
}
