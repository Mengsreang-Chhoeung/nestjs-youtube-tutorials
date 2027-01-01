import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma.service.js';

@Injectable()
export class EnrollmentService {
  constructor(private readonly prisma: PrismaService) {}

  async findCourse(id: number) {
    const course = await this.prisma.course.findUnique({
      where: { id },
      include: { _count: { select: { enrollments: true } } },
    });
    if (!course) throw new NotFoundException('Course not found');
    const { title, seatsLeft, _count } = course;
    return { id, title, seatsLeft, enrolled: _count.enrollments };
  }

  // WRONG, on purpose: separate steps, and a check that can go out of date.
  async enrollUnsafe(courseId: number, studentId: number) {
    const course = await this.prisma.course.findUnique({ where: { id: courseId } });
    if (!course || course.seatsLeft <= 0) throw new ConflictException('No seats left');

    await this.prisma.course.update({
      where: { id: courseId },
      data: { seatsLeft: { decrement: 1 } },
    });
    return this.prisma.enrollment.create({ data: { courseId, studentId } });
  }

  // Both changes happen, or neither does.
  enroll(courseId: number, studentId: number) {
    return this.prisma.$transaction(async (tx) => {
      // Check and change in ONE statement, so two requests cannot take the same seat.
      const { count } = await tx.course.updateMany({
        where: { id: courseId, seatsLeft: { gt: 0 } },
        data: { seatsLeft: { decrement: 1 } },
      });
      if (count === 0) throw new ConflictException('No seats left'); // rolls back

      return tx.enrollment.create({ data: { courseId, studentId } });
    });
  }
}
