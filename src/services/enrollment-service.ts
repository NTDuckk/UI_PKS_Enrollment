import type { AvailableCourse, CourseEnrollment, MyEnrollment, MyEnrollmentDetail } from '../types/enrollment';
import { request } from './auth-service';

export const getAvailableCourses = (signal: AbortSignal) =>
  request<{ courses: AvailableCourse[] }>('courses', undefined, signal);

export const registerForCourse = (courseId: string) =>
  request<CourseEnrollment>(`courses/${encodeURIComponent(courseId)}/enrollments`, {});

export const getMyEnrollments = (signal: AbortSignal) =>
  request<{ enrollments: MyEnrollment[] }>('courses/mine', undefined, signal);

export const getMyEnrollmentDetail = (enrollmentId: string, signal: AbortSignal) =>
  request<MyEnrollmentDetail>(`courses/mine/${encodeURIComponent(enrollmentId)}`, undefined, signal);
