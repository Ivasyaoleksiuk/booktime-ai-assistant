export interface Service {
  id: string;
  name: string;
  category: string;
  rating?: number;
  address: string;
  priceRange?: string;
  description: string;
  imageUrl?: string;
}

export type ActionType = 'search' | 'book' | 'chat';

export interface AIResponse {
  action: ActionType;
  message: string;
  params?: {
    query?: string;
    services?: Service[];
    bookingDetails?: {
      serviceId: string;
      serviceName: string;
      dateTime?: string;
    };
  };
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  data?: AIResponse;
}
