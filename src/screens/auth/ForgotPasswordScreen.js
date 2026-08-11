import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';

import { useTheme } from '../../theme/ThemeProvider';
import { ROUTES } from '../../constants/routes';
import { isEmailOrPhone } from '../../utils/validators';
import { authService } from '../../services/api';
import ScreenContainer from '../../components/common/ScreenContainer';
import Header from '../../components/common/Header';
import CustomInput from '../../components/common/CustomInput';
import CustomButton from '../../components/common/CustomButton';
import Icon from '../../components/common/Icon';

export default function ForgotPasswordScreen({ navigation }) {
  const theme = useTheme();
  const [identifier, setIdentifier] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!isEmailOrPhone(identifier)) {
      setError('Enter a valid email or phone number');
      return;
    }
    setError('');
    setLoading(true);
    try {
      await authService.requestOtp(identifier);
      navigation.navigate(ROUTES.OTP_VERIFICATION, { identifier });
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenContainer avoidKeyboard>
      <Header title="Forgot Password" showBack />
      <View style={styles.content}>
        <View style={[styles.iconWrap, { backgroundColor: theme.colors.cardAlt }]}>
          <Icon name="key" size={30} color={theme.colors.primary} />
        </View>
        <Text style={[styles.title, { color: theme.colors.text }]}>Reset your password</Text>
        <Text style={[styles.description, { color: theme.colors.textSecondary }]}>
          Enter the email or phone number associated with your account and we'll send you a verification code.
        </Text>
        <CustomInput
          label="Email or Phone"
          value={identifier}
          onChangeText={setIdentifier}
          placeholder="you@example.com"
          icon="mail"
          error={error}
          style={{ marginTop: 24 }}
        />
        <CustomButton title="Send Code" onPress={handleSend} loading={loading} style={{ marginTop: 12 }} />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 24,
    paddingTop: 24,
  },
  iconWrap: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
  },
});
