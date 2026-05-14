import { PaginationResponse } from '../pagination.response';
import { UserRole } from './user-role.enum';

export interface User {
  id: string;
  name: string;
  email: string;
  cpf: string;
  role: UserRole;
  firstAccessAt: string;
}

export type GetUsersResponse = PaginationResponse<User>;
