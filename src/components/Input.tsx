import { View, TextInput, Text, TouchableOpacity } from 'react-native';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';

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
  const [secure, setSecure] = useState(secureTextEntry);

  return (
    <View style={{ marginBottom: spacing.md }}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          borderWidth: 1,
          borderColor: error ? colors.error : colors.border,
          borderRadius: 8,
          backgroundColor: colors.white,
        }}
      >
        <TextInput
          placeholder={placeholder}
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={secure}
          style={{
            flex: 1,
            padding: spacing.md,
          }}
        />

        {secureTextEntry ? (
          <TouchableOpacity
            onPress={() => setSecure(!secure)}
            style={{ paddingHorizontal: spacing.md }}
          >
            <Ionicons
              name={secure ? 'eye-outline' : 'eye-off-outline'}
              size={20}
              color={colors.text}
            />
          </TouchableOpacity>
        ) : null}
      </View>

      {error ? (
        <Text style={{ color: colors.error, marginTop: 4 }}>{error}</Text>
      ) : null}
    </View>
  );
}
