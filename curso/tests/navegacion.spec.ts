import { test, expect } from '@playwright/test';

test('pasar por las diferentes opciones', async ({ page }) => {
  await page.goto('http://localhost:8181/');
  await expect(page.getByRole('navigation')).toContainText('Web4Testing');
  await page.getByRole('link', { name: 'Calculadora' }).click();
  await expect(page.getByRole('heading')).toContainText('Calculadora');
  await page.getByRole('link', { name: 'Compras' }).click();
  await expect(page.locator('h1')).toContainText('Compras');
  await page.getByRole('link', { name: 'Tareas' }).click();
  await expect(page.getByRole('heading')).toContainText('Lista de Tareas');
  await page.getByRole('link', { name: 'Contactos' }).click();
  await expect(page.getByRole('heading')).toContainText('Contactos');
await page.getByRole('link', { name: 'Inicio' }).click();
await expect(page.getByRole('main')).toContainText('Entorno de pruebas Web4Testing');
await expect(page.locator('#myCarousel')).toMatchAriaSnapshot(`
    - heading "Ficheros" [level=1]
    - paragraph: Entorno de sencillo de pruebas para subir ficheros a un servidor. Permite eliminar los ficheros subidos.
    - paragraph:
      - button "Subir ficheros"
    `);
await page.getByRole('link', { name: 'Contactos' }).click();
await page.getByRole('button', { name: 'Dr. Adolf Dunster' }).click();
await expect(page.locator('#listado')).toMatchAriaSnapshot(`
    - heading "Dr. Adolf Dunster" [level=4]
    - paragraph:  Persona conflictiva
    - paragraph:
      - text: / \\d+ \\d+ \\d+ /
      - link "adunster1a@amazon.co.uk":
        - /url: mailto:adunster1a@amazon.co.uk
      - text: / \\d+\\/\\d+\\/\\d+/
    - button "Social"
    - button "Social"
    - button "Volver"
    `);
});

test('Aserciones genéricas', async ({  }) => {
  const result = 0.1 + 0.2 + 0.1

  expect.soft(result).toEqual(0.4)
  expect(1 - 0.9).toEqual(0.1)
});
