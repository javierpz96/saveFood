import { StyleSheet, Text, View, useWindowDimensions } from "react-native";

import { FoodCard } from "@/components/FoodCard";
import { theme } from "@/constants/theme";
import type { FoodItem } from "@/types/food";

const COLUMNS = 4;
const H_PADDING = 16;
const MAX_CONTENT_WIDTH = 420;
const CELL_GAP = 8;

interface AvailableFoodListProps {
  available: FoodItem[];
}

export function AvailableFoodList({ available }: AvailableFoodListProps) {
  const { width: screenWidth } = useWindowDimensions();
  const gridWidth = Math.min(screenWidth, MAX_CONTENT_WIDTH) - H_PADDING * 2;
  const cardSize = Math.floor(
    (gridWidth - CELL_GAP * (COLUMNS - 1)) / COLUMNS,
  );

  return (
    <View style={styles.section}>
      <Text style={styles.title}>Disponibles</Text>
      {available.length === 0 ? (
        <Text style={styles.empty}>No quedan items disponibles.</Text>
      ) : (
        <View style={styles.grid}>
          {available.map((food) => (
            <View key={food.id} style={[styles.cell, { width: cardSize }]}>
              <FoodCard food={food} size={cardSize} />
            </View>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    width: "100%",
    alignSelf: "stretch",
    paddingHorizontal: 16,
    gap: 8,
  },
  title: {
    fontSize: 17,
    fontWeight: "600",
    color: theme.text,
    textAlign: "left",
    alignSelf: "stretch",
  },
  empty: {
    fontSize: 13,
    color: theme.muted,
    fontStyle: "italic",
    textAlign: "center",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    width: "100%",
    paddingVertical: 4,
    columnGap: CELL_GAP,
    rowGap: 7,
  },
  cell: {
    alignItems: "center",
  },
});
