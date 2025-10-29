import { Body, Controller, Get, UseInterceptors } from '@nestjs/common';
import { ProductService } from './product.service';
import { MessagePattern, Payload } from '@nestjs/microservices';
import type { ItemDTO } from './dto/ItemDto';

@Controller()
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @MessagePattern("product-hello")
  async getHello(test: {message: string}): Promise<string> {
    return this.productService.getHello(test);
  }

  @MessagePattern("create-product")
  async createItem(itemDTO: ItemDTO) {

    console.log("Item DTO di Product Controller: ", itemDTO)

    return this.productService.createItem(itemDTO);
  }

}