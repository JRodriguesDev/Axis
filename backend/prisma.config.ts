import 'dotenv/config';
import { defineConfig as ormConfig, postgres18, postgresDriver } from '@prisma/orm-postgres/config';
import { definePrismaConfig } from 'prisma/config';

export default definePrismaConfig({
  orm: ormConfig({
    contract: {
      path: "./src/prisma/contracts/**/*.prisma",
      requiredCapabilities: [...postgres18, ...postgresDriver],
    },
    db: {
      connection: process.env['DATABASE_URL']!,
    },
    output: './src/prisma/generated',
    migrations: {
      dir: './src/prisma/migrations'
    }
  }),
});
