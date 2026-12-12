export type AvailableCourse = {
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
  status: 'open' | 'upcoming';
  capacity: number;
  registeredCount: number;
  isRegistered: boolean;
};

export type CourseEnrollment = {
  enrollmentId: string;
  registeredCount: number;
};
