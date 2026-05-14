export interface CreateInsuranceTypeRequest {
  name: string;
  siteUri?: string;
  generalConditionsUri?: string;
  claimPhoneNumber?: string;
  attendantPhoneNumber?: string;
  botPhoneNumber?: string;
  doubtPhoneNumber?: string;
}
