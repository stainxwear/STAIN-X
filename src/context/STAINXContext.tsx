import React, { createContext, useContext, useState, useEffect } from "react";
import { Product, CartItem, Order } from "../types";
import { PRODUCTS } from "../data";
import { STX_AUDIO } from "../utils/audio";

export type TabType = "home" | "shop" | "lookbook" | "about" | "contact" | "account" | "checkout";

interface STAINXContextType {
  currentTab: TabType;
  setTab: (tab: TabType) => void;
  cart: CartItem[];
  addToCart: (product: Product, size: "S" | "M" | "L" | "XL", quantity?: number) => void;
  removeFromCart: (productSku: string, size: "S" | "M" | "L" | "XL") => void;
  updateCartQty: (productSku: string, size: "S" | "M" | "L" | "XL", qty: number) => void;
  clearCart: () => void;
  soundOn: boolean;
  toggleSound: () => void;
  quickViewProduct: Product | null;
  setQuickViewProduct: (product: Product | null) => void;
  isEarlyVIP: boolean;
  claimVIPEarlyAccess: (email: string) => string; // Returns unique early access code for high conversions
  vipEmail: string;
  vipDropCode: string;
  submittedOrders: Order[];
  submitSimulatedOrder: (firstName: string, lastName: string, email: string, address: string, city: string, postalCode: string, express: boolean) => Order;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  selectedFilters: {
    size: string;
    limited: boolean;
    bestseller: boolean;
  };
  setFilterValue: (key: "size" | "limited" | "bestseller", value: any) => void;
  resetFilters: () => void;
  announcementText: string;
  countdownSeconds: number;
}

const STAINXContext = createContext<STAINXContextType | undefined>(undefined);

