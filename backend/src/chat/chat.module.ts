import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ChatController } from './chat.controller';
import { ChatService } from './chat.service';
import { ConversationSchema } from './schemas/conversation.schema';
import { ProductsModule } from '../products/products.module';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: 'Conversation', schema: ConversationSchema }]),
    ProductsModule,
  ],
  controllers: [ChatController],
  providers: [ChatService],
})
export class ChatModule {}