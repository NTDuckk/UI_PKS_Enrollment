import { useEffect, useState } from 'react';
import { getMyEnrollmentDetail, getMyEnrollments } from '../../../services/enrollment-service';
import type { EnrollmentStatus, MyEnrollment, MyEnrollmentDetail } from '../../../types/enrollment';
import { CourseDetails, CourseDialog } from '../../upcoming-courses/course-details';
import { formatCourseDate } from '../../upcoming-courses/course-format';
import '../../upcoming-courses/upcoming-courses.css';

const statuses = {
  pending: { label: 'Chờ xác nhận', tone: 'upcoming' },
  confirmed: { label: 'Đã xác nhận', tone: 'success' },
  cancelled: { label: 'Đã hủy', tone: 'neutral' },
  expired: { label: 'Hết hạn', tone: 'neutral' },
};

function EnrollmentBadge({ status }: { status: EnrollmentStatus | null }) {
  const { label, tone } = (status && statuses[status]) || { label: 'Chưa có trạng thái', tone: 'neutral' };
  return <span className={`pks-course-status ${tone}`}>{label}</span>;
}

function MyCourseDialog({ enrollment, onClose }: { enrollment: MyEnrollment; onClose: () => void }) {
  const [detail, setDetail] = useState<MyEnrollmentDetail | null>(null);
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    getMyEnrollmentDetail(enrollment.enrollmentId, controller.signal).then((response) => {
      if (!controller.signal.aborted) setDetail(response);
    }).catch((loadError: Error) => {
      if (!controller.signal.aborted) setError(loadError.message);
    });
    return () => controller.abort();
  }, [attempt, enrollment.enrollmentId]);

  const current = detail ?? enrollment;
  return (
    <CourseDialog title={current.courseName} badge={<EnrollmentBadge status={current.enrollmentStatus} />} onClose={onClose}>
      <p className="pks-course-count">Ngày ghi danh {formatCourseDate(current.enrolledAt, true)}</p>
      {!detail && !error && <p role="status">Đang tải chi tiết khóa học…</p>}
      {error && (
        <div className="pks-course-error">
          <p className="error" role="alert">{error}</p>
          <button type="button" className="pks-course-secondary" onClick={() => {
            setError('');
            setAttempt((previous) => previous + 1);
          }}>Thử lại</button>
        </div>
      )}
      {detail && <CourseDetails course={detail.course} />}
    </CourseDialog>
  );
}

export function MyCoursesView() {
  const [enrollments, setEnrollments] = useState<MyEnrollment[] | null>(null);
  const [selection, setSelection] = useState<MyEnrollment | null>(null);
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    getMyEnrollments(controller.signal).then(({ enrollments: rows }) => {
      if (!controller.signal.aborted) setEnrollments(rows);
    }).catch((loadError: Error) => {
      if (!controller.signal.aborted) setError(loadError.message);
    });
    return () => controller.abort();
  }, [attempt]);

  return (
    <>
      <header className="pks-page-heading"><h1>Khóa học của tôi</h1></header>
      {error && (
        <div className="pks-course-error">
          <p className="error" role="alert">{error}</p>
          <button type="button" className="pks-course-secondary" onClick={() => {
            setError('');
            setAttempt((previous) => previous + 1);
          }}>Thử lại</button>
        </div>
      )}
      {!enrollments && !error && <p role="status">Đang tải khóa học của bạn…</p>}
      {enrollments?.length === 0 && <p className="pks-course-empty">Bạn chưa ghi danh khóa học nào.</p>}
      {enrollments && enrollments.length > 0 && (
        <div className="pks-course-grid">
          {enrollments.map((enrollment) => (
            <article className="pks-course-card" key={enrollment.enrollmentId}>
              <div className="pks-course-tags">
                <h2>{enrollment.courseName}</h2>
                <EnrollmentBadge status={enrollment.enrollmentStatus} />
              </div>
              <dl className="pks-course-dates">
                <div><dt>Ngày ghi danh</dt><dd>{formatCourseDate(enrollment.enrolledAt, true)}</dd></div>
              </dl>
              <div className="pks-course-footer">
                <button type="button" className="pks-course-secondary" onClick={() => setSelection(enrollment)}>
                  Xem chi tiết
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
      {selection && (
        <MyCourseDialog key={selection.enrollmentId} enrollment={selection} onClose={() => setSelection(null)} />
      )}
    </>
  );
}
