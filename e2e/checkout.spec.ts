import { test, expect } from '@playwright/test';

test.describe('Checkout Flow', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to the home page
    await page.goto('/');
  });

  test('complete checkout flow with 2 steps', async ({ page }) => {
    // Step 1: Add product to cart
    console.log('Step 1: Adding product to cart...');

    // Go to products page
    await page.click('text=Explorar Productos');
    await page.waitForURL('**/productos**');

    // Wait for products to load
    await page.waitForSelector('[data-testid="product-card"], button:has-text("Agregar al carrito")', { timeout: 10000 });

    // Add first product to cart
    const addToCartButton = page.locator('button:has-text("Agregar al carrito")').first();
    await addToCartButton.click();

    // Wait for success animation
    await page.waitForTimeout(1500);

    // Step 2: Go to cart
    console.log('Step 2: Going to cart...');
    await page.goto('/carrito');
    await page.waitForURL('**/carrito**');

    // Verify cart has items
    await expect(page.locator('text=/.*producto.* en tu carrito/')).toBeVisible();

    // Step 3: Proceed to checkout (customer data form)
    console.log('Step 3: Proceeding to checkout form...');
    await page.click('text=Proceder al pago');
    await page.waitForURL('**/checkout**');

    // Verify we're on step 1 (customer data)
    await expect(page.locator('text=Datos del Cliente')).toBeVisible();
    await expect(page.locator('text=Completa tus datos para continuar con la compra')).toBeVisible();

    // Step 4: Fill customer data form
    console.log('Step 4: Filling customer data form...');

    // Fill form fields
    await page.fill('input[name="fullName"]', 'Juan Pérez Test');
    await page.fill('input[name="dni"]', '12345678');
    await page.fill('input[name="phone"]', '+54 9 351 123 4567');
    await page.fill('input[name="email"]', 'juan.test@example.com');
    await page.fill('textarea[name="message"]', 'Esto es una prueba de Playwright');

    // Submit form
    await page.click('button[type="submit"]:has-text("Continuar al Resumen")');

    // Step 5: Verify redirect to review page
    console.log('Step 5: Verifying redirect to review page...');
    await page.waitForURL('**/checkout/review**', { timeout: 10000 });

    // Verify we're on step 2 (review)
    await expect(page.locator('text=Revisar Pedido')).toBeVisible();
    await expect(page.locator('text=Verifica tus datos y productos antes de finalizar la compra')).toBeVisible();

    // Step 6: Verify customer data is displayed
    console.log('Step 6: Verifying customer data...');
    await expect(page.locator('text=Juan Pérez Test')).toBeVisible();
    await expect(page.locator('text=12345678')).toBeVisible();
    await expect(page.locator('text=juan.test@example.com')).toBeVisible();
    await expect(page.locator('text=+54 9 351 123 4567')).toBeVisible();
    await expect(page.locator('text=Esto es una prueba de Playwright')).toBeVisible();

    // Step 7: Verify order summary is displayed
    console.log('Step 7: Verifying order summary...');
    await expect(page.locator('text=Resumen del Pedido')).toBeVisible();

    // Verify payment button exists
    await expect(page.locator('button:has-text("Finalizar Compra con MercadoPago")')).toBeVisible();

    // Take a screenshot of the review page
    await page.screenshot({ path: 'e2e/screenshots/checkout-review.png', fullPage: true });

    console.log('✅ Checkout flow test completed successfully!');
  });

  test('validate customer data form fields', async ({ page }) => {
    // Go to checkout page directly
    await page.goto('/checkout');

    // Try to submit empty form
    await page.click('button[type="submit"]');

    // Browser validation should prevent submission
    const fullNameInput = page.locator('input[name="fullName"]');
    await expect(fullNameInput).toHaveAttribute('required', '');

    // Fill with invalid DNI (less than 8 digits)
    await page.fill('input[name="fullName"]', 'Test User');
    await page.fill('input[name="dni"]', '123456'); // Invalid: only 6 digits
    await page.fill('input[name="phone"]', '123456789');
    await page.fill('input[name="email"]', 'test@example.com');

    await page.click('button[type="submit"]');

    // Should show error message
    await expect(page.locator('text=/El DNI debe tener 8 dígitos/')).toBeVisible({ timeout: 5000 });
  });

  test('validate email format', async ({ page }) => {
    await page.goto('/checkout');

    // Fill form with invalid email
    await page.fill('input[name="fullName"]', 'Test User');
    await page.fill('input[name="dni"]', '12345678');
    await page.fill('input[name="phone"]', '123456789');
    await page.fill('input[name="email"]', 'invalid-email'); // Invalid email

    await page.click('button[type="submit"]');

    // Should show error message
    await expect(page.locator('text=/El email no tiene un formato válido/')).toBeVisible({ timeout: 5000 });
  });

  test('back navigation from review page', async ({ page }) => {
    // Add product and go to checkout
    await page.goto('/productos');
    await page.waitForSelector('button:has-text("Agregar al carrito")');
    await page.click('button:has-text("Agregar al carrito")');
    await page.waitForTimeout(1000);

    await page.goto('/checkout');

    // Fill and submit form
    await page.fill('input[name="fullName"]', 'Test User');
    await page.fill('input[name="dni"]', '12345678');
    await page.fill('input[name="phone"]', '123456789');
    await page.fill('input[name="email"]', 'test@example.com');
    await page.click('button[type="submit"]');

    await page.waitForURL('**/checkout/review**');

    // Click back button
    await page.click('text=Volver a datos del cliente');
    await page.waitForURL('**/checkout**');

    // Verify we're back on customer data page
    await expect(page.locator('text=Datos del Cliente')).toBeVisible();
  });
});
