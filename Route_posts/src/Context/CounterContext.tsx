import React, { createContext, useState, type SetStateAction } from "react";


type CounterContextType= {
  Counter:number,
  setCounter:React.Dispatch<SetStateAction<number>>
  
}

const CounterContext = createContext<CounterContextType|null>(null);

export default function CounterContextProvider({
  children,
}: {
  children: React.ReactElement;
}) {
  const [Counter, setCounter] = useState(0);
  
  return (
    <>
      <CounterContext.Provider value={{ x: Counter }}>
        {children}
      </CounterContext.Provider>
    </>
  );
}
