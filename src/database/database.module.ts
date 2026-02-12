import { Global, Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { ConfigType } from "@nestjs/config";
import config from "../config";

@Global()
@Module({
  imports: [
    // MYSQL
    TypeOrmModule.forRootAsync({
      name: 'mysqlConnection',
      inject: [config.KEY],
      useFactory: (configType: ConfigType<typeof config>) => {
        const { host, port, username, password, database } = configType.mysql;

        return {
          name: 'mysqlConnection',
          type: 'mysql',
          host,
          port,
          username,
          password,
          database,
          synchronize: true,
          autoLoadEntities: true,
        };
      },
    }),

    // POSTGRES
    TypeOrmModule.forRootAsync({
      name: 'postgresConnection',
      inject: [config.KEY],
      useFactory: (configType: ConfigType<typeof config>) => {
        const { host, port, username, password, database } = configType.postgres;

        return {
          name: 'postgresConnection',
          type: 'postgres',
          host,
          port,
          username,
          password,
          database,
          synchronize: true,
          autoLoadEntities: true,
        };
      },
    }),
  ],
  exports: [TypeOrmModule],
})
export class DatabaseModule {}