import { Body, Controller, Get, UseInterceptors } from '@nestjs/common';
import { ProductService } from './product.service';
import { MessagePattern, Payload } from '@nestjs/microservices';
import type { ItemDTO } from './dto/ItemDto';
import type { CartDTO } from './dto/CartDto';

@Controller()
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @MessagePattern("product-hello")
  async getHello(test: {message: string}): Promise<string> {
    return this.productService.getHello(test);
  }

  @MessagePattern("create-product")
  async createProduct(itemDTO: ItemDTO) {

    console.log("Item DTO di Product Controller: ", itemDTO)

    return this.productService.createProduct(itemDTO);
  }

  @MessagePattern("update-product")
  async updateProduct(itemDTO: ItemDTO & { id: string }) {

    return this.productService.updateProduct(itemDTO);
  }

  @MessagePattern("get-products")
  getAllProducts () {
    return this.productService.getAllProducts();
  }

  @MessagePattern("get-total-product")
  getTotalProduct(){
    return this.productService.getTotalProduct();
  }

  @MessagePattern("product")
  getProductDetail(id: string) {
    return this.productService.getProductDetails(id)
  }

  @MessagePattern("create-cart")
  createCart(cart: CartDTO) {
    return this.productService.createCart(cart)
  }

  @MessagePattern("get-user-cart")
  getUserCart(userId: string){
    return this.productService.getUserCart(userId);
  }

  @MessagePattern("update-cart-quantity")
  updateCartQuantity(data: {cartId: string, quantity: number}){
    return this.productService.updateCartQuantity(data)
  }

  @MessagePattern("remove-cart-product")
  removeProductFromCart(cartId: string){
    return this.productService.removeProductFromCart(cartId)
  }

  @MessagePattern("checkout-cart")
  async checkoutCart(userId: string) {
    return this.productService.checkoutCart(userId);
  }

  @MessagePattern("get-user-checkouts")
  getUserCheckouts(userId: string){
    return this.productService.getUserCheckouts(userId);
  }
  
  @MessagePattern("get-checkout-detail")
  getCheckoutDetail(userId: string){
    return this.productService.getCheckoutDetail(userId);
  }

  @MessagePattern("get-total-revenue")
  getTotalRevenue(){
    return this.productService.getTotalRevenue();
  }

  @MessagePattern("get-all-order")
  getAllOrders(){
    return this.productService.getAllOrders();
  }

  @MessagePattern("get-pending-order")
  getAllPendingOrders(){
    return this.productService.getAllPendingOrders();
  }

  @MessagePattern("count-pending-order")
  countPendingOrders(){
    return this.productService.countPendingOrders();
  }

  @MessagePattern("update-order-status")
  updateOrderStatus(data: {orderId: string, status: string}){
    return this.productService.updateOrderStatus(data);
  }

  @MessagePattern("delete-product")
  deleteProduct(productId: string){
    return this.productService.deleteProduct(productId);
  }

}