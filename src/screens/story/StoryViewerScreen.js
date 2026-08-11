import React, { useState } from 'react';
import { View, Text, Image, Pressable, TextInput, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSelector, useDispatch } from 'react-redux';

import { selectUserById } from '../../redux/slices/userSlice';
import { markStorySeen } from '../../redux/slices/storySlice';
import { formatRelativeTime } from '../../utils/formatTime';
import Avatar from '../../components/common/Avatar';
import Icon from '../../components/common/Icon';
import StoryProgressBar from '../../components/story/StoryProgressBar';

export default function StoryViewerScreen({ navigation, route }) {
  const dispatch = useDispatch();
  const { stories = [], startIndex = 0 } = route.params || {};
  const [storyIndex, setStoryIndex] = useState(startIndex);
  const [itemIndex, setItemIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reply, setReply] = useState('');

  const story = stories[storyIndex];
  const user = useSelector((state) => (story ? selectUserById(state, story.userId) : null));

  if (!story || !user) {
    return (
      <View style={styles.container}>
        <SafeAreaView>
          <Pressable style={styles.closeBtn} onPress={() => navigation.goBack()}>
            <Icon name="x" size={26} color="#fff" />
          </Pressable>
        </SafeAreaView>
      </View>
    );
  }

  const item = story.items[itemIndex];

  const goNextItem = () => {
    if (itemIndex < story.items.length - 1) {
      setItemIndex(itemIndex + 1);
    } else {
      dispatch(markStorySeen(story.id));
      if (storyIndex < stories.length - 1) {
        setStoryIndex(storyIndex + 1);
        setItemIndex(0);
      } else {
        navigation.goBack();
      }
    }
  };

  const goPrevItem = () => {
    if (itemIndex > 0) {
      setItemIndex(itemIndex - 1);
    } else if (storyIndex > 0) {
      setStoryIndex(storyIndex - 1);
      setItemIndex(0);
    }
  };

  return (
    <View style={styles.container}>
      <Image source={{ uri: item.url }} style={StyleSheet.absoluteFill} resizeMode="cover" />
      <View style={styles.overlay} />

      <SafeAreaView style={styles.safeArea}>
        <StoryProgressBar
          count={story.items.length}
          activeIndex={itemIndex}
          duration={item.duration}
          paused={paused}
          onComplete={goNextItem}
        />

        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Avatar uri={user.avatar} name={user.fullName} size={36} />
            <View style={{ marginLeft: 10 }}>
              <Text style={styles.username}>{user.username}</Text>
              <Text style={styles.time}>{formatRelativeTime(story.createdAt)}</Text>
            </View>
          </View>
          <Pressable onPress={() => navigation.goBack()} hitSlop={10}>
            <Icon name="x" size={24} color="#fff" />
          </Pressable>
        </View>

        <View style={styles.tapZones}>
          <Pressable style={{ flex: 1 }} onPress={goPrevItem} onLongPress={() => setPaused(true)} onPressOut={() => setPaused(false)} />
          <Pressable style={{ flex: 1 }} onPress={goNextItem} onLongPress={() => setPaused(true)} onPressOut={() => setPaused(false)} />
        </View>

        <View style={styles.footer}>
          <View style={styles.replyRow}>
            <TextInput
              value={reply}
              onChangeText={setReply}
              placeholder="Send a reply..."
              placeholderTextColor="rgba(255,255,255,0.7)"
              style={styles.replyInput}
            />
            <Pressable hitSlop={10}>
              <Icon name="heart" family="Ionicons" size={26} color="#fff" />
            </Pressable>
            <Pressable hitSlop={10}>
              <Icon name="send" size={22} color="#fff" />
            </Pressable>
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.15)',
  },
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingTop: 12,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  username: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
  },
  time: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: 11,
    marginTop: 1,
  },
  closeBtn: {
    padding: 16,
  },
  tapZones: {
    flex: 1,
    flexDirection: 'row',
  },
  footer: {
    paddingHorizontal: 14,
    paddingBottom: 16,
  },
  replyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  replyInput: {
    flex: 1,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.5)',
    paddingHorizontal: 16,
    color: '#fff',
  },
});
