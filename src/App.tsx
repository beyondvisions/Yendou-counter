import { ChakraProvider, defaultSystem } from "@chakra-ui/react";
import { CounterProvider } from "./context/CounterContext";
import { Counter } from "./components/Counter";
import { AppToaster } from "./components/AppToaster";

export default function App() {
  return (
    <ChakraProvider value={defaultSystem}>
      <CounterProvider>
        <Counter />
        <AppToaster />
      </CounterProvider>
    </ChakraProvider>
  );
}
