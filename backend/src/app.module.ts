import { Controller, Get, Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { LearningModule } from './learning/learning.module';
import { Mastery, Question, Topic } from './learning/entities';
import { User } from './auth/user.entity';

@Controller()
class HealthController {
  @Get('health')
  health() {
    return { status: 'ok', service: 'qynora-api' };
  }
}

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'better-sqlite3' as const,
        database: config.get<string>('DB_PATH') ?? 'qynora.sqlite',
        entities: [User, Topic, Question, Mastery],
        // Fine for the pilot prototype. Switch to migrations before real production use.
        synchronize: true,
      }),
    }),
    AuthModule,
    LearningModule,
  ],
  controllers: [HealthController],
})
export class AppModule {}
