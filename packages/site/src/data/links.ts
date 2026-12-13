export const SITE = "https://tapclause.com";
export const VERSION = "1.4.0";

const GITHUB = "https://github.com/brandon-wsc/tapclause";

export const links = {
  github: GITHUB,
  mcp: `${SITE}/mcp`,
  skill: `${SITE}/skill.md`,
  llms: `${SITE}/llms.txt`,
  llmsFull: `${SITE}/llms-full.txt`,
  guides: `${SITE}/guides`,
  developers: `${SITE}/developers`,
  serverCard: `${SITE}/.well-known/mcp/server-card.json`,
  contract: `${GITHUB}/blob/main/skills/tapclause/references/api/contract.md`,
  seedSql: `${GITHUB}/blob/main/seed/seed.sql`,
  serverJson: `${GITHUB}/blob/main/server.json`,
} as const;

export const mcpConfig = `{ "mcpServers": { "tapclause": { "url": "${links.mcp}" } } }`;
