import Toast from 'react-native-toast-message';

interface ToastProps {
  title: string;
  subtitle: string;
  variant: 'error' | 'info' | 'success';
}

export const showToast = ({ subtitle, title, variant }: ToastProps) => {
  Toast.show({
    text1Style: {
      fontSize: 16,
    },
    text2Style: {
      fontSize: 14,
    },
    type: variant,
    text1: title,
    text2: subtitle,
  });
};
