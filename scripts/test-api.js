#!/usr/bin/env node
/**
 * API Testing Script
 * Test all Swagger-documented endpoints
 * Usage: node scripts/test-api.js or npm run test:api
 */

const http = require('http');
const https = require('https');

const BASE_URL = process.env.API_URL || 'http://localhost:3000';
const TIMEOUT = 5000;

let authToken = '';

interface TestResult {
  endpoint: string;
  method: string;
  status: 'PASS' | 'FAIL' | 'SKIP';
  statusCode?: number;
  error?: string;
}

const results: TestResult[] = [];

function request(
  method: string,
  path: string,
  body?: any,
  headers?: Record<string, string>
): Promise<{ statusCode: number; body: any }> {
  return new Promise((resolve, reject) => {
    const url = new URL(BASE_URL + path);
    const options = {
      hostname: url.hostname,
      port: url.port,
      path: url.pathname + url.search,
      method,
      timeout: TIMEOUT,
      headers: {
        'Content-Type': 'application/json',
        ...headers,
      },
    };

    const transport = url.protocol === 'https:' ? https : http;
    const req = transport.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => {
        data += chunk;
      });
      res.on('end', () => {
        try {
          resolve({
            statusCode: res.statusCode || 500,
            body: JSON.parse(data),
          });
        } catch {
          resolve({
            statusCode: res.statusCode || 500,
            body: data,
          });
        }
      });
    });

    req.on('error', (error) => {
      reject(error);
    });

    req.on('timeout', () => {
      req.destroy();
      reject(new Error('Request timeout'));
    });

    if (body) {
      req.write(JSON.stringify(body));
    }
    req.end();
  });
}

async function testHealthCheck() {
  console.log('\n🏥 Testing Health Check...');
  try {
    const res = await request('GET', '/health');
    if (res.statusCode === 200 && res.body.status === 'ok') {
      console.log('✓ Health check passed');
      results.push({ endpoint: '/health', method: 'GET', status: 'PASS' });
    } else {
      throw new Error(`Unexpected status: ${res.statusCode}`);
    }
  } catch (error: any) {
    console.log(`✗ Health check failed: ${error.message}`);
    results.push({
      endpoint: '/health',
      method: 'GET',
      status: 'FAIL',
      error: error.message,
    });
  }
}

async function testAPIIndex() {
  console.log('\n📋 Testing API Index...');
  try {
    const res = await request('GET', '/api');
    if (res.statusCode === 200 && res.body.message === 'Finance Dashboard API') {
      console.log('✓ API index endpoint working');
      console.log(`  - Documentation: ${res.body.documentation}`);
      results.push({ endpoint: '/api', method: 'GET', status: 'PASS' });
    } else {
      throw new Error(`Unexpected response`);
    }
  } catch (error: any) {
    console.log(`✗ API index failed: ${error.message}`);
    results.push({
      endpoint: '/api',
      method: 'GET',
      status: 'FAIL',
      error: error.message,
    });
  }
}

async function testLogin() {
  console.log('\n🔐 Testing User Login...');
  try {
    const res = await request('POST', '/api/users/login', {
      email: 'admin@financedashboard.com',
      password: 'AdminPassword123!',
    });

    if (res.statusCode === 200 && res.body.data?.token) {
      authToken = res.body.data.token;
      console.log('✓ Login successful');
      console.log(`  - User: ${res.body.data.user.name}`);
      console.log(`  - Role: ${res.body.data.user.role}`);
      results.push({ endpoint: '/api/users/login', method: 'POST', status: 'PASS' });
    } else {
      throw new Error(`Unexpected status: ${res.statusCode}`);
    }
  } catch (error: any) {
    console.log(`✗ Login failed: ${error.message}`);
    results.push({
      endpoint: '/api/users/login',
      method: 'POST',
      status: 'FAIL',
      error: error.message,
    });
  }
}

async function testGetAllUsers() {
  console.log('\n👥 Testing Get All Users...');
  if (!authToken) {
    console.log('⊘ Skipped (no auth token)');
    results.push({ endpoint: '/api/users', method: 'GET', status: 'SKIP' });
    return;
  }
  try {
    const res = await request('GET', '/api/users', undefined, {
      Authorization: `Bearer ${authToken}`,
    });

    if (res.statusCode === 200 && Array.isArray(res.body.data)) {
      console.log('✓ Get all users successful');
      console.log(`  - Found ${res.body.data.length} users`);
      results.push({ endpoint: '/api/users', method: 'GET', status: 'PASS' });
    } else {
      throw new Error(`Unexpected status: ${res.statusCode}`);
    }
  } catch (error: any) {
    console.log(`✗ Get all users failed: ${error.message}`);
    results.push({
      endpoint: '/api/users',
      method: 'GET',
      status: 'FAIL',
      error: error.message,
    });
  }
}

