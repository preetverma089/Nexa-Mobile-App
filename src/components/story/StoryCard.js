import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useTheme } from '../../theme/ThemeProvider';
import Avatar from '../common/Avatar';
import Icon from '../common/Icon';

export default function StoryCard({ user, seen, isYourStory, onPress, onAddPress }) {
  const theme = useTheme();

  return (
    <Pressable onPress={onPress} style={styles.container}>
      <View>
        <Avatar
          uri={user.avatar}
          name={user.fullName}
          size={68}
          ring={!isYourStory}
          ringColors={seen ? [theme.colors.border, theme.colors.border] : theme.gradients.story}
        />
        {isYourStory && (
          <Pressable
            onPress={onAddPress}
            style={[styles.addBtn, { backgroundColor: theme.colors.primary, borderColor: theme.colors.background }]}
          >
            <Icon name="plus" size={13} color={theme.colors.white} />
          </Pressable>
        )}
      </View>
      <Text numberOfLines={1} style={[styles.name, { color: theme.colors.text }]}>
        {isYourStory ? 'Your Story' : user.fullName.split(' ')[0]}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    width: 76,
  },
  name: {
    fontSize: 12,
    marginTop: 6,
    fontWeight: '500',
  },
  addBtn: {
    position: 'absolute',
    bottom: 18,
    right: 0,
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
  },
});
