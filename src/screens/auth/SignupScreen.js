import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, Image, StyleSheet } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { launchImageLibrary } from 'react-native-image-picker';

import { useTheme } from '../../theme/ThemeProvider';
import { signup, clearAuthError } from '../../redux/slices/authSlice';
import { ROUTES } from '../../constants/routes';
import { isValidEmail, isValidPhone, isValidUsername, isValidPassword, passwordsMatch } from '../../utils/validators';
import ScreenContainer from '../../components/common/ScreenContainer';
import CustomInput from '../../components/common/CustomInput';
import CustomButton from '../../components/common/CustomButton';
import Checkbox from '../../components/common/Checkbox';
import Icon from '../../components/common/Icon';

export default function SignupScreen({ navigation }) {
  const theme = useTheme();
  const dispatch = useDispatch();
  const { status, error } = useSelector((state) => state.auth);

  const [form, setForm] = useState({
    fullName: '',
    username: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [avatar, setAvatar] = useState(null);
  const [agreed, setAgreed] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});

  const update = (key) => (value) => setForm((f) => ({ ...f, [key]: value }));

  const pickImage = async () => {
    try {
      const result = await launchImageLibrary({ mediaType: 'photo', quality: 0.8 });
      if (!result.didCancel && result.assets?.[0]?.uri) {
        setAvatar(result.assets[0].uri);
      }
    } catch (e) {
      // silently ignore - picker not available on this environment
    }
  };

  const handleSignup = async () => {
    dispatch(clearAuthError());
    const errors = {};
    if (form.fullName.trim().length < 2) errors.fullName = 'Enter your full name';
    if (!isValidUsername(form.username)) errors.username = '3-20 letters, numbers, . or _';
    if (!isValidEmail(form.email)) errors.email = 'Enter a valid email';
    if (!isValidPhone(form.phone)) errors.phone = 'Enter a valid phone number';
    if (!isValidPassword(form.password)) errors.password = 'At least 8 characters';
    if (!passwordsMatch(form.password, form.confirmPassword)) errors.confirmPassword = 'Passwords do not match';
    if (!agreed) errors.agreed = 'Please accept the Terms & Conditions';
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    try {
      await dispatch(
        signup({
          fullName: form.fullName,
          username: form.username,
          email: form.email,
          phone: form.phone,
          avatar,
        }),
      ).unwrap();
      navigation.getParent()?.reset({ index: 0, routes: [{ name: ROUTES.MAIN }] });
    } catch (e) {
      // surfaced via redux state
    }
  };

  return (
    <ScreenContainer avoidKeyboard>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={[styles.title, { color: theme.colors.text }]}>Create account</Text>
        <Text style={[styles.subtitle, { color: theme.colors.textSecondary }]}>
          Join NexaChat and start connecting today.
        </Text>

        <Pressable onPress={pickImage} style={styles.avatarWrap}>
          {avatar ? (
            <Image source={{ uri: avatar }} style={styles.avatarImage} />
          ) : (
            <View style={[styles.avatarPlaceholder, { backgroundColor: theme.colors.cardAlt }]}>
              <Icon name="camera" size={26} color={theme.colors.textSecondary} />
            </View>
          )}
          <View style={[styles.avatarBadge, { backgroundColor: theme.colors.primary, borderColor: theme.colors.background }]}>
            <Icon name="plus" size={12} color="#fff" />
          </View>
        </Pressable>

        <CustomInput label="Full Name" value={form.fullName} onChangeText={update('fullName')} placeholder="Jordan Lee" icon="user" error={fieldErrors.fullName} />
        <CustomInput label="Username" value={form.username} onChangeText={update('username')} placeholder="jordan.lee" icon="at-sign" error={fieldErrors.username} />
        <CustomInput label="Email" value={form.email} onChangeText={update('email')} placeholder="you@example.com" icon="mail" keyboardType="email-address" error={fieldErrors.email} />
        <CustomInput label="Phone Number" value={form.phone} onChangeText={update('phone')} placeholder="+1 555 123 4567" icon="phone" keyboardType="phone-pad" error={fieldErrors.phone} />
        <CustomInput label="Password" value={form.password} onChangeText={update('password')} placeholder="Create a password" icon="lock" secureTextEntry error={fieldErrors.password} />
        <CustomInput label="Confirm Password" value={form.confirmPassword} onChangeText={update('confirmPassword')} placeholder="Re-enter your password" icon="lock" secureTextEntry error={fieldErrors.confirmPassword} />

        {error ? <Text style={[styles.formError, { color: theme.colors.error }]}>{error}</Text> : null}

        <Pressable style={styles.termsRow} onPress={() => setAgreed((v) => !v)}>
          <Checkbox checked={agreed} onToggle={() => setAgreed((v) => !v)} />
          <Text style={[styles.termsText, { color: theme.colors.textSecondary }]}>
            I agree to the <Text style={{ color: theme.colors.primary, fontWeight: '600' }}>Terms & Conditions</Text> and{' '}
            <Text style={{ color: theme.colors.primary, fontWeight: '600' }}>Privacy Policy</Text>
          </Text>
        </Pressable>
        {fieldErrors.agreed ? <Text style={[styles.formError, { color: theme.colors.error }]}>{fieldErrors.agreed}</Text> : null}

        <CustomButton title="Create Account" onPress={handleSignup} loading={status === 'loading'} style={{ marginTop: 20 }} />

        <View style={styles.footerRow}>
          <Text style={{ color: theme.colors.textSecondary }}>Already have an account? </Text>
          <Pressable onPress={() => navigation.navigate(ROUTES.LOGIN)}>
            <Text style={{ color: theme.colors.primary, fontWeight: '700' }}>Log In</Text>
          </Pressable>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
  },
  subtitle: {
    fontSize: 14.5,
    marginTop: 8,
    marginBottom: 20,
    lineHeight: 20,
  },
  avatarWrap: {
    alignSelf: 'center',
    marginBottom: 24,
  },
  avatarImage: {
    width: 92,
    height: 92,
    borderRadius: 46,
  },
  avatarPlaceholder: {
    width: 92,
    height: 92,
    borderRadius: 46,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarBadge: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
  },
  formError: {
    fontSize: 13,
    marginTop: -6,
    marginBottom: 10,
    fontWeight: '500',
  },
  termsRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    marginTop: 4,
  },
  termsText: {
    flex: 1,
    fontSize: 12.5,
    lineHeight: 18,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 24,
  },
});
