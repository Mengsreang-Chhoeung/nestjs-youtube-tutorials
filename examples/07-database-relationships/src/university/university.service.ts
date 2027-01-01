import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma.service.js';

@Injectable()
export class UniversityService {
  constructor(private readonly prisma: PrismaService) {}

  async findStudent(id: number) {
    const student = await this.prisma.student.findUnique({
      where: { id },
      include: { profile: true, enrollments: { include: { course: true } } },
    });
    if (!student) throw new NotFoundException('Student not found');
    return student;
  }

  async findCourse(id: number) {
    const course = await this.prisma.course.findUnique({
      where: { id },
      include: { lecturer: true, enrollments: { include: { student: true } } },
    });
    if (!course) throw new NotFoundException('Course not found');
    return course;
  }

  // No "check first, then insert": the database enforces the rule.
  createProfile(studentId: number, phone: string) {
    return this.prisma.profile.create({ data: { studentId, phone } });
  }

  enroll(studentId: number, courseId: number) {
    return this.prisma.enrollment.create({ data: { studentId, courseId } });
  }

  deleteStudent(id: number) {
    return this.prisma.student.delete({ where: { id } });
  }

  deleteLecturer(id: number) {
    return this.prisma.lecturer.delete({ where: { id } });
  }
}
