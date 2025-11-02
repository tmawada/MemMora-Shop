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
exports.ProductController = void 0;
const common_1 = require("@nestjs/common");
const product_service_1 = require("./product.service");
const microservices_1 = require("@nestjs/microservices");
let ProductController = class ProductController {
    productService;
    constructor(productService) {
        this.productService = productService;
    }
    async getHello(test) {
        return this.productService.getHello(test);
    }
    async createProduct(itemDTO) {
        console.log("Item DTO di Product Controller: ", itemDTO);
        return this.productService.createProduct(itemDTO);
    }
    async updateProduct(itemDTO) {
        return this.productService.updateProduct(itemDTO);
    }
    getAllProducts() {
        return this.productService.getAllProducts();
    }
    getTotalProduct() {
        return this.productService.getTotalProduct();
    }
    getProductDetail(id) {
        return this.productService.getProductDetails(id);
    }
    createCart(cart) {
        return this.productService.createCart(cart);
    }
    getUserCart(userId) {
        return this.productService.getUserCart(userId);
    }
    updateCartQuantity(data) {
        return this.productService.updateCartQuantity(data);
    }
    removeProductFromCart(cartId) {
        return this.productService.removeProductFromCart(cartId);
    }
    async checkoutCart(userId) {
        return this.productService.checkoutCart(userId);
    }
    getUserCheckouts(userId) {
        return this.productService.getUserCheckouts(userId);
    }
    getCheckoutDetail(userId) {
        return this.productService.getCheckoutDetail(userId);
    }
    getTotalRevenue() {
        return this.productService.getTotalRevenue();
    }
    getAllOrders() {
        return this.productService.getAllOrders();
    }
    getAllPendingOrders() {
        return this.productService.getAllPendingOrders();
    }
    countPendingOrders() {
        return this.productService.countPendingOrders();
    }
    updateOrderStatus(data) {
        return this.productService.updateOrderStatus(data);
    }
    deleteProduct(productId) {
        return this.productService.deleteProduct(productId);
    }
};
exports.ProductController = ProductController;
__decorate([
    (0, microservices_1.MessagePattern)("product-hello"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ProductController.prototype, "getHello", null);
__decorate([
    (0, microservices_1.MessagePattern)("create-product"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ProductController.prototype, "createProduct", null);
__decorate([
    (0, microservices_1.MessagePattern)("update-product"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ProductController.prototype, "updateProduct", null);
__decorate([
    (0, microservices_1.MessagePattern)("get-products"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ProductController.prototype, "getAllProducts", null);
__decorate([
    (0, microservices_1.MessagePattern)("get-total-product"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ProductController.prototype, "getTotalProduct", null);
__decorate([
    (0, microservices_1.MessagePattern)("product"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ProductController.prototype, "getProductDetail", null);
__decorate([
    (0, microservices_1.MessagePattern)("create-cart"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ProductController.prototype, "createCart", null);
__decorate([
    (0, microservices_1.MessagePattern)("get-user-cart"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ProductController.prototype, "getUserCart", null);
__decorate([
    (0, microservices_1.MessagePattern)("update-cart-quantity"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ProductController.prototype, "updateCartQuantity", null);
__decorate([
    (0, microservices_1.MessagePattern)("remove-cart-product"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ProductController.prototype, "removeProductFromCart", null);
__decorate([
    (0, microservices_1.MessagePattern)("checkout-cart"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ProductController.prototype, "checkoutCart", null);
__decorate([
    (0, microservices_1.MessagePattern)("get-user-checkouts"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ProductController.prototype, "getUserCheckouts", null);
__decorate([
    (0, microservices_1.MessagePattern)("get-checkout-detail"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ProductController.prototype, "getCheckoutDetail", null);
__decorate([
    (0, microservices_1.MessagePattern)("get-total-revenue"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ProductController.prototype, "getTotalRevenue", null);
__decorate([
    (0, microservices_1.MessagePattern)("get-all-order"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ProductController.prototype, "getAllOrders", null);
__decorate([
    (0, microservices_1.MessagePattern)("get-pending-order"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ProductController.prototype, "getAllPendingOrders", null);
__decorate([
    (0, microservices_1.MessagePattern)("count-pending-order"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ProductController.prototype, "countPendingOrders", null);
__decorate([
    (0, microservices_1.MessagePattern)("update-order-status"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ProductController.prototype, "updateOrderStatus", null);
__decorate([
    (0, microservices_1.MessagePattern)("delete-product"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ProductController.prototype, "deleteProduct", null);
exports.ProductController = ProductController = __decorate([
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [product_service_1.ProductService])
], ProductController);
//# sourceMappingURL=product.controller.js.map