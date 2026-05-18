import { PaginationResponse } from '../pagination.response';

export interface InsuranceBrokerUser {
  id: string;
  name: string;
  active: boolean;
  sensitiveUserData: {
    cpf?: string;
    susep?: string;
    email?: string;
    phoneNumber?: string;
  };
}

export type GetInsuranceBrokersResponse = PaginationResponse<InsuranceBrokerUser>;
