export interface GetInsureByIdResponse {
  id: string;
  name: string;
  cnpj: string;
  image: string;
  siteUri: string;
  generalConditionsUri: string;
  phoneNumber: number;
  active: boolean;
}
