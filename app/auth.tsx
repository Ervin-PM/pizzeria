import React, { createContext, useContext, useEffect, useState } from 'react';
import { Slot, useRouter } from 'expo-router';

type User = {
  email: string;
};

type AuthContextType = {
  user: User | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};


export const AuthProvider: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  // simple in-memory token for demo; replace with SecureStore/AsyncStorage in production
  let memoryToken: string | null = null;

  useEffect(() => {
    (async () => {
      if (memoryToken) setUser({ email: memoryToken });
      setLoading(false);
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const signIn = async (email: string, password: string) => {
    setLoading(true);
    try {
      // central validation: only accept password '1234'
      if (password !== '1234') {
        throw new Error('Contraseña Incorrecta');
      }

      // credentials valid for demo
      memoryToken = email;
      setUser({ email });

      // navigate into app (Tabs)
      router.replace('/' as any);
    } finally {
      setLoading(false);
    }
  };

  const signOut = async () => {
    setLoading(true);
    try {
      memoryToken = null;
      setUser(null);
    } finally {
      setLoading(false);
      router.replace('/login' as any);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signOut }}>{children}</AuthContext.Provider>
  );
};

export default function AuthSlot() {
  return <Slot />;
}
