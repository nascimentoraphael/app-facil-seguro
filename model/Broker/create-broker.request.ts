import { Address } from '../Address';

export interface CreateBrokerRequest {
  name: string;
  image: string;
  cnpj: string;
  susep: string;
  phoneNumber: string;
  responsibleName: string;
  address: Address;
  active: boolean;
}
