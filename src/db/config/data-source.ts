import * as dotenv from 'dotenv';
import { DataSource } from 'typeorm';
import { DataSourceOptions } from 'typeorm/browser';
dotenv.config();

const { env } = process;

const dataSourceOptions: DataSourceOptions = {
  type: 'postgres',
  host: env.POSTGRES_HOST,
  port: Number(env.POSTGRES_PORT),
  username: env.POSTGRES_USER,
  password: env.POSTGRES_PASSWORD,
  database: env.POSTGRES_DB,
  entities: [
    `dist/**/*.entity.js`,
  ],
  migrations: [
    `dist/db/migrations/*.js`,
  ],
  migrationsTransactionMode: 'each',
};

const dataSource = new DataSource(dataSourceOptions);

void (async function (): Promise<void> {
  if (!dataSource.isInitialized) {
    await dataSource
      .initialize()
      .then(() => console.log('Data Source has been initialized!'))
      .catch((err) =>
        console.error('Error during Data Source initialization', err),
      );
  } else {
    console.log('Connection already established');
  }
})();

export default dataSource;
