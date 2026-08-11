import React, { useState, useRef } from 'react';
import { View, TextInput, Pressable, StyleSheet, Animated } from 'react-native';
import { useTheme } from '../../theme/ThemeProvider';
import Icon from '../common/Icon';

export default function ChatComposer({
  onSendText,
  onSendVoice,
  onAttachment,
  onCamera,
  onEmoji,
  replyPreview,
  onCancelReply,
}) {
  const theme = useTheme();
  const [text, setText] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const sendScale = useRef(new Animated.Value(1)).current;

  const hasText = text.trim().length > 0;

  const handleSend = () => {
    if (!hasText) return;
    Animated.sequence([
      Animated.spring(sendScale, { toValue: 0.85, useNativeDriver: true, speed: 50 }),
      Animated.spring(sendScale, { toValue: 1, useNativeDriver: true, speed: 50 }),
    ]).start();
    onSendText?.(text.trim());
    setText('');
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.surface, borderTopColor: theme.colors.divider }]}>
      {replyPreview ? (
        <View style={[styles.replyBar, { backgroundColor: theme.colors.cardAlt, borderLeftColor: theme.colors.primary }]}>
          <View style={{ flex: 1 }}>
            <Animated.Text style={{ color: theme.colors.primary, fontSize: 12, fontWeight: '700' }}>
              Replying to
            </Animated.Text>
            <Animated.Text numberOfLines={1} style={{ color: theme.colors.textSecondary, fontSize: 13 }}>
              {replyPreview}
            </Animated.Text>
          </View>
          <Pressable onPress={onCancelReply} hitSlop={8}>
            <Icon name="x" size={16} color={theme.colors.textSecondary} />
          </Pressable>
        </View>
      ) : null}
      <View style={styles.row}>
        <Pressable onPress={onEmoji} hitSlop={8}>
          <Icon name="smile" size={24} color={theme.colors.textSecondary} />
        </Pressable>
        <View style={[styles.inputWrap, { backgroundColor: theme.colors.inputBackground, borderRadius: theme.radius.round }]}>
          <TextInput
            value={text}
            onChangeText={setText}
            placeholder="Message"
            placeholderTextColor={theme.colors.textSecondary}
            style={[styles.input, { color: theme.colors.text }]}
            multiline
          />
          <Pressable onPress={onAttachment} hitSlop={8} style={{ marginRight: 6 }}>
            <Icon name="paperclip" size={20} color={theme.colors.textSecondary} />
          </Pressable>
          <Pressable onPress={onCamera} hitSlop={8}>
            <Icon name="camera" size={20} color={theme.colors.textSecondary} />
          </Pressable>
        </View>
        {hasText ? (
          <Animated.View style={{ transform: [{ scale: sendScale }] }}>
            <Pressable
              onPress={handleSend}
              style={[styles.sendBtn, { backgroundColor: theme.colors.primary }]}
            >
              <Icon name="send" size={18} color={theme.colors.white} />
            </Pressable>
          </Animated.View>
        ) : (
          <Pressable
            onPressIn={() => {
              setIsRecording(true);
            }}
            onPressOut={() => {
              setIsRecording(false);
              onSendVoice?.();
            }}
            style={[
              styles.sendBtn,
              { backgroundColor: isRecording ? theme.colors.error : theme.colors.primary },
            ]}
          >
            <Icon name="mic" size={19} color={theme.colors.white} />
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 12,
    paddingTop: 10,
    paddingBottom: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 10,
  },
  inputWrap: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 16,
    minHeight: 44,
    maxHeight: 120,
  },
  input: {
    flex: 1,
    fontSize: 15,
    paddingVertical: 10,
    maxHeight: 100,
  },
  sendBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  replyBar: {
    flexDirection: 'row',
    alignItems: 'center',
    borderLeftWidth: 3,
    borderRadius: 8,
    padding: 8,
    marginBottom: 8,
  },
});
