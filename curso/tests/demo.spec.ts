/* eslint-disable @typescript-eslint/no-unused-vars */
import test, { expect } from '@playwright/test';

test('Demo', async ({page}) => {
    // eslint-disable-next-line prefer-const
    const t: number = 0
    await page.goto('http://localhost:8181/');
    await page.getByRole('button', { name: 'Hacer cálculos' }).click();
    await page.getByRole('link', { name: 'Compras' }).click();
    await page.getByRole('link', { name: 'Tareas' }).click();
    await expect(page.getByRole('heading')).toContainText('Lista de Tareas');    
})
