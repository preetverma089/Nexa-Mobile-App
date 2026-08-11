import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';

import { useTheme } from '../../theme/ThemeProvider';
import { ROUTES } from '../../constants/routes';
import { isValidPassword, passwordsMatch } from '../../utils/validators';
import { authService } from '../../services/api';
import ScreenContainer from '../../components/common/ScreenContainer';
import Header from '../../components/common/Header';
import CustomInput from '../../components/common/CustomInput';
import CustomButton from '../../components/common/CustomButton';
import Icon from '../../components/common/Icon';

export default function ResetPasswordScreen({ navigation, route }) {
  const theme = useTheme();
  const identifier = route?.params?.identifier;
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleReset = async () => {
    const nextErrors = {};
    if (!isValidPassword(password)) nextErrors.password = 'At least 8 characters';
    if (!passwordsMatch(password, confirmPassword)) nextErrors.confirmPassword = 'Passwords do not match';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setLoading(true);
    try {
      await authService.resetPassword({ identifier, password });
      navigation.replace(ROUTES.RESET_SUCCESS);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenContainer avoidKeyboard>
      <Header title="New Password" showBack />
      <View style={styles.content}>
        <View style={[styles.iconWrap, { backgroundColor: theme.colors.cardAlt }]}>
          <Icon name="lock" size={28} color={theme.colors.primary} />
        </View>
        <Text style={[styles.title, { color: theme.colors.text }]}>Create new password</Text>
        <Text style={[styles.description, { color: theme.colors.textSecondary }]}>
          Your new password must be different from previously used passwords.
        </Text>
        <CustomInput
          label="New Password"
          value={password}
          onChangeText={setPassword}
          placeholder="Enter new password"
          icon="lock"
          secureTextEntry
          error={errors.password}
          style={{ marginTop: 24 }}
        />
        <CustomInput
          label="Confirm Password"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          placeholder="Re-enter new password"
          icon="lock"
          secureTextEntry
          error={errors.confirmPassword}
        />
        <CustomButton title="Reset Password" onPress={handleReset} loading={loading} style={{ marginTop: 12 }} />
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
