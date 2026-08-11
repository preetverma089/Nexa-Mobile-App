import React, { useEffect, useMemo, useState } from 'react';
import { View, Text, Pressable, SectionList, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';

import { useTheme } from '../../theme/ThemeProvider';
import { ROUTES } from '../../constants/routes';
import { fetchContacts, selectContacts, startConversation } from '../../redux/slices/chatSlice';

import ScreenContainer from '../../components/common/ScreenContainer';
import Header from '../../components/common/Header';
import SearchBar from '../../components/common/SearchBar';
import UserCard from '../../components/common/UserCard';
import EmptyState from '../../components/common/EmptyState';
import Icon from '../../components/common/Icon';

export default function NewChatScreen() {
  const theme = useTheme();
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const contacts = useSelector(selectContacts);
  const [query, setQuery] = useState('');

  useEffect(() => {
    dispatch(fetchContacts());
  }, [dispatch]);

  const sections = useMemo(() => {
    const filtered = contacts.filter(
      (c) =>
        !query ||
        c.fullName.toLowerCase().includes(query.toLowerCase()) ||
        c.username.toLowerCase().includes(query.toLowerCase()),
    );
    const grouped = {};
    filtered.forEach((contact) => {
      const letter = contact.fullName[0]?.toUpperCase() || '#';
      grouped[letter] = grouped[letter] || [];
      grouped[letter].push(contact);
    });
    return Object.keys(grouped)
      .sort()
      .map((letter) => ({ title: letter, data: grouped[letter] }));
  }, [contacts, query]);

  const handleSelectContact = async (userId) => {
    const conversation = await dispatch(startConversation(userId)).unwrap();
    navigation.replace(ROUTES.CHAT_ROOM, { conversationId: conversation.id });
  };

  return (
    <ScreenContainer>
      <Header title="New Chat" showBack />
      <View style={{ paddingHorizontal: 16, marginBottom: 8 }}>
        <SearchBar value={query} onChangeText={setQuery} placeholder="Search contacts" />
      </View>

      <Pressable
        style={[styles.newGroupRow, { borderBottomColor: theme.colors.divider }]}
        onPress={() => navigation.navigate(ROUTES.NEW_GROUP)}
      >
        <View style={[styles.newGroupIcon, { backgroundColor: theme.colors.primary }]}>
          <Icon name="users" size={20} color="#fff" />
        </View>
        <Text style={[styles.newGroupText, { color: theme.colors.text }]}>New Group</Text>
      </Pressable>

      <SectionList
        sections={sections}
        keyExtractor={(item) => item.id}
        renderSectionHeader={({ section }) => (
          <Text style={[styles.sectionHeader, { color: theme.colors.textSecondary, backgroundColor: theme.colors.background }]}>
            {section.title}
          </Text>
        )}
        renderItem={({ item }) => (
          <UserCard user={item} subtitle={item.isOnline ? 'Online' : 'Offline'} onPress={() => handleSelectContact(item.id)} />
        )}
        ListEmptyComponent={<EmptyState icon="users" title="No contacts found" />}
        stickySectionHeadersEnabled
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  newGroupRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    marginBottom: 4,
  },
  newGroupIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  newGroupText: {
    marginLeft: 12,
    fontSize: 15,
    fontWeight: '600',
  },
  sectionHeader: {
    fontSize: 12.5,
    fontWeight: '700',
    paddingHorizontal: 16,
    paddingVertical: 6,
  },
});
