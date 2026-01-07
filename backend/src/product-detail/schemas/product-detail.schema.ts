import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { Product } from '../../product/schemas/product.schema';

export type ProductDetailDocument = ProductDetail & Document;

@Schema({ timestamps: true })
export class ProductDetail {
  @Prop({ type: Types.ObjectId, ref: Product.name, required: true, unique: true })
  productId: Types.ObjectId;

  @Prop()
  description: string;

  @Prop({ type: Object })
  specs: Record<string, any>;

  @Prop()
  ratingsAvg: number;

  @Prop()
  reviewsCount: number;

  @Prop()
  lastScrapedAt: Date;
}

export const ProductDetailSchema =
  SchemaFactory.createForClass(ProductDetail);

/* INDEX */
ProductDetailSchema.index({ productId: 1 }, { unique: true });
