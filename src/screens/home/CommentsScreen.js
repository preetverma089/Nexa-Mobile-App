import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TextInput, Pressable, StyleSheet } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';

import { useTheme } from '../../theme/ThemeProvider';
import { feedService } from '../../services/api';
import { incrementCommentCount } from '../../redux/slices/feedSlice';
import { selectUserById } from '../../redux/slices/userSlice';
import { currentUser } from '../../constants/mockData';
import { formatRelativeTime } from '../../utils/formatTime';

import ScreenContainer from '../../components/common/ScreenContainer';
import Header from '../../components/common/Header';
import Avatar from '../../components/common/Avatar';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import EmptyState from '../../components/common/EmptyState';
import IconButton from '../../components/common/IconButton';

function CommentRow({ comment }) {
  const theme = useTheme();
  const user = useSelector((state) => selectUserById(state, comment.userId));

  return (
    <View style={styles.commentRow}>
      <Avatar uri={user?.avatar} name={user?.fullName} size={38} />
      <View style={{ marginLeft: 10, flex: 1 }}>
        <Text style={{ color: theme.colors.text, fontSize: 13.5 }}>
          <Text style={{ fontWeight: '700' }}>{user?.username || 'user'}</Text> {comment.text}
        </Text>
        <Text style={{ color: theme.colors.textSecondary, fontSize: 11.5, marginTop: 3 }}>
          {formatRelativeTime(comment.createdAt)}
        </Text>
      </View>
    </View>
  );
}

export default function CommentsScreen({ route }) {
  const theme = useTheme();
  const dispatch = useDispatch();
  const postId = route?.params?.postId;
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [text, setText] = useState('');

  useEffect(() => {
    let mounted = true;
    feedService.getComments(postId).then((data) => {
      if (mounted) {
        setComments(data);
        setLoading(false);
      }
    });
    return () => {
      mounted = false;
    };
  }, [postId]);

  const handleSend = async () => {
    if (!text.trim()) return;
    const comment = await feedService.addComment(postId, text.trim());
    setComments((prev) => [...prev, comment]);
    dispatch(incrementCommentCount(postId));
    setText('');
  };

  return (
    <ScreenContainer avoidKeyboard>
      <Header title="Comments" showBack />
      {loading ? (
        <LoadingSpinner fullscreen />
      ) : (
        <FlatList
          data={comments}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <CommentRow comment={item} />}
          contentContainerStyle={{ paddingVertical: 8, flexGrow: 1 }}
          ListEmptyComponent={
            <EmptyState icon="message-circle" title="No comments yet" description="Be the first to share your thoughts." />
          }
        />
      )}
      <View style={[styles.inputRow, { borderTopColor: theme.colors.divider }]}>
        <Avatar uri={currentUser.avatar} name={currentUser.fullName} size={34} />
        <TextInput
          value={text}
          onChangeText={setText}
          placeholder="Add a comment..."
          placeholderTextColor={theme.colors.textSecondary}
          style={[styles.input, { color: theme.colors.text, backgroundColor: theme.colors.inputBackground }]}
        />
        <IconButton name="send" onPress={handleSend} color={theme.colors.primary} />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  commentRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderTopWidth: StyleSheet.hairlineWidth,
    gap: 10,
  },
  input: {
    flex: 1,
    height: 42,
    borderRadius: 21,
    paddingHorizontal: 16,
    fontSize: 14,
  },
});
