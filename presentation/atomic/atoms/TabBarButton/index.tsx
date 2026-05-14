import type { BottomTabBarButtonProps } from '@react-navigation/bottom-tabs';
import React from 'react';
import { Pressable } from 'react-native';

export const TabBarButton: React.FC<BottomTabBarButtonProps> = props => {
  return (
    <Pressable
      onPress={props.onPress}
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
      }}
      android_ripple={{ color: 'transparent' }}
      android_disableSound
    >
      {props.children}
    </Pressable>
  );
};
