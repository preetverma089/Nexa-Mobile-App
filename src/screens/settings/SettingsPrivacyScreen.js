import React from 'react';
import { ScrollView, Text, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';

import { useTheme } from '../../theme/ThemeProvider';
import { ROUTES } from '../../constants/routes';
import { selectSettings, toggleSetting } from '../../redux/slices/settingsSlice';

import ScreenContainer from '../../components/common/ScreenContainer';
import Header from '../../components/common/Header';
import SettingsRow from '../../components/common/SettingsRow';
import Divider from '../../components/common/Divider';

export default function SettingsPrivacyScreen() {
  const theme = useTheme();
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const settings = useSelector(selectSettings);

  return (
    <ScreenContainer>
      <Header title="Privacy" showBack />
      <ScrollView>
        <Text style={[styles.sectionTitle, { color: theme.colors.textSecondary }]}>ACCOUNT PRIVACY</Text>
        <SettingsRow
          icon="lock"
          label="Private Account"
          description="Only approved followers can see your posts"
          type="toggle"
          value={settings.privacy.privateAccount}
          onToggle={() => dispatch(toggleSetting({ group: 'privacy', key: 'privateAccount' }))}
        />
        <Divider inset={62} />
        <SettingsRow
          icon="wifi"
          label="Show Online Status"
          type="toggle"
          value={settings.privacy.showOnlineStatus}
          onToggle={() => dispatch(toggleSetting({ group: 'privacy', key: 'showOnlineStatus' }))}
        />
        <Divider inset={62} />
        <SettingsRow
          icon="check-circle"
          label="Read Receipts"
          type="toggle"
          value={settings.privacy.readReceipts}
          onToggle={() => dispatch(toggleSetting({ group: 'privacy', key: 'readReceipts' }))}
        />
        <Divider inset={62} />
        <SettingsRow
          icon="clock"
          label="Show Last Seen"
          type="toggle"
          value={settings.privacy.showLastSeen}
          onToggle={() => dispatch(toggleSetting({ group: 'privacy', key: 'showLastSeen' }))}
        />

        <Text style={[styles.sectionTitle, { color: theme.colors.textSecondary }]}>MANAGE</Text>
        <SettingsRow icon="user-x" label="Blocked Users" onPress={() => navigation.navigate(ROUTES.BLOCKED_USERS)} />
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.5,
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 8,
  },
});
