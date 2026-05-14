import {
  CreateInsurerPolicyRequest,
  UpdateInsurerPolicyRequest,
  GetInsurerPoliciesResponse,
  GetInsurerPolicesRequest,
  GetInsurerPolicyByIdResponse,
} from '@/model/InsurerPolicy';
import { api } from '@/service';
import { showToast } from '@/utils';
import { useRouter } from 'expo-router';
import { createContext, ReactNode, useContext, useState } from 'react';
import { RequestStatus } from '@/model';

interface InsurerPolicyContextProps {
  getInsurerPolicies: (
    params: GetInsurerPolicesRequest,
  ) => Promise<GetInsurerPoliciesResponse>;
  getInsurerPolicyById: (id: string) => Promise<void>;
  insurerPolicyById: GetInsurerPolicyByIdResponse | null;
  getInsurerPolicyByIdRequestStatus: RequestStatus;
  createInsurerPolicy: (data: CreateInsurerPolicyRequest) => Promise<void>;
  createInsurerPolicyRequestStatus: RequestStatus;
  updateInsurerPolicy: (id: string, data: UpdateInsurerPolicyRequest) => Promise<void>;
  updateInsurerPolicyRequestStatus: RequestStatus;
  deleteInsurerPolicy: (id: string) => Promise<void>;
}

const InsurerPolicyContext = createContext<InsurerPolicyContextProps>(
  {} as InsurerPolicyContextProps,
);

export const useInsurerPolicy = () => useContext(InsurerPolicyContext);

export const InsurerPolicyProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const router = useRouter();

  const [createInsurerPolicyRequestStatus, setCreateInsurerPolicyRequestStatus] =
    useState<RequestStatus>({ status: 'idle' });

  const [updateInsurerPolicyRequestStatus, setUpdateInsurerPolicyRequestStatus] =
    useState<RequestStatus>({ status: 'idle' });

  const [getInsurerPolicyByIdRequestStatus, setGetInsurerPolicyByIdRequestStatus] =
    useState<RequestStatus>({ status: 'idle' });
  const [insurerPolicyById, setInsurerPolicyById] =
    useState<GetInsurerPolicyByIdResponse | null>(null);

  const getInsurerPolicies = async (params: GetInsurerPolicesRequest) => {
    const { data } = await api.get<GetInsurerPoliciesResponse>(
      '/insurance-policies',
      { params },
    );
    return data;
  };

  const getInsurerPolicyById = async (id: string) => {
    setGetInsurerPolicyByIdRequestStatus({ status: 'pending' });
    try {
      const { data } = await api.get<GetInsurerPolicyByIdResponse>(
        `/insurance-policies/${id}`,
      );
      setInsurerPolicyById(data);
      setGetInsurerPolicyByIdRequestStatus({ status: 'succeeded' });
    } catch (error) {
      console.error(error);
      setGetInsurerPolicyByIdRequestStatus({ status: 'failed' });
    }
  };

  const updateInsurerPolicy = async (id: string, data: UpdateInsurerPolicyRequest) => {
    setUpdateInsurerPolicyRequestStatus({ status: 'pending' });
    try {
      const formData = new FormData();
      formData.append('name', data.name);
      formData.append('insuranceTypeId', data.insuranceTypeId);
      formData.append('deadline', data.deadline);
      formData.append('claimPhoneNumber', data.claimPhoneNumber);
      formData.append('attendantPhoneNumber', data.attendantPhoneNumber);
      formData.append('botPhoneNumber', data.botPhoneNumber);
      formData.append('doubtPhoneNumber', data.doubtPhoneNumber);
      formData.append('insurerId', data.insurerId);
      if (data.policyFile) {
        formData.append('multipartFiles', {
          uri: data.policyFile.uri,
          name: data.policyFile.name,
          type: data.policyFile.mimeType ?? 'application/octet-stream',
        } as any);
      }
      await api.put(`/insurance-policies/${id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setUpdateInsurerPolicyRequestStatus({ status: 'succeeded' });
      router.back();
    } catch (error: any) {
      console.error(error);
      setUpdateInsurerPolicyRequestStatus({ status: 'failed' });
      showToast({
        title: 'Erro ao atualizar apólice',
        subtitle: error?.response?.data?.reason ?? 'Verifique os dados e tente novamente.',
        variant: 'error',
      });
    }
  };

  const deleteInsurerPolicy = async (id: string) => {
    try {
      await api.delete(`/insurance-policies/${id}`);
      router.back();
    } catch (error) {
      console.error(error);
    }
  };

  const createInsurerPolicy = async (data: CreateInsurerPolicyRequest) => {
    setCreateInsurerPolicyRequestStatus({ status: 'pending' });
    try {
      const formData = new FormData();
      formData.append('name', data.name);
      formData.append('insuranceTypeId', data.insuranceTypeId);
      formData.append('deadline', data.deadline);
      formData.append('claimPhoneNumber', data.claimPhoneNumber);
      formData.append('attendantPhoneNumber', data.attendantPhoneNumber);
      formData.append('botPhoneNumber', data.botPhoneNumber);
      formData.append('doubtPhoneNumber', data.doubtPhoneNumber);
      formData.append('userId', data.userId);
      formData.append('insurerId', data.insurerId);
      if (data.policyFile) {
        formData.append('multipartFiles', {
          uri: data.policyFile.uri,
          name: data.policyFile.name,
          type: data.policyFile.mimeType ?? 'application/octet-stream',
        } as any);
      }

      await api.post('/insurance-policies', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      setCreateInsurerPolicyRequestStatus({ status: 'succeeded' });
      router.back();
    } catch (error: any) {
      console.error(error);
      setCreateInsurerPolicyRequestStatus({ status: 'failed' });
      showToast({
        title: 'Erro ao cadastrar apólice',
        subtitle: error?.response?.data?.reason ?? 'Verifique os dados e tente novamente.',
        variant: 'error',
      });
    }
  };

  return (
    <InsurerPolicyContext.Provider
      value={{
        getInsurerPolicies,
        getInsurerPolicyById,
        insurerPolicyById,
        getInsurerPolicyByIdRequestStatus,
        createInsurerPolicy,
        createInsurerPolicyRequestStatus,
        updateInsurerPolicy,
        updateInsurerPolicyRequestStatus,
        deleteInsurerPolicy,
      }}
    >
      {children}
    </InsurerPolicyContext.Provider>
  );
};
