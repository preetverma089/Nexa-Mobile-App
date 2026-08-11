import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { launchCamera } from 'react-native-image-picker';

import { useTheme } from '../../theme/ThemeProvider';
import ScreenContainer from '../../components/common/ScreenContainer';
import Header from '../../components/common/Header';
import CustomButton from '../../components/common/CustomButton';
import MediaGrid from '../../components/feed/MediaGrid';
import Icon from '../../components/common/Icon';

const CATEGORIES = ['Photos', 'Videos', 'Camera'];

const MOCK_PHOTOS = Array.from({ length: 24 }).map((_, i) => ({
  id: `mock-${i}`,
  uri: `https://picsum.photos/seed/gallery${i}/400/400`,
}));

export default function MediaPickerScreen() {
  const theme = useTheme();
  const navigation = useNavigation();
  const route = useRoute();
  const [category, setCategory] = useState('Photos');
  const [selectedIds, setSelectedIds] = useState([]);

  const toggleSelect = (item) => {
    if (category === 'Camera') return;
    setSelectedIds((prev) => (prev.includes(item.id) ? prev.filter((id) => id !== item.id) : [...prev, item.id]));
  };

  const handleUseCamera = async () => {
    try {
      const result = await launchCamera({ mediaType: 'photo', quality: 0.85 });
      if (!result.didCancel && result.assets?.[0]?.uri) {
        route.params?.onSelect?.([result.assets[0].uri]);
        navigation.goBack();
      }
    } catch (e) {
      // camera unavailable
    }
  };

  const handleDone = () => {
    const uris = MOCK_PHOTOS.filter((p) => selectedIds.includes(p.id)).map((p) => p.uri);
    route.params?.onSelect?.(uris);
    navigation.goBack();
  };

  return (
    <ScreenContainer>
      <Header title="Select Media" showBack />
      <View style={[styles.categoryRow, { borderBottomColor: theme.colors.divider }]}>
        {CATEGORIES.map((cat) => (
          <Pressable key={cat} onPress={() => setCategory(cat)} style={styles.categoryTab}>
            <Text style={{ color: category === cat ? theme.colors.primary : theme.colors.textSecondary, fontWeight: '600', fontSize: 13.5 }}>
              {cat}
            </Text>
            {category === cat && <View style={[styles.categoryIndicator, { backgroundColor: theme.colors.primary }]} />}
          </Pressable>
        ))}
      </View>

      {category === 'Camera' ? (
        <View style={styles.cameraPrompt}>
          <Icon name="camera" size={40} color={theme.colors.primary} />
          <Text style={{ color: theme.colors.text, marginTop: 12, fontSize: 15, fontWeight: '600' }}>Take a new photo</Text>
          <CustomButton title="Open Camera" fullWidth={false} onPress={handleUseCamera} style={{ marginTop: 16, paddingHorizontal: 32 }} />
        </View>
      ) : (
        <MediaGrid
          items={MOCK_PHOTOS}
          onPressItem={toggleSelect}
          renderOverlay={(item) =>
            selectedIds.includes(item.id) ? (
              <View style={[styles.checkOverlay, { backgroundColor: theme.colors.primary }]}>
                <Icon name="check" size={12} color="#fff" />
              </View>
            ) : null
          }
        />
      )}

      {selectedIds.length > 0 && (
        <View style={{ padding: 16 }}>
          <CustomButton title={`Use ${selectedIds.length} selected`} onPress={handleDone} />
        </View>
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  categoryRow: {
    flexDirection: 'row',
    borderBottomWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 16,
    gap: 20,
  },
  categoryTab: {
    paddingVertical: 12,
  },
  categoryIndicator: {
    height: 2,
    marginTop: 8,
    borderRadius: 1,
  },
  cameraPrompt: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkOverlay: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
