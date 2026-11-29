import 'dotenv/config';
import { DataSource } from 'typeorm';

import { User } from '../users/entities/user.entity';
import { Category } from '../categories/entities/category.entity';
import { Item } from '../items/entities/item.entity';
import { Claim } from '../claims/entities/claim.entity';

export default new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  schema: process.env.DB_SCHEMA,
  entities: [User, Category, Item, Claim],
  migrations: ['src/database/migrations/*.ts'],
  synchronize: false,
});