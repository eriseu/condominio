import { Injectable } from '@nestjs/common';
import { AuthenticatedUser } from '../common/current-user.decorator';
import { PrismaService } from '../prisma/prisma.service';
import { RedisService } from '../redis/redis.service';
import { CreateClassifiedDto } from './dto/create-classified.dto';

@Injectable()
export class ClassifiedsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly redis: RedisService,
  ) {}

  async create(user: AuthenticatedUser, dto: CreateClassifiedDto) {
    const classified = await this.prisma.classified.create({
      data: {
        title: dto.title,
        description: dto.description,
        type: dto.type,
        price: dto.price,
        condoId: user.condoId,
        authorId: user.userId,
      },
    });

    await this.redis.del(`classifieds:${user.condoId}`);

    return classified;
  }

  async getAll(user: AuthenticatedUser) {
    const cacheKey = `classifieds:${user.condoId}`;
    const cached = await this.redis.getJson<unknown[]>(cacheKey);
    if (cached) {
      return { source: 'cache', data: cached };
    }

    const data = await this.prisma.classified.findMany({
      where: { condoId: user.condoId },
      orderBy: { createdAt: 'desc' },
      include: {
        author: {
          select: { id: true, name: true },
        },
      },
    });

    await this.redis.setJson(cacheKey, data, 60);
    return { source: 'db', data };
  }
}
