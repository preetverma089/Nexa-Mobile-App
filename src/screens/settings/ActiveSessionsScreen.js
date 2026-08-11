import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

import { useTheme } from '../../theme/ThemeProvider';
import ScreenContainer from '../../components/common/ScreenContainer';
import Header from '../../components/common/Header';
import Icon from '../../components/common/Icon';
import CustomButton from '../../components/common/CustomButton';

const INITIAL_SESSIONS = [
  { id: '1', device: 'iPhone 16 Pro Max', location: 'San Francisco, CA', current: true, icon: 'smartphone' },
  { id: '2', device: 'MacBook Pro', location: 'San Francisco, CA', current: false, icon: 'monitor' },
  { id: '3', device: 'iPad Air', location: 'Oakland, CA', current: false, icon: 'tablet' },
];

export default function ActiveSessionsScreen() {
  const theme = useTheme();
  const [sessions, setSessions] = useState(INITIAL_SESSIONS);

  const revoke = (id) => setSessions((prev) => prev.filter((s) => s.id !== id));

  return (
    <ScreenContainer>
      <Header title="Active Sessions" showBack />
      <FlatList
        data={sessions}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 16, gap: 12 }}
        renderItem={({ item }) => (
          <View style={[styles.card, { backgroundColor: theme.colors.card, ...theme.shadows.sm }]}>
            <View style={[styles.iconWrap, { backgroundColor: theme.colors.cardAlt }]}>
              <Icon name={item.icon} size={20} color={theme.colors.primary} />
            </View>
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={[styles.device, { color: theme.colors.text }]}>
                {item.device} {item.current && <Text style={{ color: theme.colors.accent, fontSize: 12 }}>· This device</Text>}
              </Text>
              <Text style={[styles.location, { color: theme.colors.textSecondary }]}>{item.location}</Text>
            </View>
            {!item.current && (
              <CustomButton title="Log out" size="sm" fullWidth={false} variant="secondary" onPress={() => revoke(item.id)} />
            )}
          </View>
        )}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 16,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  device: {
    fontSize: 14.5,
    fontWeight: '600',
  },
  location: {
    fontSize: 12.5,
    marginTop: 3,
  },
});
