import { RegisterDTO } from './dto/create-user-dto';
import { PrismaService } from './prisma/prisma.service';
export declare class UsersService {
    private prisma;
    constructor(prisma: PrismaService);
    register(data: RegisterDTO): Promise<{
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
    findByEmail(email: string): Promise<{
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
    updateUser(id: string, userData: any): string;
    deleteUser(id: string): string;
    getHello(body: {
        message: string;
    }): string;
}
