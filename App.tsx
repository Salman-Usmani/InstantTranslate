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
  useColorScheme
} from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ThemeProvider } from './src/theme';
import DetailsScreen from './src/DetailsScreen';
import PopupScreen from './src/PopupScreen';
import SearchScreen from './src/SearchScreen';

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
      if (!rawUrl) {
        return;
      }

      let url = rawUrl;
      const intentIndex = rawUrl.indexOf('#Intent');
      if (intentIndex !== -1) {
        url = rawUrl.substring(0, intentIndex);
      }

      if (url.startsWith('intent://')) {
        url = url.replace(/^intent:.*?\/\//, 'instanttranslate://');
      }

      try {
        const parsed = new URL(url);
        const isDetailsHost = parsed.host === 'details';
        const isDetailsPath = parsed.pathname === '/details' || parsed.pathname === 'details';
        if (isDetailsHost || isDetailsPath) {
          setDetailsQuery(parsed.searchParams.get('query') ?? undefined);
        }
      } catch {
        const match = /[?&]query=([^&]+)/.exec(rawUrl);
        if (match) {
          setDetailsQuery(decodeURIComponent(match[1]));
        }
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

  console.log(isPopup)
  console.log(selectedText)
  console.log(detailsQuery)

  if (detailsQuery) {
    return <DetailsScreen query={detailsQuery} onClose={onClearDetails} />;
  }

  if (isPopup && selectedText) {
    return <PopupScreen selectedText={selectedText} />;
  }

  return <SearchScreen />;
}



export default App;
