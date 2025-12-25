import React from 'react';
import { StatusBar } from 'react-native';
import AppNavigation from './src/navigation';
import { Provider } from 'react-redux';
import { store } from './src/redux/store';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

function App() {
  return (
    <Provider store={store}>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <StatusBar barStyle="dark-content" />
        <AppNavigation />
      </GestureHandlerRootView>
    </Provider>
  );
}

export default App;
