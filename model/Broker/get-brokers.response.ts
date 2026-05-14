import { PaginationResponse } from '../pagination.response';

export interface ImageFile {
  id: string;
  relativePath: string;
  originalFilename: string;
  contentType: string;
}

export interface Broker {
  id: string;
  name: string;
  cnpj: string;
  susep: string;
  image?: ImageFile;
}

export type GetBrokersResponse = PaginationResponse<Broker>;
