import React, { useState } from 'react';
import { ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';

import { ROUTES } from '../../constants/routes';
import ScreenContainer from '../../components/common/ScreenContainer';
import Header from '../../components/common/Header';
import SettingsRow from '../../components/common/SettingsRow';
import Divider from '../../components/common/Divider';

export default function SettingsSecurityScreen() {
  const navigation = useNavigation();
  const [twoFactor, setTwoFactor] = useState(false);

  return (
    <ScreenContainer>
      <Header title="Security" showBack />
      <ScrollView>
        <SettingsRow icon="lock" label="Change Password" onPress={() => navigation.navigate(ROUTES.RESET_PASSWORD)} />
        <Divider inset={62} />
        <SettingsRow
          icon="shield"
          label="Two-Factor Authentication"
          description="Add an extra layer of security"
          type="toggle"
          value={twoFactor}
          onToggle={() => setTwoFactor((v) => !v)}
        />
        <Divider inset={62} />
        <SettingsRow icon="smartphone" label="Active Sessions" onPress={() => navigation.navigate(ROUTES.ACTIVE_SESSIONS)} />
      </ScrollView>
    </ScreenContainer>
  );
}
