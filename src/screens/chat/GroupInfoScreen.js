import React, { useState } from 'react';
import { View, Text, ScrollView, Image, Pressable, StyleSheet } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';

import { useTheme } from '../../theme/ThemeProvider';
import { ROUTES } from '../../constants/routes';
import { selectGroupById, leaveGroup } from '../../redux/slices/chatSlice';
import { selectUserById } from '../../redux/slices/userSlice';

import ScreenContainer from '../../components/common/ScreenContainer';
import Header from '../../components/common/Header';
import Avatar from '../../components/common/Avatar';
import UserCard from '../../components/common/UserCard';
import BottomSheet from '../../components/common/BottomSheet';
import ActionSheetItem from '../../components/common/ActionSheetItem';
import Icon from '../../components/common/Icon';
import IconButton from '../../components/common/IconButton';

function MemberRow({ userId, isAdmin }) {
  const theme = useTheme();
  const user = useSelector((state) => selectUserById(state, userId));
  if (!user) return null;
  return (
    <UserCard
      user={user}
      subtitle={user.isOnline ? 'Online' : 'Offline'}
      rightElement={
        isAdmin ? (
          <View style={[styles.adminBadge, { backgroundColor: theme.colors.cardAlt }]}>
            <Text style={{ color: theme.colors.primary, fontSize: 11, fontWeight: '700' }}>Admin</Text>
          </View>
        ) : null
      }
    />
  );
}

export default function GroupInfoScreen() {
  const theme = useTheme();
  const navigation = useNavigation();
  const route = useRoute();
  const dispatch = useDispatch();
  const group = useSelector((state) => selectGroupById(state, route.params?.groupId));
  const [sheetVisible, setSheetVisible] = useState(false);

  if (!group) {
    return (
      <ScreenContainer>
        <Header title="Group Info" showBack />
      </ScreenContainer>
    );
  }

  const handleLeave = async () => {
    setSheetVisible(false);
    await dispatch(leaveGroup(group.id));
    navigation.navigate(ROUTES.CHATS_TAB);
  };

  return (
    <ScreenContainer>
      <Header title="Group Info" showBack right={<IconButton name="more-vertical" onPress={() => setSheetVisible(true)} />} />
      <ScrollView>
        <View style={styles.heroSection}>
          <Avatar uri={group.avatar} name={group.name} size={100} />
          <Text style={[styles.groupName, { color: theme.colors.text }]}>{group.name}</Text>
          <Text style={[styles.memberCount, { color: theme.colors.textSecondary }]}>
            {group.memberIds.length} members
          </Text>
          {group.description ? (
            <Text style={[styles.description, { color: theme.colors.textSecondary }]}>{group.description}</Text>
          ) : null}
        </View>

        <View style={styles.actionsRow}>
          <Pressable style={styles.actionItem} onPress={() => navigation.navigate(ROUTES.CHAT_MEDIA)}>
            <View style={[styles.actionIcon, { backgroundColor: theme.colors.cardAlt }]}>
              <Icon name="image" size={20} color={theme.colors.primary} />
            </View>
            <Text style={[styles.actionLabel, { color: theme.colors.text }]}>Media</Text>
          </Pressable>
          <Pressable style={styles.actionItem}>
            <View style={[styles.actionIcon, { backgroundColor: theme.colors.cardAlt }]}>
              <Icon name="bell-off" size={20} color={theme.colors.primary} />
            </View>
            <Text style={[styles.actionLabel, { color: theme.colors.text }]}>Mute</Text>
          </Pressable>
          <Pressable style={styles.actionItem}>
            <View style={[styles.actionIcon, { backgroundColor: theme.colors.cardAlt }]}>
              <Icon name="user-plus" size={20} color={theme.colors.primary} />
            </View>
            <Text style={[styles.actionLabel, { color: theme.colors.text }]}>Add</Text>
          </Pressable>
        </View>

        <Text style={[styles.sectionTitle, { color: theme.colors.textSecondary }]}>
          {group.memberIds.length} MEMBERS
        </Text>
        {group.memberIds.map((id) => (
          <MemberRow key={id} userId={id} isAdmin={group.admins.includes(id)} />
        ))}

        <Pressable style={styles.leaveRow} onPress={() => setSheetVisible(true)}>
          <Icon name="log-out" size={20} color={theme.colors.error} />
          <Text style={[styles.leaveText, { color: theme.colors.error }]}>Leave Group</Text>
        </Pressable>
      </ScrollView>

      <BottomSheet visible={sheetVisible} onClose={() => setSheetVisible(false)}>
        <ActionSheetItem icon="bell-off" label="Mute notifications" onPress={() => setSheetVisible(false)} />
        <ActionSheetItem icon="log-out" label="Leave group" destructive onPress={handleLeave} />
      </BottomSheet>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  heroSection: {
    alignItems: 'center',
    paddingVertical: 24,
    paddingHorizontal: 24,
  },
  groupName: {
    fontSize: 20,
    fontWeight: '800',
    marginTop: 14,
  },
  memberCount: {
    fontSize: 13,
    marginTop: 4,
  },
  description: {
    fontSize: 13.5,
    textAlign: 'center',
    marginTop: 10,
    lineHeight: 19,
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 16,
  },
  actionItem: {
    alignItems: 'center',
  },
  actionIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  actionLabel: {
    fontSize: 12,
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    paddingHorizontal: 16,
    paddingVertical: 10,
    letterSpacing: 0.5,
  },
  adminBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },
  leaveRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  leaveText: {
    fontSize: 15,
    fontWeight: '600',
  },
});
