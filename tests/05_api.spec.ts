import { test, expect } from '@playwright/test';

test.describe('AutomationExercise REST API Test Suite', () => {
  const BASE_API_URL = 'https://automationexercise.com/api';

  test('API 1: GET All Products List — Status 200 & Schema Validation', async ({ request }) => {
    const response = await request.get(`${BASE_API_URL}/productsList`);
    expect(response.status()).toBe(200);

    const data = await response.json();
    expect(data.responseCode).toBe(200);
    expect(Array.isArray(data.products)).toBe(true);
    expect(data.products.length).toBeGreaterThan(0);

    // Validate product object structure
    const sampleProduct = data.products[0];
    expect(sampleProduct).toHaveProperty('id');
    expect(sampleProduct).toHaveProperty('name');
    expect(sampleProduct).toHaveProperty('price');
    expect(sampleProduct).toHaveProperty('brand');
    expect(sampleProduct).toHaveProperty('category');
  });

  test('API 2: POST To All Products List — Status 405 Method Not Supported (Negative)', async ({ request }) => {
    const response = await request.post(`${BASE_API_URL}/productsList`);
    expect(response.status()).toBe(200);

    const data = await response.json();
    expect(data.responseCode).toBe(405);
    expect(data.message).toContain('This request method is not supported');
  });

  test('API 3: GET All Brands List — Status 200', async ({ request }) => {
    const response = await request.get(`${BASE_API_URL}/brandsList`);
    expect(response.status()).toBe(200);

    const data = await response.json();
    expect(data.responseCode).toBe(200);
    expect(Array.isArray(data.brands)).toBe(true);
    expect(data.brands.length).toBeGreaterThan(0);

    // Validate brand object structure
    const sampleBrand = data.brands[0];
    expect(sampleBrand).toHaveProperty('id');
    expect(sampleBrand).toHaveProperty('brand');
  });

  test('API 4: POST To Search Product — Search by Keyword with Form Data', async ({ request }) => {
    const response = await request.post(`${BASE_API_URL}/searchProduct`, {
      form: {
        search_product: 'top',
      },
    });
    expect(response.status()).toBe(200);

    const data = await response.json();
    expect(data.responseCode).toBe(200);
    expect(Array.isArray(data.products)).toBe(true);
    expect(data.products.length).toBeGreaterThan(0);

    // Verify all returned products contain search term or relevance
    for (const prod of data.products.slice(0, 5)) {
      expect(prod.name.toLowerCase()).toContain('top');
    }
  });

  test('API 5: POST To Verify Login without required parameters — Status 400 (Negative)', async ({ request }) => {
    const response = await request.post(`${BASE_API_URL}/verifyLogin`, {
      form: {},
    });
    expect(response.status()).toBe(200);

    const data = await response.json();
    expect(data.responseCode).toBe(400);
    expect(data.message).toContain('Bad request');
  });
});
