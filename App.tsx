import React from 'react';
import { StatusBar, StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigator from './src/navigation/AppNavigator'; 
import { ThemeProvider, useTheme } from "./src/utils/ThemeContext";

function AppWithStatusBar() {
  const { isDarkMode } = useTheme(); 

  const barStyle = isDarkMode ? 'light-content' : 'dark-content';

  return (
    <View style={styles.container}>
      <StatusBar 
        barStyle={barStyle} 
        backgroundColor={isDarkMode ? '#000000' : '#FFFFFF'}
      />
      <AppNavigator />
    </View>
  );
}

function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <AppWithStatusBar />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;

