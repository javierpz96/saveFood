import { useCallback, useState } from "react";

import { INITIAL_FOODS } from "@/data/foods";
import type { DropZoneAction, FoodItem } from "@/types/food";

export function useFoodInventory() {
  const [available, setAvailable] = useState<FoodItem[]>(INITIAL_FOODS);
  const [saved, setSaved] = useState<FoodItem[]>([]);
  const [trashed, setTrashed] = useState<FoodItem[]>([]);
  const [cart, setCart] = useState<FoodItem[]>([]);

  const handleDrop = useCallback((food: FoodItem, action: DropZoneAction) => {
    setAvailable((items) => items.filter((item) => item.id !== food.id));

    if (action === "save") {
      setSaved((items) => [...items, food]);
      return;
    }

    setTrashed((items) => [...items, food]);
  }, []);

  const moveSavedToCart = useCallback(() => {
    setCart((items) => [...items, ...saved]);
    setSaved([]);
  }, [saved]);

  const reset = useCallback(() => {
    setAvailable(INITIAL_FOODS);
    setSaved([]);
    setTrashed([]);
    setCart([]);
  }, []);

  return {
    available,
    saved,
    trashed,
    cart,
    handleDrop,
    moveSavedToCart,
    reset,
  };
}
