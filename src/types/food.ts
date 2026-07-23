export type FoodCategory = "fruit" | "vegetable";

export interface FoodItem {
  id: string;
  name: string;
  emoji: string;
  category: FoodCategory;
}

export type DropZoneAction = "save" | "trash";
