import React from 'react';
import { View, Text, Image, ScrollView, FlatList, Pressable, StyleSheet, useWindowDimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSelector } from 'react-redux';

import { useTheme } from '../../theme/ThemeProvider';
import { ROUTES } from '../../constants/routes';
import { users, groups, hashtags, posts } from '../../constants/mockData';

import ScreenContainer from '../../components/common/ScreenContainer';
import Header from '../../components/common/Header';
import UserCard from '../../components/common/UserCard';
import Avatar from '../../components/common/Avatar';
import Icon from '../../components/common/Icon';

function SectionTitle({ title, theme }) {
  return <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>{title}</Text>;
}

export default function DiscoverScreen() {
  const theme = useTheme();
  const navigation = useNavigation();
  const { width } = useWindowDimensions();
  const cellSize = (width - 40) / 3;

  return (
    <ScreenContainer edges={['top']}>
      <Header title="Discover" showBack />
      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        <SectionTitle title="Suggested for you" theme={theme} />
        <FlatList
          horizontal
          data={users.slice(0, 8)}
          keyExtractor={(item) => item.id}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 16, gap: 12 }}
          renderItem={({ item }) => (
            <Pressable
              style={[styles.suggestedCard, { backgroundColor: theme.colors.card, ...theme.shadows.sm }]}
              onPress={() => navigation.navigate(ROUTES.USER_PROFILE, { userId: item.id })}
            >
              <Avatar uri={item.avatar} name={item.fullName} size={64} />
              <Text numberOfLines={1} style={[styles.suggestedName, { color: theme.colors.text }]}>
                {item.fullName}
              </Text>
              <Text style={[styles.suggestedFollowers, { color: theme.colors.textSecondary }]}>
                {item.followers.toLocaleString()} followers
              </Text>
            </Pressable>
          )}
        />

        <SectionTitle title="Trending hashtags" theme={theme} />
        <View style={styles.hashtagWrap}>
          {hashtags.map((h) => (
            <Pressable
              key={h.id}
              style={[styles.hashtagChip, { backgroundColor: theme.colors.cardAlt }]}
              onPress={() => navigation.navigate(ROUTES.HASHTAG_FEED, { tag: h.tag })}
            >
              <Text style={{ color: theme.colors.primary, fontWeight: '600', fontSize: 13.5 }}>{h.tag}</Text>
              <Text style={{ color: theme.colors.textSecondary, fontSize: 11.5, marginTop: 2 }}>
                {(h.posts / 1000).toFixed(0)}K posts
              </Text>
            </Pressable>
          ))}
        </View>

        <SectionTitle title="Suggested groups" theme={theme} />
        {groups.map((g) => (
          <UserCard
            key={g.id}
            user={{ avatar: g.avatar, fullName: g.name, username: g.name }}
            subtitle={`${g.memberIds.length} members`}
            onPress={() => {}}
            rightElement={<Icon name="chevron-right" size={18} color={theme.colors.textSecondary} />}
          />
        ))}

        <SectionTitle title="Trending posts" theme={theme} />
        <View style={styles.grid}>
          {posts.map((post) => (
            <Pressable
              key={post.id}
              style={{ width: cellSize, height: cellSize, margin: 2 }}
              onPress={() => navigation.navigate(ROUTES.POST_DETAILS, { postId: post.id })}
            >
              <Image source={{ uri: post.images[0] }} style={styles.gridImage} />
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  sectionTitle: {
    fontSize: 17,
    fontWeight: '800',
    paddingHorizontal: 16,
    marginTop: 22,
    marginBottom: 12,
  },
  suggestedCard: {
    width: 130,
    borderRadius: 16,
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 10,
  },
  suggestedName: {
    fontSize: 13,
    fontWeight: '700',
    marginTop: 10,
  },
  suggestedFollowers: {
    fontSize: 11,
    marginTop: 3,
    textAlign: 'center',
  },
  hashtagWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    gap: 10,
  },
  hashtagChip: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 14,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 14,
  },
  gridImage: {
    width: '100%',
    height: '100%',
    borderRadius: 8,
    backgroundColor: '#E5E7EB',
  },
});
