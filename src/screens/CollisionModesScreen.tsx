import { useRef, useState } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { CartFillOverlay } from "@/animations/CartFillOverlay";
import { AvailableFoodList } from "@/components/AvailableFoodList";
import { CartHeader, type CartDropTarget, type CartHeaderRef } from "@/components/CartHeader";
import { CollisionDropZone } from "@/components/CollisionDropZone";
import { SavedFoodList } from "@/components/SavedFoodList";
import { theme } from "@/constants/theme";
import { useFoodInventory } from "@/hooks/useFoodInventory";

export default function CollisionModesScreen() {
  const {
    available,
    saved,
    trashed,
    cart,
    handleDrop,
    moveSavedToCart,
    reset,
  } = useFoodInventory();

  const [isFillingCart, setIsFillingCart] = useState(false);
  const [itemsToAnimate, setItemsToAnimate] = useState<typeof saved>([]);
  const [cartTarget, setCartTarget] = useState<CartDropTarget | null>(null);
  const cartRef = useRef<CartHeaderRef>(null);

  const showFillCart =
    available.length === 0 && saved.length > 0 && !isFillingCart;
  const showReset =
    available.length === 0 && saved.length === 0 && !isFillingCart;

  const handleFillCart = () => {
    cartRef.current?.measureDropTarget((target) => {
      setCartTarget(target);
      setItemsToAnimate([...saved]);
      setIsFillingCart(true);
    });
  };

  const handleFillComplete = () => {
    moveSavedToCart();
    setItemsToAnimate([]);
    setCartTarget(null);
    setIsFillingCart(false);
  };

  return (
    <SafeAreaView
      testID="collision-modes-screen"
      style={[styles.container, { backgroundColor: theme.bg }]}
    >
      <CartFillOverlay
        items={itemsToAnimate}
        active={isFillingCart}
        target={cartTarget}
        onItemLand={() => cartRef.current?.bounce()}
        onComplete={handleFillComplete}
      />

      <View style={styles.content}>
        <View style={styles.header}>
          <CartHeader ref={cartRef} cartCount={cart.length} />
          <View style={styles.headerTextWrap}>
            <Text style={[styles.headerText, { color: theme.muted }]}>
              Arrastra cada item a la zona verde para guardar o a la roja para
              tirar.
            </Text>
          </View>

          {showFillCart && (
            <Pressable style={styles.fillButton} onPress={handleFillCart}>
              <Text style={styles.fillButtonText}>Llenar carrito</Text>
            </Pressable>
          )}

          {showReset && (
            <Pressable style={styles.resetButton} onPress={reset}>
              <Text style={styles.resetText}>Reiniciar</Text>
            </Pressable>
          )}
        </View>

        <AvailableFoodList available={available} />

        <View style={styles.zonesRow}>
          <CollisionDropZone
            testID="zone-save"
            algorithm="center"
            label="Guardar"
            accentColor={theme.save}
            borderColor={theme.saveBorder}
            backgroundColor={theme.saveTransparent}
            action="save"
            count={saved.length}
            onDrop={handleDrop}
          />
          <CollisionDropZone
            testID="zone-trash"
            algorithm="intersect"
            label="Basurero"
            accentColor={theme.trash}
            borderColor={theme.trashBorder}
            backgroundColor={theme.trashTransparent}
            action="trash"
            count={trashed.length}
            onDrop={handleDrop}
          />
        </View>

        <SavedFoodList saved={saved} trashed={trashed} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
  },
  content: {
    flex: 1,
    width: "100%",
    maxWidth: 420,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    paddingBottom: 16,
  },
  header: {
    width: "100%",
    paddingHorizontal: 16,
    paddingTop: 8,
    alignItems: "center",
    gap: 8,
  },
  headerTextWrap: {
    maxWidth: 240,
    alignSelf: "center",
  },
  headerText: {
    fontSize: 13,
    textAlign: "center",
    lineHeight: 18,
  },
  fillButton: {
    alignSelf: "center",
    backgroundColor: theme.save,
    borderRadius: theme.radius,
    paddingHorizontal: 20,
    paddingVertical: 11,
  },
  fillButtonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 17,
  },
  resetButton: {
    alignSelf: "center",
    backgroundColor: theme.fillSecondary,
    borderRadius: theme.radius,
    paddingHorizontal: 18,
    paddingVertical: 10,
  },
  resetText: {
    color: theme.text,
    fontWeight: "600",
    fontSize: 15,
  },
  zonesRow: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "stretch",
    width: "100%",
    paddingHorizontal: 16,
    gap: 12,
    marginTop: 8,
  },
});
