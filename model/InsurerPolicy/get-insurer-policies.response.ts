import { PaginationResponse } from '../pagination.response';

export interface InsurerPolicy {
  id: string;
  name: string;
  insuranceType?: { id: string; name: string };
  deadline?: string;
}

export type GetInsurerPoliciesResponse = PaginationResponse<InsurerPolicy>;
