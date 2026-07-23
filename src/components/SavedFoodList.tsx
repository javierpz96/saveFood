import { ScrollView, StyleSheet, Text, View } from "react-native";

import { theme } from "@/constants/theme";
import type { FoodItem } from "@/types/food";

interface SavedFoodListProps {
  saved: FoodItem[];
  trashed: FoodItem[];
}

interface SectionHeaderProps {
  icon: string;
  title: string;
  iconBg: string;
}

function SectionHeader({ icon, title, iconBg }: SectionHeaderProps) {
  return (
    <View style={styles.titleRow}>
      <View style={[styles.titleIconWrap, { backgroundColor: iconBg }]}>
        <Text style={styles.titleIcon}>{icon}</Text>
      </View>
      <Text style={styles.title}>{title}</Text>
    </View>
  );
}

export function SavedFoodList({ saved, trashed }: SavedFoodListProps) {
  return (
    <View style={styles.container}>
      <View style={styles.section}>
        <SectionHeader icon="🔖" title="Guardados" iconBg={theme.saveBg} />
        {saved.length === 0 ? (
          <Text style={styles.empty}>Arrastra frutas o verduras aquí</Text>
        ) : (
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.row}>
              {saved.map((food) => (
                <View key={food.id} style={styles.chip}>
                  <Text style={styles.chipEmoji}>{food.emoji}</Text>
                  <Text style={styles.chipName}>{food.name}</Text>
                </View>
              ))}
            </View>
          </ScrollView>
        )}
      </View>

      <View style={styles.section}>
        <SectionHeader icon="🗑️" title="Basurero" iconBg={theme.trashBg} />
        {trashed.length === 0 ? (
          <Text style={styles.empty}>Nada en la basura</Text>
        ) : (
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.row}>
              {trashed.map((food) => (
                <View key={food.id} style={[styles.chip, styles.trashChip]}>
                  <Text style={styles.chipEmoji}>{food.emoji}</Text>
                  <Text style={styles.chipName}>{food.name}</Text>
                </View>
              ))}
            </View>
          </ScrollView>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    alignSelf: "stretch",
    paddingHorizontal: 16,
    marginTop: 8,
    gap: 12,
  },
  section: {
    width: "100%",
    alignItems: "flex-start",
    gap: 8,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  titleIconWrap: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },
  titleIcon: {
    fontSize: 14,
  },
  title: {
    fontSize: 17,
    fontWeight: "600",
    color: theme.text,
    textAlign: "left",
  },
  empty: {
    fontSize: 15,
    color: theme.muted,
    textAlign: "left",
  },
  row: {
    flexDirection: "row",
    gap: 8,
  },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.saveTransparent,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
    gap: 6,
  },
  trashChip: {
    backgroundColor: theme.trashTransparent,
  },
  chipEmoji: {
    fontSize: 16,
  },
  chipName: {
    fontSize: 15,
    fontWeight: "500",
    color: theme.text,
  },
});
