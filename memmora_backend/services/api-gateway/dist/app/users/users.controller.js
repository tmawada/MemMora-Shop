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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersController = void 0;
const common_1 = require("@nestjs/common");
const microservices_1 = require("@nestjs/microservices");
const rxjs_1 = require("rxjs");
const auth_guard_1 = require("../../guards/auth/auth.guard");
let UsersController = class UsersController {
    usersClient;
    constructor(usersClient) {
        this.usersClient = usersClient;
    }
    async getHello() {
        return await (0, rxjs_1.firstValueFrom)(this.usersClient.send("users-hello", { message: "From Api gateway" }));
    }
    async getTotalUser() {
        try {
            return await (0, rxjs_1.firstValueFrom)(this.usersClient.send("get-count-user", {}));
        }
        catch (e) {
            console.error("API Gateway error:", e);
            throw e;
        }
    }
    async getUserById(userId) {
        try {
            return await (0, rxjs_1.firstValueFrom)(this.usersClient.send("get-user-by-id", userId));
        }
        catch (e) {
            console.error("API Gateway error:", e);
            throw e;
        }
    }
    async getUserUsername(userId) {
        try {
            return await (0, rxjs_1.firstValueFrom)(this.usersClient.send("get-user-username", userId));
        }
        catch (e) {
            console.error("API Gateway error:", e);
            throw e;
        }
    }
    async getUser(req) {
        const userId = req.user.userId;
        const user$ = this.usersClient.send("get-user", userId);
        return await (0, rxjs_1.firstValueFrom)(user$);
    }
    async updateUser(body) {
        try {
            return await (0, rxjs_1.firstValueFrom)(this.usersClient.send("update-user", body));
        }
        catch (e) {
            console.error("Error updating user:", e);
            throw e;
        }
    }
};
exports.UsersController = UsersController;
__decorate([
    (0, common_1.Get)("test"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "getHello", null);
__decorate([
    (0, common_1.Get)("count"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "getTotalUser", null);
__decorate([
    (0, common_1.Get)("user/id"),
    __param(0, (0, common_1.Query)("userId")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "getUserById", null);
__decorate([
    (0, common_1.Get)("user/username"),
    __param(0, (0, common_1.Query)("userId")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "getUserUsername", null);
__decorate([
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    (0, common_1.Get)("get-user"),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "getUser", null);
__decorate([
    (0, common_1.Patch)("update"),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "updateUser", null);
exports.UsersController = UsersController = __decorate([
    (0, common_1.Controller)("api/users"),
    __param(0, (0, common_1.Inject)("USERS-SERVICE")),
    __metadata("design:paramtypes", [microservices_1.ClientProxy])
], UsersController);
//# sourceMappingURL=users.controller.js.map