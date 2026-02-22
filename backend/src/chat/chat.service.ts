import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Conversation } from './schemas/conversation.schema';
import { ChatMessageDto, ChatResponseDto } from './dto/chat.dto';
import { ProductsService } from '../products/products.service';
import OpenAI from 'openai';

@Injectable()
export class ChatService {
  private openai: OpenAI;

  constructor(
    @InjectModel('Conversation') private conversationModel: Model<Conversation>,
    private productsService: ProductsService,
  ) {
    this.openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY || 'your-api-key-here',
    });
  }

  async processMessage(chatMessageDto: ChatMessageDto): Promise<ChatResponseDto> {
    try {
      const userMessage = chatMessageDto.message;
      const relevantProducts = await this.searchRelevantProducts(userMessage);
      const context = this.createContextFromProducts(relevantProducts);
      const assistantMessage = await this.generateAIResponse(userMessage, context);

      const conversation = new this.conversationModel({
        userMessage,
        assistantMessage,
        retrievedContext: relevantProducts.map(p => p.name),
      });
      await conversation.save();

      return {
        userMessage,
        assistantMessage,
        timestamp: new Date(),
      };
    } catch (error) {
      console.error('Error processing message:', error);
      return {
        userMessage: chatMessageDto.message,
        assistantMessage: 'Sorry, I encountered an error. Please try again.',
        timestamp: new Date(),
      };
    }
  }

  private async searchRelevantProducts(query: string) {
    const allProducts = await this.productsService.findAll();
    const keywords = query.toLowerCase().split(' ');
    
    return allProducts
      .map(product => {
        const relevance = keywords.filter(keyword => 
          product.name.toLowerCase().includes(keyword) || 
          product.description.toLowerCase().includes(keyword)
        ).length;
        return { ...product.toObject(), relevance };
      })
      .filter(product => product.relevance > 0)
      .sort((a, b) => b.relevance - a.relevance)
      .slice(0, 3);
  }

  private createContextFromProducts(products: any[]) {
    if (products.length === 0) return '';
    
    return products.map(p => 
      `Product: ${p.name}\nPrice: $${p.price}\nDescription: ${p.description}\nCategory: ${p.category}`
    ).join('\n\n');
  }

  private async generateAIResponse(userMessage: string, context: string): Promise<string> {
    try {
      const prompt = `You are a helpful customer support assistant for an e-commerce store. Use the following product information to answer the user's question. If the answer is not in the context, say that you don't have that information.

Available Products Information:
${context || 'No specific products found.'}

User Question: ${userMessage}

Assistant Response:`;

      const completion = await this.openai.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [
          { role: 'system', content: 'You are a helpful customer support assistant.' },
          { role: 'user', content: prompt }
        ],
        max_tokens: 150,
        temperature: 0.7,
      });

      return completion.choices[0]?.message?.content || 'I could not generate a response.';
    } catch (error) {
      console.error('OpenAI API error:', error);
      return "I'm having trouble connecting to my knowledge base. Please try again later.";
    }
  }

  async getAllConversations() {
    return this.conversationModel.find().sort({ timestamp: -1 }).exec();
  }
}