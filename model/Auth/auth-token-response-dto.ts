import { UserRole } from '../User';

export interface AuthTokenDTO {
  id: string;
  name: string;
  agency: string;
  email: string;
  role: UserRole;
}
