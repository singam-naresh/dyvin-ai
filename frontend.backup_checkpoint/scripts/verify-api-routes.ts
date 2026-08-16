import fs from 'fs';
import path from 'path';

/**
 * Static route audit script to prevent duplicated `/api/v1` route regression.
 */
function verifyApiRoutes() {
  const apiDir = path.resolve(__dirname, '../src/services/api');
  const files = fs.readdirSync(apiDir).filter((f) => f.endsWith('.ts') && f !== 'client.ts');

  let hasErrors = false;

  for (const file of files) {
    const filePath = path.join(apiDir, file);
    const content = fs.readFileSync(filePath, 'utf-8');
    const lines = content.split('\n');

    lines.forEach((line, index) => {
      // Check for hardcoded /api/v1 in endpoint strings
      if (line.includes('/api/v1/') || line.includes("'/api/v1'") || line.includes('"/api/v1"')) {
        console.error(`[API ROUTE AUDIT ERROR] ${file}:${index + 1} contains hardcoded /api/v1 prefix:`);
        console.error(`  > ${line.trim()}`);
        hasErrors = true;
      }
    });
  }

  if (hasErrors) {
    console.error('\n❌ API Route Verification Failed: Duplicated /api/v1 prefixes found in services.');
    process.exit(1);
  } else {
    console.log(`\n✅ API Route Verification Passed: All ${files.length} API services use clean relative routes.`);
  }
}

verifyApiRoutes();
