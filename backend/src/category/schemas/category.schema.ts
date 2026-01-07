import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { Navigation } from '../../navigation/schemas/navigation.schema';

export type CategoryDocument = Category & Document;

@Schema({ timestamps: true })
export class Category {
  @Prop({ required: true })
  title: string;

  @Prop({ required: true })
  slug: string;

  @Prop({ type: Types.ObjectId, ref: Navigation.name, required: true })
  navigationId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Category', default: null })
  parentId: Types.ObjectId | null;

  @Prop({ default: 0 })
  productCount: number;

  @Prop()
  lastScrapedAt: Date;
}

export const CategorySchema = SchemaFactory.createForClass(Category);

/* INDEXES (IMPORTANT FOR PERFORMANCE) */
CategorySchema.index({ slug: 1, navigationId: 1 });
CategorySchema.index({ parentId: 1 });
