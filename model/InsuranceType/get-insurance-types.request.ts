export interface GetInsuranceTypesRequest {
  search?: string;
  active?: boolean;
  page: number;
  limit: number;
}
