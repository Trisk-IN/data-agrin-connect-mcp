// Gera em dist/dev um marketplace só com o plugin de teste, para instalar no Claude Code.
import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const NAME_DEV = 'data-agrin-connect-mcp-dev';
const OUT = join('dist', 'dev');

rmSync(OUT, { recursive: true, force: true });
mkdirSync(join(OUT, '.claude-plugin'), { recursive: true });
mkdirSync(join(OUT, 'plugins'), { recursive: true });
cpSync(join('plugins', NAME_DEV), join(OUT, 'plugins', NAME_DEV), { recursive: true });
writeFileSync(
  join(OUT, '.claude-plugin', 'marketplace.json'),
  `${JSON.stringify(
    {
      name: 'data-agrin-dev',
      description: 'Plugin de teste do Data Agrin Connect',
      owner: { name: 'Data Agrin' },
      plugins: [
        {
          name: NAME_DEV,
          source: `./plugins/${NAME_DEV}`,
          description:
            'Versão de teste: consulte e atualize o ambiente de desenvolvimento do Data Agrin Connect pelo seu assistente de IA.',
        },
      ],
    },
    null,
    2
  )}\n`
);
console.log(`Pacote de teste em ${OUT} (https://app-dev-connect.dataagrin.com.br/mcp).`);
