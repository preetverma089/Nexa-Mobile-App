import React, { useState } from 'react';
import { View, Text, Image, ScrollView, Pressable, StyleSheet } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useDispatch } from 'react-redux';

import { useTheme } from '../../theme/ThemeProvider';
import { ROUTES } from '../../constants/routes';
import { createPost } from '../../redux/slices/feedSlice';
import { users } from '../../constants/mockData';

import ScreenContainer from '../../components/common/ScreenContainer';
import Header from '../../components/common/Header';
import CustomInput from '../../components/common/CustomInput';
import CustomButton from '../../components/common/CustomButton';
import Avatar from '../../components/common/Avatar';
import Icon from '../../components/common/Icon';

const AUDIENCES = [
  { key: 'public', label: 'Public', icon: 'globe' },
  { key: 'friends', label: 'Friends', icon: 'users' },
  { key: 'private', label: 'Only Me', icon: 'lock' },
];

export default function PostDetailsFormScreen() {
  const theme = useTheme();
  const navigation = useNavigation();
  const route = useRoute();
  const dispatch = useDispatch();
  const images = route.params?.images || [];

  const [caption, setCaption] = useState('');
  const [hashtagsText, setHashtagsText] = useState('');
  const [location, setLocation] = useState('');
  const [audience, setAudience] = useState('public');
  const [taggedIds, setTaggedIds] = useState([]);
  const [showTagPicker, setShowTagPicker] = useState(false);
  const [publishing, setPublishing] = useState(false);

  const toggleTag = (id) => {
    setTaggedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handlePublish = async () => {
    setPublishing(true);
    try {
      const hashtags = hashtagsText
        .split(' ')
        .map((t) => t.trim())
        .filter(Boolean)
        .map((t) => (t.startsWith('#') ? t : `#${t}`));

      await dispatch(
        createPost({
          images: images.length ? images : ['https://picsum.photos/seed/newpost/1000/1200'],
          caption,
          hashtags,
          location,
          audience,
          taggedIds,
        }),
      ).unwrap();

      navigation.reset({ index: 0, routes: [{ name: ROUTES.MAIN }] });
    } finally {
      setPublishing(false);
    }
  };

  return (
    <ScreenContainer avoidKeyboard>
      <Header title="New Post" showBack />
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <View style={styles.previewRow}>
          {(images.length ? images : ['https://picsum.photos/seed/newpost/1000/1200']).slice(0, 1).map((img) => (
            <Image key={img} source={{ uri: img }} style={styles.previewImage} />
          ))}
          <CustomInput
            value={caption}
            onChangeText={setCaption}
            placeholder="Write a caption..."
            multiline
            style={{ flex: 1, marginBottom: 0 }}
          />
        </View>

        <CustomInput label="Hashtags" value={hashtagsText} onChangeText={setHashtagsText} placeholder="travel bali sunrise" icon="hash" />
        <CustomInput label="Location" value={location} onChangeText={setLocation} placeholder="Add location" icon="map-pin" />

        <Pressable style={styles.rowItem} onPress={() => setShowTagPicker((v) => !v)}>
          <Icon name="user-plus" size={19} color={theme.colors.textSecondary} />
          <Text style={[styles.rowItemText, { color: theme.colors.text }]}>
            {taggedIds.length ? `${taggedIds.length} people tagged` : 'Tag people'}
          </Text>
          <Icon name={showTagPicker ? 'chevron-up' : 'chevron-down'} size={18} color={theme.colors.textSecondary} />
        </Pressable>

        {showTagPicker && (
          <View style={styles.tagGrid}>
            {users.map((u) => (
              <Pressable key={u.id} onPress={() => toggleTag(u.id)} style={styles.tagChipWrap}>
                <Avatar uri={u.avatar} name={u.fullName} size={44} />
                <Text style={{ fontSize: 11, color: theme.colors.text, marginTop: 4 }} numberOfLines={1}>
                  {u.fullName.split(' ')[0]}
                </Text>
                {taggedIds.includes(u.id) && (
                  <View style={[styles.tagCheck, { backgroundColor: theme.colors.primary }]}>
                    <Icon name="check" size={10} color="#fff" />
                  </View>
                )}
              </Pressable>
            ))}
          </View>
        )}

        <Text style={[styles.label, { color: theme.colors.textSecondary }]}>Audience</Text>
        <View style={styles.audienceRow}>
          {AUDIENCES.map((a) => (
            <Pressable
              key={a.key}
              onPress={() => setAudience(a.key)}
              style={[
                styles.audienceChip,
                {
                  backgroundColor: audience === a.key ? theme.colors.primary : theme.colors.cardAlt,
                },
              ]}
            >
              <Icon name={a.icon} size={15} color={audience === a.key ? '#fff' : theme.colors.textSecondary} />
              <Text style={{ color: audience === a.key ? '#fff' : theme.colors.text, fontSize: 13, fontWeight: '600', marginLeft: 6 }}>
                {a.label}
              </Text>
            </Pressable>
          ))}
        </View>

        <CustomButton title="Publish" onPress={handlePublish} loading={publishing} style={{ marginTop: 24 }} />
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 40,
  },
  previewRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 8,
  },
  previewImage: {
    width: 70,
    height: 70,
    borderRadius: 12,
  },
  rowItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    gap: 12,
  },
  rowItemText: {
    flex: 1,
    fontSize: 14.5,
    fontWeight: '500',
  },
  tagGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 14,
    marginBottom: 12,
  },
  tagChipWrap: {
    alignItems: 'center',
    width: 54,
  },
  tagCheck: {
    position: 'absolute',
    top: -2,
    right: 2,
    width: 16,
    height: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    marginTop: 12,
    marginBottom: 10,
  },
  audienceRow: {
    flexDirection: 'row',
    gap: 10,
  },
  audienceChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 20,
  },
});
