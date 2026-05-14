export interface RequestStatus {
  message?: string;
  status: 'idle' | 'pending' | 'succeeded' | 'failed';
}
