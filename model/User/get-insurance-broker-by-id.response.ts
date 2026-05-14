export interface GetInsuranceBrokerByIdResponse {
  id?: string;
  name: string;
  insuranceBrokerages: {
    id: string;
    name: string;
    cnpj: string;
  }[];
  sensitiveUserData: {
    birthDate: string;
    cpf: string;
    susep?: string;
    email: string;
    phoneNumber: string;
  };
}
