import { useEffect, useRef, useState } from 'react';
import { registerForCourse } from '../../services/enrollment-service';
import type { AvailableCourse, CourseEnrollment } from '../../types/enrollment';
import { courseAvailability, formatCourseDate } from './course-format';

type Props = {
  course: AvailableCourse;
  stillListed: boolean;
  onClose: () => void;
  onUpdated: (result?: CourseEnrollment) => void;
};

export function CourseRegistrationModal({ course, stillListed, onClose, onUpdated }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const submitting = useRef(false);
  const [pending, setPending] = useState(false);
  const [result, setResult] = useState<CourseEnrollment | null>(null);
  const [error, setError] = useState('');
  const { label, tone, canRegister } = courseAvailability(course);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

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
    <dialog
      ref={dialogRef}
      className="pks-course-dialog"
      aria-labelledby="course-dialog-title"
      onClose={onClose}
      onCancel={(event) => { if (submitting.current) event.preventDefault(); }}
    >
      <div className="pks-course-dialog-heading">
        <h2 id="course-dialog-title">{course.name}</h2>
        <span className={`pks-course-status ${tone}`}>{label}</span>
      </div>
      <dl className="pks-course-dates">
        <div><dt>Giảng viên</dt><dd>{course.teacherName}</dd></div>
        <div><dt>Sĩ số</dt><dd>{course.registeredCount}/{course.capacity} đã đăng ký</dd></div>
        <div><dt>Mở đăng ký</dt><dd>{formatCourseDate(course.startEnrollDate, true)}</dd></div>
        <div><dt>Đóng đăng ký</dt><dd>{formatCourseDate(course.closeEnrollDate, true)}</dd></div>
        <div><dt>Bắt đầu học</dt><dd>{formatCourseDate(course.startDate)}</dd></div>
        <div><dt>Kết thúc khóa học</dt><dd>{formatCourseDate(course.closeDate)}</dd></div>
      </dl>
      {course.content && <div className="pks-course-description" dangerouslySetInnerHTML={{ __html: course.content }} />}
      {!course.content && course.description && <p className="pks-course-description">{course.description}</p>}
      {result && <p className="success" role="status">Đăng ký khóa học thành công.</p>}
      {error && <p className="error" role="alert">{error}</p>}
      {!stillListed && !error && !result && <p className="error" role="alert">Khóa học đã rời danh sách đăng ký.</p>}
      <div className="pks-course-dialog-actions">
        <button
          type="button"
          className="pks-course-secondary"
          disabled={pending}
          onClick={() => dialogRef.current?.close()}
        >
          Đóng
        </button>
        {canRegister && stillListed && !result && (
          <button type="button" disabled={pending} onClick={submit}>
            {pending ? 'Đang đăng ký…' : 'Xác nhận đăng ký'}
          </button>
        )}
      </div>
    </dialog>
  );
}
