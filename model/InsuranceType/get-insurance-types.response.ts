import { PaginationResponse } from '../pagination.response';

export interface InsuranceType {
  id: string;
  name: string;
  active: boolean;
}

export type GetInsuranceTypesResponse = PaginationResponse<InsuranceType>;
