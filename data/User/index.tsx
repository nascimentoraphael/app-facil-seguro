import { RequestStatus } from '@/model';
import {
  CreateCustomerRequest,
  CreateInsuranceBrokerRequest,
  CreateUserRequest,
  SelfRegisterCustomerRequest,
  CustomerUserOutputDTO,
  GetCurrentLoggedUserResponse,
  GetCustomersRequest,
  GetCustomersResponse,
  GetInsuranceBrokerByIdResponse,
  GetInsuranceBrokersRequest,
  GetInsuranceBrokersResponse,
  GetUserByIdResponse,
  GetUsersRequest,
  GetUsersResponse,
} from '@/model/User';
import { api } from '@/service';
import { useRouter } from 'expo-router';
import { createContext, ReactNode, useContext, useState } from 'react';

interface UserProviderProps {
  children: ReactNode;
}

interface UserContextProps {
  getCurrentLoggedUser: () => Promise<void>;
  currentLoggedUser: GetCurrentLoggedUserResponse | null;
  getCurrentLoggedUserRequestStatus: RequestStatus;

  createUser: (data: CreateUserRequest) => Promise<void>;
  createUserRequestStatus: RequestStatus;

  createInsuranceBroker: (data: CreateInsuranceBrokerRequest) => Promise<{ success: boolean; id?: string }>;
  createInsuranceBrokerRequestStatus: RequestStatus;
  deleteInsuranceBroker: (id: string) => Promise<void>;
  updateInsuranceBroker: (id: string, data: CreateInsuranceBrokerRequest) => Promise<void>;

  createCustomer: (data: CreateCustomerRequest) => Promise<void>;
  createCustomerRequestStatus: RequestStatus;

  selfRegisterCustomer: (data: SelfRegisterCustomerRequest) => Promise<void>;
  selfRegisterCustomerRequestStatus: RequestStatus;

  getCustomerById: (id: string) => Promise<CustomerUserOutputDTO | undefined>;
  getCustomerByIdRequestStatus: RequestStatus;
  customerById: CustomerUserOutputDTO | null;

  getUserById: (id: string) => Promise<void>;
  getUserByIdRequestStatus: RequestStatus;
  userById: GetUserByIdResponse | null;

  getUsers: (params: GetUsersRequest) => Promise<GetUsersResponse>;
  getInsuranceBrokers: (params: GetInsuranceBrokersRequest) => Promise<GetInsuranceBrokersResponse>;
  getInsuranceBrokerById: (id: string) => Promise<GetInsuranceBrokerByIdResponse | undefined>;
  insuranceBrokerById: GetInsuranceBrokerByIdResponse | null;
  getInsuranceBrokerByIdRequestStatus: RequestStatus;
  getCustomers: (params: GetCustomersRequest) => Promise<GetCustomersResponse>;

  linkCustomerToBrokerage: (insuranceBrokerageId: string, customerEmail: string) => Promise<{ success: boolean; alreadyLinked?: boolean }>;
  unlinkCustomerFromBrokerage: (customerId: string, insuranceBrokerageId: string) => Promise<boolean>;

  toggleInsuranceBrokerActive: (id: string) => Promise<boolean>;

  updateUser: (id: string, data: CreateUserRequest) => Promise<void>;
  updateUserRequestStatus: RequestStatus;
}

const UserContext = createContext<UserContextProps>({} as UserContextProps);

export const useUser = () => {
  return useContext(UserContext);
};

