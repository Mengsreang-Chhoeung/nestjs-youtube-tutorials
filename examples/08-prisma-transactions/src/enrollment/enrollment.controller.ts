import { Controller, Get, Param, ParseIntPipe, Post } from '@nestjs/common';
import { EnrollmentService } from './enrollment.service.js';

@Controller('courses/:courseId')
export class EnrollmentController {
  constructor(private readonly enrollments: EnrollmentService) {}

  @Get()
  findCourse(@Param('courseId', ParseIntPipe) courseId: number) {
    return this.enrollments.findCourse(courseId);
  }

  @Post('students/:studentId')
  enroll(
    @Param('courseId', ParseIntPipe) courseId: number,
    @Param('studentId', ParseIntPipe) studentId: number,
  ) {
    return this.enrollments.enroll(courseId, studentId);
  }

  // Only for the lesson: a real API would not have this.
  @Post('students/:studentId/unsafe')
  enrollUnsafe(
    @Param('courseId', ParseIntPipe) courseId: number,
    @Param('studentId', ParseIntPipe) studentId: number,
  ) {
    return this.enrollments.enrollUnsafe(courseId, studentId);
  }
}
