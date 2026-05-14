import {
  CreateRoadMapRequest,
  GetRoadMapByIdResponse,
  GetRoadMapsRequest,
  GetRoadMapsResponse,
  RequestStatus,
} from '@/model';
import { api } from '@/service';
import { showToast } from '@/utils';
import { useRouter } from 'expo-router';
import { createContext, ReactNode, useContext, useState } from 'react';

interface RoadMapProviderProps {
  children: ReactNode;
}

interface RoadMapContextProps {
  getRoadMapById: (id: string) => Promise<void>;
  roadMapById: GetRoadMapByIdResponse | null;
  getRoadMapByIdRequestStatus: RequestStatus;

  getRoadMaps: (params: GetRoadMapsRequest) => Promise<GetRoadMapsResponse>;

  createRoadMap: (data: CreateRoadMapRequest) => Promise<void>;
  createRoadMapRequestStatus: RequestStatus;

  createRoadMapRequest: CreateRoadMapRequest;
  setCreateRoadMapRequest: (data: CreateRoadMapRequest) => void;
}

const RoadMapContext = createContext<RoadMapContextProps>(
  {} as RoadMapContextProps,
);

export const useRoadMap = () => {
  return useContext(RoadMapContext);
};

export const RoadMapProvider = ({ children }: RoadMapProviderProps) => {
  const [roadMapById, setRoadMapById] = useState<GetRoadMapByIdResponse | null>(
    null,
  );
  const [getRoadMapByIdRequestStatus, setGetRoadMapByIdRequestStatus] =
    useState<RequestStatus>({
      status: 'idle',
    });
  const router = useRouter();

  const [createRoadMapRequest, setCreateRoadMapRequest] =
    useState<CreateRoadMapRequest>({
      clientName: '',
      initialDate: '',
      endDate: '',
      budget: 0,
      partySize: 0,
      purpose: '',
      note: '',
      destinies: [],
    });

  const [createRoadMapRequestStatus, setCreateRoadMapRequestStatus] =
    useState<RequestStatus>({
      status: 'idle',
    });

  const createRoadMap = async (data: CreateRoadMapRequest) => {
    setCreateRoadMapRequestStatus({
      status: 'pending',
    });

    try {
      await api.post('/road-maps', data);

      showToast({
        subtitle: 'Roteiro criado com sucesso!',
        title: 'Sucesso',
        variant: 'success',
      });

      router.back();

      setCreateRoadMapRequest({} as CreateRoadMapRequest);
      setCreateRoadMapRequestStatus({
        status: 'succeeded',
      });
    } catch (error) {
      console.error(error);

      setCreateRoadMapRequestStatus({
        status: 'failed',
      });
    } finally {
      setTimeout(() => {
        setCreateRoadMapRequestStatus({
          status: 'idle',
        });
      }, 1000);
    }
  };

  const getRoadMaps = async (
    params: GetRoadMapsRequest,
  ): Promise<GetRoadMapsResponse> => {
    const { data } = await api.get<GetRoadMapsResponse>('/road-maps', {
      params,
    });

    return data;
  };

  const getRoadMapById = async (id: string): Promise<void> => {
    setGetRoadMapByIdRequestStatus({
      status: 'pending',
    });

    try {
      const { data } = await api.get(`road-maps/${id}`);

      setRoadMapById(data);

      setGetRoadMapByIdRequestStatus({
        status: 'succeeded',
      });
    } catch (error) {
      setGetRoadMapByIdRequestStatus({
        status: 'failed',
      });
    }
  };

  return (
    <RoadMapContext.Provider
      value={{
        createRoadMap,
        createRoadMapRequestStatus,
        getRoadMapById,
        getRoadMapByIdRequestStatus,
        getRoadMaps,
        createRoadMapRequest,
        setCreateRoadMapRequest,
        roadMapById,
      }}
    >
      {children}
    </RoadMapContext.Provider>
  );
};
