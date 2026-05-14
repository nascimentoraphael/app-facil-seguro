export interface GetBrokersRequest {
  searchTerm?: string;
  active?: boolean;
  brokerId?: string;
  limit: number;
  page: number;
}
