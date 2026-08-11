import React, { useState } from 'react';
import { View, Text, Image, TextInput, Pressable, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import { launchImageLibrary, launchCamera } from 'react-native-image-picker';
import { useDispatch } from 'react-redux';

import { useTheme } from '../../theme/ThemeProvider';
import { createStory } from '../../redux/slices/storySlice';
import Icon from '../../components/common/Icon';
import CustomButton from '../../components/common/CustomButton';

const GRADIENTS = [
  ['#6C63FF', '#8B5CF6'],
  ['#FF6B6B', '#FFA26B'],
  ['#22C55E', '#16A34A'],
  ['#3B82F6', '#6C63FF'],
  ['#F59E0B', '#EF4444'],
];

export default function CreateStoryScreen({ navigation }) {
  const theme = useTheme();
  const dispatch = useDispatch();
  const [mode, setMode] = useState('text'); // text | media
  const [imageUri, setImageUri] = useState(null);
  const [caption, setCaption] = useState('');
  const [gradientIndex, setGradientIndex] = useState(0);
  const [posting, setPosting] = useState(false);

  const openGallery = async () => {
    try {
      const result = await launchImageLibrary({ mediaType: 'photo', quality: 0.85 });
      if (!result.didCancel && result.assets?.[0]?.uri) {
        setImageUri(result.assets[0].uri);
        setMode('media');
      }
    } catch (e) {
      // picker unavailable
    }
  };

  const openCamera = async () => {
    try {
      const result = await launchCamera({ mediaType: 'photo', quality: 0.85 });
      if (!result.didCancel && result.assets?.[0]?.uri) {
        setImageUri(result.assets[0].uri);
        setMode('media');
      }
    } catch (e) {
      // camera unavailable (e.g. simulator)
    }
  };

  const handlePost = async () => {
    setPosting(true);
    try {
      await dispatch(createStory({ type: mode === 'media' ? 'image' : 'text', url: imageUri, caption })).unwrap();
      navigation.goBack();
    } finally {
      setPosting(false);
    }
  };

  return (
    <View style={styles.container}>
      {mode === 'media' && imageUri ? (
        <Image source={{ uri: imageUri }} style={StyleSheet.absoluteFill} resizeMode="cover" />
      ) : (
        <LinearGradient colors={GRADIENTS[gradientIndex]} style={StyleSheet.absoluteFill} />
      )}
      <View style={styles.scrim} />

      <SafeAreaView style={styles.safeArea}>
        <View style={styles.topRow}>
          <Pressable onPress={() => navigation.goBack()} hitSlop={10}>
            <Icon name="x" size={26} color="#fff" />
          </Pressable>
          <View style={styles.topActions}>
            <Pressable onPress={openCamera} style={styles.topActionBtn}>
              <Icon name="camera" size={20} color="#fff" />
            </Pressable>
            <Pressable onPress={openGallery} style={styles.topActionBtn}>
              <Icon name="image" size={20} color="#fff" />
            </Pressable>
          </View>
        </View>

        <View style={styles.centerContent}>
          {mode === 'text' && (
            <TextInput
              value={caption}
              onChangeText={setCaption}
              placeholder="Type a status..."
              placeholderTextColor="rgba(255,255,255,0.75)"
              style={styles.textStoryInput}
              multiline
              autoFocus
            />
          )}
        </View>

        {mode === 'text' && (
          <View style={styles.colorRow}>
            {GRADIENTS.map((g, index) => (
              <Pressable key={index} onPress={() => setGradientIndex(index)}>
                <LinearGradient
                  colors={g}
                  style={[styles.colorDot, gradientIndex === index && styles.colorDotActive]}
                />
              </Pressable>
            ))}
          </View>
        )}

        {mode === 'media' && (
          <TextInput
            value={caption}
            onChangeText={setCaption}
            placeholder="Add a caption..."
            placeholderTextColor="rgba(255,255,255,0.85)"
            style={styles.mediaCaptionInput}
          />
        )}

        <View style={styles.footer}>
          <CustomButton title="Share to Story" onPress={handlePost} loading={posting} />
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
  scrim: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.1)',
  },
  safeArea: {
    flex: 1,
    justifyContent: 'space-between',
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  topActions: {
    flexDirection: 'row',
    gap: 10,
  },
  topActionBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 28,
  },
  textStoryInput: {
    color: '#fff',
    fontSize: 26,
    fontWeight: '700',
    textAlign: 'center',
  },
  colorRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
    marginBottom: 16,
  },
  colorDot: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  colorDotActive: {
    borderColor: '#fff',
  },
  mediaCaptionInput: {
    color: '#fff',
    fontSize: 16,
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  footer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
});
