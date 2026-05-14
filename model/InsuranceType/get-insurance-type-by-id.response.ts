export interface GetInsuranceTypeByIdResponse {
  id: string;
  name: string;
  siteUri?: string;
  generalConditionsUri?: string;
  claimPhoneNumber?: string;
  attendantPhoneNumber?: string;
  botPhoneNumber?: string;
  doubtPhoneNumber?: string;
  active: boolean;
  createdAt: string;
}
