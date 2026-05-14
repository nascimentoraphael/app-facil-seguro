import { colors, fontSizes } from '@/theme';
import GooglePlacesTextInput, {
  GooglePlacesTextInputProps,
} from 'react-native-google-places-textinput';

export const GooglePlacesInput = ({
  ...rest
}: Omit<GooglePlacesTextInputProps, 'apiKey'>) => {
  return (
    <GooglePlacesTextInput
      {...rest}
      placeHolderText="Pesquisar Destino..."
      languageCode="pt-BR"
      style={{
        input: {
          paddingHorizontal: 12,
          borderRadius: 8,
          backgroundColor: colors.white,
          borderColor: colors.inputBorder,
          borderWidth: 1,
          color: colors.gray[700],
          fontSize: fontSizes.large,
        },
      }}
      apiKey="AIzaSyB_U969bBlEU-yPguMcN5th3r4lCbyGnVA"
    />
  );
};
