// Confere o que não pode divergir entre os pacotes do Claude e do Grok. Sem dependências.
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';

const NAME = 'data-agrin-connect-mcp';
const URL_PROD = 'https://app-connect.dataagrin.com.br/mcp';
const ROOT = join('plugins', NAME);

const errors = [];
const check = (ok, message) => ok || errors.push(message);
const json = (path) => JSON.parse(readFileSync(path, 'utf8'));

const claude = json(join(ROOT, '.claude-plugin/plugin.json'));
const grok = json(join(ROOT, '.cursor-plugin/plugin.json'));
const { version } = json('package.json');

for (const [label, manifest] of Object.entries({ claude, grok })) {
  check(manifest.name === NAME, `${label}: o nome do plugin é permanente e deve ser ${NAME}`);
  check(manifest.version === version, `${label}: versão diferente do package.json (${version})`);
}
check(claude.description === grok.description, 'A descrição difere entre os manifestos');

for (const path of ['.claude-plugin/marketplace.json', '.cursor-plugin/marketplace.json']) {
  const [entry, ...others] = json(path).plugins;
  check(others.length === 0 && entry.name === NAME, `${path}: deve listar só ${NAME}`);
  check(existsSync(entry.source), `${path}: a pasta ${entry.source} não existe`);
  check(entry.description === claude.description, `${path}: descrição diferente do manifesto`);
}

for (const file of ['.mcp.json', 'mcp.json']) {
  const servers = Object.values(json(join(ROOT, file)).mcpServers);
  check(
    servers.length === 1 && servers[0].url === URL_PROD,
    `${file}: endereço deve ser ${URL_PROD}`
  );
  check(!servers[0].headers && !servers[0].env, `${file}: não pode levar cabeçalho nem variável`);
}

// Exigências das listas oficiais do Claude e do Grok.
for (const [label, manifest] of Object.entries({ claude, grok })) {
  check(manifest.license === 'MIT', `${label}: falta a licença no manifesto`);
}
check(existsSync(join(ROOT, 'LICENSE')), 'Falta LICENSE na pasta do plugin');
check(existsSync(join(ROOT, claude.icon)), `O ícone ${claude.icon} não existe`);
for (const file of ['GUIA.md', 'PRIVACIDADE.md']) check(existsSync(file), `Falta ${file}`);
const words = readFileSync(join(ROOT, 'README.md'), 'utf8').split(/\s+/).length;
check(words >= 40, 'O README do plugin precisa de ao menos 40 palavras');

const tools = new Set(Object.values(json('contract/tools.json')).flat());
for (const folder of readdirSync(join(ROOT, 'skills'))) {
  const text = readFileSync(join(ROOT, 'skills', folder, 'SKILL.md'), 'utf8');
  const front = text.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';
  check(
    front.match(/^name: (.+)$/m)?.[1].trim() === folder,
    `skill ${folder}: name diferente da pasta`
  );
  check(/^description: \S/m.test(front), `skill ${folder}: sem description`);
  for (const [tool] of text.matchAll(/connect_[a-z_]+/g)) {
    check(tools.has(tool), `skill ${folder}: ferramenta desconhecida ${tool}`);
  }
}

check(
  readdirSync('plugins').length === 1 && readdirSync('plugins')[0] === NAME,
  'plugins/: o repositório público lista só o plugin de produção'
);

// O pacote é instalado pelo cliente: nada de teste nem de segredo dentro dele.
const IMAGE = /\.(png|jpe?g|gif|webp|svg|ico|woff2?|ttf|otf)\b/i;
const FORBIDDEN = /-dev-connect|localhost|127\.0\.0\.1|cak_|Bearer |PRIVATE KEY/;
const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
for (const path of walk(ROOT)) {
  check(statSync(path).size < 256 * 1024, `${path}: acima de 256 KiB`);
  if (path.endsWith('.png')) {
    check(path === join(ROOT, claude.icon), `${path}: a lista do Claude só aceita a imagem do ícone`);
    continue;
  }
  const text = readFileSync(path, 'utf8');
  check(!FORBIDDEN.test(text), `${path}: endereço de teste ou segredo`);
  // A lista do Claude recusa a versão quando outro arquivo do plugin cita o ícone.
  const isClaudeManifest = path === join(ROOT, '.claude-plugin/plugin.json');
  check(isClaudeManifest || !IMAGE.test(text), `${path}: só o manifesto do Claude cita imagem`);
}

if (errors.length) {
  console.error(errors.map((error) => `- ${error}`).join('\n'));
  process.exit(1);
}
console.log(`Pacote ${NAME} ${version} conferido.`);
