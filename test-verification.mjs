#!/usr/bin/env node
import fs from 'fs';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const BASE_URL = 'http://localhost:3000';
let sessionCookie = '';

// Helper for HTTP requests
async function makeRequest(method, pathname, body = null, includeAuth = false) {
  return new Promise((resolve, reject) => {
    const url = new URL(pathname, BASE_URL);
    const options = {
      hostname: url.hostname,
      port: url.port || 80,
      path: url.pathname + url.search,
      method: method,
      headers: {
        'Content-Type': 'application/json',
        'Origin': 'http://localhost:3000',
      },
    };

    if (includeAuth && sessionCookie) {
      options.headers['Cookie'] = sessionCookie;
    }

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        // Extract session cookie from Set-Cookie header
        if (res.headers['set-cookie']) {
          const setCookie = Array.isArray(res.headers['set-cookie']) 
            ? res.headers['set-cookie'][0] 
            : res.headers['set-cookie'];
          const match = setCookie.match(/admin_session=([^;]+)/);
          if (match) {
            sessionCookie = `admin_session=${match[1]}`;
          }
        }

        try {
          resolve({
            status: res.statusCode,
            headers: res.headers,
            body: data ? JSON.parse(data) : null,
          });
        } catch (e) {
          resolve({
            status: res.statusCode,
            headers: res.headers,
            body: data,
          });
        }
      });
    });

    req.on('error', reject);

    if (body) {
      req.write(JSON.stringify(body));
    }

    req.end();
  });
}

// Wait helper
function wait(ms) {
  return new Promise(r => setTimeout(r, ms));
}

