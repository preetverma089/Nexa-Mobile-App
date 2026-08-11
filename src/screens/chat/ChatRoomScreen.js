import React, { useEffect, useState, useRef } from 'react';
import { View, Text, FlatList, Pressable, StyleSheet } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { launchImageLibrary } from 'react-native-image-picker';

import { useTheme } from '../../theme/ThemeProvider';
import { ROUTES } from '../../constants/routes';
import { selectConversationById, selectGroupById, markConversationRead, selectIsTyping } from '../../redux/slices/chatSlice';
import { selectUserById } from '../../redux/slices/userSlice';
import {
  fetchMessages,
  sendMessage,
  deleteMessage,
  selectMessagesForConversation,
  selectMessagesStatus,
} from '../../redux/slices/messageSlice';

import ScreenContainer from '../../components/common/ScreenContainer';
import Avatar from '../../components/common/Avatar';
import IconButton from '../../components/common/IconButton';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import EmptyState from '../../components/common/EmptyState';
import BottomSheet from '../../components/common/BottomSheet';
import ActionSheetItem from '../../components/common/ActionSheetItem';
import TypingIndicator from '../../components/common/TypingIndicator';
import MessageBubble from '../../components/chat/MessageBubble';
import ChatComposer from '../../components/chat/ChatComposer';

function MessageRow({ message, isGroup, onLongPress, onReply }) {
  const isOwn = message.senderId === 'u0';
  const sender = useSelector((state) => (isGroup && !isOwn ? selectUserById(state, message.senderId) : null));

  return (
    <MessageBubble
      message={message}
      isOwn={isOwn}
      senderName={sender?.fullName}
      onLongPress={onLongPress}
      onReply={onReply}
    />
  );
}

