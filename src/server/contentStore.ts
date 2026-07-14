import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

import { defaultAdminState, type AdminState } from '../state/adminStore';

const dataDir = process.env.DISCOUNT_POL_DATA_DIR ?? path.join(process.cwd(), '.data');
const dataFile = path.join(dataDir, 'content.json');

export const uploadsDir = path.join(dataDir, 'uploads');

function mergeState(value: unknown): AdminState {
  if (!value || typeof value !== 'object') return defaultAdminState;
  const saved = value as Partial<AdminState>;
  const savedProducts = Array.isArray(saved.products) ? saved.products : defaultAdminState.products;
  const seedProductsById = new Map(defaultAdminState.products.map((product) => [product.id, product]));

  return {
    ...defaultAdminState,
    ...saved,
    brands: Array.isArray(saved.brands) ? saved.brands : defaultAdminState.brands,
    collections: Array.isArray(saved.collections) ? saved.collections : defaultAdminState.collections,
    products: savedProducts.map((product) => {
      const seedProduct = seedProductsById.get(product.id);
      return {
        ...product,
        brandId: product.brandId ?? seedProduct?.brandId,
        collectionId: product.collectionId ?? seedProduct?.collectionId,
      };
    }),
  };
}

export async function readContentState(): Promise<AdminState> {
  try {
    const raw = await readFile(dataFile, 'utf8');
    return mergeState(JSON.parse(raw));
  } catch (error) {
    const code = typeof error === 'object' && error && 'code' in error ? error.code : undefined;
    if (code !== 'ENOENT') console.error('Failed to read content state', error);
    return defaultAdminState;
  }
}

export async function writeContentState(state: AdminState): Promise<AdminState> {
  await mkdir(dataDir, { recursive: true });
  await writeFile(dataFile, JSON.stringify(state, null, 2), 'utf8');
  return state;
}

export async function resetContentState(): Promise<AdminState> {
  return writeContentState(defaultAdminState);
}
