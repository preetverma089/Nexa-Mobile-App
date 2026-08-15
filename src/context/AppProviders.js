import React from 'react';
import { AuthProvider } from './AuthContext';
import { UserProvider } from './UserContext';
import { ChatProvider } from './ChatContext';
import { MessageProvider } from './MessageContext';
import { FeedProvider } from './FeedContext';
import { StoryProvider } from './StoryContext';
import { NotificationProvider } from './NotificationContext';
import { SettingsProvider } from './SettingsContext';


export default function AppProviders({ children }) {
  return (
    <SettingsProvider>
      <AuthProvider>
        <UserProvider>
          <ChatProvider>
            <MessageProvider>
              <FeedProvider>
                <StoryProvider>
                  <NotificationProvider>{children}</NotificationProvider>
                </StoryProvider>
              </FeedProvider>
            </MessageProvider>
          </ChatProvider>
        </UserProvider>
      </AuthProvider>
    </SettingsProvider>
  );
}
