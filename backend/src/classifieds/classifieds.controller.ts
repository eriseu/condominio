import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { CurrentUser } from '../common/current-user.decorator';
import type { AuthenticatedUser } from '../common/current-user.decorator';
import { JwtAuthGuard } from '../common/jwt-auth.guard';
import { CreateClassifiedDto } from './dto/create-classified.dto';
import { ClassifiedsService } from './classifieds.service';

@UseGuards(JwtAuthGuard)
@Controller('classifieds')
export class ClassifiedsController {
  constructor(private readonly classifiedsService: ClassifiedsService) {}

  @Post()
  create(
    @CurrentUser() user: AuthenticatedUser,
    @Body() dto: CreateClassifiedDto,
  ) {
    return this.classifiedsService.create(user, dto);
  }

  @Get()
  getAll(@CurrentUser() user: AuthenticatedUser) {
    return this.classifiedsService.getAll(user);
  }
}
