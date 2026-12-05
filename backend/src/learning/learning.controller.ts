import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { AuthGuard, AuthUser, CurrentUser } from '../auth/auth.guard';
import { AnswerDto, DiagnosticSubmitDto } from './dto';
import { LearningService } from './learning.service';

@Controller()
@UseGuards(AuthGuard)
export class LearningController {
  constructor(private readonly learning: LearningService) {}

  @Get('diagnostic')
  diagnostic() {
    return this.learning.diagnostic();
  }

  @Post('diagnostic/submit')
  submitDiagnostic(@CurrentUser() u: AuthUser, @Body() dto: DiagnosticSubmitDto) {
    return this.learning.submitDiagnostic(u.id, dto.answers);
  }

  @Get('path')
  path(@CurrentUser() u: AuthUser) {
    return this.learning.path(u.id);
  }

  @Get('practice/:topicId/next')
  next(@CurrentUser() u: AuthUser, @Param('topicId') topicId: string) {
    return this.learning.nextQuestion(u.id, topicId);
  }

  @Post('practice/answer')
  answer(@CurrentUser() u: AuthUser, @Body() dto: AnswerDto) {
    return this.learning.answer(u.id, dto);
  }

  @Get('progress')
  progress(@CurrentUser() u: AuthUser) {
    return this.learning.progress(u.id);
  }

  @Get('teacher/overview')
  teacher(@CurrentUser() u: AuthUser) {
    return this.learning.teacherOverview(u.role);
  }
}
