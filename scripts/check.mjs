// Confere o que não pode divergir entre os pacotes do Claude e do Grok. Sem dependências.
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';

const NAME = 'data-agrin-connect-mcp';
const NAME_DEV = `${NAME}-dev`;
const URL_PROD = 'https://app-connect.dataagrin.com.br/mcp';
const URL_DEV = 'https://app-dev-connect.dataagrin.com.br/mcp';
const ROOT = join('plugins', NAME);
const ROOT_DEV = join('plugins', NAME_DEV);

const errors = [];
const check = (ok, message) => ok || errors.push(message);
const json = (path) => JSON.parse(readFileSync(path, 'utf8'));
const { version } = json('package.json');

const inspectPlugin = (root, name, url, server, forbidden) => {
  const claude = json(join(root, '.claude-plugin/plugin.json'));
  const grok = json(join(root, '.cursor-plugin/plugin.json'));

  for (const [label, manifest] of Object.entries({ claude, grok })) {
    check(manifest.name === name, `${label} ${name}: o nome do plugin é permanente e deve ser ${name}`);
    check(manifest.version === version, `${label} ${name}: versão diferente do package.json (${version})`);
    check(manifest.license === 'MIT', `${label} ${name}: falta a licença no manifesto`);
  }
  check(claude.description === grok.description, `${name}: a descrição difere entre os manifestos`);
  check(existsSync(join(root, 'LICENSE')), `${name}: falta LICENSE na pasta do plugin`);
  check(existsSync(join(root, claude.icon)), `${name}: o ícone do manifesto não existe`);
  const words = readFileSync(join(root, 'README.md'), 'utf8').split(/\s+/).length;
  check(words >= 40, `${name}: o README do plugin precisa de ao menos 40 palavras`);

  for (const file of ['.mcp.json', 'mcp.json']) {
    const servers = json(join(root, file)).mcpServers;
    check(
      Object.keys(servers).length === 1 && servers[server]?.url === url,
      `${name} ${file}: endereço deve ser ${url}`
    );
    check(!servers[server]?.headers && !servers[server]?.env, `${name} ${file}: não pode levar cabeçalho nem variável`);
  }

  const tools = new Set(Object.values(json('contract/tools.json')).flat());
  for (const folder of readdirSync(join(root, 'skills'))) {
    const text = readFileSync(join(root, 'skills', folder, 'SKILL.md'), 'utf8');
    const front = text.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';
    check(front.match(/^name: (.+)$/m)?.[1].trim() === folder, `${name} skill ${folder}: name diferente da pasta`);
    check(/^description: \S/m.test(front), `${name} skill ${folder}: sem description`);
    for (const [tool] of text.matchAll(/connect_[a-z_]+/g)) {
      check(tools.has(tool), `${name} skill ${folder}: ferramenta desconhecida ${tool}`);
    }
  }

  const walk = (dir) =>
    readdirSync(dir).flatMap((entry) => {
      const path = join(dir, entry);
      return statSync(path).isDirectory() ? walk(path) : [path];
    });
  for (const path of walk(root)) {
    check(statSync(path).size < 256 * 1024, `${path}: acima de 256 KiB`);
    if (path.endsWith('.png')) continue;
    check(!forbidden.test(readFileSync(path, 'utf8')), `${path}: endereço de outro ambiente ou segredo`);
  }

  return claude;
};

const prod = inspectPlugin(
  ROOT,
  NAME,
  URL_PROD,
  'data-agrin-connect',
  /-dev-connect|localhost|127\.0\.0\.1|cak_|Bearer |PRIVATE KEY/
);
inspectPlugin(
  ROOT_DEV,
  NAME_DEV,
  URL_DEV,
  'data-agrin-connect-dev',
  /app-connect\.dataagrin|localhost|127\.0\.0\.1|cak_|Bearer |PRIVATE KEY/
);

const claudeMarket = json('.claude-plugin/marketplace.json');
check(claudeMarket.plugins.length === 1 && claudeMarket.plugins[0].name === NAME, '.claude-plugin/marketplace.json: deve listar só o plugin de produção');
check(existsSync(claudeMarket.plugins[0].source), `.claude-plugin/marketplace.json: a pasta ${claudeMarket.plugins[0].source} não existe`);
check(claudeMarket.plugins[0].description === prod.description, '.claude-plugin/marketplace.json: descrição diferente do manifesto');

const grokMarket = json('.cursor-plugin/marketplace.json');
check(grokMarket.plugins.length === 1 && grokMarket.plugins[0].name === NAME, '.cursor-plugin/marketplace.json: deve listar só o plugin de produção');
check(existsSync(grokMarket.plugins[0].source), `.cursor-plugin/marketplace.json: a pasta ${grokMarket.plugins[0].source} não existe`);
check(grokMarket.plugins[0].description === prod.description, '.cursor-plugin/marketplace.json: descrição diferente do manifesto');

for (const file of ['GUIA.md', 'PRIVACIDADE.md']) check(existsSync(file), `Falta ${file}`);

if (errors.length) {
  console.error(errors.map((error) => `- ${error}`).join('\n'));
  process.exit(1);
}
console.log(`Pacotes ${NAME} e ${NAME_DEV} ${version} conferidos.`);
