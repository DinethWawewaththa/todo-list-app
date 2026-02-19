export interface Reflection {
  id?: number;
  content: string;
  date: Date | string;
  mood?: string;
  tags?: string[];
  createdAt?: Date | string;
}
