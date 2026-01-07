import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type ScrapeJobDocument = ScrapeJob & Document;

export enum ScrapeTargetType {
  NAVIGATION = 'navigation',
  CATEGORY = 'category',
  PRODUCT = 'product',
}

export enum ScrapeJobStatus {
  PENDING = 'pending',
  RUNNING = 'running',
  COMPLETED = 'completed',
  FAILED = 'failed',
}

@Schema({ timestamps: true })
export class ScrapeJob {
  @Prop({ required: true })
  targetUrl: string;

  @Prop({ required: true, enum: ScrapeTargetType })
  targetType: ScrapeTargetType;

  @Prop({ enum: ScrapeJobStatus, default: ScrapeJobStatus.PENDING })
  status: ScrapeJobStatus;

  @Prop()
  errorLog: string;

  @Prop()
  startedAt: Date;

  @Prop()
  finishedAt: Date;
}

export const ScrapeJobSchema = SchemaFactory.createForClass(ScrapeJob);

/* INDEX */
ScrapeJobSchema.index({ targetUrl: 1, targetType: 1 });
