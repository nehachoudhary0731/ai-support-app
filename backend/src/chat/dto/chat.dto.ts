export class ChatMessageDto {
  readonly message: string;
  readonly userId?: string;
}

export class ChatResponseDto {
  readonly userMessage: string;
  readonly assistantMessage: string;
  readonly timestamp: Date;
}