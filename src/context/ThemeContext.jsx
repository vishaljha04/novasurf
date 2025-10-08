import React, { createContext, useContext, useState, useEffect } from "react";
import { darkColorPalettes, lightColorPalettes } from "../constant";

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [mode, setMode] = useState("dark"); // "dark" | "light"
  const [selectedPalette, setSelectedPalette] = useState(0);

  useEffect(() => {
    const savedMode = localStorage.getItem("mode");
    const savedPalette = localStorage.getItem("selectedPalette");
    if (savedMode) setMode(savedMode);
    if (savedPalette) setSelectedPalette(Number(savedPalette));
  }, []);

  const activeSet = mode === "dark" ? darkColorPalettes : lightColorPalettes;

  const palette = activeSet[selectedPalette] || activeSet[0];

  useEffect(() => {
    if (palette) {
      const root = document.documentElement;
      root.style.setProperty("--color-primary", palette[0]);
      root.style.setProperty("--color-secondary", palette[1]);
      root.style.setProperty("--color-accent", palette[2]);
      root.style.setProperty("--color-text", palette[3]);
      root.style.setProperty(
        "--theme-bg-gradient",
        `linear-gradient(135deg, ${palette[0]}, ${palette[1]})`
      );
    }
  }, [palette, mode]);

  const changePalette = (index) => {
    setSelectedPalette(index);
    localStorage.setItem("selectedPalette", index);
  };

  const toggleMode = () => {
    const newMode = mode === "dark" ? "light" : "dark";
    setMode(newMode);
    localStorage.setItem("mode", newMode);
  };

  return (
    <ThemeContext.Provider
      value={{
        mode,
        toggleMode,
        selectedPalette,
        changePalette,
        palette,
        activeSet,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
