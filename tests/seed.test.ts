import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { inMemoryDb } from '../backend/db/index.js';
import { LIVE_PUREIT_CATALOG, resetToZeroStock, seedDatabase } from '../backend/seed.js';
import { storageService } from '../backend/services/storageService.js';

const originalEnv = {
  nodeEnv: process.env.NODE_ENV,
  adminPhone: process.env.INITIAL_ADMIN_PHONE,
  adminPassword: process.env.INITIAL_ADMIN_PASSWORD,
};

describe('production database initialization', () => {
  beforeEach(() => {
    inMemoryDb.clearAll();
    process.env.NODE_ENV = 'production';
    process.env.INITIAL_ADMIN_PHONE = '1234567890';
    process.env.INITIAL_ADMIN_PASSWORD = 'a-unique-password-123';
  });

  afterEach(() => {
    inMemoryDb.clearAll();
    if (originalEnv.nodeEnv === undefined) delete process.env.NODE_ENV;
    else process.env.NODE_ENV = originalEnv.nodeEnv;
    if (originalEnv.adminPhone === undefined) delete process.env.INITIAL_ADMIN_PHONE;
    else process.env.INITIAL_ADMIN_PHONE = originalEnv.adminPhone;
    if (originalEnv.adminPassword === undefined) delete process.env.INITIAL_ADMIN_PASSWORD;
    else process.env.INITIAL_ADMIN_PASSWORD = originalEnv.adminPassword;
  });

  it('loads the full permanent catalog with unique codes and zero stock', async () => {
    await seedDatabase();
    const codes = LIVE_PUREIT_CATALOG.map((i) => i.itemCode);
    expect(codes).toHaveLength(151);
    expect(new Set(codes).size).toBe(151);
    const items = await storageService.listItems();
    expect(items).toHaveLength(151);
    for (const item of items) {
      expect(await storageService.getWarehouseBalance(item._id)).toBe(0);
    }
  });

  it('keeps admin edits, custom items, stock and users across restarts', async () => {
    await seedDatabase();

    const users = await storageService.listUsers();
    const items = await storageService.listItems();
    const templateItem = LIVE_PUREIT_CATALOG[0];
    const seededTemplateItem = items.find((item) => item.itemCode === templateItem.itemCode)!;
    expect(users).toHaveLength(1);
    expect(users[0].phone).toBe('1234567890');
    expect(users[0].role).toBe('admin');

    await storageService.updateWarehouseBalance(seededTemplateItem._id, 42);
    await storageService.updateItem(seededTemplateItem._id, { itemName: 'Edited in inventory', newPrice: 9999 });
    const custom = await storageService.createItem({
      itemCode: 'CUSTOM-01', itemName: 'Custom part', category: 'Spare Part', unit: 'pcs',
      lowStockThreshold: 2, reorderLevel: 2,
    });
    await seedDatabase();

    expect(await storageService.listUsers()).toHaveLength(1);
    const reloaded = await storageService.findItemById(seededTemplateItem._id);
    expect(reloaded?.itemName).toBe('Edited in inventory');
    expect(reloaded?.newPrice).toBe(9999);
    expect(await storageService.findItemById(custom._id)).not.toBeNull();
    expect(await storageService.getWarehouseBalance(seededTemplateItem._id)).toBe(42);
    expect(await storageService.listItems()).toHaveLength(152);
  });

  it('re-adds a template SKU that went missing without duplicating others', async () => {
    await seedDatabase();
    const victim = (await storageService.listItems())[5];
    inMemoryDb.items.delete(victim._id);
    await seedDatabase();
    const items = await storageService.listItems();
    expect(items).toHaveLength(151);
    expect(items.some((i) => i.itemCode === victim.itemCode)).toBe(true);
  });

  it('reset to zero stock keeps the catalog and users', async () => {
    await seedDatabase();
    const item = (await storageService.listItems())[0];
    await storageService.updateWarehouseBalance(item._id, 10);
    await resetToZeroStock();
    expect(await storageService.listItems()).toHaveLength(151);
    expect(await storageService.listUsers()).toHaveLength(1);
    expect(await storageService.getWarehouseBalance(item._id)).toBe(0);
  });

  it('does not clear an empty database when production administrator configuration is invalid', async () => {
    process.env.INITIAL_ADMIN_PASSWORD = 'short';

    await expect(seedDatabase()).rejects.toThrow('INITIAL_ADMIN_PASSWORD');
    expect(inMemoryDb.items.size).toBe(0);
    expect(inMemoryDb.users.size).toBe(0);
  });
});
