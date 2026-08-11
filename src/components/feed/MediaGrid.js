import React from 'react';
import { View, Image, Pressable, FlatList, StyleSheet, useWindowDimensions } from 'react-native';
import Icon from '../common/Icon';

export default function MediaGrid({ items, onPressItem, numColumns = 3, gap = 2, renderOverlay, ListEmptyComponent }) {
  const { width } = useWindowDimensions();
  const cellSize = (width - gap * (numColumns - 1)) / numColumns;

  return (
    <FlatList
      data={items}
      keyExtractor={(item, index) => item.id || `${index}`}
      numColumns={numColumns}
      scrollEnabled={false}
      ListEmptyComponent={ListEmptyComponent}
      columnWrapperStyle={numColumns > 1 ? { gap } : undefined}
      contentContainerStyle={{ gap }}
      renderItem={({ item }) => (
        <Pressable onPress={() => onPressItem?.(item)} style={{ width: cellSize, height: cellSize }}>
          <Image source={{ uri: item.uri || item.images?.[0] }} style={styles.image} />
          {item.images?.length > 1 && (
            <Icon name="copy-outline" family="Ionicons" size={16} color="#fff" style={styles.multiIcon} />
          )}
          {renderOverlay?.(item)}
        </Pressable>
      )}
    />
  );
}

const styles = StyleSheet.create({
  image: {
    width: '100%',
    height: '100%',
    backgroundColor: '#E5E7EB',
  },
  multiIcon: {
    position: 'absolute',
    top: 6,
    right: 6,
  },
});
