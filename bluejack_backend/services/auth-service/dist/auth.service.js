"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const microservices_1 = require("@nestjs/microservices");
const rxjs_1 = require("rxjs");
const bcrypt = __importStar(require("bcrypt"));
const jwt_1 = require("@nestjs/jwt");
let AuthService = class AuthService {
    usersClient;
    jwtService;
    constructor(usersClient, jwtService) {
        this.usersClient = usersClient;
        this.jwtService = jwtService;
    }
    async login(loginDTO) {
        const user = await (0, rxjs_1.firstValueFrom)(this.usersClient.send("find-by-username", loginDTO.username));
        console.log("User res di auth: ", user);
        if (!user) {
            throw new microservices_1.RpcException({
                message: "Invalid credentials",
                statusCode: 401,
            });
        }
        const isValid = await bcrypt.compare(loginDTO.password, user.password);
        if (!isValid) {
            throw new microservices_1.RpcException({
                statusCode: 401,
                message: "Invalid credentials"
            });
        }
        const payload = { sub: user.id, username: user.username, role: user.role, email: user.email };
        const token = this.jwtService.sign(payload);
        return {
            message: "Login successful",
            token: token
        };
    }
    async register(registerDto) {
        try {
            const hashedPassword = await bcrypt.hash(registerDto.password, 10);
            const user = await (0, rxjs_1.firstValueFrom)(this.usersClient.send('create-user', {
                ...registerDto,
                password: hashedPassword,
            }));
            return {
                message: 'User registered successfully',
                user,
            };
        }
        catch (error) {
            throw new microservices_1.RpcException({
                statusCode: error.statusCode || 500,
                message: error.message || 'Registration failed'
            });
        }
    }
    async validateToken(payload) {
        try {
            console.log('validateToken received (start):', payload.token);
            const decoded = this.jwtService.verify(payload.token);
            return { valid: true, userId: decoded.sub, username: decoded.username };
        }
        catch (err) {
            console.warn('JWT verify error:', err?.message || err);
            return { valid: false, userId: null, username: null };
        }
    }
    getHello(body) {
        return `${body.message}, Hello From Auth Service`;
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)("USERS-SERVICE")),
    __metadata("design:paramtypes", [microservices_1.ClientProxy,
        jwt_1.JwtService])
], AuthService);
//# sourceMappingURL=auth.service.js.map