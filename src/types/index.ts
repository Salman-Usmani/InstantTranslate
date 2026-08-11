import { ComponentType } from 'react';


export type SearchModeComponent = ComponentType<Record<string, never>>;

export interface SearchModeDefinition {
  key: string;
  label: string;
  Component: SearchModeComponent;
}