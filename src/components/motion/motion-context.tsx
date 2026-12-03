"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

interface AmbientMotionContextValue {
  paused: boolean;
  prefersReduced: boolean;
  togglePaused: () => void;
}

const AmbientMotionContext = createContext<AmbientMotionContextValue>({
  paused: false,
  prefersReduced: false,
  togglePaused: () => {},
});

export function AmbientMotionProvider({ children }: { children: ReactNode }) {
  const [userPaused, setUserPaused] = useState(false);
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPrefersReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const togglePaused = useCallback(() => {
    setUserPaused((current) => !current);
  }, []);

  const value = useMemo(
    () => ({
      paused: userPaused || prefersReduced,
      prefersReduced,
      togglePaused,
    }),
    [userPaused, prefersReduced, togglePaused],
  );

  return (
    <AmbientMotionContext.Provider value={value}>
      {children}
    </AmbientMotionContext.Provider>
  );
}

export function useAmbientMotion() {
  return useContext(AmbientMotionContext);
}
