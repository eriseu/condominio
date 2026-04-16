import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { ClassifiedsModule } from './classifieds/classifieds.module';
import { CommentsModule } from './comments/comments.module';
import { CondoModule } from './condo/condo.module';
import { FeedModule } from './feed/feed.module';
import { PostsModule } from './posts/posts.module';
import { PrismaModule } from './prisma/prisma.module';
import { RedisModule } from './redis/redis.module';
import { ServicesModule } from './services/services.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    RedisModule,
    AuthModule,
    CondoModule,
    FeedModule,
    PostsModule,
    CommentsModule,
    ClassifiedsModule,
    ServicesModule,
  ],
})
export class AppModule {}
