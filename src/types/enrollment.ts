export type CourseInfo = {
  id: string;
  name: string;
  subjectName: string;
  teacherName: string;
  price: number | null;
  description: string | null;
  content: string | null;
  startDate: string;
  closeDate: string;
  startEnrollDate: string;
  closeEnrollDate: string;
  capacity: number;
  registeredCount: number;
};

export type AvailableCourse = CourseInfo & {
  status: 'open' | 'upcoming';
  isRegistered: boolean;
};

export type EnrollmentStatus = 'pending' | 'confirmed' | 'cancelled' | 'expired';

export type CourseEnrollment = {
  enrollmentId: string;
  enrollmentStatus: EnrollmentStatus;
  registeredCount: number;
};

export type MyEnrollment = {
  enrollmentId: string;
  courseName: string;
  enrolledAt: string | null;
  enrollmentStatus: EnrollmentStatus | null;
};

export type MyEnrollmentDetail = MyEnrollment & {
  course: CourseInfo;
};
