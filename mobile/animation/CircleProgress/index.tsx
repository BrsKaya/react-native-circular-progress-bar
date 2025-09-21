import { View, StyleSheet, Text } from "react-native";
import Svg, { Circle } from "react-native-svg";
import Animated, {
  useAnimatedProps,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import React, { FC, useEffect } from "react";

interface CircleProgressProps {
  marginTop?: number;
  width?: number;
  value?: number;
  maxValue?: number;
  strokeWidth?: number;
  progressColor?: string;
  backgroundColor?: string;
}

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

const CircleProgress: FC<CircleProgressProps> = ({
  marginTop = 0,
  width = 280,
  strokeWidth = 16,
  value = 10,
  maxValue = 100,
  backgroundColor = "#C9CC99",
  progressColor = "#8A8D56",
}) => {
  const radius = (width - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const animatedOffset = useSharedValue(circumference);

  useEffect(() => {
    const percentage = Math.min((value / maxValue) * 100, 100);
    const offset = (circumference * (100 - percentage)) / 100;
    animatedOffset.value = withTiming(offset, { duration: 1000 });
  }, [value, maxValue]);

  const animatedProps = useAnimatedProps(() => ({
    strokeDashoffset: animatedOffset.value,
  }));

  return (
    <View style={[styles.container, { marginTop }]}>
      <Svg height={width} width={width} style={styles.svg}>
        <Circle
          cx={width / 2}
          cy={width / 2}
          r={radius}
          fill="none"
          stroke={backgroundColor}
          strokeWidth={strokeWidth}
        />
        <AnimatedCircle
          cx={width / 2}
          cy={width / 2}
          r={radius}
          fill="none"
          stroke={progressColor}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeLinecap="round"
          animatedProps={animatedProps}
        />
      </Svg>
      <Text style = {styles.progressText}>{Math.round((value/maxValue) * 100)}%</Text>
    </View>
  );
};

export default CircleProgress;

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
  },
  svg: {
    transform: [{ rotate: "85deg" }],
  },
  progressText:{
    position:'absolute',
    fontSize: 70,
    fontWeight: '800',
    color: '#8A8D56'
  },
});
