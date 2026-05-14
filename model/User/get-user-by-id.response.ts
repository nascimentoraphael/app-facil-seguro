import { Agency } from '../Agency';
import { UserRole } from './user-role.enum';

export interface GetUserByIdResponse {
  id: string;
  name: string;
  email: string;
  cpf: string;
  phone?: string;
  phoneNumber?: string;
  birthDate?: string;
  agency: Agency;
  role: UserRole;
  createdAt: string;
  firstAccessAt: string;
}
