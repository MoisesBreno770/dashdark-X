export type TaskType = 'Development' | 'Marketing' | 'Design' | null;

export interface Author {
  id: string;
  name: string;
  photoUrl: string;
}

export interface Comment {
  id: string;
  authorId: string;
  text: string;
  date: string;
}

export interface FileAttachment {
  id: string;   
  name: string;
  url: string;
  type?: string;
  size?: number;
}

export interface ChecklistItem { 
  id: string;
  text: string;
  done: boolean;
}

export interface KanbanCard {
  id: string;
  title: string;
  description: string;
  type: TaskType;
  checklist: ChecklistItem[];
  authors: Author[];
  comments: Comment[];
  files: FileAttachment[];
  taskType?: TaskType;
}

export interface Column {
  id: string;
  title: string;
  cards: KanbanCard[];
}

export interface CardData {
  id: string;
  title: string;
  description?: string;
  comments?: Comment[];
  authors?: Author[];
  files?: FileAttachment[];
  checklist?: ChecklistItem[];
  taskType?: TaskType;
}

export interface ColumnType {
  id: string;
  title: string;
  cards: CardData[];
}
