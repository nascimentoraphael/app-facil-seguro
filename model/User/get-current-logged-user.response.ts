import { UserRole } from './user-role.enum';

export interface GetCurrentLoggedUserResponse {
  id: string;
  name: string;
  sensitiveUserData: {
    cpf: string;
    email: string;
    birthDate: string;
    phoneNumber: string;
  };
}
