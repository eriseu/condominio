import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { CurrentUser } from '../common/current-user.decorator';
import type { AuthenticatedUser } from '../common/current-user.decorator';
import { JwtAuthGuard } from '../common/jwt-auth.guard';
import { CreateCondoDto } from './dto/create-condo.dto';
import { CondoService } from './condo.service';

@Controller('condo')
export class CondoController {
  constructor(private readonly condoService: CondoService) {}

  @UseGuards(JwtAuthGuard)
  @Get()
  getCondo(@CurrentUser() user: AuthenticatedUser) {
    return this.condoService.getCurrentCondo(user);
  }

  @Post()
  createCondo(@Body() dto: CreateCondoDto) {
    return this.condoService.create(dto);
  }
}