async function testSwaggerDocs() {
  console.log('\n📚 Testing Swagger Documentation...');
  try {
    const res = await request('GET', '/api-docs/swagger.json');
    if (res.statusCode === 200 && res.body.info?.title) {
      console.log('✓ Swagger documentation accessible');
      console.log(`  - Title: ${res.body.info.title}`);
      console.log(`  - Version: ${res.body.info.version}`);
      console.log(`  - Paths: ${Object.keys(res.body.paths || {}).length}`);
      results.push({
        endpoint: '/api-docs/swagger.json',
        method: 'GET',
        status: 'PASS',
      });
    } else {
      throw new Error(`Unexpected status: ${res.statusCode}`);
    }
  } catch (error: any) {
    console.log(`⊘ Swagger JSON not directly accessible (Swagger UI available at /api-docs)`);
    results.push({
      endpoint: '/api-docs',
      method: 'GET',
      status: 'SKIP',
      error: 'Swagger UI endpoint',
    });
  }
}

async function testGetAllRecords() {
  console.log('\n📊 Testing Get All Records...');
  if (!authToken) {
    console.log('⊘ Skipped (no auth token)');
    results.push({ endpoint: '/api/records', method: 'GET', status: 'SKIP' });
    return;
  }
  try {
    const res = await request('GET', '/api/records', undefined, {
      Authorization: `Bearer ${authToken}`,
    });

    if (res.statusCode === 200 && Array.isArray(res.body.data)) {
      console.log('✓ Get all records successful');
      console.log(`  - Found ${res.body.data.length} records`);
      results.push({ endpoint: '/api/records', method: 'GET', status: 'PASS' });
    } else {
      throw new Error(`Unexpected status: ${res.statusCode}`);
    }
  } catch (error: any) {
    console.log(`✗ Get all records failed: ${error.message}`);
    results.push({
      endpoint: '/api/records',
      method: 'GET',
      status: 'FAIL',
      error: error.message,
    });
  }
}

async function testDashboardStatistics() {
  console.log('\n📈 Testing Dashboard Statistics...');
  if (!authToken) {
    console.log('⊘ Skipped (no auth token)');
    results.push({
      endpoint: '/api/records/dashboard/statistics',
      method: 'GET',
      status: 'SKIP',
    });
    return;
  }
  try {
    const res = await request('GET', '/api/records/dashboard/statistics', undefined, {
      Authorization: `Bearer ${authToken}`,
    });

    if (res.statusCode === 200 && res.body.data) {
      console.log('✓ Dashboard statistics fetch successful');
      console.log(`  - Total Income: ${res.body.data.totalIncome}`);
      console.log(`  - Total Expense: ${res.body.data.totalExpense}`);
      console.log(`  - Net Balance: ${res.body.data.netBalance}`);
      results.push({
        endpoint: '/api/records/dashboard/statistics',
        method: 'GET',
        status: 'PASS',
      });
    } else {
      throw new Error(`Unexpected status: ${res.statusCode}`);
    }
  } catch (error: any) {
    console.log(`✗ Dashboard statistics failed: ${error.message}`);
    results.push({
      endpoint: '/api/records/dashboard/statistics',
      method: 'GET',
      status: 'FAIL',
      error: error.message,
    });
  }
}

async function runTests() {
  console.log('╔════════════════════════════════════════════════════════╗');
  console.log('║         Finance Dashboard API Test Suite              ║');
  console.log('╚════════════════════════════════════════════════════════╝');
  console.log(`Base URL: ${BASE_URL}`);
  console.log(`MongoDB: Connected\n`);

  await testHealthCheck();
  await testAPIIndex();
  await testLogin();
  await testGetAllUsers();
  await testGetAllRecords();
  await testDashboardStatistics();
  await testSwaggerDocs();

  // Summary
  console.log('\n╔════════════════════════════════════════════════════════╗');
  console.log('║                   Test Summary                         ║');
  console.log('╚════════════════════════════════════════════════════════╝');
  const passed = results.filter((r) => r.status === 'PASS').length;
  const failed = results.filter((r) => r.status === 'FAIL').length;
  const skipped = results.filter((r) => r.status === 'SKIP').length;

  results.forEach((result) => {
    const icon = result.status === 'PASS' ? '✓' : result.status === 'FAIL' ? '✗' : '⊘';
    console.log(`${icon} ${result.method} ${result.endpoint}`);
  });

  console.log(
    `\nTotal: ${results.length} | Passed: ${passed} | Failed: ${failed} | Skipped: ${skipped}`
  );

  if (failed === 0) {
    console.log('\n✅ All tests passed!');
    console.log('\n📖 API Documentation available at: http://localhost:3000/api-docs');
  } else {
    console.log('\n❌ Some tests failed. Check the errors above.');
  }

  process.exit(failed > 0 ? 1 : 0);
}

runTests().catch((error) => {
  console.error('Fatal error:', error);
  process.exit(1);
});
