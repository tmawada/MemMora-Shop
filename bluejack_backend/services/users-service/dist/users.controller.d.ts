import { UsersService } from './users.service';
import { RegisterDTO } from './dto/create-user-dto';
export declare class UsersController {
    private readonly userService;
    constructor(userService: UsersService);
    getHello(body: {
        message: string;
    }): Promise<string>;
    createUser(data: RegisterDTO): Promise<{
        id: number;
        email: string;
        username: string;
        role: string;
        name: string | null;
        createdAt: Date;
    }>;
    findByUsername(username: string): Promise<{
        id: number;
        email: string;
        username: string;
        password: string;
        role: string;
        name: string | null;
        createdAt: Date;
        updatedAt: Date;
    } | null>;
    getUser(userId: number): Promise<{
        id: number;
        email: string;
        username: string;
        password: string;
        role: string;
        name: string | null;
        createdAt: Date;
        updatedAt: Date;
    } | null>;
}
