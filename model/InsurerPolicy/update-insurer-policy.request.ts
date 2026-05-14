import * as DocumentPicker from 'expo-document-picker';

export interface UpdateInsurerPolicyRequest {
  name: string;
  insuranceTypeId: string;
  deadline: string;
  claimPhoneNumber: string;
  attendantPhoneNumber: string;
  botPhoneNumber: string;
  doubtPhoneNumber: string;
  insurerId: string;
  policyFile?: DocumentPicker.DocumentPickerAsset;
}
