import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ScrapeJob, ScrapeJobSchema } from './schemas/scrape-job.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: ScrapeJob.name, schema: ScrapeJobSchema },
    ]),
  ],
})
export class ScrapeJobModule {}
