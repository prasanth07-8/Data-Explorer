import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type ViewHistoryDocument = ViewHistory & Document;

@Schema({ timestamps: true })
export class ViewHistory {
  @Prop()
  userId?: string;

  @Prop({ required: true })
  sessionId: string;

  @Prop({ type: Object, required: true })
  pathJson: Record<string, any>;
}

export const ViewHistorySchema =
  SchemaFactory.createForClass(ViewHistory);

/* INDEX */
ViewHistorySchema.index({ sessionId: 1 });
