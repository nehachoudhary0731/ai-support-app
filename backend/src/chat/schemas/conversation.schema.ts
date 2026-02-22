import { Schema, Document } from 'mongoose';

export interface Conversation extends Document {
  userMessage: string;
  assistantMessage: string;
  timestamp: Date;
  retrievedContext?: string[];
}

export const ConversationSchema = new Schema({
  userMessage: { type: String, required: true },
  assistantMessage: { type: String, required: true },
  timestamp: { type: Date, default: Date.now },
  retrievedContext: [{ type: String }],
});