import { memo } from "react";
import { StyleSheet, Text } from "react-native";
import { DraxView } from "react-native-drax";

import { theme } from "@/constants/theme";
import type { FoodItem } from "@/types/food";

interface FoodCardProps {
  food: FoodItem;
  size?: number;
}

function FoodCardComponent({ food, size = 76 }: FoodCardProps) {
  const emojiSize = Math.round(size * 0.38);
  const nameSize = Math.max(10, Math.round(size * 0.14));

  return (
    <DraxView
      testID={`food-${food.id}`}
      style={[
        styles.card,
        {
          width: size,
          height: size,
          borderRadius: Math.round(size * 0.18),
        },
      ]}
      draggingStyle={styles.dragging}
      hoverDraggingStyle={styles.hoverDragging}
      hoverDraggingWithReceiverStyle={styles.hoverOverZone}
      hoverDragReleasedStyle={styles.hoverReleased}
      snapDuration={250}
      dragPayload={food}
    >
      <Text style={[styles.emoji, { fontSize: emojiSize }]}>{food.emoji}</Text>
      <Text
        style={[styles.name, { fontSize: nameSize }]}
        numberOfLines={1}
        adjustsFontSizeToFit
      >
        {food.name}
      </Text>
    </DraxView>
  );
}

export const FoodCard = memo(FoodCardComponent);

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.glassFill,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.glassBorder,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: theme.glassShadow,
    shadowOpacity: 1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
  emoji: {
    lineHeight: undefined,
  },
  name: {
    color: theme.text,
    fontWeight: "500",
    marginTop: 2,
    textAlign: "center",
    width: "100%",
    paddingHorizontal: 4,
  },
  dragging: {
    opacity: 0.45,
  },
  hoverDragging: {
    transform: [{ scale: 1.04 }],
    backgroundColor: theme.surface,
    shadowColor: theme.glassShadow,
    shadowOpacity: 1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },
  hoverOverZone: {
    transform: [{ scale: 1.05 }],
    backgroundColor: theme.surface,
    borderColor: theme.save,
    borderWidth: 1.5,
    shadowColor: theme.save,
    shadowOpacity: 0.18,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 0 },
  },
  hoverReleased: {
    opacity: 0.55,
    transform: [{ scale: 0.95 }],
  },
});
