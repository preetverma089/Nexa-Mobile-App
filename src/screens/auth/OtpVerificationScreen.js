import React, { useEffect, useRef, useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native';

import { useTheme } from '../../theme/ThemeProvider';
import { ROUTES } from '../../constants/routes';
import { authService } from '../../services/api';
import ScreenContainer from '../../components/common/ScreenContainer';
import Header from '../../components/common/Header';
import CustomButton from '../../components/common/CustomButton';
import Icon from '../../components/common/Icon';

const CODE_LENGTH = 4;

export default function OtpVerificationScreen({ navigation, route }) {
  const theme = useTheme();
  const identifier = route?.params?.identifier || 'your account';
  const [digits, setDigits] = useState(Array(CODE_LENGTH).fill(''));
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(30);
  const inputs = useRef([]);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setInterval(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearInterval(timer);
  }, [secondsLeft]);

  const handleChange = (text, index) => {
    const value = text.replace(/[^0-9]/g, '');
    const next = [...digits];
    next[index] = value.slice(-1);
    setDigits(next);
    if (value && index < CODE_LENGTH - 1) inputs.current[index + 1]?.focus();
  };

  const handleKeyPress = (e, index) => {
    if (e.nativeEvent.key === 'Backspace' && !digits[index] && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  const handleVerify = async () => {
    const code = digits.join('');
    if (code.length !== CODE_LENGTH) {
      setError('Enter the complete code');
      return;
    }
    setError('');
    setLoading(true);
    try {
      await authService.verifyOtp({ identifier, code });
      navigation.navigate(ROUTES.RESET_PASSWORD, { identifier });
    } catch (e) {
      setError(e.message || 'Invalid code, please try again');
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setSecondsLeft(30);
    await authService.requestOtp(identifier);
  };

  return (
    <ScreenContainer avoidKeyboard>
      <Header title="Verify Code" showBack />
      <View style={styles.content}>
        <View style={[styles.iconWrap, { backgroundColor: theme.colors.cardAlt }]}>
          <Icon name="shield" size={30} color={theme.colors.primary} />
        </View>
        <Text style={[styles.title, { color: theme.colors.text }]}>Enter verification code</Text>
        <Text style={[styles.description, { color: theme.colors.textSecondary }]}>
          We sent a {CODE_LENGTH}-digit code to {identifier}
        </Text>

        <View style={styles.otpRow}>
          {digits.map((digit, index) => (
            <TextInput
              key={index}
              ref={(ref) => {
                inputs.current[index] = ref;
              }}
              value={digit}
              onChangeText={(text) => handleChange(text, index)}
              onKeyPress={(e) => handleKeyPress(e, index)}
              keyboardType="number-pad"
              maxLength={1}
              style={[
                styles.otpBox,
                {
                  borderColor: digit ? theme.colors.primary : theme.colors.border,
                  color: theme.colors.text,
                  backgroundColor: theme.colors.inputBackground,
                },
              ]}
            />
          ))}
        </View>
        {error ? <Text style={[styles.error, { color: theme.colors.error }]}>{error}</Text> : null}

        <CustomButton title="Verify" onPress={handleVerify} loading={loading} style={{ marginTop: 24 }} />

        <View style={styles.resendRow}>
          {secondsLeft > 0 ? (
            <Text style={{ color: theme.colors.textSecondary, fontSize: 13 }}>Resend code in {secondsLeft}s</Text>
          ) : (
            <Pressable onPress={handleResend}>
              <Text style={{ color: theme.colors.primary, fontWeight: '700', fontSize: 13 }}>Resend Code</Text>
            </Pressable>
          )}
        </View>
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
  otpRow: {
    flexDirection: 'row',
    gap: 14,
    marginTop: 28,
  },
  otpBox: {
    width: 58,
    height: 58,
    borderRadius: 14,
    borderWidth: 1.5,
    textAlign: 'center',
    fontSize: 22,
    fontWeight: '700',
  },
  error: {
    fontSize: 13,
    marginTop: 12,
    fontWeight: '500',
  },
  resendRow: {
    alignItems: 'center',
    marginTop: 20,
  },
});
