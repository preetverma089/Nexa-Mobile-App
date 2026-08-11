import React, { useEffect, useState } from 'react';
import { View, Text, Image, Pressable, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useSelector } from 'react-redux';

import { selectConversationById } from '../../redux/slices/chatSlice';
import { selectUserById } from '../../redux/slices/userSlice';
import { currentUser } from '../../constants/mockData';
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

export default function VideoCallScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const conversation = useSelector((state) => selectConversationById(state, route.params?.conversationId));
  const user = useSelector((state) => (conversation ? selectUserById(state, conversation.userId) : null));
  const duration = useCallTimer();
  const [muted, setMuted] = useState(false);
  const [cameraOff, setCameraOff] = useState(false);
  const [speaker, setSpeaker] = useState(true);

  return (
    <View style={styles.container}>
      {user?.avatar ? (
        <Image source={{ uri: user.avatar }} style={StyleSheet.absoluteFill} blurRadius={22} resizeMode="cover" />
      ) : null}
      <View style={styles.scrim} />

      <SafeAreaView style={styles.safeArea}>
        <View style={styles.top}>
          <Text style={styles.name}>{user?.fullName || 'Unknown'}</Text>
          <Text style={styles.status}>{duration}</Text>
        </View>

        <View style={styles.localPreview}>
          {cameraOff ? (
            <View style={styles.cameraOffBox}>
              <Icon name="video-off" size={22} color="#fff" />
            </View>
          ) : (
            <Image source={{ uri: currentUser.avatar }} style={styles.localImage} />
          )}
        </View>

        <View style={styles.controls}>
          <CallButton icon={muted ? 'mic-off' : 'mic'} active={muted} onPress={() => setMuted((v) => !v)} />
          <CallButton icon={cameraOff ? 'video-off' : 'video'} active={cameraOff} onPress={() => setCameraOff((v) => !v)} />
          <CallButton icon={speaker ? 'volume-2' : 'volume-1'} active={!speaker} onPress={() => setSpeaker((v) => !v)} />
          <CallButton icon="refresh-cw" onPress={() => {}} />
          <Pressable style={styles.endCallBtn} onPress={() => navigation.goBack()}>
            <Icon name="phone-off" size={26} color="#fff" />
          </Pressable>
        </View>
      </SafeAreaView>
    </View>
  );
}

function CallButton({ icon, active, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.callButton, active && { backgroundColor: 'rgba(255,255,255,0.9)' }]}
    >
      <Icon name={icon} size={22} color={active ? '#101114' : '#fff'} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#101114' },
  scrim: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(16,17,20,0.45)' },
  safeArea: { flex: 1, justifyContent: 'space-between' },
  top: { alignItems: 'center', paddingTop: 16 },
  name: { color: '#fff', fontSize: 19, fontWeight: '700' },
  status: { color: 'rgba(255,255,255,0.75)', fontSize: 13, marginTop: 4 },
  localPreview: {
    position: 'absolute',
    top: 90,
    right: 16,
    width: 100,
    height: 140,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.4)',
  },
  localImage: { width: '100%', height: '100%' },
  cameraOffBox: {
    flex: 1,
    backgroundColor: '#1B1C21',
    alignItems: 'center',
    justifyContent: 'center',
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
    paddingBottom: 30,
  },
  callButton: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  endCallBtn: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#EF4444',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
