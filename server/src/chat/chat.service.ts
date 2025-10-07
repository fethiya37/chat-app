import { Injectable } from '@nestjs/common';
import { PrismaService } from 'prisma/prisma.service';

@Injectable()
export class ChatService {
  constructor(private prisma: PrismaService) {}

  async saveMessage(userName: string, content: string) {
    // find existing user or create a new one
    let user = await this.prisma.user.findUnique({ where: { name: userName } });
    if (!user) {
      user = await this.prisma.user.create({ data: { name: userName } });
    }

    return this.prisma.message.create({
      data: {
        content,
        userId: user.id,
      },
      include: { user: true },
    });
  }

  async getMessages() {
    return this.prisma.message.findMany({
      orderBy: { createdAt: 'asc' },
      include: { user: true },
    });
  }
}
