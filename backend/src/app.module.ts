import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { RoomsModule } from './rooms/rooms.module.js';
import { CursorsModule } from './cursors/cursors.module.js';
import { LinesModule } from './lines/lines.module.js';

const currentDir = dirname(fileURLToPath(import.meta.url));

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        host: config.get<string>('DB_HOST'),
        port: config.get<number>('DB_PORT'),
        username: config.get<string>('DB_USERNAME'),
        password: config.get<string>('DB_PASSWORD'),
        database: config.get<string>('DB_NAME'),
        entities: [join(currentDir, '/**/*.entity{.ts,.js}')],
        synchronize: true,
        autoLoadEntities: true,
      }),
    }),
    RoomsModule,
    CursorsModule,
    LinesModule,
  ],
})
export class AppModule {}
