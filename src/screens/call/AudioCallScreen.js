import React, { useEffect, useRef, useState } from 'react';
import { View, Text, Pressable, StyleSheet, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useSelector } from 'react-redux';

import { selectConversationById } from '../../redux/slices/chatSlice';
import { selectUserById } from '../../redux/slices/userSlice';
import Avatar from '../../components/common/Avatar';
import Icon from '../../components/common/Icon';

function useCallTimer() {
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, []);
  const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
  const secs = (seconds % 60).toString().padStart(2, '0');
  return `${mins}:${secs}`;
}

export default function AudioCallScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const conversation = useSelector((state) => selectConversationById(state, route.params?.conversationId));
  const user = useSelector((state) => (conversation ? selectUserById(state, conversation.userId) : null));
  const duration = useCallTimer();
  const [muted, setMuted] = useState(false);
  const [speaker, setSpeaker] = useState(false);
  const pulse = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const anim = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1.15, duration: 1200, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 1, duration: 1200, useNativeDriver: true }),
      ]),
    );
    anim.start();
    return () => anim.stop();
  }, [pulse]);

  return (
    <LinearGradient colors={['#101114', '#1B1C21']} style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.top}>
          <Animated.View style={{ transform: [{ scale: pulse }] }}>
            <Avatar uri={user?.avatar} name={user?.fullName || 'Calling'} size={140} />
          </Animated.View>
          <Text style={styles.name}>{user?.fullName || 'Unknown'}</Text>
          <Text style={styles.status}>{duration === '00:00' ? 'Calling…' : duration}</Text>
        </View>

        <View style={styles.controls}>
          <View style={styles.controlsRow}>
            <CallButton icon={muted ? 'mic-off' : 'mic'} active={muted} onPress={() => setMuted((v) => !v)} label="Mute" />
            <CallButton icon={speaker ? 'volume-2' : 'volume-1'} active={speaker} onPress={() => setSpeaker((v) => !v)} label="Speaker" />
            <CallButton icon="grid" onPress={() => {}} label="Keypad" />
          </View>
          <Pressable style={styles.endCallBtn} onPress={() => navigation.goBack()}>
            <Icon name="phone-off" size={28} color="#fff" />
          </Pressable>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

function CallButton({ icon, active, onPress, label }) {
  return (
    <View style={styles.callButtonWrap}>
      <Pressable
        onPress={onPress}
        style={[styles.callButton, active && { backgroundColor: 'rgba(255,255,255,0.9)' }]}
      >
        <Icon name={icon} size={24} color={active ? '#101114' : '#fff'} />
      </Pressable>
      <Text style={styles.callButtonLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  safeArea: { flex: 1, justifyContent: 'space-between', paddingVertical: 40 },
  top: { alignItems: 'center', marginTop: 40 },
  name: { color: '#fff', fontSize: 24, fontWeight: '700', marginTop: 24 },
  status: { color: 'rgba(255,255,255,0.7)', fontSize: 15, marginTop: 8 },
  controls: { alignItems: 'center' },
  controlsRow: { flexDirection: 'row', gap: 28, marginBottom: 36 },
  callButtonWrap: { alignItems: 'center' },
  callButton: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  callButtonLabel: { color: 'rgba(255,255,255,0.75)', fontSize: 11.5, marginTop: 8 },
  endCallBtn: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: '#EF4444',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
