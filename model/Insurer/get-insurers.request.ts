export interface GetInsurersRequest {
  search?: string;
  insuranceBrokerageId?: string;
  active?: boolean;
  limit: number;
  page: number;
}
