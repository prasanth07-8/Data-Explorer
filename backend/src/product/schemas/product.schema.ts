import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { Category } from '../../category/schemas/category.schema';

export type ProductDocument = Product & Document;

@Schema({ timestamps: true })
export class Product {
  @Prop({ required: true, unique: true })
  sourceId: string;
  // World of Books unique identifier

  @Prop({ required: true })
  title: string;

  @Prop()
  author: string;

  @Prop({ required: true })
  price: number;

  @Prop({ default: 'GBP' })
  currency: string;

  @Prop()
  imageUrl: string;

  @Prop({ required: true, unique: true })
  sourceUrl: string;

  @Prop({ type: Types.ObjectId, ref: Category.name })
  categoryId: Types.ObjectId;

  @Prop()
  lastScrapedAt: Date;
}

export const ProductSchema = SchemaFactory.createForClass(Product);

/* INDEXES (CRITICAL) */
ProductSchema.index({ sourceId: 1 }, { unique: true });
ProductSchema.index({ sourceUrl: 1 }, { unique: true });
ProductSchema.index({ categoryId: 1 });
