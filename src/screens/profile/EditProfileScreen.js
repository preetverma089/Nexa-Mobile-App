import React, { useState } from 'react';
import { View, ScrollView, Image, Pressable, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useDispatch } from 'react-redux';
import { launchImageLibrary } from 'react-native-image-picker';

import { useTheme } from '../../theme/ThemeProvider';
import { currentUser } from '../../constants/mockData';
import { updateProfile } from '../../redux/slices/userSlice';

import ScreenContainer from '../../components/common/ScreenContainer';
import Header from '../../components/common/Header';
import CustomInput from '../../components/common/CustomInput';
import CustomButton from '../../components/common/CustomButton';
import Avatar from '../../components/common/Avatar';
import Icon from '../../components/common/Icon';

export default function EditProfileScreen() {
  const theme = useTheme();
  const navigation = useNavigation();
  const dispatch = useDispatch();

  const [cover, setCover] = useState(currentUser.cover);
  const [avatar, setAvatar] = useState(currentUser.avatar);
  const [form, setForm] = useState({
    fullName: currentUser.fullName,
    username: currentUser.username,
    bio: currentUser.bio,
    website: currentUser.website,
    location: currentUser.location,
    gender: currentUser.gender,
  });
  const [saving, setSaving] = useState(false);

  const update = (key) => (value) => setForm((f) => ({ ...f, [key]: value }));

  const pick = async (setter) => {
    try {
      const result = await launchImageLibrary({ mediaType: 'photo', quality: 0.85 });
      if (!result.didCancel && result.assets?.[0]?.uri) setter(result.assets[0].uri);
    } catch (e) {
      // unavailable
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await dispatch(updateProfile({ ...form, avatar, cover })).unwrap();
      navigation.goBack();
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScreenContainer avoidKeyboard>
      <Header title="Edit Profile" showBack right={<CustomButton title="Save" fullWidth={false} size="sm" loading={saving} onPress={handleSave} />} />
      <ScrollView contentContainerStyle={styles.content}>
        <Pressable onPress={() => pick(setCover)}>
          {cover ? <Image source={{ uri: cover }} style={styles.cover} /> : <View style={[styles.cover, { backgroundColor: theme.colors.cardAlt }]} />}
          <View style={styles.coverEditBadge}>
            <Icon name="camera" size={16} color="#fff" />
          </View>
        </Pressable>

        <Pressable onPress={() => pick(setAvatar)} style={styles.avatarWrap}>
          <Avatar uri={avatar} name={form.fullName} size={90} ring />
          <View style={[styles.avatarBadge, { backgroundColor: theme.colors.primary, borderColor: theme.colors.background }]}>
            <Icon name="camera" size={14} color="#fff" />
          </View>
        </Pressable>

        <View style={styles.form}>
          <CustomInput label="Full Name" value={form.fullName} onChangeText={update('fullName')} icon="user" />
          <CustomInput label="Username" value={form.username} onChangeText={update('username')} icon="at-sign" />
          <CustomInput label="Bio" value={form.bio} onChangeText={update('bio')} icon="edit-3" multiline />
          <CustomInput label="Website" value={form.website} onChangeText={update('website')} icon="link" />
          <CustomInput label="Location" value={form.location} onChangeText={update('location')} icon="map-pin" />
          <CustomInput label="Gender" value={form.gender} onChangeText={update('gender')} icon="user" />
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingBottom: 40,
  },
  cover: {
    width: '100%',
    height: 140,
  },
  coverEditBadge: {
    position: 'absolute',
    right: 16,
    bottom: 12,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(0,0,0,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarWrap: {
    alignSelf: 'center',
    marginTop: -46,
  },
  avatarBadge: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
  },
  form: {
    paddingHorizontal: 20,
    marginTop: 24,
  },
});
