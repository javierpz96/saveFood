import { useEffect, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  Easing,
  StyleSheet,
  Text,
  View,
} from "react-native";

import type { CartDropTarget } from "@/components/CartHeader";
import type { FoodItem } from "@/types/food";

const { height: SCREEN_HEIGHT } = Dimensions.get("window");
const ITEM_SIZE = 52;
const START_Y = -ITEM_SIZE - 20;
const FALL_DURATION = 720;

interface FallingItem {
  food: FoodItem;
  translateY: Animated.Value;
  translateX: Animated.Value;
  opacity: Animated.Value;
}

interface CartFillOverlayProps {
  items: FoodItem[];
  active: boolean;
  target: CartDropTarget | null;
  onItemLand?: () => void;
  onComplete: () => void;
}

export function CartFillOverlay({
  items,
  active,
  target,
  onItemLand,
  onComplete,
}: CartFillOverlayProps) {
  const [fallingItems, setFallingItems] = useState<FallingItem[]>([]);
  const onCompleteRef = useRef(onComplete);
  const onItemLandRef = useRef(onItemLand);
  onCompleteRef.current = onComplete;
  onItemLandRef.current = onItemLand;

  useEffect(() => {
    if (!active || items.length === 0 || !target) {
      return;
    }

    const targetX = target.x - ITEM_SIZE / 2;
    const targetY = target.y - ITEM_SIZE / 2;

    const animatedItems: FallingItem[] = items.map((food, index) => {
      const spread = (index - (items.length - 1) / 2) * 64;
      return {
        food,
        translateY: new Animated.Value(START_Y),
        translateX: new Animated.Value(targetX + spread),
        opacity: new Animated.Value(1),
      };
    });

    setFallingItems(animatedItems);

    let landedCount = 0;

    animatedItems.forEach((entry, index) => {
      Animated.sequence([
        Animated.delay(index * 140),
        Animated.parallel([
          Animated.timing(entry.translateY, {
            toValue: targetY,
            duration: FALL_DURATION,
            easing: Easing.in(Easing.quad),
            useNativeDriver: true,
          }),
          Animated.timing(entry.translateX, {
            toValue: targetX,
            duration: FALL_DURATION,
            easing: Easing.inOut(Easing.quad),
            useNativeDriver: true,
          }),
        ]),
      ]).start(({ finished }) => {
        if (!finished) {
          return;
        }

        onItemLandRef.current?.();

        Animated.timing(entry.opacity, {
          toValue: 0,
          duration: 120,
          useNativeDriver: true,
        }).start(({ finished: fadeFinished }) => {
          if (!fadeFinished) {
            return;
          }

          landedCount += 1;

          if (landedCount === animatedItems.length) {
            setFallingItems([]);
            onCompleteRef.current();
          }
        });
      });
    });
  }, [active, items, target]);

  if (fallingItems.length === 0) {
    return null;
  }

  return (
    <View style={styles.overlay} pointerEvents="none">
      {fallingItems.map((entry) => (
        <Animated.View
          key={entry.food.id}
          style={[
            styles.item,
            {
              opacity: entry.opacity,
              transform: [
                { translateX: entry.translateX },
                { translateY: entry.translateY },
              ],
            },
          ]}
        >
          <Text style={styles.emoji}>{entry.food.emoji}</Text>
        </Animated.View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 100,
    maxHeight: SCREEN_HEIGHT,
  },
  item: {
    position: "absolute",
    top: 0,
    left: 0,
    width: ITEM_SIZE,
    height: ITEM_SIZE,
    borderRadius: 12,
    backgroundColor: "#6366f1",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },
  emoji: {
    fontSize: 28,
  },
});
