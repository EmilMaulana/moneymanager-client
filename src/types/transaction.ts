export interface Transaction {
  id: number;
  type: 'income' | 'expense';
  category_id: number;
  category?: {
    id: number;
    name: string;
  };
  account_id: number;
  amount: number;
  description: string;
  date: string;
}

export interface TransactionPayload {
  category_id: number;
  account_id: number;
  type: 'income' | 'expense';
  amount: number;
  description: string;
  date: string;
}

export interface TransactionResponse {
  data: Transaction[] | Transaction;
  message?: string;
}
