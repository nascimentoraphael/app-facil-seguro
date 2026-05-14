export interface GetCustomersRequest {
  search?: string;
  enabled?: boolean;
  insuranceBrokerageId?: string;
  page?: number;
  limit?: number;
}
