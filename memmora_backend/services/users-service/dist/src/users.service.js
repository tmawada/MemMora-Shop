"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("./prisma/prisma.service");
const microservices_1 = require("@nestjs/microservices");
let UsersService = class UsersService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async register(data) {
        const existingEmail = await this.prisma.user.findFirst({
            where: {
                email: data.email,
            }
        });
        if (existingEmail) {
            throw new microservices_1.RpcException({
                statusCode: 409,
                message: 'Email already exists'
            });
        }
        const existingUsername = await this.prisma.user.findFirst({
            where: {
                username: data.username.toLowerCase()
            }
        });
        if (existingUsername) {
            throw new microservices_1.RpcException({
                statusCode: 409,
                message: 'Username already exists'
            });
        }
        return await this.prisma.user.create({
            data: {
                email: data.email,
                username: data.username,
                password: data.password,
                name: data.name,
                role: "user"
            },
            select: {
                id: true,
                email: true,
                username: true,
                name: true,
                role: true,
                createdAt: true,
            }
        });
    }
    async findByUsername(username) {
        return await this.prisma.user.findUnique({
            where: { username }
        });
    }
    async findByEmail(email) {
        return await this.prisma.user.findUnique({
            where: { email }
        });
    }
    async getUser(userId) {
        return await this.prisma.user.findUnique({
            where: { id: userId }
        });
    }
    async getUserById(userId) {
        return await this.prisma.user.findUnique({
            where: { id: userId }
        });
    }
    async getUserUsername(userId) {
        return await this.prisma.user.findUnique({
            where: { id: userId },
            select: {
                username: true
            }
        });
    }
    async getTotalUser() {
        try {
            return await this.prisma.user.count();
        }
        catch (e) {
            console.error(e);
            throw e;
        }
    }
    getHello(body) {
        return `${body.message}, Hello from Users Service`;
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], UsersService);
//# sourceMappingURL=users.service.js.map