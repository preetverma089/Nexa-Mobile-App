import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Image, Pressable, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { launchImageLibrary } from 'react-native-image-picker';

import { useTheme } from '../../theme/ThemeProvider';
import { ROUTES } from '../../constants/routes';
import { fetchContacts, selectContacts, createGroupChat } from '../../redux/slices/chatSlice';

import ScreenContainer from '../../components/common/ScreenContainer';
import Header from '../../components/common/Header';
import SearchBar from '../../components/common/SearchBar';
import CustomInput from '../../components/common/CustomInput';
import CustomButton from '../../components/common/CustomButton';
import UserCard from '../../components/common/UserCard';
import Icon from '../../components/common/Icon';

export default function NewGroupScreen() {
  const theme = useTheme();
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const contacts = useSelector(selectContacts);

  const [step, setStep] = useState('members'); // members | details
  const [query, setQuery] = useState('');
  const [selectedIds, setSelectedIds] = useState([]);
  const [groupName, setGroupName] = useState('');
  const [groupAvatar, setGroupAvatar] = useState(null);
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    dispatch(fetchContacts());
  }, [dispatch]);

  const filtered = contacts.filter(
    (c) => !query || c.fullName.toLowerCase().includes(query.toLowerCase()),
  );

  const toggleSelect = (id) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const pickAvatar = async () => {
    try {
      const result = await launchImageLibrary({ mediaType: 'photo', quality: 0.8 });
      if (!result.didCancel && result.assets?.[0]?.uri) setGroupAvatar(result.assets[0].uri);
    } catch (e) {
      // unavailable
    }
  };

  const handleCreate = async () => {
    setCreating(true);
    try {
      const { conversation } = await dispatch(
        createGroupChat({ name: groupName.trim() || 'New Group', memberIds: selectedIds, avatar: groupAvatar }),
      ).unwrap();
      navigation.replace(ROUTES.CHAT_ROOM, { conversationId: conversation.id });
    } finally {
      setCreating(false);
    }
  };

  if (step === 'details') {
    return (
      <ScreenContainer avoidKeyboard>
        <Header title="New Group" showBack onBackPress={() => setStep('members')} />
        <View style={styles.detailsContent}>
          <Pressable onPress={pickAvatar} style={styles.avatarWrap}>
            {groupAvatar ? (
              <Image source={{ uri: groupAvatar }} style={styles.avatarImage} />
            ) : (
              <View style={[styles.avatarPlaceholder, { backgroundColor: theme.colors.cardAlt }]}>
                <Icon name="camera" size={26} color={theme.colors.textSecondary} />
              </View>
            )}
          </Pressable>
          <CustomInput
            label="Group Name"
            value={groupName}
            onChangeText={setGroupName}
            placeholder="e.g. Weekend Hikers"
            icon="users"
          />
          <Text style={{ color: theme.colors.textSecondary, fontSize: 13, marginBottom: 12 }}>
            {selectedIds.length} members selected
          </Text>
          <CustomButton title="Create Group" onPress={handleCreate} loading={creating} />
        </View>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer>
      <Header
        title="Add Members"
        showBack
        right={
          selectedIds.length > 0 ? (
            <Pressable onPress={() => setStep('details')}>
              <Text style={{ color: theme.colors.primary, fontWeight: '700', fontSize: 15 }}>Next</Text>
            </Pressable>
          ) : null
        }
      />
      <View style={{ paddingHorizontal: 16, marginBottom: 8 }}>
        <SearchBar value={query} onChangeText={setQuery} placeholder="Search contacts" />
      </View>
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <UserCard
            user={item}
            subtitle={item.isOnline ? 'Online' : 'Offline'}
            onPress={() => toggleSelect(item.id)}
            rightElement={
              <View
                style={[
                  styles.checkCircle,
                  {
                    borderColor: selectedIds.includes(item.id) ? theme.colors.primary : theme.colors.border,
                    backgroundColor: selectedIds.includes(item.id) ? theme.colors.primary : 'transparent',
                  },
                ]}
              >
                {selectedIds.includes(item.id) && <Icon name="check" size={13} color="#fff" />}
              </View>
            }
          />
        )}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  checkCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  detailsContent: {
    paddingHorizontal: 24,
    paddingTop: 24,
  },
  avatarWrap: {
    alignSelf: 'center',
    marginBottom: 24,
  },
  avatarImage: {
    width: 96,
    height: 96,
    borderRadius: 48,
  },
  avatarPlaceholder: {
    width: 96,
    height: 96,
    borderRadius: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
