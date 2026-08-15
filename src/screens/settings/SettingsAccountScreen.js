import React, { useState } from 'react';
import { ScrollView, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../../theme/ThemeProvider';
import { ROUTES } from '../../constants/routes';
import { useAuth } from '../../context/AuthContext';

import ScreenContainer from '../../components/common/ScreenContainer';
import Header from '../../components/common/Header';
import SettingsRow from '../../components/common/SettingsRow';
import Divider from '../../components/common/Divider';
import BottomSheet from '../../components/common/BottomSheet';
import CustomButton from '../../components/common/CustomButton';

export default function SettingsAccountScreen() {
  const theme = useTheme();
  const navigation = useNavigation();
  const { logout } = useAuth();
  const [deleteVisible, setDeleteVisible] = useState(false);

  const handleDeleteAccount = async () => {
    setDeleteVisible(false);
    await logout();
    // No manual navigation needed - RootNavigator watches isAuthenticated
    // and automatically swaps to the Auth stack when it flips to false.
  };

  return (
    <ScreenContainer>
      <Header title="Account" showBack />
      <ScrollView>
        <SettingsRow icon="user" label="Edit Profile" onPress={() => navigation.navigate(ROUTES.EDIT_PROFILE)} />
        <Divider inset={62} />
        <SettingsRow icon="lock" label="Change Password" onPress={() => navigation.navigate(ROUTES.SETTINGS_SECURITY)} />
        <Divider inset={62} />
        <SettingsRow icon="mail" label="Email Address" description="2000vermapreet@gmail.com" onPress={() => {}} />
        <Divider inset={62} />
        <SettingsRow icon="phone" label="Phone Number" onPress={() => {}} />
        <Divider inset={62} />
        <SettingsRow icon="lock" label="Privacy" onPress={() => navigation.navigate(ROUTES.SETTINGS_PRIVACY)} />
        <Divider inset={62} />
        <SettingsRow icon="trash-2" label="Delete Account" danger onPress={() => setDeleteVisible(true)} />
      </ScrollView>

      <BottomSheet visible={deleteVisible} onClose={() => setDeleteVisible(false)}>
        <Text style={{ color: theme.colors.text, fontSize: 16, fontWeight: '700', marginBottom: 4 }}>
          Delete your account?
        </Text>
        <Text style={{ color: theme.colors.textSecondary, fontSize: 13.5, marginBottom: 16, lineHeight: 19 }}>
          This will permanently delete your profile, posts, messages and all associated data. This action
          cannot be undone.
        </Text>
        <CustomButton title="Delete Account" variant="danger" onPress={handleDeleteAccount} style={{ marginBottom: 10 }} />
        <CustomButton title="Cancel" variant="ghost" onPress={() => setDeleteVisible(false)} />
      </BottomSheet>
    </ScreenContainer>
  );
}
