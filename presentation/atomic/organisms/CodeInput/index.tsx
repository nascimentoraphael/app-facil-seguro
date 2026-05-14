import { colors, fontSizes } from '@/theme';
import React, { useRef } from 'react';
import {
  NativeSyntheticEvent,
  StyleSheet,
  TextInput,
  TextInputKeyPressEventData,
  View,
} from 'react-native';

interface CodeInputProps {
  value: string;
  onChangeCode: (code: string) => void;
}

export const CodeInput: React.FC<CodeInputProps> = ({
  value,
  onChangeCode,
}) => {
  const inputsRef = [
    useRef<TextInput>(null),
    useRef<TextInput>(null),
    useRef<TextInput>(null),
    useRef<TextInput>(null),
    useRef<TextInput>(null),
    useRef<TextInput>(null),
  ];

  const handleChange = (text: string, index: number) => {
    const newCodeArray = value.split('');
    newCodeArray[index] = text.replace(/[^0-9]/g, '').slice(0, 1);

    const newCode = newCodeArray.join('');
    onChangeCode(newCode);

    if (text && index < inputsRef.length - 1) {
      inputsRef[index + 1].current?.focus();
    }
  };

  const handleKeyPress = (
    event: NativeSyntheticEvent<TextInputKeyPressEventData>,
    index: number,
  ) => {
    if (event.nativeEvent.key === 'Backspace' && !value[index] && index > 0) {
      inputsRef[index - 1].current?.focus();
    }
  };

  return (
    <View style={styles.container}>
      {[0, 1, 2, 3, 4, 5].map(index => (
        <TextInput
          key={index}
          ref={inputsRef[index]}
          style={styles.input}
          keyboardType="numeric"
          maxLength={1}
          value={value[index] || ''}
          onChangeText={text => handleChange(text, index)}
          onKeyPress={event => handleKeyPress(event, index)}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10,
  },
  input: {
    width: 50,
    height: 50,
    borderWidth: 2,
    borderColor: colors.gray[200],
    textAlign: 'center',
    fontSize: fontSizes.xxxxlarge,
    fontWeight: 'bold',
    borderRadius: 8,
  },
});
