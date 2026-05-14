export interface CreateCustomerRequest {
  name: string;
  insuranceBrokerageId?: string;
  sensitiveUserData: {
    cpf: string;
    email: string;
    birthDate: string;
    phoneNumber: string;
  };
}

export interface SelfRegisterCustomerRequest {
  name: string;
  password: string;
  sensitiveUserData: {
    cpf: string;
    email: string;
    birthDate: string;
    phoneNumber: string;
  };
}
