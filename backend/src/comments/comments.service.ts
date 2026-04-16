import { BadRequestException, Injectable } from '@nestjs/common';
import { AuthenticatedUser } from '../common/current-user.decorator';
import { PrismaService } from '../prisma/prisma.service';
import { RedisService } from '../redis/redis.service';
import { CreateCommentDto } from './dto/create-comment.dto';

@Injectable()
export class CommentsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly redis: RedisService,
  ) {}

  async create(user: AuthenticatedUser, dto: CreateCommentDto) {
    const post = await this.prisma.post.findUnique({
      where: { id: dto.postId },
    });
    if (!post || post.condoId !== user.condoId) {
      throw new BadRequestException('Post invalido para este condominio');
    }

    const comment = await this.prisma.comment.create({
      data: {
        postId: dto.postId,
        content: dto.content,
        authorId: user.userId,
        condoId: user.condoId,
      },
    });

    await this.redis.del(`feed:${user.condoId}`);

    return comment;
  }
}
