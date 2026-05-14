import * as DocumentPicker from 'expo-document-picker';

export interface CreateInsurerPolicyRequest {
  name: string;
  insuranceTypeId: string;
  deadline: string;
  claimPhoneNumber: string;
  attendantPhoneNumber: string;
  botPhoneNumber: string;
  doubtPhoneNumber: string;
  userId: string;
  insurerId: string;
  policyFile?: DocumentPicker.DocumentPickerAsset;
}
