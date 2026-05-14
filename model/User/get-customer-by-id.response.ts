export interface CustomerUserOutputDTO {
  name: string;
  createdAt: string;
  sensitiveUserData: {
    cpf: string;
    email: string;
    birthDate: string;
    phoneNumber: string;
  };
  insuranceBrokerage: {
    id: string;
    name: string;
    cnpj: string;
    image: {
      id: string;
      relativePath: string;
      originalFilename: string;
      contentType: string;
    } | null;
  };
}
