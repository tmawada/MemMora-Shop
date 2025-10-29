import { ClientProxy } from "@nestjs/microservices";
export declare class UsersController {
    private readonly usersClient;
    constructor(usersClient: ClientProxy);
    getHello(): Promise<any>;
    getUser(req: any): Promise<any>;
}
