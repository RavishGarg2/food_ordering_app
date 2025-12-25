import React, { FC, useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import Splash from '../screens/SplashScreen';
import AppStack from './AppStack';

const AppNavigation: FC = () => {
  const [splashShow, setSplashShow] = useState<boolean>(true);
  
  useEffect(() => {
    const timer = setTimeout(() => setSplashShow(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (splashShow) return <Splash />;

  return (
    <NavigationContainer>
      <AppStack />
    </NavigationContainer>
  );
};

export default AppNavigation;
