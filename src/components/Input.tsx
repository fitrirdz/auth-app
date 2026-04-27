import { View, TextInput, Text } from 'react-native';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';

type Props = {
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  secureTextEntry?: boolean;
  error?: string;
};

export default function Input({
  placeholder,
  value,
  onChangeText,
  secureTextEntry,
  error,
}: Props) {
  return (
    <View style={{ marginBottom: spacing.md }}>
      <TextInput
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry}
        style={{
          borderWidth: 1,
          borderColor: error ? colors.error : colors.border,
          borderRadius: 8,
          padding: spacing.md,
          backgroundColor: colors.white,
        }}
      />
      {error ? (
        <Text style={{ color: colors.error, marginTop: 4 }}>{error}</Text>
      ) : null}
    </View>
  );
}
