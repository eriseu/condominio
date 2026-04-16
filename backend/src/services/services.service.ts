import { Injectable } from '@nestjs/common';
import { AuthenticatedUser } from '../common/current-user.decorator';
import { PrismaService } from '../prisma/prisma.service';
import { CreateServiceDto } from './dto/create-service.dto';

@Injectable()
export class ServicesService {
  constructor(private readonly prisma: PrismaService) {}

  create(user: AuthenticatedUser, dto: CreateServiceDto) {
    return this.prisma.service.create({
      data: {
        title: dto.title,
        description: dto.description,
        category: dto.category,
        contact: dto.contact,
        condoId: user.condoId,
        authorId: user.userId,
      },
    });
  }

  getAll(user: AuthenticatedUser) {
    return this.prisma.service.findMany({
      where: { condoId: user.condoId },
      orderBy: { createdAt: 'desc' },
      include: {
        author: {
          select: { id: true, name: true },
        },
      },
    });
  }
}
