import React, { useMemo, useState } from 'react';
import { View, Text, Image, FlatList, Pressable, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSelector } from 'react-redux';

import { useTheme } from '../../theme/ThemeProvider';
import { ROUTES } from '../../constants/routes';
import { users, groups, hashtags, posts } from '../../constants/mockData';

import ScreenContainer from '../../components/common/ScreenContainer';
import SearchBar from '../../components/common/SearchBar';
import UserCard from '../../components/common/UserCard';
import EmptyState from '../../components/common/EmptyState';
import Icon from '../../components/common/Icon';

const TABS = ['People', 'Posts', 'Groups', 'Hashtags'];

export default function SearchScreen() {
  const theme = useTheme();
  const navigation = useNavigation();
  const [query, setQuery] = useState('');
  const [activeTab, setActiveTab] = useState('People');

  const q = query.trim().toLowerCase();

  const filteredUsers = useMemo(
    () => (!q ? users : users.filter((u) => u.fullName.toLowerCase().includes(q) || u.username.toLowerCase().includes(q))),
    [q],
  );
  const filteredGroups = useMemo(() => (!q ? groups : groups.filter((g) => g.name.toLowerCase().includes(q))), [q]);
  const filteredHashtags = useMemo(() => (!q ? hashtags : hashtags.filter((h) => h.tag.toLowerCase().includes(q))), [q]);
  const filteredPosts = useMemo(
    () => (!q ? posts : posts.filter((p) => p.caption.toLowerCase().includes(q) || p.hashtags?.some((h) => h.includes(q)))),
    [q],
  );

  return (
    <ScreenContainer edges={['top']}>
      <View style={styles.searchRow}>
        <SearchBar value={query} onChangeText={setQuery} placeholder="Search NexaChat" autoFocus onCancel={() => navigation.goBack()} />
      </View>

      <View style={[styles.tabsRow, { borderBottomColor: theme.colors.divider }]}>
        {TABS.map((tab) => {
          const active = tab === activeTab;
          return (
            <Pressable key={tab} onPress={() => setActiveTab(tab)} style={styles.tab}>
              <Text style={[styles.tabText, { color: active ? theme.colors.primary : theme.colors.textSecondary }]}>{tab}</Text>
              {active && <View style={[styles.tabIndicator, { backgroundColor: theme.colors.primary }]} />}
            </Pressable>
          );
        })}
      </View>

      {activeTab === 'People' && (
        <FlatList
          data={filteredUsers}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <UserCard user={item} subtitle={item.isOnline ? 'Online' : 'Offline'} onPress={() => navigation.navigate(ROUTES.USER_PROFILE, { userId: item.id })} />
          )}
          ListEmptyComponent={<EmptyState icon="users" title="No people found" />}
        />
      )}
      {activeTab === 'Posts' && (
        <FlatList
          data={filteredPosts}
          keyExtractor={(item) => item.id}
          numColumns={3}
          renderItem={({ item }) => (
            <Pressable onPress={() => navigation.navigate(ROUTES.POST_DETAILS, { postId: item.id })} style={styles.postCell}>
              <Image source={{ uri: item.images[0] }} style={styles.postImage} />
            </Pressable>
          )}
          ListEmptyComponent={<EmptyState icon="image" title="No posts found" />}
        />
      )}
      {activeTab === 'Groups' && (
        <FlatList
          data={filteredGroups}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <UserCard
              user={{ avatar: item.avatar, fullName: item.name, username: item.name }}
              subtitle={`${item.memberIds.length} members`}
              onPress={() => {}}
            />
          )}
          ListEmptyComponent={<EmptyState icon="users" title="No groups found" />}
        />
      )}
      {activeTab === 'Hashtags' && (
        <FlatList
          data={filteredHashtags}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <Pressable style={styles.hashtagRow} onPress={() => navigation.navigate(ROUTES.HASHTAG_FEED, { tag: item.tag })}>
              <View style={[styles.hashIcon, { backgroundColor: theme.colors.cardAlt }]}>
                <Icon name="hash" size={18} color={theme.colors.primary} />
              </View>
              <View style={{ marginLeft: 12 }}>
                <Text style={{ color: theme.colors.text, fontWeight: '600', fontSize: 14.5 }}>{item.tag}</Text>
                <Text style={{ color: theme.colors.textSecondary, fontSize: 12.5, marginTop: 2 }}>
                  {item.posts.toLocaleString()} posts
                </Text>
              </View>
            </Pressable>
          )}
          ListEmptyComponent={<EmptyState icon="hash" title="No hashtags found" />}
        />
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  searchRow: {
    paddingHorizontal: 16,
    marginBottom: 4,
  },
  tabsRow: {
    flexDirection: 'row',
    borderBottomWidth: StyleSheet.hairlineWidth,
    marginBottom: 4,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
  },
  tabText: {
    fontSize: 13.5,
    fontWeight: '600',
  },
  tabIndicator: {
    height: 2,
    width: '60%',
    borderRadius: 1,
    marginTop: 8,
  },
  postCell: {
    flex: 1 / 3,
    aspectRatio: 1,
    padding: 1,
  },
  postImage: {
    width: '100%',
    height: '100%',
    backgroundColor: '#E5E7EB',
  },
  hashtagRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  hashIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
