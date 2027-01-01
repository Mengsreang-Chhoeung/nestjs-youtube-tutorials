import { Body, Controller, Delete, Get, HttpCode, Param, ParseIntPipe, Post } from '@nestjs/common';
import { CreateProfileDto } from './create-profile.dto.js';
import { UniversityService } from './university.service.js';

@Controller()
export class UniversityController {
  constructor(private readonly university: UniversityService) {}

  @Get('students/:id')
  findStudent(@Param('id', ParseIntPipe) id: number) {
    return this.university.findStudent(id);
  }

  @Get('courses/:id')
  findCourse(@Param('id', ParseIntPipe) id: number) {
    return this.university.findCourse(id);
  }

  @Post('students/:id/profile')
  createProfile(@Param('id', ParseIntPipe) id: number, @Body() body: CreateProfileDto) {
    return this.university.createProfile(id, body.phone);
  }

  @Post('students/:studentId/courses/:courseId')
  enroll(
    @Param('studentId', ParseIntPipe) studentId: number,
    @Param('courseId', ParseIntPipe) courseId: number,
  ) {
    return this.university.enroll(studentId, courseId);
  }

  @Delete('students/:id')
  @HttpCode(204)
  async deleteStudent(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.university.deleteStudent(id);
  }

  @Delete('lecturers/:id')
  @HttpCode(204)
  async deleteLecturer(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.university.deleteLecturer(id);
  }
}
