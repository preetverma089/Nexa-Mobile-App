import React, { useState } from 'react';
import { View, Text, Image, Pressable, StyleSheet, useWindowDimensions } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';

import { useTheme } from '../../theme/ThemeProvider';
import { ROUTES } from '../../constants/routes';
import ScreenContainer from '../../components/common/ScreenContainer';
import Header from '../../components/common/Header';
import Icon from '../../components/common/Icon';

const FILTERS = [
  { key: 'none', label: 'Original', overlay: null },
  { key: 'warm', label: 'Warm', overlay: 'rgba(255,150,60,0.18)' },
  { key: 'cool', label: 'Cool', overlay: 'rgba(60,140,255,0.18)' },
  { key: 'mono', label: 'Mono', overlay: 'rgba(80,80,80,0.35)' },
  { key: 'vivid', label: 'Vivid', overlay: 'rgba(255,60,140,0.14)' },
];

export default function EditMediaScreen() {
  const theme = useTheme();
  const navigation = useNavigation();
  const route = useRoute();
  const { width } = useWindowDimensions();
  const images = route.params?.images || [];
  const [activeIndex, setActiveIndex] = useState(0);
  const [filter, setFilter] = useState('none');

  const activeImage = images[activeIndex];
  const activeFilter = FILTERS.find((f) => f.key === filter);
  const imageSize = width - 32;

  return (
    <ScreenContainer>
      <Header
        title="Edit"
        showBack
        right={
          <Text
            style={{ color: theme.colors.primary, fontWeight: '700', fontSize: 15 }}
            onPress={() => navigation.navigate(ROUTES.POST_DETAILS_FORM, { images, filter })}
          >
            Next
          </Text>
        }
      />

      <View style={styles.imageWrap}>
        {activeImage ? (
          <View>
            <Image source={{ uri: activeImage }} style={{ width: imageSize, height: imageSize, borderRadius: 16 }} />
            {activeFilter?.overlay && (
              <View
                style={[StyleSheet.absoluteFill, { backgroundColor: activeFilter.overlay, borderRadius: 16 }]}
                pointerEvents="none"
              />
            )}
          </View>
        ) : (
          <View style={[styles.placeholder, { width: imageSize, height: imageSize, backgroundColor: theme.colors.cardAlt }]}>
            <Icon name="image" size={36} color={theme.colors.textSecondary} />
          </View>
        )}
      </View>

      {images.length > 1 && (
        <View style={styles.thumbRow}>
          {images.map((img, index) => (
            <Pressable key={index} onPress={() => setActiveIndex(index)}>
              <Image
                source={{ uri: img }}
                style={[styles.thumb, index === activeIndex && { borderColor: theme.colors.primary, borderWidth: 2 }]}
              />
            </Pressable>
          ))}
        </View>
      )}

      <View style={styles.filterRow}>
        {FILTERS.map((f) => (
          <Pressable key={f.key} onPress={() => setFilter(f.key)} style={styles.filterItem}>
            <View
              style={[
                styles.filterSwatch,
                { backgroundColor: f.overlay || theme.colors.cardAlt, borderColor: filter === f.key ? theme.colors.primary : 'transparent' },
              ]}
            />
            <Text style={{ fontSize: 11.5, color: filter === f.key ? theme.colors.primary : theme.colors.textSecondary, marginTop: 6 }}>
              {f.label}
            </Text>
          </Pressable>
        ))}
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  imageWrap: {
    alignItems: 'center',
    marginTop: 8,
  },
  placeholder: {
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  thumbRow: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 16,
    marginTop: 12,
  },
  thumb: {
    width: 50,
    height: 50,
    borderRadius: 10,
  },
  filterRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 24,
    paddingHorizontal: 12,
  },
  filterItem: {
    alignItems: 'center',
  },
  filterSwatch: {
    width: 46,
    height: 46,
    borderRadius: 23,
    borderWidth: 2,
  },
});
