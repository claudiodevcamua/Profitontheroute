import { MaterialIcons } from '@expo/vector-icons';
import React, { useRef } from 'react';
import { Animated, Pressable, StyleSheet } from 'react-native';

type IconButtonProps = {
  iconName: React.ComponentProps<typeof MaterialIcons>['name'];
  onPress: () => void;
  size?: number;
  color?: string;
  backgroundColor?: string;
};

export default function IconButton({
  iconName,
  onPress,
  size = 24,
  color = '#fff',
  backgroundColor = '#4158d0',
}: IconButtonProps) {
  const scale = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scale, {
      toValue: 0.85,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      friction: 3,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Pressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
    >
      <Animated.View
        style={[
          styles.button,
          {
            transform: [{ scale }],
            width: size + 20,
            height: size + 20,
            borderRadius: (size + 20) / 2,
            backgroundColor,
          },
        ]}
      >
        <MaterialIcons name={iconName} size={size} color={color} />
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    marginRight: 15,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
  },
});