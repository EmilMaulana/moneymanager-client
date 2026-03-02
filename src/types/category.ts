export interface Category {
  id: number;
  name: string;
  type: string;
  icon: string | null;
  color: string | null;
}

export interface CategoryPayload {
  name: string;
  type: string;
  icon?: string;
  color?: string;
}

export interface CategoryResponse {
  data: Category[] | Category;
  message?: string;
}
