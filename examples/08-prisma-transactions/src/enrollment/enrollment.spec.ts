import { Test, type TestingModule } from '@nestjs/testing';
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { AppModule } from '../app.module.js';
import { PrismaService } from '../prisma.service.js';
import { EnrollmentService } from './enrollment.service.js';

// Needs the database: npm run db:up && npm run db:migrate
describe('enrollment transaction', () => {
  let moduleRef: TestingModule;
  let prisma: PrismaService;
  let service: EnrollmentService;
  let courseId: number;
  let students: number[];

  beforeAll(async () => {
    moduleRef = await Test.createTestingModule({ imports: [AppModule] }).compile();
    prisma = moduleRef.get(PrismaService);
    service = moduleRef.get(EnrollmentService);
  });

  afterAll(async () => {
    await moduleRef.close();
  });

  // Its own rows, so the sample data stays as it is.
  beforeEach(async () => {
    courseId = (await prisma.course.create({ data: { title: 'Test', seatsLeft: 2 } })).id;
    students = [];
    for (let i = 0; i < 6; i++) {
      students.push((await prisma.student.create({ data: { name: 'Test' } })).id);
    }
  });

  afterEach(async () => {
    await prisma.course.delete({ where: { id: courseId } });
    await prisma.student.deleteMany({ where: { id: { in: students } } });
  });

  it('loses a seat without a transaction', async () => {
    await service.enrollUnsafe(courseId, students[0]!);
    await expect(service.enrollUnsafe(courseId, students[0]!)).rejects.toThrow();

    expect(await service.findCourse(courseId)).toMatchObject({ seatsLeft: 0, enrolled: 1 });
  });

  it('gives the seat back when the enrollment fails', async () => {
    await service.enroll(courseId, students[0]!);
    await expect(service.enroll(courseId, students[0]!)).rejects.toThrow();

    expect(await service.findCourse(courseId)).toMatchObject({ seatsLeft: 1, enrolled: 1 });
  });

  it('never sells more seats than exist', async () => {
    const results = await Promise.allSettled(students.map((id) => service.enroll(courseId, id)));

    expect(results.filter((result) => result.status === 'fulfilled')).toHaveLength(2);
    expect(await service.findCourse(courseId)).toMatchObject({ seatsLeft: 0, enrolled: 2 });
  });
});
