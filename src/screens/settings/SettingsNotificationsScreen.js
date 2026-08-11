import React from 'react';
import { ScrollView, Text, StyleSheet } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

import { useTheme } from '../../theme/ThemeProvider';
import { selectSettings, toggleSetting } from '../../redux/slices/settingsSlice';

import ScreenContainer from '../../components/common/ScreenContainer';
import Header from '../../components/common/Header';
import SettingsRow from '../../components/common/SettingsRow';
import Divider from '../../components/common/Divider';

const ROWS = [
  { key: 'pushEnabled', icon: 'bell', label: 'Push Notifications' },
  { key: 'messages', icon: 'message-circle', label: 'Messages' },
  { key: 'likes', icon: 'heart', label: 'Likes' },
  { key: 'comments', icon: 'message-square', label: 'Comments' },
  { key: 'followers', icon: 'user-plus', label: 'New Followers' },
  { key: 'stories', icon: 'film', label: 'Stories' },
];

export default function SettingsNotificationsScreen() {
  const theme = useTheme();
  const dispatch = useDispatch();
  const settings = useSelector(selectSettings);

  return (
    <ScreenContainer>
      <Header title="Notifications" showBack />
      <ScrollView>
        <Text style={[styles.sectionTitle, { color: theme.colors.textSecondary }]}>PUSH NOTIFICATIONS</Text>
        {ROWS.map((row, index) => (
          <React.Fragment key={row.key}>
            <SettingsRow
              icon={row.icon}
              label={row.label}
              type="toggle"
              value={settings.notifications[row.key]}
              onToggle={() => dispatch(toggleSetting({ group: 'notifications', key: row.key }))}
            />
            {index < ROWS.length - 1 && <Divider inset={62} />}
          </React.Fragment>
        ))}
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