export const STAINXProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Page routing
  const [currentTab, setCurrentTab] = useState<TabType>("home");
  
  // Cart logic populated initially from localStorage
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem("stx_cart");
    return saved ? JSON.parse(saved) : [];
  });

  // Sound Sync state
  const [soundOn, setSoundOn] = useState(false);

  // Filter systems
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedFilters, setSelectedFilters] = useState({
    size: "all",
    limited: false,
    bestseller: false
  });

  // Quick View State
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  // VIP / Story drops states
  const [isEarlyVIP, setIsEarlyVIP] = useState<boolean>(() => {
    return localStorage.getItem("stx_vip") === "true";
  });
  const [vipEmail, setVipEmail] = useState<string>(() => localStorage.getItem("stx_vip_email") || "");
  const [vipDropCode, setVipDropCode] = useState<string>(() => localStorage.getItem("stx_vip_code") || "");

  // Order logs to populate in Account UI
  const [submittedOrders, setSubmittedOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem("stx_orders");
    return saved ? JSON.parse(saved) : [];
  });

  // Global Drop Countdown Timer! Start at 18 hours 42 mins 11 secs
  const [countdownSeconds, setCountdownSeconds] = useState(67331); 

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdownSeconds((prev) => (prev > 0 ? prev - 1 : 172800)); // Reset at zero with 48h loop
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Save changes to local persistence
  useEffect(() => {
    localStorage.setItem("stx_cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("stx_orders", JSON.stringify(submittedOrders));
  }, [submittedOrders]);

  const setTab = (tab: TabType) => {
    STX_AUDIO.playTacticalClick();
    setCurrentTab(tab);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleSound = () => {
    const newState = !soundOn;
    setSoundOn(newState);
    const success = STX_AUDIO.toggleDrone(newState);
    if (!success && newState) {
      setSoundOn(false);
    }
  };

  const addToCart = (product: Product, size: "S" | "M" | "L" | "XL", quantity: number = 1) => {
    STX_AUDIO.playCyberStatic();
    setCart((prev) => {
      const existingIdx = prev.findIndex(
        (item) => item.product.sku === product.sku && item.size === size
      );
      if (existingIdx > -1) {
        const copy = [...prev];
        copy[existingIdx].quantity += quantity;
        return copy;
      }
      return [...prev, { product, size, quantity }];
    });
  };

  const removeFromCart = (productSku: string, size: "S" | "M" | "L" | "XL") => {
    STX_AUDIO.playTacticalClick();
    setCart((prev) => prev.filter((item) => !(item.product.sku === productSku && item.size === size)));
  };

  const updateCartQty = (productSku: string, size: "S" | "M" | "L" | "XL", qty: number) => {
    if (qty <= 0) {
      removeFromCart(productSku, size);
      return;
    }
    setCart((prev) => prev.map((item) => {
      if (item.product.sku === productSku && item.size === size) {
        return { ...item, quantity: qty };
      }
      return item;
    }));
  };

  const clearCart = () => {
    setCart([]);
  };

  const claimVIPEarlyAccess = (email: string) => {
    // Return early vip codes for drop rewards (STAIN-XXXX format)
    STX_AUDIO.playCyberStatic();
    const cleanEmail = email.trim().toUpperCase();
    if (!cleanEmail) return "";
    
    // Hash-like deterministic early access string
    const num = cleanEmail.length * 482 + 9942;
    const generatedCode = `STX-DROP-X${num}`;
    
    setIsEarlyVIP(true);
    setVipEmail(email);
    setVipDropCode(generatedCode);
    
    localStorage.setItem("stx_vip", "true");
    localStorage.setItem("stx_vip_email", email);
    localStorage.setItem("stx_vip_code", generatedCode);
    
    return generatedCode;
  };

  const submitSimulatedOrder = (
    firstName: string,
    lastName: string,
    email: string,
    address: string,
    city: string,
    postalCode: string,
    express: boolean
  ): Order => {
    STX_AUDIO.playCyberStatic();
    
    const subtotal = cart.reduce((total, item) => total + (item.product.price * item.quantity), 0);
    const shipping = express ? 25 : 0; // free standard delivery, $25 express
    const total = subtotal + shipping;

    const newOrder: Order = {
      id: "STX-ORD-" + Math.floor(100000 + Math.random() * 900000),
      email,
      firstName,
      lastName,
      address,
      city,
      postalCode,
      items: [...cart],
      subtotal,
      shipping,
      total,
      date: new Date().toLocaleDateString("en-US", { year: 'numeric', month: 'long', day: 'numeric' }),
      status: "Processing"
    };

    setSubmittedOrders((prev) => [newOrder, ...prev]);
    setCart([]); // Clear cart after checking out
    setTab("account"); // Send to early tracking screen
    return newOrder;
  };

  const setFilterValue = (key: "size" | "limited" | "bestseller", value: any) => {
    STX_AUDIO.playTacticalClick();
    setSelectedFilters((prev) => ({
      ...prev,
      [key]: value
    }));
  };

  const resetFilters = () => {
    STX_AUDIO.playTacticalClick();
    setSelectedFilters({
      size: "all",
      limited: false,
      bestseller: false
    });
    setSelectedCategory("all");
  };

  const announcementText = "DROP_001_KINETIC OUT NOW - ENTIRE SELECTION EXTREMELY LIMITED";

  return (
    <STAINXContext.Provider
      value={{
        currentTab,
        setTab,
        cart,
        addToCart,
        removeFromCart,
        updateCartQty,
        clearCart,
        soundOn,
        toggleSound,
        quickViewProduct,
        setQuickViewProduct,
        isEarlyVIP,
        claimVIPEarlyAccess,
        vipEmail,
        vipDropCode,
        submittedOrders,
        submitSimulatedOrder,
        selectedCategory,
        setSelectedCategory,
        selectedFilters,
        setFilterValue,
        resetFilters,
        announcementText,
        countdownSeconds
      }}
    >
      {children}
    </STAINXContext.Provider>
  );
};

export const useSTAINX = () => {
  const context = useContext(STAINXContext);
  if (context === undefined) {
    throw new Error("useSTAINX must be used within a STAINXProvider");
  }
  return context;
};
