import React, { useState } from 'react';
import { FlatList } from 'react-native';

import { users } from '../../constants/mockData';
import ScreenContainer from '../../components/common/ScreenContainer';
import Header from '../../components/common/Header';
import EmptyState from '../../components/common/EmptyState';
import UserCard from '../../components/common/UserCard';
import CustomButton from '../../components/common/CustomButton';

export default function BlockedUsersScreen() {
  const [blockedIds, setBlockedIds] = useState([users[6].id, users[8].id]);
  const blockedUsers = users.filter((u) => blockedIds.includes(u.id));

  const unblock = (id) => setBlockedIds((prev) => prev.filter((x) => x !== id));

  return (
    <ScreenContainer>
      <Header title="Blocked Users" showBack />
      <FlatList
        data={blockedUsers}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <UserCard
            user={item}
            subtitle="Blocked"
            rightElement={<CustomButton title="Unblock" size="sm" fullWidth={false} variant="secondary" onPress={() => unblock(item.id)} />}
          />
        )}
        ListEmptyComponent={<EmptyState icon="user-x" title="No blocked users" description="Users you block will appear here." />}
      />
    </ScreenContainer>
  );
}
