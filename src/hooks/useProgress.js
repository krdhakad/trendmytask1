import { useEffect, useRef } from "react";
import { Animated } from "react-native";

export const useProgress = (duration = 3000) => {
  const progressAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    progressAnim.setValue(0);
    Animated.timing(progressAnim, {
      toValue: 1,
      duration,
      useNativeDriver: false,
    }).start();
  }, [duration]);

  return progressAnim;
};