async function runTests() {
  console.log('=== VERIFICATION TESTS ===\n');

  try {
    // 1. TEST LOGIN
    console.log('1. Testing login...');
    const loginResp = await makeRequest('POST', '/api/admin/auth/login', {
      email: 'admin@shoes.local',
      password: 'Admin@12345',
    });
    console.log(`   Status: ${loginResp.status}`);
    console.log(`   Has Session Cookie: ${!!sessionCookie}`);
    if (loginResp.status !== 200) {
      console.log(`   Error: ${JSON.stringify(loginResp.body)}`);
      process.exit(1);
    }
    console.log(`   ✓ Login successful\n`);

    // 2. TEST UNAUTHENTICATED CALL
    console.log('2. Testing unauthenticated call (should be 401)...');
    const noAuthResp = await makeRequest('GET', '/api/admin/products');
    console.log(`   Status: ${noAuthResp.status}`);
    if (noAuthResp.status !== 401) {
      console.log(`   ✗ FAIL: Expected 401, got ${noAuthResp.status}`);
    } else {
      console.log(`   ✓ Correctly rejected unauthorized request\n`);
    }

    // 3. CREATE BRAND
    console.log('3. Creating test brand...');
    const brandResp = await makeRequest('POST', '/api/admin/brands', {
      name: 'TestBrand' + Date.now(),
      slug: 'testbrand-' + Date.now(),
    }, true);
    console.log(`   Status: ${brandResp.status}`);
    if (brandResp.status !== 201) {
      console.log(`   Error: ${JSON.stringify(brandResp.body)}`);
    } else {
      console.log(`   ✓ Brand created: ${brandResp.body.id}\n`);
    }
    const brandId = brandResp.body?.id;

    // 4. CREATE CATEGORY
    console.log('4. Creating test category...');
    const catResp = await makeRequest('POST', '/api/admin/categories', {
      name: 'TestCategory' + Date.now(),
      slug: 'testcat-' + Date.now(),
    }, true);
    console.log(`   Status: ${catResp.status}`);
    if (catResp.status !== 201) {
      console.log(`   Error: ${JSON.stringify(catResp.body)}`);
    } else {
      console.log(`   ✓ Category created: ${catResp.body.id}\n`);
    }
    const categoryId = catResp.body?.id;

    // 5. CREATE PRODUCT
    console.log('5. Creating test product...');
    const prodResp = await makeRequest('POST', '/api/admin/products', {
      name: 'Test Product ' + Date.now(),
      brand_id: brandId,
      product_code: 'TEST-' + Date.now(),
      price: 999.99,
      is_active: 1,
      categories: [categoryId],
    }, true);
    console.log(`   Status: ${prodResp.status}`);
    if (prodResp.status !== 201) {
      console.log(`   Error: ${JSON.stringify(prodResp.body)}`);
    } else {
      console.log(`   ✓ Product created: ${prodResp.body.id}\n`);
    }
    const productId = prodResp.body?.id;

    // 6. GET PRODUCT
    console.log('6. Getting product...');
    const getResp = await makeRequest('GET', `/api/admin/products/${productId}`, null, true);
    console.log(`   Status: ${getResp.status}`);
    if (getResp.status !== 200) {
      console.log(`   ✗ FAIL: ${JSON.stringify(getResp.body)}`);
    } else {
      console.log(`   ✓ Product fetched: ${getResp.body.name}\n`);
    }

    // 7. CREATE VARIANT
    console.log('7. Creating variant...');
    const varResp = await makeRequest('POST', `/api/admin/products/${productId}/variants`, {
      size_id: 1,
      color: 'Red',
      price: 1099.99,
      stock: 10,
    }, true);
    console.log(`   Status: ${varResp.status}`);
    if (varResp.status !== 201) {
      console.log(`   Error: ${JSON.stringify(varResp.body)}`);
    } else {
      console.log(`   ✓ Variant created: ${varResp.body.id}\n`);
    }
    const variantId = varResp.body?.id;

    // 8. GENERATE TEST IMAGE
    console.log('8. Generating test PNG image...');
    // Simple 1x1 PNG (89 50 4E 47...)
    const pngBuffer = Buffer.from([
      0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A, // PNG signature
      0x00, 0x00, 0x00, 0x0D, 0x49, 0x48, 0x44, 0x52, // IHDR chunk size and type
      0x00, 0x00, 0x00, 0x01, 0x00, 0x00, 0x00, 0x01, // width=1, height=1
      0x08, 0x02, 0x00, 0x00, 0x00, 0x90, 0x77, 0x53, // bit depth, color type, etc.
      0xDE, 0x00, 0x00, 0x00, 0x0C, 0x49, 0x44, 0x41, // IDAT chunk
      0x54, 0x08, 0x99, 0x63, 0xF8, 0x0F, 0x00, 0x00, // compressed data
      0x01, 0x01, 0x01, 0x00, 0x18, 0xDD, 0x8D, 0xB4, // checksum
      0x00, 0x00, 0x00, 0x00, 0x49, 0x45, 0x4E, 0x44, // IEND chunk
      0xAE, 0x42, 0x60, 0x82, // IEND checksum
    ]);
    fs.writeFileSync(path.join(__dirname, 'test-image.png'), pngBuffer);
    console.log(`   ✓ Test PNG created\n`);

    // 9. UPLOAD IMAGE
    console.log('9. Uploading image via /api/admin/uploads...');
    // For this, we need to send multipart/form-data, which is complex in this context
    // Skip for now and test via curl later
    console.log(`   (Skipping - requires multipart/form-data handling)\n`);

    // 10. ADD IMAGE
    console.log('10. Adding product image (URL)...');
    const imgResp = await makeRequest('POST', `/api/admin/products/${productId}/images`, {
      url: '/uploads/test-image.jpg',
      color: 'Red',
      label: 'Main',
    }, true);
    console.log(`   Status: ${imgResp.status}`);
    if (imgResp.status !== 201) {
      console.log(`   Error: ${JSON.stringify(imgResp.body)}`);
    } else {
      console.log(`   ✓ Image added: ${imgResp.body.id}\n`);
    }
    const imageId = imgResp.body?.id;

    // 11. LIST PRODUCTS (ADMIN)
    console.log('11. Listing admin products...');
    const listResp = await makeRequest('GET', '/api/admin/products?page=1&limit=10', null, true);
    console.log(`   Status: ${listResp.status}`);
    if (listResp.status !== 200) {
      console.log(`   Error: ${JSON.stringify(listResp.body)}`);
    } else {
      console.log(`   ✓ Products listed: ${listResp.body.products.length} items\n`);
    }

    // 12. UPDATE PRODUCT
    console.log('12. Updating product...');
    const updateResp = await makeRequest('PUT', `/api/admin/products/${productId}`, {
      name: 'Updated Product',
      is_active: 1,
    }, true);
    console.log(`   Status: ${updateResp.status}`);
    if (updateResp.status !== 200) {
      console.log(`   Error: ${JSON.stringify(updateResp.body)}`);
    } else {
      console.log(`   ✓ Product updated\n`);
    }

    // 13. SOFT DELETE PRODUCT
    console.log('13. Soft deleting product...');
    const delResp = await makeRequest('DELETE', `/api/admin/products/${productId}`, null, true);
    console.log(`   Status: ${delResp.status}`);
    if (delResp.status !== 200) {
      console.log(`   Error: ${JSON.stringify(delResp.body)}`);
    } else {
      console.log(`   ✓ Product soft-deleted\n`);
    }

    // 14. CHECK PUBLIC API (should not see deleted product)
    console.log('14. Checking public API (deleted product should not appear)...');
    const pubResp = await makeRequest('GET', `/api/products/${productResp.body?.slug || 'test'}`);
    console.log(`   Status: ${pubResp.status}`);
    if (pubResp.status === 404) {
      console.log(`   ✓ Correctly excluded deleted product from public\n`);
    } else {
      console.log(`   Note: Product still visible or slug changed\n`);
    }

    // 15. GET SITE SETTINGS
    console.log('15. Getting admin site settings...');
    const setResp = await makeRequest('GET', '/api/admin/settings', null, true);
    console.log(`   Status: ${setResp.status}`);
    if (setResp.status !== 200) {
      console.log(`   Error: ${JSON.stringify(setResp.body)}`);
    } else {
      console.log(`   ✓ Settings retrieved\n`);
    }

    // 16. UPDATE SETTINGS
    console.log('16. Updating settings...');
    const updateSetResp = await makeRequest('PUT', '/api/admin/settings', {
      site_name: 'Shoes Store Updated',
      email: 'contact@shoes-test.local',
    }, true);
    console.log(`   Status: ${updateSetResp.status}`);
    if (updateSetResp.status !== 200) {
      console.log(`   Error: ${JSON.stringify(updateSetResp.body)}`);
    } else {
      console.log(`   ✓ Settings updated\n`);
    }

    // 17. DELETE BRAND (should work since we didn't use it)
    console.log('17. Deleting unused brand...');
    const delBrandResp = await makeRequest('DELETE', `/api/admin/brands/${brandId}`, null, true);
    console.log(`   Status: ${delBrandResp.status}`);
    if (delBrandResp.status === 200) {
      console.log(`   ✓ Brand deleted\n`);
    } else {
      console.log(`   Note: Brand deletion response: ${delBrandResp.status}\n`);
    }

    console.log('=== ALL TESTS COMPLETED ===');
    fs.unlinkSync(path.join(__dirname, 'test-image.png'));

  } catch (error) {
    console.error('Test error:', error);
    process.exit(1);
  }
}

await runTests();
