export interface Account {
  id: number;
  name: string;
  type: string;
  balance: number | string;
  created_at?: string;
  updated_at?: string;
}

export interface AccountPayload {
  name: string;
  type: string;
  balance: number;
}

export interface AccountResponse {
  data: Account[] | Account;
  message?: string;
}
