import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';

import { useTheme } from '../../theme/ThemeProvider';
import { ROUTES } from '../../constants/routes';
import ScreenContainer from '../../components/common/ScreenContainer';
import CustomButton from '../../components/common/CustomButton';
import Icon from '../../components/common/Icon';

export default function ResetSuccessScreen({ navigation }) {
  const theme = useTheme();
  const scale = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(scale, { toValue: 1, useNativeDriver: true, speed: 10, bounciness: 14 }).start();
  }, [scale]);

  return (
    <ScreenContainer>
      <View style={styles.content}>
        <Animated.View
          style={[styles.iconWrap, { backgroundColor: theme.colors.accent, transform: [{ scale }] }]}
        >
          <Icon name="check" size={44} color="#fff" />
        </Animated.View>
        <Text style={[styles.title, { color: theme.colors.text }]}>Password Reset!</Text>
        <Text style={[styles.description, { color: theme.colors.textSecondary }]}>
          Your password has been reset successfully. You can now log in with your new password.
        </Text>
        <CustomButton
          title="Back to Login"
          onPress={() => navigation.reset({ index: 0, routes: [{ name: ROUTES.LOGIN }] })}
          style={{ marginTop: 32 }}
        />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  iconWrap: {
    width: 96,
    height: 96,
    borderRadius: 48,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 10,
  },
  description: {
    fontSize: 14.5,
    textAlign: 'center',
    lineHeight: 21,
  },
});