export default function ChatRoomScreen() {
  const theme = useTheme();
  const navigation = useNavigation();
  const route = useRoute();
  const dispatch = useDispatch();
  const conversationId = route.params?.conversationId;

  const conversation = useSelector((state) => selectConversationById(state, conversationId));
  const isGroup = conversation?.type === 'group';
  const directUser = useSelector((state) =>
    !isGroup && conversation ? selectUserById(state, conversation.userId) : null,
  );
  const group = useSelector((state) => (isGroup && conversation ? selectGroupById(state, conversation.groupId) : null));
  const messages = useSelector((state) => selectMessagesForConversation(state, conversationId));
  const status = useSelector((state) => selectMessagesStatus(state, conversationId));
  const isTyping = useSelector((state) => selectIsTyping(state, conversationId));

  const [replyTo, setReplyTo] = useState(null);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [attachmentSheetVisible, setAttachmentSheetVisible] = useState(false);
  const listRef = useRef(null);

  useEffect(() => {
    if (!conversationId) return;
    dispatch(fetchMessages(conversationId));
    dispatch(markConversationRead(conversationId));
  }, [conversationId, dispatch]);

  if (!conversation) {
    return (
      <ScreenContainer>
        <EmptyState icon="message-circle" title="Conversation not found" />
      </ScreenContainer>
    );
  }

  const title = isGroup ? group?.name : directUser?.fullName;
  const subtitle = isGroup
    ? `${group?.memberIds?.length || 0} members`
    : directUser?.isOnline
    ? 'Online'
    : 'Offline';
  const avatar = isGroup ? group?.avatar : directUser?.avatar;

  const handleSend = (text) => {
    dispatch(
      sendMessage({
        conversationId,
        type: 'text',
        text,
        replyTo: replyTo?.text || replyTo?.type,
      }),
    );
    setReplyTo(null);
  };

  const handleSendVoice = () => {
    dispatch(sendMessage({ conversationId, type: 'voice', duration: Math.floor(5 + Math.random() * 30) }));
  };

  const handlePickImage = async () => {
    setAttachmentSheetVisible(false);
    try {
      const result = await launchImageLibrary({ mediaType: 'photo', quality: 0.85 });
      if (!result.didCancel && result.assets?.[0]?.uri) {
        dispatch(sendMessage({ conversationId, type: 'image', imageUrl: result.assets[0].uri }));
      }
    } catch (e) {
      // picker unavailable
    }
  };

  const handleSendDocument = () => {
    setAttachmentSheetVisible(false);
    dispatch(sendMessage({ conversationId, type: 'document', fileName: 'Project_Brief.pdf', fileSize: '2.4 MB' }));
  };

  const handleSendLocation = () => {
    setAttachmentSheetVisible(false);
    dispatch(sendMessage({ conversationId, type: 'location', locationName: 'Current Location' }));
  };

  return (
    <ScreenContainer avoidKeyboard edges={['top']}>
      <View style={[styles.header, { borderBottomColor: theme.colors.divider }]}>
        <IconButton name="arrow-left" onPress={() => navigation.goBack()} />
        <Pressable
          style={styles.headerCenter}
          onPress={() => isGroup && navigation.navigate(ROUTES.GROUP_INFO, { groupId: group?.id })}
        >
          <Avatar uri={avatar} name={title} size={38} showOnline={!isGroup} isOnline={directUser?.isOnline} />
          <View style={{ marginLeft: 10 }}>
            <Text numberOfLines={1} style={[styles.headerTitle, { color: theme.colors.text }]}>
              {title || 'Chat'}
            </Text>
            <Text style={[styles.headerSubtitle, { color: theme.colors.textSecondary }]}>{subtitle}</Text>
          </View>
        </Pressable>
        <View style={styles.headerActions}>
          <IconButton name="phone" onPress={() => navigation.navigate(ROUTES.AUDIO_CALL, { conversationId })} />
          <IconButton name="video" onPress={() => navigation.navigate(ROUTES.VIDEO_CALL, { conversationId })} />
          <IconButton
            name="more-vertical"
            onPress={() => isGroup && navigation.navigate(ROUTES.GROUP_INFO, { groupId: group?.id })}
          />
        </View>
      </View>

      {status === 'loading' ? (
        <LoadingSpinner fullscreen />
      ) : (
        <FlatList
          ref={listRef}
          data={messages}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingVertical: 12, flexGrow: 1 }}
          ListEmptyComponent={
            <EmptyState icon="message-square" title="Say hello" description="Send your first message to start the conversation." />
          }
          renderItem={({ item }) => (
            <MessageRow message={item} isGroup={isGroup} onLongPress={setSelectedMessage} onReply={setReplyTo} />
          )}
          ListFooterComponent={isTyping ? <TypingIndicator style={{ marginLeft: 12, marginTop: 4 }} /> : null}
        />
      )}

      <ChatComposer
        onSendText={handleSend}
        onSendVoice={handleSendVoice}
        onAttachment={() => setAttachmentSheetVisible(true)}
        onCamera={handlePickImage}
        onEmoji={() => {}}
        replyPreview={replyTo ? replyTo.text || `${replyTo.type} message` : null}
        onCancelReply={() => setReplyTo(null)}
      />

      <BottomSheet visible={attachmentSheetVisible} onClose={() => setAttachmentSheetVisible(false)}>
        <ActionSheetItem icon="image" label="Photo & Video" onPress={handlePickImage} />
        <ActionSheetItem icon="file-text" label="Document" onPress={handleSendDocument} />
        <ActionSheetItem icon="map-pin" label="Location" onPress={handleSendLocation} />
        <ActionSheetItem icon="user" label="Contact" onPress={() => setAttachmentSheetVisible(false)} />
      </BottomSheet>

      <BottomSheet visible={Boolean(selectedMessage)} onClose={() => setSelectedMessage(null)}>
        <ActionSheetItem
          icon="corner-up-left"
          label="Reply"
          onPress={() => {
            setReplyTo(selectedMessage);
            setSelectedMessage(null);
          }}
        />
        <ActionSheetItem icon="copy" label="Copy" onPress={() => setSelectedMessage(null)} />
        <ActionSheetItem icon="share" label="Forward" onPress={() => setSelectedMessage(null)} />
        <ActionSheetItem icon="star" label="Star message" onPress={() => setSelectedMessage(null)} />
        <ActionSheetItem
          icon="trash-2"
          label="Delete"
          destructive
          onPress={() => {
            dispatch(deleteMessage({ conversationId, messageId: selectedMessage.id }));
            setSelectedMessage(null);
          }}
        />
      </BottomSheet>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 58,
    paddingHorizontal: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  headerCenter: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 15.5,
    fontWeight: '700',
  },
  headerSubtitle: {
    fontSize: 12,
    marginTop: 1,
  },
  headerActions: {
    flexDirection: 'row',
  },
});
