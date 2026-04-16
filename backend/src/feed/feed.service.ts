import { Injectable } from '@nestjs/common';
import { AuthenticatedUser } from '../common/current-user.decorator';
import { PrismaService } from '../prisma/prisma.service';
import { RedisService } from '../redis/redis.service';

@Injectable()
export class FeedService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly redis: RedisService,
  ) {}

  async getFeed(user: AuthenticatedUser) {
    const cacheKey = `feed:${user.condoId}`;
    const cached = await this.redis.getJson(cacheKey);
    if (cached) {
      return { source: 'cache', ...cached };
    }

    const [posts, classifieds] = await Promise.all([
      this.prisma.post.findMany({
        where: { condoId: user.condoId },
        orderBy: { createdAt: 'desc' },
        take: 10,
        include: {
          author: {
            select: { id: true, name: true },
          },
          _count: {
            select: { comments: true },
          },
        },
      }),
      this.prisma.classified.findMany({
        where: { condoId: user.condoId },
        orderBy: { createdAt: 'desc' },
        take: 5,
      }),
    ]);

    const payload = {
      posts,
      classifieds,
    };

    await this.redis.setJson(cacheKey, payload, 60);

    return { source: 'db', ...payload };
  }
}
