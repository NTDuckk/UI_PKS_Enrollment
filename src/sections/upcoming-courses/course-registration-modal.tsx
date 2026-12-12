import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { registerForCourse } from '../../services/enrollment-service';
import type { AvailableCourse, CourseEnrollment } from '../../types/enrollment';
import { CourseDetails, CourseDialog } from './course-details';
import { courseAvailability, enrollmentStatusInfo } from './course-format';

type Props = {
  course: AvailableCourse;
  stillListed: boolean;
  onClose: () => void;
  onUpdated: (result?: CourseEnrollment) => void;
};

export function CourseRegistrationModal({ course, stillListed, onClose, onUpdated }: Props) {
  const submitting = useRef(false);
  const [pending, setPending] = useState(false);
  const [result, setResult] = useState<CourseEnrollment | null>(null);
  const [error, setError] = useState('');
  const availability = courseAvailability(course);
  const { label, tone } = result ? enrollmentStatusInfo(result.enrollmentStatus) : availability;
  const canRegister = !result && availability.canRegister;

  async function submit() {
    if (submitting.current || !canRegister || !stillListed || result) return;
    submitting.current = true;
    setPending(true);
    setError('');
    try {
      const enrollment = await registerForCourse(course.id);
      setResult(enrollment);
      onUpdated(enrollment);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Không thể đăng ký. Vui lòng thử lại.');
      onUpdated();
    } finally {
      submitting.current = false;
      setPending(false);
    }
  }

  return (
    <CourseDialog
      title={course.name}
      badge={<span className={`pks-course-status ${tone}`}>{label}</span>}
      pending={pending}
      onClose={onClose}
      actions={result ? <Link className="pks-course-dialog-link" to="/my-courses">Khóa học của tôi</Link> : (
        canRegister && stillListed && (
          <button type="button" disabled={pending} onClick={submit}>
            {pending ? 'Đang đăng ký…' : 'Xác nhận đăng ký'}
          </button>
        )
      )}
    >
      <CourseDetails course={result ? { ...course, registeredCount: result.registeredCount } : course} />
      {result && <p className="success" role="status">Đã ghi nhận đăng ký khóa học.</p>}
      {error && <p className="error" role="alert">{error}</p>}
      {!stillListed && !error && !result && <p className="error" role="alert">Khóa học đã rời danh sách đăng ký.</p>}
    </CourseDialog>
  );
}
