import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { PRODUCTS } from '../data/products';
import { AddressRecord, CartItem, OrderRecord, Product, UserProfile } from '../types/jewellery';

interface ToastMessage {
  id: number;
  text: string;
  tone: 'success' | 'info' | 'error';
}

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  recentlyViewed: string[];
  orders: OrderRecord[];
  addresses: AddressRecord[];
  profile: UserProfile;
  isCartOpen: boolean;
  isSearchOpen: boolean;
  quickViewProduct: Product | null;
  toasts: ToastMessage[];
  cartCount: number;
  cartSubtotal: number;
  setIsCartOpen: (open: boolean) => void;
  setIsSearchOpen: (open: boolean) => void;
  setQuickViewProduct: (product: Product | null) => void;
  addToCart: (item: CartItem, openDrawer?: boolean) => void;
  updateCartQuantity: (index: number, quantity: number) => void;
  removeFromCart: (index: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  recordRecentlyViewed: (productId: string) => void;
  addOrder: (order: OrderRecord) => void;
  saveAddress: (address: Omit<AddressRecord, 'id'>) => void;
  removeAddress: (id: string) => void;
  updateProfile: (next: Partial<UserProfile>) => void;
  signOut: () => void;
  notify: (text: string, tone?: 'success' | 'info' | 'error') => void;
  dismissToast: (id: number) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const STORAGE_KEYS = {
  cart: 'suvarna_cart_v1',
  wishlist: 'suvarna_wishlist_v1',
  recent: 'suvarna_recent_v1',
  orders: 'suvarna_orders_v1',
  addresses: 'suvarna_addresses_v1',
  profile: 'suvarna_profile_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

const DEFAULT_PROFILE: UserProfile = {
  fullName: '',
  email: '',
  phone: '',
  city: '',
  isSignedIn: false,
};

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => readStorage(STORAGE_KEYS.cart, []));
  const [wishlist, setWishlist] = useState<string[]>(() =>
    readStorage(STORAGE_KEYS.wishlist, ['suv-001', 'suv-003'])
  );
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>(() =>
    readStorage(STORAGE_KEYS.recent, ['suv-002', 'suv-004'])
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() => readStorage(STORAGE_KEYS.orders, []));
  const [addresses, setAddresses] = useState<AddressRecord[]>(() =>
    readStorage(STORAGE_KEYS.addresses, [])
  );
  const [profile, setProfile] = useState<UserProfile>(() =>
    readStorage(STORAGE_KEYS.profile, DEFAULT_PROFILE)
  );

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.recent, JSON.stringify(recentlyViewed));
  }, [recentlyViewed]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.addresses, JSON.stringify(addresses));
  }, [addresses]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(profile));
  }, [profile]);

  const dismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const notify = useCallback((text: string, tone: 'success' | 'info' | 'error' = 'success') => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setToasts((prev) => [...prev.slice(-2), { id, text, tone }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  }, []);

  const addToCart = useCallback(
    (incoming: CartItem, openDrawer = true) => {
      const product = PRODUCTS.find((p) => p.id === incoming.productId);
      setCart((prev) => {
        const existingIndex = prev.findIndex(
          (item) =>
            item.productId === incoming.productId &&
            item.selectedSize === incoming.selectedSize &&
            item.selectedFinish === incoming.selectedFinish &&
            (item.engraving || '') === (incoming.engraving || '')
        );
        if (existingIndex >= 0) {
          const updated = [...prev];
          updated[existingIndex] = {
            ...updated[existingIndex],
            quantity: updated[existingIndex].quantity + incoming.quantity,
          };
          return updated;
        }
        return [...prev, incoming];
      });
      if (product) {
        notify(`${product.name} added to your shopping bag.`, 'success');
      }
      if (openDrawer) {
        setIsCartOpen(true);
      }
    },
    [notify]
  );

  const updateCartQuantity = useCallback((index: number, quantity: number) => {
    setCart((prev) => {
      if (quantity <= 0) {
        return prev.filter((_, i) => i !== index);
      }
      const next = [...prev];
      if (next[index]) {
        next[index] = { ...next[index], quantity };
      }
      return next;
    });
  }, []);

  const removeFromCart = useCallback(
    (index: number) => {
      setCart((prev) => prev.filter((_, i) => i !== index));
      notify('Item removed from your shopping bag.', 'info');
    },
    [notify]
  );

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      const product = PRODUCTS.find((p) => p.id === productId);
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          if (product) notify(`${product.name} removed from wishlist.`, 'info');
          return prev.filter((id) => id !== productId);
        }
        if (product) notify(`${product.name} saved to your wishlist.`, 'success');
        return [productId, ...prev];
      });
    },
    [notify]
  );

  const isWishlisted = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist]
  );

  const recordRecentlyViewed = useCallback((productId: string) => {
    setRecentlyViewed((prev) => {
      const filtered = prev.filter((id) => id !== productId);
      return [productId, ...filtered].slice(0, 6);
    });
  }, []);

  const addOrder = useCallback((order: OrderRecord) => {
    setOrders((prev) => [order, ...prev]);
  }, []);

  const saveAddress = useCallback(
    (address: Omit<AddressRecord, 'id'>) => {
      const newAddress: AddressRecord = {
        ...address,
        id: `addr-${Date.now()}`,
      };
      setAddresses((prev) => {
        const base = address.isDefault ? prev.map((a) => ({ ...a, isDefault: false })) : prev;
        return [newAddress, ...base];
      });
      notify('Delivery address saved to your profile.', 'success');
    },
    [notify]
  );

  const removeAddress = useCallback((id: string) => {
    setAddresses((prev) => prev.filter((a) => a.id !== id));
  }, []);

  const updateProfile = useCallback((next: Partial<UserProfile>) => {
    setProfile((prev) => ({ ...prev, ...next }));
  }, []);

  const signOut = useCallback(() => {
    setProfile(DEFAULT_PROFILE);
    notify('Signed out of your Suvarna account.', 'info');
  }, [notify]);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () =>
      cart.reduce((sum, item) => {
        const product = PRODUCTS.find((p) => p.id === item.productId);
        return sum + (product ? product.priceInr * item.quantity : 0);
      }, 0),
    [cart]
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      cart,
      wishlist,
      recentlyViewed,
      orders,
      addresses,
      profile,
      isCartOpen,
      isSearchOpen,
      quickViewProduct,
      toasts,
      cartCount,
      cartSubtotal,
      setIsCartOpen,
      setIsSearchOpen,
      setQuickViewProduct,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isWishlisted,
      recordRecentlyViewed,
      addOrder,
      saveAddress,
      removeAddress,
      updateProfile,
      signOut,
      notify,
      dismissToast,
    }),
    [
      cart,
      wishlist,
      recentlyViewed,
      orders,
      addresses,
      profile,
      isCartOpen,
      isSearchOpen,
      quickViewProduct,
      toasts,
      cartCount,
      cartSubtotal,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isWishlisted,
      recordRecentlyViewed,
      addOrder,
      saveAddress,
      removeAddress,
      updateProfile,
      signOut,
      notify,
      dismissToast,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
