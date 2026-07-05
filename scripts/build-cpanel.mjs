import { execSync } from 'node:child_process';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const outDir = path.join(root, 'out');

execSync('npx next build', { stdio: 'inherit', cwd: root });

const htaccessPath = path.join(outDir, '.htaccess');
const htaccessContent = `Options -Indexes\nErrorDocument 404 /index.html\n`;
writeFileSync(htaccessPath, htaccessContent, 'utf8');

const publicPath = path.join(outDir, 'public');
if (!existsSync(publicPath)) {
  mkdirSync(publicPath, { recursive: true });
}

console.log('Static export prepared for cPanel in ./out');
