import { View } from 'react-native';
import { Tooltip } from '../Tooltip';
import { Input } from '../../atoms';

type InputWithInfoProps = typeof Input.defaultProps & {
  infoText: string;
};

export function InputWithInfo({ infoText, ...rest }: InputWithInfoProps) {
  return (
    <View>
      <Tooltip iconName="info" text={infoText} />
      <Input {...rest} />
    </View>
  );
}
