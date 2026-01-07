import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { NavigationModule } from './navigation/navigation.module';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CategoryModule } from './category/category.module';
import { ProductModule } from './product/product.module';
import { ProductDetailModule } from './product-detail/product-detail.module';
import { ReviewModule } from './review/review.module';
import { ScrapeJobModule } from './scrape-job/scrape-job.module';
import { ViewHistoryModule } from './view-history/view-history.module';


@Module({
  imports: [
    MongooseModule.forRoot('mongodb://localhost:27017/product_explorer'),
    NavigationModule,
    CategoryModule,
    ProductModule,
    ProductDetailModule,
    ReviewModule,
    ScrapeJobModule,
    ViewHistoryModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
