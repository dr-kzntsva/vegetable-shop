import { useState } from "react";
import Header from "./components/Header/Header";
import Catalog from "./components/Catalog/Catalog";
import type { Product } from "./types/product";
import type { CartItem } from "./types/cart";
import "./App.css";

function App() {
  const [cart, setCart] = useState<CartItem[]>([]);

  function handleAddToCart(product: Product, quantity: number) {
    setCart((prevCart) => {
      const existingProduct = prevCart.find((item) => item.id === product.id);

      if (existingProduct) {
        return prevCart.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: item.quantity + quantity,
              }
            : item,
        );
      }

      return [...prevCart, { ...product, quantity }];
    });
  }

  function handleUpdateQuantity(id: number, quantity: number) {
    setCart((prevCart) => {
      if (quantity <= 0) {
        return prevCart.filter((item) => item.id !== id);
      }

      return prevCart.map((item) =>
        item.id === id ? { ...item, quantity } : item,
      );
    });
  }

  const totalQuantity = cart.reduce((total, item) => total + item.quantity, 0);

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  return (
    <>
      <Header
        cart={cart}
        totalQuantity={totalQuantity}
        totalPrice={totalPrice}
        onUpdateQuantity={handleUpdateQuantity}
      />

      <Catalog onAddToCart={handleAddToCart} />
    </>
  );
}

export default App;
