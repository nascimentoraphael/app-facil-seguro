export interface CreateInsuranceBrokerRequest {
  name: string;
  insuranceBrokerageIds: string[];
  sensitiveUserData: {
    birthDate: string;
    cpf: string;
    email: string;
    phoneNumber: string;
    susep?: string;
  };
}
