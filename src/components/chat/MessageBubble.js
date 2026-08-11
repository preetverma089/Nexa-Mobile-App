import React, { useRef } from 'react';
import { View, Text, Image, Pressable, Animated, PanResponder, StyleSheet } from 'react-native';
import { useTheme } from '../../theme/ThemeProvider';
import { formatMessageTime, formatDuration } from '../../utils/formatTime';
import Icon from '../common/Icon';

function StatusTicks({ status, color }) {
  if (!status) return null;
  if (status === 'sent') return <Icon name="check" size={14} color={color} />;
  if (status === 'delivered') return <Icon name="check" size={14} color={color} />;
  if (status === 'read') return <Icon name="check" size={14} color="#22C55E" />;
  return null;
}

export default function MessageBubble({
  message,
  isOwn,
  senderName,
  onLongPress,
  onReply,
  onPressImage,
}) {
  const theme = useTheme();
  const translateX = useRef(new Animated.Value(0)).current;

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gesture) => Math.abs(gesture.dx) > 8 && Math.abs(gesture.dy) < 10,
      onPanResponderMove: (_, gesture) => {
        const dx = isOwn ? Math.min(0, gesture.dx) : Math.max(0, gesture.dx);
        translateX.setValue(dx);
      },
      onPanResponderRelease: (_, gesture) => {
        if (Math.abs(gesture.dx) > 60) onReply?.(message);
        Animated.spring(translateX, { toValue: 0, useNativeDriver: true, speed: 20, bounciness: 8 }).start();
      },
    }),
  ).current;

  const bubbleColor = isOwn ? theme.colors.bubbleSent : theme.colors.bubbleReceived;
  const textColor = isOwn ? theme.colors.bubbleSentText : theme.colors.bubbleReceivedText;

  return (
    <Animated.View
      {...panResponder.panHandlers}
      style={[styles.wrap, isOwn ? styles.wrapOwn : styles.wrapOther, { transform: [{ translateX }] }]}
    >
      <Pressable
        onLongPress={() => onLongPress?.(message)}
        style={[
          styles.bubble,
          isOwn ? styles.bubbleOwn : styles.bubbleOther,
          {
            backgroundColor: message.type === 'image' ? 'transparent' : bubbleColor,
            borderTopLeftRadius: isOwn ? 18 : 4,
            borderTopRightRadius: isOwn ? 4 : 18,
          },
        ]}
      >
        {!isOwn && senderName ? (
          <Text style={[styles.senderName, { color: theme.colors.primary }]}>{senderName}</Text>
        ) : null}

        {message.replyTo ? (
          <View style={[styles.replyBox, { borderLeftColor: theme.colors.primary }]}>
            <Text numberOfLines={1} style={[styles.replyText, { color: textColor, opacity: 0.75 }]}>
              {message.replyTo}
            </Text>
          </View>
        ) : null}

        {message.type === 'text' && (
          <Text style={[styles.text, { color: textColor }]}>{message.text}</Text>
        )}

        {message.type === 'image' && (
          <Pressable onPress={() => onPressImage?.(message)}>
            <Image source={{ uri: message.imageUrl }} style={styles.image} />
          </Pressable>
        )}

        {message.type === 'voice' && (
          <View style={styles.voiceRow}>
            <Icon name="play" family="Ionicons" size={22} color={textColor} />
            <View style={styles.waveform}>
              {Array.from({ length: 18 }).map((_, i) => (
                <View
                  key={i}
                  style={[
                    styles.waveBar,
                    { height: 4 + ((i * 37) % 14), backgroundColor: textColor, opacity: 0.7 },
                  ]}
                />
              ))}
            </View>
            <Text style={[styles.voiceDuration, { color: textColor }]}>{formatDuration(message.duration || 0)}</Text>
          </View>
        )}

        {message.type === 'document' && (
          <View style={styles.docRow}>
            <View style={[styles.docIcon, { backgroundColor: theme.colors.primary }]}>
              <Icon name="file-text" size={18} color={theme.colors.white} />
            </View>
            <View style={{ marginLeft: 10, flexShrink: 1 }}>
              <Text numberOfLines={1} style={[styles.docName, { color: textColor }]}>
                {message.fileName || 'Document.pdf'}
              </Text>
              <Text style={[styles.docSize, { color: textColor, opacity: 0.65 }]}>{message.fileSize || '1.2 MB'}</Text>
            </View>
          </View>
        )}

        {message.type === 'location' && (
          <View>
            <View style={[styles.mapPlaceholder, { backgroundColor: theme.colors.cardAlt }]}>
              <Icon name="map-pin" size={26} color={theme.colors.primary} />
            </View>
            <Text style={[styles.text, { color: textColor, marginTop: 6 }]}>{message.locationName || 'Shared location'}</Text>
          </View>
        )}

        <View style={styles.metaRow}>
          <Text style={[styles.time, { color: textColor, opacity: 0.6 }]}>{formatMessageTime(message.createdAt)}</Text>
          {isOwn && <StatusTicks status={message.status} color={textColor} />}
        </View>

        {message.reactions?.length > 0 && (
          <View style={[styles.reactionPill, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}>
            <Text style={styles.reactionEmoji}>{message.reactions[0].emoji}</Text>
          </View>
        )}
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    marginVertical: 4,
    paddingHorizontal: 12,
    maxWidth: '82%',
  },
  wrapOwn: {
    alignSelf: 'flex-end',
  },
  wrapOther: {
    alignSelf: 'flex-start',
  },
  bubble: {
    paddingHorizontal: 13,
    paddingVertical: 9,
    borderRadius: 18,
  },
  bubbleOwn: {},
  bubbleOther: {},
  senderName: {
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 2,
  },
  text: {
    fontSize: 15,
    lineHeight: 20,
  },
  image: {
    width: 220,
    height: 260,
    borderRadius: 14,
  },
  metaRow: {
    flexDirection: 'row',
    alignSelf: 'flex-end',
    alignItems: 'center',
    marginTop: 3,
    gap: 3,
  },
  time: {
    fontSize: 10.5,
  },
  replyBox: {
    borderLeftWidth: 3,
    paddingLeft: 8,
    marginBottom: 6,
  },
  replyText: {
    fontSize: 12.5,
  },
  voiceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    minWidth: 180,
    gap: 8,
  },
  waveform: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    flex: 1,
  },
  waveBar: {
    width: 2.5,
    borderRadius: 2,
  },
  voiceDuration: {
    fontSize: 11.5,
  },
  docRow: {
    flexDirection: 'row',
    alignItems: 'center',
    minWidth: 180,
  },
  docIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  docName: {
    fontSize: 14,
    fontWeight: '600',
  },
  docSize: {
    fontSize: 11.5,
    marginTop: 2,
  },
  mapPlaceholder: {
    width: 220,
    height: 120,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  reactionPill: {
    position: 'absolute',
    bottom: -12,
    right: 6,
    borderRadius: 10,
    borderWidth: 1,
    paddingHorizontal: 5,
    paddingVertical: 1,
  },
  reactionEmoji: {
    fontSize: 12,
  },
});
