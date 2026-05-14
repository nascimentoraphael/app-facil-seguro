import { UserRole } from './user-role.enum';

export interface GetUsersRequest {
  searchTerm?: string;
  agencyId?: string;
  role?: UserRole;
  limit?: number;
  page?: number;
}
