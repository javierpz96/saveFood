import { forwardRef, useImperativeHandle, useRef } from "react";
import { Animated, StyleSheet, Text, View } from "react-native";

import { theme } from "@/constants/theme";

export interface CartDropTarget {
  x: number;
  y: number;
}

export interface CartHeaderRef {
  bounce: () => void;
  measureDropTarget: (callback: (target: CartDropTarget) => void) => void;
}

interface CartHeaderProps {
  cartCount: number;
}

export const CartHeader = forwardRef<CartHeaderRef, CartHeaderProps>(
  function CartHeader({ cartCount }, ref) {
    const cartWrapRef = useRef<View>(null);
    const bounceY = useRef(new Animated.Value(0)).current;
    const wiggle = useRef(new Animated.Value(0)).current;

    useImperativeHandle(ref, () => ({
      bounce() {
        bounceY.setValue(0);
        wiggle.setValue(0);

        Animated.parallel([
          Animated.sequence([
            Animated.timing(bounceY, {
              toValue: 14,
              duration: 70,
              useNativeDriver: true,
            }),
            Animated.spring(bounceY, {
              toValue: 0,
              friction: 4,
              tension: 220,
              useNativeDriver: true,
            }),
          ]),
          Animated.sequence([
            Animated.timing(wiggle, {
              toValue: 1,
              duration: 45,
              useNativeDriver: true,
            }),
            Animated.timing(wiggle, {
              toValue: -1,
              duration: 45,
              useNativeDriver: true,
            }),
            Animated.timing(wiggle, {
              toValue: 0,
              duration: 45,
              useNativeDriver: true,
            }),
          ]),
        ]).start();
      },
      measureDropTarget(callback) {
        cartWrapRef.current?.measureInWindow((x, y, width, height) => {
          callback({
            x: x + width / 2,
            y: y + height / 2,
          });
        });
      },
    }));

    const rotate = wiggle.interpolate({
      inputRange: [-1, 0, 1],
      outputRange: ["-10deg", "0deg", "10deg"],
    });

    return (
      <View style={styles.container}>
        <Animated.View
          ref={cartWrapRef}
          style={[
            styles.cartWrap,
            { transform: [{ translateY: bounceY }, { rotate }] },
          ]}
        >
          <Text style={styles.cartEmoji}>🛒</Text>
          {cartCount > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{cartCount}</Text>
            </View>
          )}
        </Animated.View>
      </View>
    );
  },
);

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
  },
  cartWrap: {
    position: "relative",
    paddingHorizontal: 4,
  },
  cartEmoji: {
    fontSize: 64,
    lineHeight: 72,
  },
  badge: {
    position: "absolute",
    top: 2,
    right: -6,
    minWidth: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: theme.save,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 5,
    borderWidth: 2,
    borderColor: theme.bg,
  },
  badgeText: {
    color: "#fff",
    fontSize: 11,
    fontWeight: "700",
  },
});
