import { useStorageState } from '@/hooks';
import { RequestStatus } from '@/model';
import { AuthRequest, AuthTokenDTO, AuthTokenResponse } from '@/model/Auth';
import { UserRole } from '@/model/User';
import { api, decode } from '@/service';
import { showToast } from '@/utils';
import { useFocusEffect, useRouter } from 'expo-router';
import {
  ReactNode,
  createContext,
  useCallback,
  useContext,
  useState,
} from 'react';

interface AuthProviderProps {
  children: ReactNode;
}

interface AuthContextProps {
  signIn: (data: AuthRequest) => Promise<void>;
  signOut: () => void;
  sessionUser: AuthTokenDTO | null;
  requestStatus: RequestStatus;
  session?: string | null;
}

const AuthContext = createContext<AuthContextProps>({} as AuthContextProps);

export const useAuth = () => {
  return useContext(AuthContext);
};

const ROLE_ROUTES: Record<UserRole, string> = {
  [UserRole.CUSTOMER]: '/(private)/(customer)/(tabs)/policies',
  [UserRole.ADMIN]: '/(private)/(admin)/(tabs)/broker',
  [UserRole.INSURANCE_BROKER]: '/(private)/(admin)/(tabs)/broker',
  [UserRole.USER]: '/(private)/(collaborator)/(tabs)/(roadmap)',
};

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const router = useRouter();

  const [
    [isLoadingSessionStorage, sessionTokenStorage],
    setSessionTokenStorage,
  ] = useStorageState('token');
  const [
    [isLoadingSessionUserStorage, sessionUserStorage],
    setSessionUserStorage,
  ] = useStorageState('user');

  const [sessionUser, setSessionUser] = useState<AuthTokenDTO | null>(null);
  const [session, setSession] = useState<string | null>(null);

  const [requestStatus, setRequestStatus] = useState<RequestStatus>({
    message: '',
    status: 'idle',
  });

  useFocusEffect(
    useCallback(() => {
      setSession(sessionTokenStorage);
      setSessionUser(
        sessionUserStorage ? JSON.parse(sessionUserStorage) : null,
      );
    }, [sessionTokenStorage, sessionUserStorage]),
  );

  const signOut = () => {
    setSessionUserStorage(null);
    setSessionTokenStorage(null);
  };

  const signIn = async (data: AuthRequest) => {
    setRequestStatus({ status: 'pending', message: '' });

    try {
      const response = await api.post('/login', data);

      if (response.data?.token) {
        const token = response.data?.token;

        const decodedToken = decode(token) as AuthTokenResponse;

        setSession(token);
        setSessionUserStorage(JSON.stringify(decodedToken.user));
        setSessionTokenStorage(token);
        setSessionUser(decodedToken.user);

        const destination = ROLE_ROUTES[decodedToken.user.role];
        if (destination) {
          router.replace(destination as any);
        }
      }
      setRequestStatus({ status: 'succeeded', message: '' });
    } catch (error: any) {
      const message =
        error?.message || error?.code || 'Erro inesperado. Tente novamente.';

      setRequestStatus({ status: 'failed', message });

      showToast({
        title: 'Erro',
        subtitle: message,
        variant: 'error',
      });

      setRequestStatus({ status: 'idle', message: '' });
    }
  };

  return (
    <AuthContext.Provider
      value={{
        signIn,
        signOut,
        sessionUser,
        requestStatus,
        session,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
