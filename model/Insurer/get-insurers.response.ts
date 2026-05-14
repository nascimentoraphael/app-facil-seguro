import { PaginationResponse } from '../pagination.response';
import { ImageFile } from '../Broker/get-brokers.response';

export interface Insurer {
  id: string;
  name: string;
  cnpj: string;
  siteUri: string;
  generalConditionsUri: string;
  phoneNumber: string;
  image?: ImageFile;
  active: boolean;
  createdAt: string;
}

export type GetInsurersResponse = PaginationResponse<Insurer>;
