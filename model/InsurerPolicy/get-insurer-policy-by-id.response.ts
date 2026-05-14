export interface PolicyAttachedFile {
  id: string;
  relativePath: string;
  originalFilename: string;
  contentType: string;
}

export interface PolicyInsuranceType {
  id: string;
  name: string;
  active?: boolean;
}

export interface PolicyInsurer {
  id: string;
  name: string;
  cnpj?: string;
  siteUri?: string;
  generalConditionsUri?: string;
  phoneNumber?: string;
  active?: boolean;
  image?: PolicyAttachedFile;
}

export interface GetInsurerPolicyByIdResponse {
  id: string;
  name: string;
  insuranceType?: PolicyInsuranceType;
  deadline: string;
  claimPhoneNumber?: string;
  attendantPhoneNumber?: string;
  botPhoneNumber?: string;
  doubtPhoneNumber?: string;
  insurer?: PolicyInsurer;
  files?: PolicyAttachedFile[];
}
