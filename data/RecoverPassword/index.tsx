import {
  ChangePasswordRequest,
  RequestStatus,
  RequireCodeRequest,
  ValidateCodeRequest,
} from '@/model';
import { api } from '@/service';
import { showToast } from '@/utils';
import { useRouter } from 'expo-router';
import { ReactNode, createContext, useContext, useState } from 'react';

interface RecoverPasswordProviderProps {
  children: ReactNode;
}

interface RecoverPasswordContextProps {
  requireCode: (data: RequireCodeRequest) => Promise<void>;
  validateCode: (data: ValidateCodeRequest) => Promise<void>;
  changePassword: (data: ChangePasswordRequest) => Promise<void>;
  requireCodeRequestStatus: RequestStatus;
  validateCodeRequestStatus: RequestStatus;
  changePasswordRequestStatus: RequestStatus;
  email: string;
  code: string;
}

const RecoverPasswordContext = createContext<RecoverPasswordContextProps>(
  {} as RecoverPasswordContextProps,
);

export const useRecoverPassword = () => {
  return useContext(RecoverPasswordContext);
};

export const RecoverPasswordProvider = ({
  children,
}: RecoverPasswordProviderProps) => {
  const router = useRouter();

  const [code, setCode] = useState('');

  const [email, setEmail] = useState('');

  const [requireCodeRequestStatus, setRequireCodeRequestStatus] =
    useState<RequestStatus>({
      message: '',
      status: 'idle',
    });

  const [validateCodeRequestStatus, setValidateCodeRequestStatus] =
    useState<RequestStatus>({
      message: '',
      status: 'idle',
    });

  const [changePasswordRequestStatus, setChangePasswordRequestStatus] =
    useState<RequestStatus>({
      message: '',
      status: 'idle',
    });

  const requireCode = async (data: RequireCodeRequest) => {
    setRequireCodeRequestStatus({
      status: 'pending',
    });

    setEmail(data.email);

    try {
      await api.patch('/require-password-recovery', data);

      setRequireCodeRequestStatus({
        status: 'succeeded',
        message: 'Código de validação enviado com sucesso!',
      });
    } catch (error: any) {
      showToast({
        title: 'Erro',
        subtitle: 'Verifique se o e-mail está correto',
        variant: 'error',
      });

      setRequireCodeRequestStatus({
        status: 'failed',
      });
    }
  };

  const validateCode = async (data: ValidateCodeRequest) => {
    setValidateCodeRequestStatus({
      status: 'pending',
    });

    setCode(data.code);

    try {
      await api.patch('/validate-password-recovery-code', data);

      setValidateCodeRequestStatus({
        status: 'succeeded',
      });

      router.navigate('/(public)/recover-password');
    } catch (error: any) {
      showToast({
        title: 'Erro',
        subtitle: 'Verifique se o código está correto',
        variant: 'error',
      });

      setValidateCodeRequestStatus({
        status: 'failed',
      });
    }
  };

  const changePassword = async (data: ChangePasswordRequest) => {
    setChangePasswordRequestStatus({
      status: 'pending',
    });

    try {
      await api.patch('/change-password', data);

      setChangePasswordRequestStatus({
        status: 'succeeded',
      });

      showToast({
        subtitle: 'Redefinição de senha concluída com sucesso!',
        title: 'Redefinição de Senha',
        variant: 'success',
      });

      router.dismissTo('/(public)');
    } catch (error: any) {
      showToast({
        title: 'Erro',
        subtitle: '',
        variant: 'error',
      });

      setChangePasswordRequestStatus({
        status: 'failed',
      });
    }
  };

  return (
    <RecoverPasswordContext.Provider
      value={{
        changePassword,
        changePasswordRequestStatus,
        code,
        email,
        requireCode,
        requireCodeRequestStatus,
        validateCode,
        validateCodeRequestStatus,
      }}
    >
      {children}
    </RecoverPasswordContext.Provider>
  );
};
