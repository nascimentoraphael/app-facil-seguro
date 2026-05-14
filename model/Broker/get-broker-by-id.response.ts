import { Address } from '../Address';
import { ImageFile } from './get-brokers.response';

export interface GetBrokerByIdResponse {
  id: string;
  name: string;
  cnpj: string;
  image?: ImageFile;
  susep: string;
  phoneNumber: number;
  responsibleName: number;
  address: Address;
  active: boolean;
}
