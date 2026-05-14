import { ImagePickerAsset } from 'expo-image-picker';

export interface CreateInsurerRequest {
  name: string;
  cnpj: string;
  siteUri: string;
  generalConditionsUri?: string;
  phoneNumber: string;
  insuranceBrokerageId: string;
  image?: ImagePickerAsset;
  active?: boolean;
}
