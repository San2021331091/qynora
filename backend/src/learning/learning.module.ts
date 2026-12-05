import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from '../auth/auth.module';
import { Mastery, Question, Topic } from './entities';
import { LearningController } from './learning.controller';
import { LearningService } from './learning.service';

@Module({
  imports: [AuthModule, TypeOrmModule.forFeature([Topic, Question, Mastery])],
  controllers: [LearningController],
  providers: [LearningService],
})
export class LearningModule {}
