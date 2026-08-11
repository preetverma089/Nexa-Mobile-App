import React, { useState } from 'react';
import { View, Text, Image, FlatList, Pressable, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { launchImageLibrary, launchCamera } from 'react-native-image-picker';

import { useTheme } from '../../theme/ThemeProvider';
import { ROUTES } from '../../constants/routes';
import ScreenContainer from '../../components/common/ScreenContainer';
import Header from '../../components/common/Header';
import CustomButton from '../../components/common/CustomButton';
import EmptyState from '../../components/common/EmptyState';
import Icon from '../../components/common/Icon';

export default function CreatePostScreen() {
  const theme = useTheme();
  const navigation = useNavigation();
  const [selected, setSelected] = useState([]);

  const openGallery = async () => {
    try {
      const result = await launchImageLibrary({ mediaType: 'photo', quality: 0.85, selectionLimit: 5 });
      if (!result.didCancel && result.assets?.length) {
        setSelected(result.assets.map((a) => a.uri));
      }
    } catch (e) {
      // picker unavailable in this environment
    }
  };

  const openCamera = async () => {
    try {
      const result = await launchCamera({ mediaType: 'photo', quality: 0.85 });
      if (!result.didCancel && result.assets?.[0]?.uri) {
        setSelected((prev) => [...prev, result.assets[0].uri]);
      }
    } catch (e) {
      // camera unavailable (e.g. simulator)
    }
  };

  const handleNext = () => {
    navigation.navigate(ROUTES.EDIT_MEDIA, { images: selected });
  };

  return (
    <ScreenContainer>
      <Header
        title="New Post"
        showBack
        right={selected.length > 0 ? <Text style={{ color: theme.colors.primary, fontWeight: '700', fontSize: 15 }} onPress={handleNext}>Next</Text> : null}
      />

      {selected.length > 0 ? (
        <FlatList
          horizontal
          data={selected}
          keyExtractor={(item, index) => `${item}-${index}`}
          contentContainerStyle={{ padding: 12, gap: 8 }}
          renderItem={({ item }) => <Image source={{ uri: item }} style={styles.preview} />}
        />
      ) : (
        <EmptyState icon="image" title="Create a new post" description="Choose photos from your gallery or take a new one." />
      )}

      <View style={styles.actions}>
        <Pressable style={[styles.actionCard, { backgroundColor: theme.colors.cardAlt }]} onPress={openGallery}>
          <Icon name="image" size={22} color={theme.colors.primary} />
          <Text style={[styles.actionLabel, { color: theme.colors.text }]}>Gallery</Text>
        </Pressable>
        <Pressable style={[styles.actionCard, { backgroundColor: theme.colors.cardAlt }]} onPress={openCamera}>
          <Icon name="camera" size={22} color={theme.colors.primary} />
          <Text style={[styles.actionLabel, { color: theme.colors.text }]}>Camera</Text>
        </Pressable>
        <Pressable
          style={[styles.actionCard, { backgroundColor: theme.colors.cardAlt }]}
          onPress={() => navigation.navigate(ROUTES.MEDIA_PICKER, { onSelect: (uris) => setSelected(uris) })}
        >
          <Icon name="grid" size={22} color={theme.colors.primary} />
          <Text style={[styles.actionLabel, { color: theme.colors.text }]}>Browse</Text>
        </Pressable>
      </View>

      {selected.length > 0 && (
        <View style={{ paddingHorizontal: 16, paddingBottom: 16 }}>
          <CustomButton title="Next" onPress={handleNext} />
        </View>
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  preview: {
    width: 140,
    height: 180,
    borderRadius: 14,
    backgroundColor: '#E5E7EB',
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  actionCard: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 18,
    borderRadius: 16,
  },
  actionLabel: {
    fontSize: 12.5,
    fontWeight: '600',
    marginTop: 8,
  },
});
