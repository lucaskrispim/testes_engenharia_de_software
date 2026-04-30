import { test, expect } from '@playwright/test';

/**
 * Testes otimizados com seletores modernos do Playwright.
 *
 * Estratégia de IA aplicada:
 * - Prioridade 1: getByRole  → reflete a árvore de acessibilidade (ARIA), mais resiliente a mudanças de CSS/id.
 * - Prioridade 2: getByPlaceholder → localiza inputs pelo texto de placeholder, legível e estável.
 * - Prioridade 3: getByTestId → usa atributo data-testid acordado com a equipe de dev, imune a refatoração visual.
 *
 * Essa hierarquia replica como ferramentas de IA (ex: Copilot, Testing Library) sugerem seletores:
 * semântica > estrutura visual > atributo arbitrário.
 */

const BASE_URL = 'https://www.saucedemo.com';

test.describe('Testes com IA - Seletores Modernos e Acessíveis', () => {
  test('Teste 1 (IA): Login com sucesso usando standard_user', async ({ page }) => {
    await page.goto(BASE_URL);

    // getByPlaceholder: resiliente a mudanças de id/name, alinhado à semântica do campo
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');

    // getByRole: localiza o botão pelo papel ARIA — sobrevive a trocas de id ou classe
    await page.getByRole('button', { name: 'Login' }).click();

    // getByTestId: o SauceDemo expõe data-test="title" no span do título — mais confiável que role
    await expect(page.getByTestId('title')).toHaveText('Products');
    await expect(page).toHaveURL(`${BASE_URL}/inventory.html`);
  });

  test('Teste 2 (IA): Adicionar produto ao carrinho e verificar ícone atualizado', async ({ page }) => {
    // Pré-condição: realiza login com seletores modernos
    await page.goto(BASE_URL);
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByTestId('title')).toHaveText('Products');

    // Verifica ausência do badge antes da ação
    await expect(page.getByTestId('shopping-cart-badge')).not.toBeVisible();

    // getByRole + name: adiciona o produto "Sauce Labs Backpack" de forma explícita e legível
    await page.getByRole('button', { name: 'Add to cart', exact: false }).first().click();

    // getByTestId: seletor acordado com devs para o badge — imune a refatorações de CSS
    await expect(page.getByTestId('shopping-cart-badge')).toBeVisible();
    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
  });
});
