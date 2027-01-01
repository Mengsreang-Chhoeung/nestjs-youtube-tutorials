import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { AppModule } from '../app.module.js';
import { PrismaService } from '../prisma.service.js';

// Needs the database: npm run db:up && npm run db:migrate
describe('database relationships', () => {
  let app: INestApplication;
  let prisma: PrismaService;
  let url: string;
  let studentId: number;
  let lecturerId: number;
  let courseId: number;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = moduleRef.createNestApplication({ logger: false });
    await app.listen(0);
    url = await app.getUrl();
    prisma = app.get(PrismaService);

    // Its own rows, so the sample data stays as it is.
    studentId = (await prisma.student.create({ data: { name: 'Test student' } })).id;
    lecturerId = (await prisma.lecturer.create({ data: { name: 'Test lecturer' } })).id;
    courseId = (
      await prisma.course.create({ data: { title: `Test ${Date.now()}`, lecturerId } })
    ).id;
  });

  afterAll(async () => {
    await prisma.student.deleteMany({ where: { id: studentId } });
    await prisma.course.deleteMany({ where: { id: courseId } });
    await prisma.lecturer.deleteMany({ where: { id: lecturerId } });
    await app.close();
  });

  const post = async (path: string, body?: object) =>
    (
      await fetch(`${url}${path}`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: body && JSON.stringify(body),
      })
    ).status;
  const remove = async (path: string) =>
    (await fetch(`${url}${path}`, { method: 'DELETE' })).status;

  it('allows only one profile per student', async () => {
    const path = `/students/${studentId}/profile`;

    expect(await post(path, { phone: '012000001' })).toBe(201);
    expect(await post(path, { phone: '012000002' })).toBe(409);
  });

  it('allows one enrollment per student and course', async () => {
    const path = `/students/${studentId}/courses/${courseId}`;

    expect(await post(path)).toBe(201);
    expect(await post(path)).toBe(409);
    expect(await post(`/students/999999/courses/${courseId}`)).toBe(409);
  });

  it('keeps a lecturer who still has courses', async () => {
    expect(await remove(`/lecturers/${lecturerId}`)).toBe(409);
  });

  it('deletes a student together with the profile and enrollments', async () => {
    expect(await remove(`/students/${studentId}`)).toBe(204);
    expect(await prisma.profile.count({ where: { studentId } })).toBe(0);
    expect(await prisma.enrollment.count({ where: { studentId } })).toBe(0);
  });
});
