import { RequestStatus } from '@/model';
import {
  RecoverPasswordRequest,
  RequireCodeRequest,
  ValidateCodeRequest,
} from '@/model/Password';
import { api } from '@/service';
import { showToast } from '@/utils';
import { useRouter } from 'expo-router';
import { createContext, ReactNode, useContext, useState } from 'react';

interface PasswordProviderProps {
  children: ReactNode;
}

interface PasswordContextProps {
  changePassword: (oldPassword: string, newPassword: string) => Promise<void>;
  changePasswordRequestStatus: RequestStatus;

  requireCode: (data: RequireCodeRequest) => Promise<void>;
  validateCode: (data: ValidateCodeRequest) => Promise<void>;
  recoverPassword: (data: RecoverPasswordRequest) => Promise<void>;
  requireCodeRequestStatus: RequestStatus;
  validateCodeRequestStatus: RequestStatus;
  recoverPasswordRequestStatus: RequestStatus;
  email: string;
  code: string;
}

const PasswordContext = createContext<PasswordContextProps>(
  {} as PasswordContextProps,
);

export const usePassword = () => {
  return useContext(PasswordContext);
};

export const PasswordProvider = ({ children }: PasswordProviderProps) => {
  const router = useRouter();

  const [changePasswordRequestStatus, setChangePasswordRequestStatus] =
    useState<RequestStatus>({
      status: 'idle',
    });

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

  const [recoverPasswordRequestStatus, setRecoverPasswordRequestStatus] =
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

  const recoverPassword = async (data: RecoverPasswordRequest) => {
    setChangePasswordRequestStatus({
      status: 'pending',
    });

    try {
      await api.patch('/reset-password', data);

      setRecoverPasswordRequestStatus({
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

      setRecoverPasswordRequestStatus({
        status: 'failed',
      });
    }
  };

  const changePassword = async (oldPassword: string, newPassword: string) => {
    setChangePasswordRequestStatus({
      status: 'pending',
    });

    try {
      await api.patch('/change-password', {
        oldPassword,
        newPassword,
      });

      setChangePasswordRequestStatus({
        status: 'succeeded',
      });

      showToast({
        subtitle: 'Senha alterada com sucesso!',
        title: 'Sucesso',
        variant: 'success',
      });
      router.back();
    } catch {
      setChangePasswordRequestStatus({
        status: 'failed',
      });
    } finally {
      setTimeout(() => {
        setChangePasswordRequestStatus({
          status: 'idle',
        });
      }, 2000);
    }
  };

  return (
    <PasswordContext.Provider
      value={{
        changePassword,
        changePasswordRequestStatus,
        code,
        email,
        requireCode,
        requireCodeRequestStatus,
        validateCode,
        validateCodeRequestStatus,
        recoverPassword,
        recoverPasswordRequestStatus,
      }}
    >
      {children}
    </PasswordContext.Provider>
  );
};
