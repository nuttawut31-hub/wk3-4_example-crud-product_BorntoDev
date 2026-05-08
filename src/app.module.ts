import { Module } from '@nestjs/common';
import { ProductModule } from './product/product.module';
import { CategoryModule } from './category/category.module';
import { TaskModule } from './task/task.module';

@Module({
  imports: [ProductModule, CategoryModule, TaskModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
