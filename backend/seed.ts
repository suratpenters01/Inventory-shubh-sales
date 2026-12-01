import bcrypt from 'bcryptjs';
import { storageService } from './services/storageService.js';
import { PUREIT_MASTER_CATALOG } from './catalog/pureitCatalog.js';

/**
 * Permanent catalog template. Items here are guaranteed to exist in the
 * database (inserted on every start if missing). They are never overwritten
 * or deleted by startup, so admin edits and stock history always survive.
 */
export const LIVE_PUREIT_CATALOG = PUREIT_MASTER_CATALOG;

function getInitialAdminConfig() {
  const isProduction = process.env.NODE_ENV === 'production';
  const adminPhone = isProduction ? process.env.INITIAL_ADMIN_PHONE : '9876543210';
  const adminPassword = isProduction ? process.env.INITIAL_ADMIN_PASSWORD : 'admin123';
  if (!adminPhone || !adminPassword || (isProduction && adminPassword.length < 12)) {
    throw new Error('Set INITIAL_ADMIN_PHONE and an INITIAL_ADMIN_PASSWORD of at least 12 characters before initializing production data.');
  }

  return { isProduction, adminPhone, adminPassword };
}

async function seedInitialUsers() {
  const { isProduction, adminPhone, adminPassword } = getInitialAdminConfig();
  const adminPasswordHash = await bcrypt.hash(adminPassword, 10);
  await storageService.createUser({
    name: isProduction ? 'Central Warehouse Administrator' : 'Suresh Verma (Central Warehouse)',
    phone: adminPhone,
    passwordHash: adminPasswordHash,
    role: 'admin',
    isActive: true,
  });

  if (!isProduction) {
    const techPasswordHash = await bcrypt.hash('tech123', 10);
    await storageService.createUser({
      name: 'Rajesh Kumar',
      phone: '9876500001',
      passwordHash: techPasswordHash,
      role: 'technician',
      isActive: true,
      employeeCode: 'PUR-TECH-01',
      area: 'South Delhi Hub',
    });

    await storageService.createUser({
      name: 'Amit Sharma',
      phone: '9876500002',
      passwordHash: techPasswordHash,
      role: 'technician',
      isActive: true,
      employeeCode: 'PUR-TECH-02',
      area: 'Noida & Greater Noida',
    });

    await storageService.createUser({
      name: 'Priya Patel',
      phone: '9876500003',
      passwordHash: techPasswordHash,
      role: 'technician',
      isActive: true,
      employeeCode: 'PUR-TECH-03',
      area: 'Gurugram Central',
    });

    await storageService.createUser({
      name: 'Vikram Singh',
      phone: '9876500004',
      passwordHash: techPasswordHash,
      role: 'technician',
      isActive: true,
      employeeCode: 'PUR-TECH-04',
      area: 'Ghaziabad East',
    });
  }
}

/**
 * Inserts any template SKU that is missing from the database.
 * Never updates or removes existing items (admin edits are authoritative),
 * and never touches stock, users or ledger entries.
 * Returns the number of items inserted.
 */
export async function ensureCatalogTemplate(): Promise<number> {
  let inserted = 0;
  for (const itemData of LIVE_PUREIT_CATALOG) {
    const existingItem = await storageService.findItemByCode(itemData.itemCode);
    if (!existingItem) {
      await storageService.createItem({ ...itemData, isActive: true });
      inserted += 1;
    }
  }
  return inserted;
}

/**
 * Sets every warehouse and technician balance to zero by wiping the stock
 * ledger only. The catalog (template + custom items) and all user accounts
 * are preserved.
 */
export async function resetToZeroStock() {
  console.log('[SEED] Clearing stock ledger and balances (catalog and users preserved)...');
  await storageService.clearStockData();
  await ensureCatalogTemplate();
  console.log('[SEED] All stock is now zero. Catalog and accounts untouched.');
}

export async function seedDatabase() {
  const existingUsers = await storageService.listUsers();

  if (existingUsers.length === 0) {
    await seedInitialUsers();
    const { isProduction } = getInitialAdminConfig();
    if (isProduction) {
      console.log('[SEED] Production administrator initialized from deployment configuration.');
    } else {
      console.log('[SEED] Demo admin: 9876543210 / admin123; demo technicians share password tech123.');
    }
  }

  const inserted = await ensureCatalogTemplate();
  const totalItems = (await storageService.listItems()).length;
  console.log(
    `[SEED] Catalog ready: ${totalItems} items (${inserted} template SKUs added this start). Existing items, stock and users preserved.`,
  );
}
