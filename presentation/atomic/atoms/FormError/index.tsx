import { fontSizes } from '@/theme';
import { FC } from 'react';
import { CustomText } from '../CustomText';

interface FormErrorProps {
  errorMessage: string;
}
export const FormError: FC<FormErrorProps> = ({ errorMessage }) => {
  return (
    <CustomText
      fontType="PoppinsSemiBold"
      style={{ color: 'red', fontSize: fontSizes.small }}
    >
      {errorMessage}
    </CustomText>
  );
};