export const UserProvider = ({ children }: UserProviderProps) => {
  const router = useRouter();

  const [updateUserRequestStatus, setUpdateUserRequestStatus] =
    useState<RequestStatus>({ status: 'idle' });

  const [getCurrentLoggedUserRequestStatus, setGetCurrentLoggedUserRequestStatus] =
    useState<RequestStatus>({ status: 'idle' });

  const [getUserByIdRequestStatus, setGetUserByIdRequestStatus] =
    useState<RequestStatus>({ status: 'idle' });

  const [createUserRequestStatus, setCreateUserRequestStatus] =
    useState<RequestStatus>({ status: 'idle' });

  const [createInsuranceBrokerRequestStatus, setCreateInsuranceBrokerRequestStatus] =
    useState<RequestStatus>({ status: 'idle' });

  const [createCustomerRequestStatus, setCreateCustomerRequestStatus] =
    useState<RequestStatus>({ status: 'idle' });

  const [selfRegisterCustomerRequestStatus, setSelfRegisterCustomerRequestStatus] =
    useState<RequestStatus>({ status: 'idle' });

  const [getCustomerByIdRequestStatus, setGetCustomerByIdRequestStatus] =
    useState<RequestStatus>({ status: 'idle' });
  const [customerById, setCustomerById] = useState<CustomerUserOutputDTO | null>(null);

  const [userById, setUserById] = useState<GetUserByIdResponse | null>(null);

  const [insuranceBrokerById, setInsuranceBrokerById] =
    useState<GetInsuranceBrokerByIdResponse | null>(null);

  const [getInsuranceBrokerByIdRequestStatus, setGetInsuranceBrokerByIdRequestStatus] =
    useState<RequestStatus>({ status: 'idle' });

  const [currentLoggedUser, setCurrentLoggedUser] =
    useState<GetCurrentLoggedUserResponse | null>(null);

  const updateUser = async (id: string, data: CreateUserRequest) => {
    setUpdateUserRequestStatus({ status: 'pending' });
    try {
      await api.patch(`/users/${id}`, data);
      setUpdateUserRequestStatus({ status: 'succeeded' });
      router.back();
    } catch {
      setUpdateUserRequestStatus({ status: 'failed' });
    }
  };

  const getCustomerById = async (id: string): Promise<CustomerUserOutputDTO | undefined> => {
    setGetCustomerByIdRequestStatus({ status: 'pending' });
    try {
      const { data } = await api.get<CustomerUserOutputDTO>(`/users/customers/${id}`);
      setCustomerById(data);
      setGetCustomerByIdRequestStatus({ status: 'succeeded' });
      return data;
    } catch (error) {
      console.error(error);
      setGetCustomerByIdRequestStatus({ status: 'failed' });
      return undefined;
    }
  };

  const createCustomer = async (data: CreateCustomerRequest) => {
    setCreateCustomerRequestStatus({ status: 'pending' });
    try {
      await api.post('/users/customers', data);
      setCreateCustomerRequestStatus({ status: 'succeeded' });
      router.back();
    } catch (error) {
      console.error(error);
      setCreateCustomerRequestStatus({ status: 'failed' });
    }
  };

  const selfRegisterCustomer = async (data: SelfRegisterCustomerRequest) => {
    setSelfRegisterCustomerRequestStatus({ status: 'pending' });
    try {
      await api.post('/users/customers/self-register', data);
      setSelfRegisterCustomerRequestStatus({ status: 'succeeded' });
      router.back();
    } catch (error: any) {
      const status = error?.response?.status;
      const message =
        status === 409
          ? 'CPF ou e-mail já cadastrado.'
          : 'Não foi possível realizar o cadastro. Tente novamente.';
      setSelfRegisterCustomerRequestStatus({ status: 'failed', message });
    }
  };

  const createUser = async (data: CreateUserRequest) => {
    setCreateUserRequestStatus({ status: 'pending' });
    try {
      await api.post('/users', data);
      setCreateUserRequestStatus({ status: 'succeeded' });
      router.back();
    } catch {
      setCreateUserRequestStatus({ status: 'failed' });
    }
  };

  const createInsuranceBroker = async (data: CreateInsuranceBrokerRequest): Promise<{ success: boolean; id?: string }> => {
    setCreateInsuranceBrokerRequestStatus({ status: 'pending' });
    try {
      const response = await api.post<{ id?: string }>('/users/insurance-brokers', data);
      setCreateInsuranceBrokerRequestStatus({ status: 'succeeded' });
      return { success: true, id: response.data?.id };
    } catch (error) {
      console.error(error);
      setCreateInsuranceBrokerRequestStatus({ status: 'failed' });
      return { success: false };
    }
  };

  const getUserById = async (id: string) => {
    setGetUserByIdRequestStatus({ status: 'pending' });
    try {
      const { data } = await api.get<GetUserByIdResponse>(`/users/${id}`);
      setUserById(data);
      setGetUserByIdRequestStatus({ status: 'succeeded' });
    } catch {
      setGetUserByIdRequestStatus({ status: 'failed' });
    }
  };

  const getUsers = async (params: GetUsersRequest) => {
    try {
      const { data } = await api.get<GetUsersResponse>('/users', { params });
      return data;
    } catch {
      throw new Error('Failed to get users');
    }
  };

  const deleteInsuranceBroker = async (id: string) => {
    try {
      await api.delete(`/users/insurance-brokers/${id}`);
      router.back();
    } catch (error) {
      console.error(error);
    }
  };

  const updateInsuranceBroker = async (
    id: string,
    data: CreateInsuranceBrokerRequest,
  ) => {
    try {
      await api.put(`/users/insurance-brokers/${id}`, data);
      router.back();
    } catch (error) {
      console.error('[updateInsuranceBroker]', error);
    }
  };

  const toggleInsuranceBrokerActive = async (id: string): Promise<boolean> => {
    try {
      await api.patch(`/users/insurance-brokers/${id}/toggle-active`);
      return true;
    } catch (error: any) {
      console.error('[toggleInsuranceBrokerActive] status:', error?.response?.status, '| url:', error?.config?.url);
      return false;
    }
  };

  const getInsuranceBrokerById = async (id: string): Promise<GetInsuranceBrokerByIdResponse | undefined> => {
    setGetInsuranceBrokerByIdRequestStatus({ status: 'pending' });
    try {
      const { data } = await api.get<GetInsuranceBrokerByIdResponse>(
        `/users/insurance-brokers/${id}`,
      );
      setInsuranceBrokerById(data);
      setGetInsuranceBrokerByIdRequestStatus({ status: 'succeeded' });
      return data;
    } catch (error) {
      console.error('[getInsuranceBrokerById]', error);
      setGetInsuranceBrokerByIdRequestStatus({ status: 'failed' });
      return undefined;
    }
  };

  const getInsuranceBrokers = async (params: GetInsuranceBrokersRequest) => {
    const { data } = await api.get<GetInsuranceBrokersResponse>(
      '/users/insurance-brokers',
      { params },
    );
    return data;
  };

  const getCustomers = async (params: GetCustomersRequest) => {
    const { data } = await api.get<GetCustomersResponse>(
      '/users/customers',
      { params },
    );
    return data;
  };

  const unlinkCustomerFromBrokerage = async (
    customerId: string,
    insuranceBrokerageId: string,
  ): Promise<boolean> => {
    try {
      await api.delete(
        `/users/customers/${customerId}/insurance-brokerages/${insuranceBrokerageId}`,
      );
      return true;
    } catch (error) {
      console.error('[unlinkCustomerFromBrokerage]', error);
      return false;
    }
  };

  const linkCustomerToBrokerage = async (
    insuranceBrokerageId: string,
    customerEmail: string,
  ): Promise<{ success: boolean; alreadyLinked?: boolean }> => {
    try {
      await api.post(
        `/users/customers/insurance-brokerages/${insuranceBrokerageId}`,
        null,
        { params: { customerEmail } },
      );
      return { success: true };
    } catch (error: any) {
      const code = error?.response?.data?.code;
      if (code === 'DIV-400-001') {
        return { success: false, alreadyLinked: true };
      }
      console.error('[linkCustomerToBrokerage]', error);
      return { success: false };
    }
  };

  const getCurrentLoggedUser = async () => {
    setGetCurrentLoggedUserRequestStatus({ status: 'pending' });
    try {
      const { data } =
        await api.get<GetCurrentLoggedUserResponse>('/users/authenticated');
      setCurrentLoggedUser(data);
      setGetCurrentLoggedUserRequestStatus({ status: 'succeeded' });
    } catch {
      setGetCurrentLoggedUserRequestStatus({ status: 'failed' });
    }
  };

  return (
    <UserContext.Provider
      value={{
        currentLoggedUser,
        getCurrentLoggedUser,
        getCurrentLoggedUserRequestStatus,
        createCustomer,
        createCustomerRequestStatus,
        selfRegisterCustomer,
        selfRegisterCustomerRequestStatus,
        getCustomerById,
        getCustomerByIdRequestStatus,
        customerById,
        createUser,
        createUserRequestStatus,
        createInsuranceBroker,
        createInsuranceBrokerRequestStatus,
        getUserById,
        getUserByIdRequestStatus,
        userById,
        getUsers,
        getInsuranceBrokers,
        deleteInsuranceBroker,
        updateInsuranceBroker,
        getInsuranceBrokerById,
        insuranceBrokerById,
        getInsuranceBrokerByIdRequestStatus,
        getCustomers,
        linkCustomerToBrokerage,
        unlinkCustomerFromBrokerage,
        toggleInsuranceBrokerActive,
        updateUser,
        updateUserRequestStatus,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};
