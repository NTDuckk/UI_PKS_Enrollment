import type { AvailableCourse, CourseEnrollment } from '../types/enrollment';
import { request } from './auth-service';

export const getAvailableCourses = (signal: AbortSignal) =>
  request<{ courses: AvailableCourse[] }>('courses', undefined, signal);

export const registerForCourse = (courseId: string) =>
  request<CourseEnrollment>(`courses/${encodeURIComponent(courseId)}/enrollments`, {});
