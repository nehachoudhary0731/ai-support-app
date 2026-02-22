import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Product } from './schemas/product.schema';

@Injectable()
export class ProductsService {
  constructor(@InjectModel('Product') private productModel: Model<Product>) {}

  async findAll(): Promise<Product[]> {
    return this.productModel.find().exec();
  }

  async create(productData: Partial<Product>): Promise<Product> {
    const newProduct = new this.productModel(productData);
    return newProduct.save();
  }

  async delete(id: string): Promise<Product> {
    return this.productModel.findByIdAndDelete(id).exec();
  }

  async seedProducts() {
    const sampleProducts = [
      {
        name: 'iPhone 15 Pro',
        description: 'Latest Apple smartphone with A17 Pro chip and titanium design',
        price: 999,
        category: 'Electronics',
        inStock: true,
      },
      {
        name: 'Samsung Galaxy S24',
        description: 'Android smartphone with AI features and amazing camera',
        price: 899,
        category: 'Electronics',
        inStock: true,
      },
      {
        name: 'MacBook Air M3',
        description: 'Lightweight laptop with Apple M3 chip, perfect for work',
        price: 1299,
        category: 'Electronics',
        inStock: true,
      },
      {
        name: 'Wireless Headphones',
        description: 'Noise cancelling bluetooth headphones with 30hr battery',
        price: 199,
        category: 'Audio',
        inStock: true,
      },
      {
        name: 'Running Shoes',
        description: 'Comfortable running shoes for men and women',
        price: 89,
        category: 'Clothing',
        inStock: true,
      },
      {
        name: 'The Pragmatic Programmer',
        description: 'Classic book for software developers',
        price: 49,
        category: 'Books',
        inStock: true,
      },
      {
        name: 'Smart Watch',
        description: 'Fitness tracker with heart rate monitor and GPS',
        price: 249,
        category: 'Electronics',
        inStock: true,
      },
      {
        name: 'Backpack',
        description: 'Waterproof laptop backpack with USB charging port',
        price: 59,
        category: 'Accessories',
        inStock: true,
      },
    ];

    await this.productModel.deleteMany({});
    for (const product of sampleProducts) {
      const newProduct = new this.productModel(product);
      await newProduct.save();
    }
  }
}