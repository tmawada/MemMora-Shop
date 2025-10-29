"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const app_service_1 = require("./app.service");
const app_controller_1 = require("./app.controller");
const microservices_1 = require("@nestjs/microservices");
const auth_controller_1 = require("./app/auth/auth.controller");
const users_controller_1 = require("./app/users/users.controller");
const product_controller_1 = require("./app/product/product.controller");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            microservices_1.ClientsModule.register([
                {
                    name: "AUTH-SERVICE",
                    transport: microservices_1.Transport.TCP,
                    options: {
                        host: "localhost",
                        port: 3001,
                    }
                },
                {
                    name: "USERS-SERVICE",
                    transport: microservices_1.Transport.TCP,
                    options: {
                        host: "localhost",
                        port: 3002,
                    }
                },
                {
                    name: "PRODUCT-SERVICE",
                    transport: microservices_1.Transport.TCP,
                    options: {
                        host: "localhost",
                        port: 3003,
                    }
                },
            ])
        ],
        controllers: [app_controller_1.AppController, auth_controller_1.AuthController, users_controller_1.UsersController, product_controller_1.ProductController],
        providers: [app_service_1.AppService],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map