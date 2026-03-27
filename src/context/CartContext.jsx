import { createContext, useContext, useEffect, useMemo, useReducer } from "react";
import { products } from "../data/products";

const CartContext = createContext(null);
const STORAGE_KEY = "abrothers-cart";
const ORDER_KEY = "abrothers-last-order";

const initialState = {
  items: [],
  checkoutDraft: {
    fullName: "",
    phone: "",
    altPhone: "",
    address: "",
    city: "Islamabad",
    landmark: "",
    notes: "",
  },
  lastOrder: null,
};

function reducer(state, action) {
  switch (action.type) {
    case "hydrate":
      return { ...state, ...action.payload };
    case "add": {
      const existing = state.items.find((item) => item.id === action.payload.id);
      if (existing) {
        return {
          ...state,
          items: state.items.map((item) =>
            item.id === action.payload.id
              ? { ...item, quantity: Math.min(item.quantity + action.payload.quantity, item.stock) }
              : item,
          ),
        };
      }

      return {
        ...state,
        items: [...state.items, action.payload],
      };
    }
    case "update":
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.payload.id
            ? { ...item, quantity: Math.max(1, Math.min(action.payload.quantity, item.stock)) }
            : item,
        ),
      };
    case "remove":
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.payload),
      };
    case "clear":
      return { ...state, items: [] };
    case "save-checkout":
      return { ...state, checkoutDraft: action.payload };
    case "complete-order":
      return { ...state, items: [], lastOrder: action.payload };
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    try {
      const storedCart = localStorage.getItem(STORAGE_KEY);
      const storedOrder = localStorage.getItem(ORDER_KEY);

      dispatch({
        type: "hydrate",
        payload: {
          items: storedCart ? JSON.parse(storedCart) : [],
          lastOrder: storedOrder ? JSON.parse(storedOrder) : null,
        },
      });
    } catch {
      dispatch({ type: "hydrate", payload: { items: [], lastOrder: null } });
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
  }, [state.items]);

  useEffect(() => {
    if (state.lastOrder) {
      localStorage.setItem(ORDER_KEY, JSON.stringify(state.lastOrder));
    }
  }, [state.lastOrder]);

  const value = useMemo(() => {
    const itemCount = state.items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = state.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const deliveryFee = subtotal >= 5000 || subtotal === 0 ? 0 : 250;
    const total = subtotal + deliveryFee;

    return {
      ...state,
      itemCount,
      subtotal,
      deliveryFee,
      total,
      addToCart(product, quantity = 1) {
        dispatch({
          type: "add",
          payload: {
            id: product.id,
            slug: product.slug,
            name: product.name,
            price: product.price,
            stock: product.stock,
            category: product.category,
            palette: product.palette,
            quantity,
          },
        });
      },
      updateQuantity(id, quantity) {
        dispatch({ type: "update", payload: { id, quantity } });
      },
      removeFromCart(id) {
        dispatch({ type: "remove", payload: id });
      },
      clearCart() {
        dispatch({ type: "clear" });
      },
      saveCheckoutDraft(values) {
        dispatch({ type: "save-checkout", payload: values });
      },
      completeOrder(order) {
        dispatch({ type: "complete-order", payload: order });
      },
    };
  }, [state]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return context;
}

export function useCartProducts() {
  const { items } = useCart();

  return items.map((item) => {
    const product = products.find((entry) => entry.id === item.id);
    return { ...item, product };
  });
}
