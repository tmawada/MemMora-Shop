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
exports.ProductController = void 0;
const common_1 = require("@nestjs/common");
const microservices_1 = require("@nestjs/microservices");
const platform_express_1 = require("@nestjs/platform-express");
const rxjs_1 = require("rxjs");
const multer_1 = require("multer");
const path_1 = require("path");
let ProductController = class ProductController {
    productClient;
    constructor(productClient) {
        this.productClient = productClient;
    }
    async getHello() {
        return await (0, rxjs_1.firstValueFrom)(this.productClient.send("product-hello", { message: "From Api gateway" }));
    }
    async createProduct(file, body) {
        console.log("Test", body);
        console.log("Test", file.path);
        const itemDto = {
            name: body.name,
            price: Number(body.price),
            description: body.description,
            imgUrl: file.path.replace(/\\/g, "/"),
            category: body.category,
            specifications: typeof body.specifications === "string"
                ? JSON.parse(body.specifications)
                : body.specifications
        };
        try {
            return await (0, rxjs_1.firstValueFrom)(this.productClient.send("create-product", itemDto));
        }
        catch (err) {
            console.error("Error sending to microservice:", err);
            throw err;
        }
    }
    async updateProduct(id, file, body) {
        const itemDto = {
            id,
            name: body.name,
            price: Number(body.price),
            description: body.description,
            imgUrl: file?.path ? file.path.replace(/\\/g, "/") : undefined,
            category: body.category,
            specifications: typeof body.specifications === "string"
                ? JSON.parse(body.specifications)
                : body.specifications
        };
        try {
            return await (0, rxjs_1.firstValueFrom)(this.productClient.send("update-product", itemDto));
        }
        catch (err) {
            console.error("Error sending to microservice:", err);
            throw err;
        }
    }
    async getProducts() {
        try {
            return await (0, rxjs_1.firstValueFrom)(this.productClient.send("get-products", {}));
        }
        catch (e) {
            console.log("Err Get Products: ", e);
            throw e;
        }
    }
    async getTotalProduct() {
        return await (0, rxjs_1.firstValueFrom)(this.productClient.send("get-total-product", {}));
    }
    async getProductDetail(body) {
        try {
            return await (0, rxjs_1.firstValueFrom)(this.productClient.send("product", body.id));
        }
        catch (e) {
            console.log("Err Get Products: ", e);
            throw e;
        }
    }
    async createCart(body) {
        const cart = {
            userId: body.userId,
            productId: body.productId,
            quantity: Number(body.quantity),
        };
        try {
            return await (0, rxjs_1.firstValueFrom)(this.productClient.send("create-cart", cart));
        }
        catch (e) {
            console.log("Err Get Products: ", e);
            throw e;
        }
    }
    async getUserCart(body) {
        try {
            return await (0, rxjs_1.firstValueFrom)(this.productClient.send("get-user-cart", body.userId));
        }
        catch (e) {
            console.log("Err Get Cart: ", e);
            throw e;
        }
    }
    async updateCartQuantity(body) {
        const data = {
            cartId: body.cartId,
            quantity: Number(body.quantity)
        };
        try {
            return await (0, rxjs_1.firstValueFrom)(this.productClient.send("update-cart-quantity", data));
        }
        catch (e) {
            console.log("Err Get Cart: ", e);
            throw e;
        }
    }
    async removeProductFromCart(body) {
        try {
            return await (0, rxjs_1.firstValueFrom)(this.productClient.send("remove-cart-product", body.cartId));
        }
        catch (e) {
            console.log("Err Get Cart: ", e);
            throw e;
        }
    }
    async checkoutCart(body) {
        return await (0, rxjs_1.firstValueFrom)(this.productClient.send("checkout-cart", body.userId));
    }
    async getUserCheckouts(userId) {
        try {
            return await (0, rxjs_1.firstValueFrom)(this.productClient.send("get-user-checkouts", userId));
        }
        catch (e) {
            console.error("Error fetching user checkouts:", e);
            throw e;
        }
    }
    async getCheckoutDetail(checkoutId) {
        try {
            return await (0, rxjs_1.firstValueFrom)(this.productClient.send("get-checkout-detail", checkoutId));
        }
        catch (e) {
            console.error("Error fetching checkout detail:", e);
            throw e;
        }
    }
    async getTotalRevenue() {
        try {
            return await (0, rxjs_1.firstValueFrom)(this.productClient.send("get-total-revenue", {}));
        }
        catch (e) {
            console.error("Error fetching revenue:", e);
            throw e;
        }
    }
    async getAllOrders() {
        try {
            return await (0, rxjs_1.firstValueFrom)(this.productClient.send("get-all-order", {}));
        }
        catch (e) {
            console.error("Error fetching all order:", e);
            throw e;
        }
    }
    async getAllPendingOrders() {
        try {
            return await (0, rxjs_1.firstValueFrom)(this.productClient.send("get-pending-order", {}));
        }
        catch (e) {
            console.error("Error fetching pending order :", e);
            throw e;
        }
    }
    async countPendingOrders() {
        try {
            return await (0, rxjs_1.firstValueFrom)(this.productClient.send("count-pending-order", {}));
        }
        catch (e) {
            console.error("Error fetching count pending order detail:", e);
            throw e;
        }
    }
    async updateOrderStatus(body) {
        try {
            return await (0, rxjs_1.firstValueFrom)(this.productClient.send("update-order-status", body));
        }
        catch (e) {
            console.error("Error fetching count pending order detail:", e);
            throw e;
        }
    }
    async deleteProduct(body) {
        try {
            return await (0, rxjs_1.firstValueFrom)(this.productClient.send("delete-product", body.productId));
        }
        catch (e) {
            console.error("Error deleting product:", e);
            throw e;
        }
    }
};
exports.ProductController = ProductController;
__decorate([
    (0, common_1.Get)("test"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ProductController.prototype, "getHello", null);
__decorate([
    (0, common_1.Post)("item"),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)("image", {
        storage: (0, multer_1.diskStorage)({
            destination: "./uploads",
            filename: (req, file, cb) => {
                const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
                cb(null, uniqueSuffix + (0, path_1.extname)(file.originalname));
            },
        }),
    })),
    __param(0, (0, common_1.UploadedFile)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], ProductController.prototype, "createProduct", null);
__decorate([
    (0, common_1.Patch)("item/:id"),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)("image", {
        storage: (0, multer_1.diskStorage)({
            destination: "./uploads",
            filename: (req, file, cb) => {
                const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
                cb(null, uniqueSuffix + (0, path_1.extname)(file.originalname));
            },
        }),
    })),
    __param(0, (0, common_1.Param)("id")),
    __param(1, (0, common_1.UploadedFile)()),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", Promise)
], ProductController.prototype, "updateProduct", null);
__decorate([
    (0, common_1.Get)("item"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ProductController.prototype, "getProducts", null);
__decorate([
    (0, common_1.Get)("item/count"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ProductController.prototype, "getTotalProduct", null);
__decorate([
    (0, common_1.Post)("detail"),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ProductController.prototype, "getProductDetail", null);
__decorate([
    (0, common_1.Post)("cart"),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ProductController.prototype, "createCart", null);
__decorate([
    (0, common_1.Post)("/user/cart-items"),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ProductController.prototype, "getUserCart", null);
__decorate([
    (0, common_1.Patch)("/user/cart-items"),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ProductController.prototype, "updateCartQuantity", null);
__decorate([
    (0, common_1.Delete)("/user/cart-items"),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ProductController.prototype, "removeProductFromCart", null);
__decorate([
    (0, common_1.Post)("checkout"),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ProductController.prototype, "checkoutCart", null);
__decorate([
    (0, common_1.Get)("checkout"),
    __param(0, (0, common_1.Query)("userId")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ProductController.prototype, "getUserCheckouts", null);
__decorate([
    (0, common_1.Get)("/checkout/details"),
    __param(0, (0, common_1.Query)("checkoutId")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ProductController.prototype, "getCheckoutDetail", null);
__decorate([
    (0, common_1.Get)("/revenue"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ProductController.prototype, "getTotalRevenue", null);
__decorate([
    (0, common_1.Get)("/all-order"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ProductController.prototype, "getAllOrders", null);
__decorate([
    (0, common_1.Get)("/pending-order"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ProductController.prototype, "getAllPendingOrders", null);
__decorate([
    (0, common_1.Get)("/pending-order/count"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ProductController.prototype, "countPendingOrders", null);
__decorate([
    (0, common_1.Patch)("/order"),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ProductController.prototype, "updateOrderStatus", null);
__decorate([
    (0, common_1.Delete)("item"),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ProductController.prototype, "deleteProduct", null);
exports.ProductController = ProductController = __decorate([
    (0, common_1.Controller)("api/product"),
    __param(0, (0, common_1.Inject)("PRODUCT-SERVICE")),
    __metadata("design:paramtypes", [microservices_1.ClientProxy])
], ProductController);
//# sourceMappingURL=product.controller.js.map