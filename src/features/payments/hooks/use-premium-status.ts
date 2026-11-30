'use client';

import { useSyncExternalStore } from 'react';
import {
  premiumStatus,
  readPremiumToken,
  subscribePremiumToken,
  type PremiumStatus,
} from '@/features/payments/lib/client';
import type { Feature, Product } from '../lib/pricing';

/** Where the buyer stands for one product and the options it uses; reacts to payments made in this tab. */
export function usePremiumStatus(product: Product, features: readonly Feature[]): PremiumStatus {
  const token = useSyncExternalStore(
    subscribePremiumToken,
    () => readPremiumToken(product),
    () => null,
  );
  return premiumStatus(product, features, token);
}
