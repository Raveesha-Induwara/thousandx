import { Module } from '@nestjs/common';
import { PaymentController } from './payment.controller';
import { PaymentService } from './payment.service';
import { DbModule } from '../db-module/db.module';

@Module({
  imports: [DbModule],
  controllers: [PaymentController],
  providers: [PaymentService]
})
export class PaymentModule {}