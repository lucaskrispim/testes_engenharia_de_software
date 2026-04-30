import { test, expect } from '@playwright/test';

const BASE_URL = 'https://www.saucedemo.com';

test.describe('Testes Manuais - SauceDemo', () => {
  test('Teste 1: Login com sucesso usando standard_user', async ({ page }) => {
    await page.goto(BASE_URL);

    // Preenche credenciais com seletores por atributo id (abordagem manual/tradicional)
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();

    // Verifica que o inventário de produtos foi carregado
    await expect(page.locator('.inventory_list')).toBeVisible();
    await expect(page).toHaveURL(`${BASE_URL}/inventory.html`);
  });

  test('Teste 2: Adicionar produto ao carrinho e verificar ícone atualizado', async ({ page }) => {
    // Pré-condição: realiza login
    await page.goto(BASE_URL);
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();
    await expect(page.locator('.inventory_list')).toBeVisible();

    // Verifica que o badge do carrinho não existe antes de adicionar
    await expect(page.locator('.shopping_cart_badge')).not.toBeVisible();

    // Adiciona o primeiro produto ao carrinho
    await page.locator('.inventory_item').first().locator('button').click();

    // Verifica que o badge do carrinho exibe "1"
    await expect(page.locator('.shopping_cart_badge')).toBeVisible();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
  });
});
