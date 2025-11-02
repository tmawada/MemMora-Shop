import { RegisterDTO } from './dto/create-user-dto';
import { PrismaService } from './prisma/prisma.service';
export declare class UsersService {
    private prisma;
    constructor(prisma: PrismaService);
    register(data: RegisterDTO): Promise<{
        id: string;
        email: string;
        username: string;
        role: string;
        name: string | null;
        createdAt: Date;
    }>;
    findByUsername(username: string): Promise<{
        id: string;
        email: string;
        username: string;
        password: string;
        role: string;
        name: string | null;
        createdAt: Date;
        updatedAt: Date;
    } | null>;
    findByEmail(email: string): Promise<{
        id: string;
        email: string;
        username: string;
        password: string;
        role: string;
        name: string | null;
        createdAt: Date;
        updatedAt: Date;
    } | null>;
    getUser(userId: string): Promise<{
        id: string;
        email: string;
        username: string;
        password: string;
        role: string;
        name: string | null;
        createdAt: Date;
        updatedAt: Date;
    } | null>;
    getUserById(userId: string): Promise<{
        id: string;
        email: string;
        username: string;
        password: string;
        role: string;
        name: string | null;
        createdAt: Date;
        updatedAt: Date;
    } | null>;
    getUserUsername(userId: string): Promise<{
        username: string;
    } | null>;
    getTotalUser(): Promise<number>;
    getHello(body: {
        message: string;
    }): string;
}
