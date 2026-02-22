import { Schema, Document } from 'mongoose';

export interface Product extends Document {
  name: string;
  description: string;
  price: number;
  category: string;
  inStock: boolean;
}

export const ProductSchema = new Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  category: { type: String, required: true },
  inStock: { type: Boolean, default: true },
});