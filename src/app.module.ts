import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './modules/users/users.module';
import { LixilogModule } from './modules/lixilog/lixilog.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { LixiModule } from './modules/lixi/lixi.module';
import { APP_FILTER } from '@nestjs/core';
import { GlobalExceptionFilter } from './common/filter/GlobalExceptionFilter';

@Module({
  imports: [
    UsersModule,
    LixiModule,
    LixilogModule,
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        host: config.get<string>('DB_HOST') || 'localhost',
        port: config.get<number>('DB_PORT') || 25432,
        password: config.get<string>('DB_PASSWORD') || '123456',
        username: config.get<string>('DB_USERNAME') || 'postgres',
        database: config.get<string>('DB_NAME') || 'postgres',
        autoLoadEntities: true,
        synchronize: true,
        logging: true,
      }),
    }),
    LixiModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: APP_FILTER,
      useClass: GlobalExceptionFilter,
    },
  ],
})
export class AppModule {}
