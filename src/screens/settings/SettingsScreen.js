import React, { useState } from 'react';
import { ScrollView, Text, StyleSheet } from 'react-native';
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

export default function SettingsScreen() {
  const theme = useTheme();
  const navigation = useNavigation();
  const { logout } = useAuth();
  const [logoutVisible, setLogoutVisible] = useState(false);

  const handleLogout = async () => {
    setLogoutVisible(false);
    await logout();
    // No manual navigation needed - RootNavigator watches isAuthenticated
    // and automatically swaps to the Auth stack when it flips to false.
  };

  return (
    <ScreenContainer>
      <Header title="Settings" showBack />
      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        <Text style={[styles.sectionTitle, { color: theme.colors.textSecondary }]}>ACCOUNT</Text>
        <SettingsRow icon="user" label="Account" description="Edit profile, password, email, phone" onPress={() => navigation.navigate(ROUTES.SETTINGS_ACCOUNT)} />
        <Divider inset={62} />
        <SettingsRow icon="lock" label="Privacy" description="Private account, last seen, blocked users" onPress={() => navigation.navigate(ROUTES.SETTINGS_PRIVACY)} />
        <Divider inset={62} />
        <SettingsRow icon="shield" label="Security" description="Password, two-factor, sessions" onPress={() => navigation.navigate(ROUTES.SETTINGS_SECURITY)} />

        <Text style={[styles.sectionTitle, { color: theme.colors.textSecondary }]}>PREFERENCES</Text>
        <SettingsRow icon="bell" label="Notifications" onPress={() => navigation.navigate(ROUTES.SETTINGS_NOTIFICATIONS)} />
        <Divider inset={62} />
        <SettingsRow icon="moon" label="Appearance" description="Light, dark or system theme" onPress={() => navigation.navigate(ROUTES.SETTINGS_APPEARANCE)} />
        <Divider inset={62} />
        <SettingsRow icon="message-circle" label="Chat" description="Wallpaper, media, font size" onPress={() => navigation.navigate(ROUTES.SETTINGS_CHAT)} />

        <Text style={[styles.sectionTitle, { color: theme.colors.textSecondary }]}>OTHER</Text>
        <SettingsRow icon="help-circle" label="Help & About" onPress={() => navigation.navigate(ROUTES.SETTINGS_HELP)} />
        <Divider inset={62} />
        <SettingsRow icon="log-out" label="Logout" danger onPress={() => setLogoutVisible(true)} />
      </ScrollView>

      <BottomSheet visible={logoutVisible} onClose={() => setLogoutVisible(false)}>
        <Text style={{ color: theme.colors.text, fontSize: 16, fontWeight: '700', marginBottom: 4 }}>Log out?</Text>
        <Text style={{ color: theme.colors.textSecondary, fontSize: 13.5, marginBottom: 16 }}>
          You can always log back in anytime.
        </Text>
        <CustomButton title="Log Out" variant="danger" onPress={handleLogout} style={{ marginBottom: 10 }} />
        <CustomButton title="Cancel" variant="ghost" onPress={() => setLogoutVisible(false)} />
      </BottomSheet>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.5,
    paddingHorizontal: 16,
    paddingTop: 22,
    paddingBottom: 8,
  },
});
