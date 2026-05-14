/* eslint-disable @typescript-eslint/no-unused-vars */
import { RequestStatus } from '@/model';
import {
  CreateBrokerRequest,
  GetBrokerByIdResponse,
  GetBrokersRequest,
  GetBrokersResponse,
} from '@/model/Broker';
import { api } from '@/service';
import { removeMask } from '@/utils/removeMask';
import { useRouter } from 'expo-router';
import { createContext, ReactNode, useContext, useState } from 'react';

interface BrokerProviderProps {
  children: ReactNode;
}

interface BrokerContextProps {
  getBrokers: (params: GetBrokersRequest) => Promise<GetBrokersResponse>;
  getBrokersRequestStatus: RequestStatus;

  getBrokerById: (id: string) => Promise<void>;
  brokerById: GetBrokerByIdResponse | null;
  getBrokerByIdRequestStatus: RequestStatus;

  deleteBroker: (id: string) => Promise<void>;
  deleteBrokerRequestStatus: RequestStatus;

  createBroker: (data: CreateBrokerRequest) => Promise<void>;
  createBrokerRequestStatus: RequestStatus;

  updateBroker: (id: string, data: CreateBrokerRequest) => Promise<void>;
  updateBrokerRequestStatus: RequestStatus;
}

const BrokerContext = createContext<BrokerContextProps>(
  {} as BrokerContextProps,
);

export const useBroker = () => {
  return useContext(BrokerContext);
};

export const BrokerProvider = ({ children }: BrokerProviderProps) => {
  const router = useRouter();

  const [getBrokersRequestStatus, setGetBrokersRequestStatus] =
    useState<RequestStatus>({
      status: 'idle',
    });

  const [updateBrokerRequestStatus, setUpdateBrokerRequestStatus] =
    useState<RequestStatus>({
      status: 'idle',
    });

  const [createBrokerRequestStatus, setCreateBrokerRequestStatus] =
    useState<RequestStatus>({
      status: 'idle',
    });

  const [deleteBrokerRequestStatus, setDeleteBrokerRequestStatus] =
    useState<RequestStatus>({
      status: 'idle',
    });

  const [getBrokerByIdRequestStatus, setGetBrokerByIdRequestStatus] =
    useState<RequestStatus>({
      status: 'idle',
    });

  const [brokerById, setBrokerById] = useState<GetBrokerByIdResponse | null>(
    null,
  );

  const updateBroker = async (id: string, data: CreateBrokerRequest) => {
    setUpdateBrokerRequestStatus({ status: 'pending' });

    try {
      await api.patch(`/insurance-brokerages/${id}`, data);

      setUpdateBrokerRequestStatus({ status: 'succeeded' });

      router.back();
    } catch (error) {
      console.error(error);

      setUpdateBrokerRequestStatus({ status: 'failed' });
    }
  };

  const createBroker = async (data: CreateBrokerRequest) => {
    setCreateBrokerRequestStatus({ status: 'pending' });

    try {
      const formData = new FormData();

      formData.append('name', data.name);
      formData.append('cnpj', data.cnpj);
      formData.append('susep', data.susep ?? '');
      formData.append('phoneNumber', data.phoneNumber);
      formData.append('responsibleName', data.responsibleName);
      formData.append('address', JSON.stringify({
        city: data.address.city,
        complement: data.address.complement,
        neighborhood: data.address.neighborhood,
        number: data.address.number,
        state: data.address.state,
        street: data.address.street,
        zipcode: removeMask(data.address.zipCode),
      }));

      const localUri = data.image;
      const filename = localUri.split('/').pop();
      const type = `image/${filename?.split('.').pop()}`;

      formData.append('multipartFile', {
        uri: localUri,
        name: filename,
        type: type,
      } as unknown as string);

      await api.post('/insurance-brokerages', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      setCreateBrokerRequestStatus({ status: 'succeeded' });

      router.back();
    } catch (error) {
      console.error(error);

      setCreateBrokerRequestStatus({ status: 'failed' });
    }
  };

  const deleteBroker = async (id: string) => {
    setDeleteBrokerRequestStatus({ status: 'pending' });

    try {
      await api.delete(`/insurance-brokerages/${id}`);

      setDeleteBrokerRequestStatus({ status: 'succeeded' });

      router.back();
    } catch (error) {
      setDeleteBrokerRequestStatus({ status: 'failed' });
    }
  };

  const getBrokerById = async (id: string) => {
    setGetBrokerByIdRequestStatus({ status: 'pending' });

    try {
      const { data } = await api.get<any>(`/insurance-brokerages/${id}`);

      setBrokerById({
        ...data,
        address: {
          ...data.address,
          zipCode: data.address?.zipCode ?? data.address?.zipcode ?? '',
        },
      });

      setGetBrokerByIdRequestStatus({ status: 'succeeded' });
    } catch (error) {
      setGetBrokerByIdRequestStatus({ status: 'failed' });
    }
  };

  const getBrokers = async (params: GetBrokersRequest) => {
    const { data } = await api.get<GetBrokersResponse>(
      '/insurance-brokerages',
      {
        params,
      },
    );

    return data;
  };

  return (
    <BrokerContext.Provider
      value={{
        getBrokers,
        getBrokersRequestStatus,
        getBrokerById,
        brokerById,
        getBrokerByIdRequestStatus,
        deleteBroker,
        deleteBrokerRequestStatus,
        createBroker,
        createBrokerRequestStatus,
        updateBroker,
        updateBrokerRequestStatus,
      }}
    >
      {children}
    </BrokerContext.Provider>
  );
};
