import { Injectable, NotFoundException } from '@nestjs/common';
import { AuthenticatedUser } from '../common/current-user.decorator';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCondoDto } from './dto/create-condo.dto';

@Injectable()
export class CondoService {
  constructor(private readonly prisma: PrismaService) {}

  create(dto: CreateCondoDto) {
    return this.prisma.condo.create({
      data: {
        name: dto.name,
      },
    });
  }

  async getCurrentCondo(user: AuthenticatedUser) {
    const condo = await this.prisma.condo.findUnique({
      where: { id: user.condoId },
    });

    if (!condo) {
      throw new NotFoundException('Condominio nao encontrado');
    }

    return condo;
  }
}
