import React, { createContext, useCallback, useState } from "react";

interface CounterContextValue {
  count: number;
  increment: () => void;
}

export const CounterContext = createContext<CounterContextValue | null>(null);

interface CounterProviderProps {
  children: React.ReactNode;
  initialCount?: number;
}

export function CounterProvider({
  children,
  initialCount = 0,
}: CounterProviderProps) {
  const [count, setCount] = useState<number>(initialCount);

  const increment = useCallback(() => {
    setCount((prev) => prev + 1);
  }, []);

  return (
    <CounterContext.Provider value={{ count, increment }}>
      {children}
    </CounterContext.Provider>
  );
}
