import React, { useMemo } from 'react';
import { useRoute } from '@react-navigation/native';

import { useMessage } from '../../context/MessageContext';
import ScreenContainer from '../../components/common/ScreenContainer';
import Header from '../../components/common/Header';
import EmptyState from '../../components/common/EmptyState';
import MediaGrid from '../../components/feed/MediaGrid';

export default function ChatMediaScreen() {
  const route = useRoute();
  const conversationId = route.params?.conversationId;
  const { byConversation } = useMessage();
  const messages = conversationId
    ? byConversation[conversationId] || []
    : Object.values(byConversation).flat();

  const mediaItems = useMemo(
    () => messages.filter((m) => m.type === 'image').map((m) => ({ id: m.id, uri: m.imageUrl })),
    [messages],
  );

  return (
    <ScreenContainer>
      <Header title="Shared Media" showBack />
      <MediaGrid
        items={mediaItems}
        ListEmptyComponent={
          <EmptyState icon="image" title="No shared media" description="Photos and videos shared in this chat will appear here." />
        }
      />
    </ScreenContainer>
  );
}
