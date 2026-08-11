import React from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';

import { useTheme } from '../../theme/ThemeProvider';
import ScreenContainer from '../../components/common/ScreenContainer';
import Header from '../../components/common/Header';
import SettingsRow from '../../components/common/SettingsRow';
import Divider from '../../components/common/Divider';

export default function SettingsHelpScreen() {
  const theme = useTheme();

  return (
    <ScreenContainer>
      <Header title="Help & About" showBack />
      <ScrollView>
        <SettingsRow icon="help-circle" label="Help Center" onPress={() => {}} />
        <Divider inset={62} />
        <SettingsRow icon="message-square" label="Contact Support" onPress={() => {}} />
        <Divider inset={62} />
        <SettingsRow icon="file-text" label="Terms of Service" onPress={() => {}} />
        <Divider inset={62} />
        <SettingsRow icon="shield" label="Privacy Policy" onPress={() => {}} />

        <View style={styles.footer}>
          <Text style={[styles.appName, { color: theme.colors.text }]}>NexaChat</Text>
          <Text style={[styles.version, { color: theme.colors.textSecondary }]}>Version 1.0.0</Text>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  footer: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  appName: {
    fontSize: 16,
    fontWeight: '700',
  },
  version: {
    fontSize: 12.5,
    marginTop: 4,
  },
});
