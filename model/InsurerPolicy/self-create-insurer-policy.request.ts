import * as DocumentPicker from 'expo-document-picker';

export interface SelfCreateInsurerPolicyRequest {
  name: string;
  insuranceTypeId: string;
  deadline: string;
  claimPhoneNumber: string;
  attendantPhoneNumber: string;
  botPhoneNumber: string;
  doubtPhoneNumber: string;
  policyFile?: DocumentPicker.DocumentPickerAsset;
}
