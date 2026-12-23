import React, { createContext, useState } from "react";
interface CounterContextType {
  counter: number;
  increase: () => void;
}

export const counterContext = createContext<CounterContextType | null>(null);

export default function CounterContextProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [counter, setCounter] = useState<number>(0);

  function increase() {
    setCounter(counter + 1)
  }
  return (
    <counterContext.Provider value={{ counter, increase }}>
      {children}
    </counterContext.Provider>
  );
}
