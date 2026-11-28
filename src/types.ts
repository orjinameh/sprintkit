export type ItemStatus = 'new' | 'in-progress' | 'done';

export interface Item {
  id: string;
  title: string;
  notes: string;
  status: ItemStatus;
  priority: 'low' | 'medium' | 'high';
  createdAt: string;
  updatedAt: string;
}

export interface AssistantMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

export type View = 'dashboard' | 'items' | 'clarity' | 'assistant';
