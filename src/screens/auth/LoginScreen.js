import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { useTheme } from '../../theme/ThemeProvider';
import { useAuth } from '../../context/AuthContext';
import { ROUTES } from '../../constants/routes';
import { isEmailOrPhone } from '../../utils/validators';
import ScreenContainer from '../../components/common/ScreenContainer';
import CustomInput from '../../components/common/CustomInput';
import CustomButton from '../../components/common/CustomButton';
import Checkbox from '../../components/common/Checkbox';
import Icon from '../../components/common/Icon';

export default function LoginScreen({ navigation }) {
  const theme = useTheme();
  const { status, error, login, loginWithProvider, clearAuthError } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [fieldErrors, setFieldErrors] = useState({});

  const handleLogin = async () => {
    clearAuthError();
    const errors = {};
    if (!isEmailOrPhone(email)) errors.email = 'Enter a valid email or phone number';
    if (password.length < 1) errors.password = 'Password is required';
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    try {
      await login({ email, password });
      // No manual navigation needed - RootNavigator watches isAuthenticated
      // and automatically swaps to the Main stack when it flips to true.
    } catch (e) {
      // error is already surfaced via context state
    }
  };

  const handleProviderLogin = async (provider) => {
    try {
      await loginWithProvider(provider);
    } catch (e) {
      // error is already surfaced via context state
    }
  };

  return (
    <ScreenContainer avoidKeyboard>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={[styles.title, { color: theme.colors.text }]}>Welcome back</Text>
        <Text style={[styles.subtitle, { color: theme.colors.textSecondary }]}>
          Log in to keep the conversation going.
        </Text>

        <CustomInput
          label="Email or Phone"
          value={email}
          onChangeText={setEmail}
          placeholder="you@example.com"
          icon="mail"
          error={fieldErrors.email}
          style={{ marginTop: 28 }}
        />
        <CustomInput
          label="Password"
          value={password}
          onChangeText={setPassword}
          placeholder="Enter your password"
          icon="lock"
          secureTextEntry
          error={fieldErrors.password}
        />

        {error ? <Text style={[styles.formError, { color: theme.colors.error }]}>{error}</Text> : null}

        <View style={styles.rowBetween}>
          <Pressable style={styles.rememberRow} onPress={() => setRememberMe((v) => !v)}>
            <Checkbox checked={rememberMe} onToggle={() => setRememberMe((v) => !v)} />
            <Text style={[styles.rememberText, { color: theme.colors.text }]}>Remember me</Text>
          </Pressable>
          <Pressable onPress={() => navigation.navigate(ROUTES.FORGOT_PASSWORD)}>
            <Text style={[styles.forgot, { color: theme.colors.primary }]}>Forgot password?</Text>
          </Pressable>
        </View>

        <CustomButton
          title="Log In"
          onPress={handleLogin}
          loading={status === 'loading'}
          style={{ marginTop: 24 }}
        />

        <View style={styles.dividerRow}>
          <View style={[styles.dividerLine, { backgroundColor: theme.colors.divider }]} />
          <Text style={[styles.dividerText, { color: theme.colors.textSecondary }]}>or continue with</Text>
          <View style={[styles.dividerLine, { backgroundColor: theme.colors.divider }]} />
        </View>

        <View style={styles.socialRow}>
          <Pressable
            style={[styles.socialBtn, { backgroundColor: theme.colors.cardAlt }]}
            onPress={() => handleProviderLogin('google')}
          >
            <Icon name="google" family="MaterialCommunityIcons" size={20} color={theme.colors.text} />
            <Text style={[styles.socialText, { color: theme.colors.text }]}>Google</Text>
          </Pressable>
          <Pressable
            style={[styles.socialBtn, { backgroundColor: theme.colors.cardAlt }]}
            onPress={() => handleProviderLogin('apple')}
          >
            <Icon name="apple" family="MaterialCommunityIcons" size={21} color={theme.colors.text} />
            <Text style={[styles.socialText, { color: theme.colors.text }]}>Apple</Text>
          </Pressable>
        </View>

        <View style={styles.footerRow}>
          <Text style={{ color: theme.colors.textSecondary }}>Don't have an account? </Text>
          <Pressable onPress={() => navigation.navigate(ROUTES.SIGNUP)}>
            <Text style={{ color: theme.colors.primary, fontWeight: '700' }}>Sign Up</Text>
          </Pressable>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 24,
    paddingTop: 32,
    paddingBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
  },
  subtitle: {
    fontSize: 14.5,
    marginTop: 8,
    lineHeight: 20,
  },
  formError: {
    fontSize: 13,
    marginBottom: 8,
    fontWeight: '500',
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  rememberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  rememberText: {
    fontSize: 13.5,
  },
  forgot: {
    fontSize: 13.5,
    fontWeight: '600',
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 28,
    gap: 12,
  },
  dividerLine: {
    flex: 1,
    height: StyleSheet.hairlineWidth,
  },
  dividerText: {
    fontSize: 12.5,
  },
  socialRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 20,
  },
  socialBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 50,
    borderRadius: 25,
  },
  socialText: {
    fontSize: 14,
    fontWeight: '600',
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 28,
  },
});
