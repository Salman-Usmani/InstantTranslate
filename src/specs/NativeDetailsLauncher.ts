import { TurboModuleRegistry } from 'react-native';
import type { TurboModule } from 'react-native';

export interface Spec extends TurboModule {
  openDetails(query?: string): void;
  closePopup(): void;
}

export default TurboModuleRegistry.getEnforcing<Spec>('DetailsLauncher');
