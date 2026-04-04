import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { ShopsModule } from './shops/shops.module';
import { FixersModule } from './fixers/fixers.module';
import { DevicesModule } from './devices/devices.module';
import { RepairRequestsModule } from './repair-requests/repair-requests.module';
import { MatchingModule } from './matching/matching.module';
import { ReviewsModule } from './reviews/reviews.module';
import { NotificationsModule } from './notifications/notifications.module';
import { AdminModule } from './admin/admin.module';
import { DeliveryModule } from './delivery/delivery.module';
import { CommonModule } from './common/common.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        host: config.get('DATABASE_HOST', 'localhost'),
        port: config.get<number>('DATABASE_PORT', 5432),
        username: config.get('DATABASE_USER', 'fixie'),
        password: config.get('DATABASE_PASSWORD', 'fixie'),
        database: config.get('DATABASE_NAME', 'fixie'),
        autoLoadEntities: true,
        synchronize: config.get('NODE_ENV') !== 'production',
        logging: config.get('NODE_ENV') === 'development',
      }),
      inject: [ConfigService],
    }),
    AuthModule,
    UsersModule,
    ShopsModule,
    FixersModule,
    DevicesModule,
    RepairRequestsModule,
    MatchingModule,
    ReviewsModule,
    NotificationsModule,
    AdminModule,
    DeliveryModule,
    CommonModule,
  ],
})
export class AppModule {}
