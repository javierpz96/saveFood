import { memo, useCallback, useMemo } from "react";
import { StyleSheet, Text } from "react-native";
import {
  DraxView,
  type CollisionAlgorithm,
  type DraxDragWithReceiverEventData,
} from "react-native-drax";

import { theme } from "@/constants/theme";
import type { DropZoneAction, FoodItem } from "@/types/food";

interface CollisionDropZoneProps {
  algorithm: CollisionAlgorithm;
  label: string;
  testID: string;
  accentColor: string;
  borderColor: string;
  backgroundColor: string;
  action: DropZoneAction;
  count: number;
  onDrop: (food: FoodItem, action: DropZoneAction) => void;
}

function CollisionDropZoneComponent({
  algorithm,
  label,
  testID,
  accentColor,
  borderColor,
  backgroundColor,
  action,
  count,
  onDrop,
}: CollisionDropZoneProps) {
  const handleDrop = useCallback(
    (data: DraxDragWithReceiverEventData) => {
      const food = data.dragged.payload as FoodItem;
      if (!food?.id) {
        return;
      }

      onDrop(food, action);
    },
    [action, onDrop],
  );

  const receivingStyle = useMemo(
    () => [
      styles.receiving,
      {
        borderColor: accentColor,
        backgroundColor,
      },
    ],
    [accentColor, backgroundColor],
  );

  return (
    <DraxView
      testID={testID}
      style={[
        styles.dropZone,
        {
          borderColor,
          backgroundColor,
        },
      ]}
      collisionAlgorithm={algorithm}
      onReceiveDragDrop={handleDrop}
      receivingStyle={receivingStyle}
    >
      <Text style={[styles.dropLabel, { color: accentColor }]}>{label}</Text>
      <Text style={styles.dropCount}>
        {count} {count === 1 ? "item" : "items"}
      </Text>
    </DraxView>
  );
}

export const CollisionDropZone = memo(CollisionDropZoneComponent);

const styles = StyleSheet.create({
  dropZone: {
    flex: 1,
    height: 76,
    borderRadius: theme.radius,
    borderWidth: 2,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 8,
    paddingVertical: 8,
  },
  receiving: {
    transform: [{ scale: 1.02 }],
    borderWidth: 2.5,
  },
  dropLabel: {
    fontSize: 15,
    fontWeight: "600",
    textAlign: "center",
  },
  dropCount: {
    fontSize: 13,
    fontWeight: "400",
    marginTop: 4,
    color: theme.muted,
    textAlign: "center",
  },
});
