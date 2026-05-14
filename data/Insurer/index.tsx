import { RequestStatus } from '@/model';
import {
  CreateInsurerRequest,
  GetInsureByIdResponse,
  GetInsurersRequest,
  GetInsurersResponse,
} from '@/model/Insurer';
import { api } from '@/service';
import { useRouter } from 'expo-router';
import { createContext, ReactNode, useContext, useState } from 'react';

interface InsurerProviderProps {
  children: ReactNode;
}

interface InsurerContextProps {
  getInsurers: (params: GetInsurersRequest) => Promise<GetInsurersResponse>;
  getInsurersRequestStatus: RequestStatus;
  getInsurerById: (id: string) => Promise<void>;
  getInsurerByIdRequestStatus: RequestStatus;
  insurerById: GetInsureByIdResponse | null;
  createInsurer: (data: CreateInsurerRequest) => Promise<void>;
  createInsurerRequestStatus: RequestStatus;
  updateInsurer: (id: string, data: Partial<CreateInsurerRequest>) => Promise<void>;
  updateInsurerRequestStatus: RequestStatus;
  deleteInsurer: (id: string) => Promise<void>;
  deleteInsurerRequestStatus: RequestStatus;
}

const InsurerContext = createContext<InsurerContextProps>(
  {} as InsurerContextProps,
);

export const useInsurer = () => {
  return useContext(InsurerContext);
};

export const InsurerProvider = ({ children }: InsurerProviderProps) => {
  const router = useRouter();

  const [getInsurersRequestStatus, setGetInsurersRequestStatus] =
    useState<RequestStatus>({ status: 'idle' });

  const [getInsurerByIdRequestStatus, setGetInsurerByIdRequestStatus] =
    useState<RequestStatus>({ status: 'idle' });
  const [insurerById, setInsurerById] = useState<GetInsureByIdResponse | null>(null);

  const [createInsurerRequestStatus, setCreateInsurerRequestStatus] =
    useState<RequestStatus>({ status: 'idle' });

  const [updateInsurerRequestStatus, setUpdateInsurerRequestStatus] =
    useState<RequestStatus>({ status: 'idle' });

  const [deleteInsurerRequestStatus, setDeleteInsurerRequestStatus] =
    useState<RequestStatus>({ status: 'idle' });

  const getInsurers = async (params: GetInsurersRequest) => {
    setGetInsurersRequestStatus({ status: 'pending' });
    try {
      const { data } = await api.get<GetInsurersResponse>('/insurers', {
        params,
      });
      setGetInsurersRequestStatus({ status: 'succeeded' });
      return data;
    } catch (error) {
      setGetInsurersRequestStatus({ status: 'failed' });
      throw error;
    }
  };

  const getInsurerById = async (id: string) => {
    setGetInsurerByIdRequestStatus({ status: 'pending' });
    try {
      const { data } = await api.get<GetInsureByIdResponse>(`/insurers/${id}`);
      setInsurerById(data);
      setGetInsurerByIdRequestStatus({ status: 'succeeded' });
    } catch (error) {
      setGetInsurerByIdRequestStatus({ status: 'failed' });
      throw error;
    }
  };

  const updateInsurer = async (id: string, data: Partial<CreateInsurerRequest>) => {
    setUpdateInsurerRequestStatus({ status: 'pending' });
    try {
      const formData = new FormData();
      if (data.name) formData.append('name', data.name);
      if (data.cnpj) formData.append('cnpj', data.cnpj);
      if (data.siteUri) formData.append('siteUri', data.siteUri);
      if (data.generalConditionsUri) formData.append('generalConditionsUri', data.generalConditionsUri);
      if (data.phoneNumber) formData.append('phoneNumber', data.phoneNumber);
      if (data.active !== undefined) formData.append('active', String(data.active));
      if (data.image) {
        formData.append('multipartFile', {
          uri: data.image.uri,
          name: data.image.fileName ?? 'image.jpg',
          type: data.image.mimeType ?? 'image/jpeg',
        } as any);
      }

      await api.patch(`/insurers/${id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      setUpdateInsurerRequestStatus({ status: 'succeeded' });
      router.back();
    } catch (error) {
      console.error(error);
      setUpdateInsurerRequestStatus({ status: 'failed' });
    }
  };

  const deleteInsurer = async (id: string) => {
    setDeleteInsurerRequestStatus({ status: 'pending' });
    try {
      await api.delete(`/insurers/${id}`);
      setDeleteInsurerRequestStatus({ status: 'succeeded' });
      router.back();
    } catch (error) {
      setDeleteInsurerRequestStatus({ status: 'failed' });
    }
  };

  const createInsurer = async (data: CreateInsurerRequest) => {
    setCreateInsurerRequestStatus({ status: 'pending' });
    try {
      const formData = new FormData();
      formData.append('name', data.name);
      formData.append('cnpj', data.cnpj);
      formData.append('siteUri', data.siteUri);
      if (data.generalConditionsUri) formData.append('generalConditionsUri', data.generalConditionsUri);
      formData.append('phoneNumber', data.phoneNumber);
      formData.append('insuranceBrokerageId', data.insuranceBrokerageId);

      if (data.image) {
        formData.append('multipartFile', {
          uri: data.image.uri,
          name: data.image.fileName ?? 'image.jpg',
          type: data.image.mimeType ?? 'image/jpeg',
        } as any);
      }

      await api.post('/insurers', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      setCreateInsurerRequestStatus({ status: 'succeeded' });
      router.back();
    } catch (error) {
      console.error(error);
      setCreateInsurerRequestStatus({ status: 'failed' });
    }
  };

  return (
    <InsurerContext.Provider
      value={{
        getInsurers,
        getInsurersRequestStatus,
        getInsurerById,
        getInsurerByIdRequestStatus,
        insurerById,
        createInsurer,
        createInsurerRequestStatus,
        updateInsurer,
        updateInsurerRequestStatus,
        deleteInsurer,
        deleteInsurerRequestStatus,
      }}
    >
      {children}
    </InsurerContext.Provider>
  );
};
