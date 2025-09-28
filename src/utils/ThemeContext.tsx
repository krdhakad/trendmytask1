import React, { createContext, useState, useEffect, useContext } from 'react';
import { useColorScheme, ColorSchemeName, Appearance } from 'react-native';

interface ThemeContextType {
  theme: ColorSchemeName;
  isDarkMode: boolean;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const systemTheme = useColorScheme();
  const [theme, setTheme] = useState<ColorSchemeName>(systemTheme || 'light');

  useEffect(() => {
    const subscription = Appearance.addChangeListener(({ colorScheme }) => {
        setTheme(colorScheme || 'light');
    });

    return () => subscription.remove();
  }, []); 
  
  const isDarkMode = theme === 'dark';

  const toggleTheme = () => {
    setTheme(current => (current === 'dark' ? 'light' : 'dark'));
  };

  const contextValue = {
      theme, 
      isDarkMode, 
      toggleTheme
  };

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};