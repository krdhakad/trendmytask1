import React from "react";
import { View, Text, StyleSheet, Animated } from "react-native";
import { useProgress } from "../hooks/useProgress";

const CustomProgressBar = ({ duration = 3000, color = "#4caf50", height = 5}) => {
  const progressAnim = useProgress(duration);

  const width = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0%", "100%"],
  });

  return (
    <View style={styles.container}>
      <View style={[styles.track, { height }]}>
        <Animated.View style={[styles.fill, { backgroundColor: color, width }]} />
      </View>
    </View>
  );
};

export default CustomProgressBar;

const styles = StyleSheet.create({
  container: { width: "100%", alignItems: "center", marginVertical: 20 },
  track: { width: "80%", backgroundColor: "#ddd", borderRadius: 6, overflow: "hidden" },
  fill: { height: "100%", borderRadius: 6 },
  label: { marginTop: 8, fontWeight: "600", color: "#333" },
});
