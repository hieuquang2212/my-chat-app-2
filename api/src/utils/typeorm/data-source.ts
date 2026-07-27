import { DataSource } from "typeorm";
import { Session } from "./entities/Session";

export const AppDataSource = new DataSource({
    type: 'postgres',
    host: process.env.MYSQL_DB_HOST || "localhost",
    port: parseInt(process.env.MYSQL_DB_PORT || "5433"),
    username: process.env.MYSQL_DB_USERNAME || "postgres",
    password: process.env.MYSQL_DB_PASSWORD || "1234",
    database: process.env.MYSQL_DB_NAME,
    synchronize: true,
    logging: false,
    entities: [Session],
    migrations: [],
    subscribers: [],
})