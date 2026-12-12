import type { AvailableCourse } from '../../types/enrollment';
import { courseAvailability, formatCourseDate, formatCoursePrice } from './course-format';

export function CourseCard({ course, onSelect }: { course: AvailableCourse; onSelect: () => void }) {
  const { label, tone, canRegister } = courseAvailability(course);

  return (
    <article className="pks-course-card">
      <div className="pks-course-tags">
        <span className="pks-course-subject">{course.subjectName}</span>
        <span className={`pks-course-status ${tone}`}>{label}</span>
      </div>
      <h3>{course.name}</h3>
      <p className="pks-course-teacher">Giảng viên {course.teacherName}</p>
      {course.description && <p className="pks-course-summary">{course.description}</p>}

      <dl className="pks-course-dates">
        <div><dt>Mở đăng ký</dt><dd>{formatCourseDate(course.startEnrollDate, true)}</dd></div>
        <div><dt>Đóng đăng ký</dt><dd>{formatCourseDate(course.closeEnrollDate, true)}</dd></div>
      </dl>

      <div className="pks-course-footer">
        <div>
          {course.price !== null && <p className="pks-course-price">{formatCoursePrice(course.price)}</p>}
          <p className="pks-course-count">{course.registeredCount}/{course.capacity} đã đăng ký</p>
        </div>
        <button type="button" className={canRegister ? '' : 'pks-course-secondary'} onClick={onSelect}>
          {canRegister ? 'Đăng ký' : 'Xem chi tiết'}
        </button>
      </div>
    </article>
  );
}
