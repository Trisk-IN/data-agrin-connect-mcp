// Gera em dist/dev uma cópia do marketplace apontando para o ambiente de teste.
// A cópia tem outro nome, para não ocupar o lugar do plugin de produção.
// dist/ não entra no git: o host de teste não fica no pacote público.
import { cpSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const URL_DEV = 'https://app-dev-connect.dataagrin.com.br/mcp';
const NAME = 'data-agrin-connect-mcp';
const OUT = join('dist', 'dev');

rmSync(OUT, { recursive: true, force: true });
for (const dir of ['.claude-plugin', '.cursor-plugin', 'plugins']) {
  cpSync(dir, join(OUT, dir), { recursive: true });
}

const edit = (path, change) => {
  const file = join(OUT, path);
  const data = JSON.parse(readFileSync(file, 'utf8'));
  change(data);
  writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`);
};
const plugin = join('plugins', NAME);

for (const dir of ['.claude-plugin', '.cursor-plugin']) {
  edit(join(dir, 'marketplace.json'), (data) => {
    data.name = 'data-agrin-dev';
    data.plugins[0].name = `${NAME}-dev`;
  });
  edit(join(plugin, dir, 'plugin.json'), (data) => {
    data.name = `${NAME}-dev`;
    if (data.displayName) data.displayName += ' (teste)';
  });
}
for (const file of ['.mcp.json', 'mcp.json']) {
  edit(join(plugin, file), (data) => {
    data.mcpServers = {
      'data-agrin-connect-dev': { ...data.mcpServers['data-agrin-connect'], url: URL_DEV },
    };
  });
}
console.log(`Pacote de teste em ${OUT} (${URL_DEV}).`);
