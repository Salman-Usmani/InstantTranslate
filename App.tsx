/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React, { useEffect, useState } from 'react';
import {
  Linking,
  StatusBar,
  useColorScheme,
} from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { resolveRouteState } from './src/app/launch';
import DetailsScreen from './src/screens/DetailsScreen';
import PopupScreen from './src/screens/PopupScreen';
import SearchScreen from './src/screens/search/SearchScreen';
import { ThemeProvider } from './src/context/ThemeContext';

type AppProps = {
  isPopup?: boolean;
  selectedText?: string;
  detailsQuery?: string;
};

type AppContentProps = AppProps & {
  detailsQuery?: string;
  onClearDetails: () => void;
};

function App(props: AppProps) {
  const [detailsQuery, setDetailsQuery] = useState<string | undefined>(() => props.detailsQuery ?? undefined);
  const isDarkMode = useColorScheme() === 'dark';

  useEffect(() => {
    const parseUrl = (rawUrl?: string | null) => {
      const route = resolveRouteState(rawUrl);
      if (route.detailsQuery) {
        setDetailsQuery(route.detailsQuery);
      }
    };

    Linking.getInitialURL().then(parseUrl).catch(() => {});
    const subscription = Linking.addEventListener('url', event => {
      parseUrl(event.url);
    });

    return () => {
      subscription.remove();
    };
  }, []);

  return (
    <ThemeProvider>
      <SafeAreaProvider>
        <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
        <AppContent
          {...props}
          detailsQuery={detailsQuery}
          onClearDetails={() => setDetailsQuery(undefined)}
        />
      </SafeAreaProvider>
    </ThemeProvider>
  );
}

function AppContent({
  isPopup,
  selectedText,
  detailsQuery,
  onClearDetails,
}: AppContentProps) {

  if (detailsQuery) {
    return <DetailsScreen query={detailsQuery} onClose={onClearDetails} />;
  }

  if (isPopup && selectedText) {
    return <PopupScreen selectedText={selectedText} />;
  }

  return <SearchScreen />;
}



export default App;
