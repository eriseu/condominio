import { Injectable } from '@nestjs/common';
import { AuthenticatedUser } from '../common/current-user.decorator';
import { PrismaService } from '../prisma/prisma.service';
import { RedisService } from '../redis/redis.service';
import { CreatePostDto } from './dto/create-post.dto';

@Injectable()
export class PostsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly redis: RedisService,
  ) {}

  async create(user: AuthenticatedUser, dto: CreatePostDto) {
    const post = await this.prisma.post.create({
      data: {
        title: dto.title,
        content: dto.content,
        condoId: user.condoId,
        authorId: user.userId,
      },
    });

    await this.redis.del(`feed:${user.condoId}`);

    return post;
  }

  getAll(user: AuthenticatedUser) {
    return this.prisma.post.findMany({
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
