import React from 'react';
import { ScrollView, View, Text, Pressable, StyleSheet } from 'react-native';

import { useTheme } from '../../theme/ThemeProvider';
import { useSettings } from '../../context/SettingsContext';

import ScreenContainer from '../../components/common/ScreenContainer';
import Header from '../../components/common/Header';
import SettingsRow from '../../components/common/SettingsRow';
import Divider from '../../components/common/Divider';

const FONT_SIZES = ['small', 'medium', 'large'];

export default function SettingsChatScreen() {
  const theme = useTheme();
  const { chat, toggleSetting, setSettingValue } = useSettings();

  return (
    <ScreenContainer>
      <Header title="Chat Settings" showBack />
      <ScrollView>
        <SettingsRow
          icon="corner-down-left"
          label="Enter to Send"
          description="Return key sends your message"
          type="toggle"
          value={chat.enterToSend}
          onToggle={() => toggleSetting('chat', 'enterToSend')}
        />
        <Divider inset={62} />
        <SettingsRow
          icon="download"
          label="Auto-Download Media"
          type="toggle"
          value={chat.autoDownloadMedia}
          onToggle={() => toggleSetting('chat', 'autoDownloadMedia')}
        />
        <Divider inset={62} />
        <SettingsRow icon="image" label="Chat Wallpaper" description="Default" onPress={() => {}} />

        <Text style={[styles.sectionTitle, { color: theme.colors.textSecondary }]}>FONT SIZE</Text>
        <View style={styles.fontRow}>
          {FONT_SIZES.map((size) => {
            const active = chat.fontSize === size;
            return (
              <Pressable
                key={size}
                onPress={() => setSettingValue('chat', 'fontSize', size)}
                style={[
                  styles.fontChip,
                  { backgroundColor: active ? theme.colors.primary : theme.colors.cardAlt },
                ]}
              >
                <Text style={{ color: active ? '#fff' : theme.colors.text, fontWeight: '600', fontSize: 13 }}>
                  {size.charAt(0).toUpperCase() + size.slice(1)}
                </Text>
              </Pressable>
            );
          })}
        </View>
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
    paddingBottom: 10,
  },
  fontRow: {
    flexDirection: 'row',
    gap: 10,
    paddingHorizontal: 16,
  },
  fontChip: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 18,
  },
});
