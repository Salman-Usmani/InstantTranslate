import { Linking, TurboModuleRegistry } from 'react-native';
import type { TurboModule } from 'react-native';

export interface Spec extends TurboModule {
  openDetails(query?: string): void;
}

const nativeModule = TurboModuleRegistry.get<Spec>('DetailsLauncher');

export default {
  openDetails(query?: string) {
    if (nativeModule?.openDetails) {
      nativeModule.openDetails(query);
      return;
    }

    const target = `instanttranslate://details?query=${encodeURIComponent(query ?? '')}`;
    Linking.openURL(target).catch(() => undefined);
  },
};
