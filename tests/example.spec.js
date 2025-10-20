// @ts-check
import { test, expect } from '@playwright/test';

test('admin login', async ({ page }) => {
  await page.goto('https://posl12.shopcurations.shop/login');
  
  await page.locator('input[type="text"]').fill('admin');
  await page.locator('input[type="password"]').fill('password');
  await page.getByRole('button', { name: 'ตกลง' }).click();
  await page.getByRole('link', { name: 'เริ่มต้นขายสินค้า' }).click();
  await page.getByRole('link', { name: 'ขาย', exact: true }).click();
  await page.getByRole('img', { name: 'pos product' }).first().click();
  await page.getByText('xs').click();
  await page.getByText('ปั่น', { exact: true }).click();
  await page.getByText('วุ้นมะพร้าว').click();
  await page.getByRole('button', { name: 'ตกลง' }).click();
  await page.getByRole('button', { name: 'ปิด' }).click();
});
test('admin seller', async ({ page }) => {
  await page.goto('https://posl12.shopcurations.shop/pos');
    // await page.getByRole('link', { name: 'ขาย', exact: true }).click();
  await page.getByRole('img', { name: 'pos product' }).first().click();
  await page.getByText('xs').click();
  await page.getByText('ปั่น', { exact: true }).click();
  await page.getByText('วุ้นมะพร้าว').click();
  await page.getByRole('button', { name: 'ตกลง' }).click();
  await page.getByRole('button', { name: 'ปิด' }).click();
});
