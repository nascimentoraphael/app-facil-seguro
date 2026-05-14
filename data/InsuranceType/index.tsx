import {
  CreateInsuranceTypeRequest,
  GetInsuranceTypeByIdResponse,
  GetInsuranceTypesRequest,
  GetInsuranceTypesResponse,
} from '@/model/InsuranceType';
import { RequestStatus } from '@/model';
import { api } from '@/service';
import { useRouter } from 'expo-router';
import { createContext, ReactNode, useContext, useState } from 'react';

interface InsuranceTypeContextProps {
  getInsuranceTypes: (params: GetInsuranceTypesRequest) => Promise<GetInsuranceTypesResponse>;
  getInsuranceTypeById: (id: string) => Promise<void>;
  insuranceTypeById: GetInsuranceTypeByIdResponse | null;
  getInsuranceTypeByIdRequestStatus: RequestStatus;
  createInsuranceType: (data: CreateInsuranceTypeRequest) => Promise<void>;
  createInsuranceTypeRequestStatus: RequestStatus;
  updateInsuranceType: (id: string, data: CreateInsuranceTypeRequest) => Promise<void>;
  updateInsuranceTypeRequestStatus: RequestStatus;
  deleteInsuranceType: (id: string) => Promise<void>;
  toggleInsuranceType: (id: string) => Promise<void>;
}

const InsuranceTypeContext = createContext<InsuranceTypeContextProps>(
  {} as InsuranceTypeContextProps,
);

export const useInsuranceType = () => useContext(InsuranceTypeContext);

export const InsuranceTypeProvider = ({ children }: { children: ReactNode }) => {
  const router = useRouter();

  const [insuranceTypeById, setInsuranceTypeById] =
    useState<GetInsuranceTypeByIdResponse | null>(null);
  const [getInsuranceTypeByIdRequestStatus, setGetInsuranceTypeByIdRequestStatus] =
    useState<RequestStatus>({ status: 'idle' });
  const [createInsuranceTypeRequestStatus, setCreateInsuranceTypeRequestStatus] =
    useState<RequestStatus>({ status: 'idle' });
  const [updateInsuranceTypeRequestStatus, setUpdateInsuranceTypeRequestStatus] =
    useState<RequestStatus>({ status: 'idle' });

  const getInsuranceTypes = async (params: GetInsuranceTypesRequest) => {
    const { data } = await api.get<GetInsuranceTypesResponse>('/insurance-types', { params });
    return data;
  };

  const getInsuranceTypeById = async (id: string) => {
    setGetInsuranceTypeByIdRequestStatus({ status: 'pending' });
    try {
      const { data } = await api.get<GetInsuranceTypeByIdResponse>(`/insurance-types/${id}`);
      setInsuranceTypeById(data);
      setGetInsuranceTypeByIdRequestStatus({ status: 'succeeded' });
    } catch (error) {
      console.error(error);
      setGetInsuranceTypeByIdRequestStatus({ status: 'failed' });
    }
  };

  const createInsuranceType = async (data: CreateInsuranceTypeRequest) => {
    console.log('[createInsuranceType] payload:', JSON.stringify(data));
    setCreateInsuranceTypeRequestStatus({ status: 'pending' });
    try {
      const response = await api.post('/insurance-types', data);
      console.log('[createInsuranceType] success:', response.status, JSON.stringify(response.data));
      setCreateInsuranceTypeRequestStatus({ status: 'succeeded' });
      router.back();
    } catch (error: any) {
      console.error('[createInsuranceType] status:', error?.response?.status);
      console.error('[createInsuranceType] data:', JSON.stringify(error?.response?.data));
      console.error('[createInsuranceType] payload sent:', JSON.stringify(error?.config?.data));
      setCreateInsuranceTypeRequestStatus({ status: 'failed' });
    }
  };

  const updateInsuranceType = async (id: string, data: CreateInsuranceTypeRequest) => {
    setUpdateInsuranceTypeRequestStatus({ status: 'pending' });
    try {
      await api.put(`/insurance-types/${id}`, data);
      setUpdateInsuranceTypeRequestStatus({ status: 'succeeded' });
      router.back();
    } catch (error) {
      console.error(error);
      setUpdateInsuranceTypeRequestStatus({ status: 'failed' });
    }
  };

  const deleteInsuranceType = async (id: string) => {
    try {
      await api.delete(`/insurance-types/${id}`);
      router.back();
    } catch (error) {
      console.error(error);
    }
  };

  const toggleInsuranceType = async (id: string) => {
    try {
      await api.patch(`/insurance-types/${id}`);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <InsuranceTypeContext.Provider
      value={{
        getInsuranceTypes,
        getInsuranceTypeById,
        insuranceTypeById,
        getInsuranceTypeByIdRequestStatus,
        createInsuranceType,
        createInsuranceTypeRequestStatus,
        updateInsuranceType,
        updateInsuranceTypeRequestStatus,
        deleteInsuranceType,
        toggleInsuranceType,
      }}
    >
      {children}
    </InsuranceTypeContext.Provider>
  );
};
