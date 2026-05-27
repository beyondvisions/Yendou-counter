import { useContext } from "react";
import { CounterContext } from "../context/CounterContext";

/**
 * Hook to access the global counter value and increment function.
 * Must be used within a <CounterProvider>.
 */
export function useCounter() {
  const ctx = useContext(CounterContext);
  if (ctx === null) {
    throw new Error("useCounter must be used within a <CounterProvider>");
  }
  return ctx;
}
