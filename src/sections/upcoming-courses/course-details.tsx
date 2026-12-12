import { useEffect, useId, useRef, type ReactNode } from 'react';
import type { CourseInfo } from '../../types/enrollment';
import { formatCourseDate } from './course-format';

export function CourseDetails({ course }: { course: CourseInfo }) {
  return (
    <>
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
    </>
  );
}

type DialogProps = {
  title: string;
  badge?: ReactNode;
  children: ReactNode;
  actions?: ReactNode;
  pending?: boolean;
  onClose: () => void;
};

export function CourseDialog({ title, badge, children, actions, pending = false, onClose }: DialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="pks-course-dialog"
      aria-labelledby={titleId}
      onClose={onClose}
      onCancel={(event) => { if (pending) event.preventDefault(); }}
    >
      <div className="pks-course-dialog-body">
        <div className="pks-course-dialog-heading">
          <h2 id={titleId}>{title}</h2>
          {badge}
        </div>
        {children}
      </div>
      <div className="pks-course-dialog-actions">
        <button type="button" className="pks-course-secondary" disabled={pending} onClick={() => dialogRef.current?.close()}>
          Đóng
        </button>
        {actions}
      </div>
    </dialog>
  );
}
