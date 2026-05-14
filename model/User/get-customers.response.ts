import { PaginationResponse } from '../pagination.response';

export interface CustomerUser {
  id: string;
  name: string;
  insurerName?: string;
  enabled?: boolean;
}

export type GetCustomersResponse = PaginationResponse<CustomerUser>;
