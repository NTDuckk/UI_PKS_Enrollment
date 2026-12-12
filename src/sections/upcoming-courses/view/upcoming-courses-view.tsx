import { useEffect, useRef, useState } from 'react';
import { getAvailableCourses } from '../../../services/enrollment-service';
import type { AvailableCourse, CourseEnrollment } from '../../../types/enrollment';
import { CourseCard } from '../course-card';
import { CourseRegistrationModal } from '../course-registration-modal';
import '../upcoming-courses.css';

const sections = [
  { status: 'open', title: 'Đang mở đăng ký' },
  { status: 'upcoming', title: 'Sắp mở đăng ký' },
] as const;

export function UpcomingCoursesView() {
  const [courses, setCourses] = useState<AvailableCourse[] | null>(null);
  const [selection, setSelection] = useState<AvailableCourse | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [revision, setRevision] = useState(0);
  const activeRequest = useRef<AbortController | null>(null);

  useEffect(() => {
    async function loadCourses() {
      activeRequest.current?.abort();
      const request = new AbortController();
      activeRequest.current = request;
      setLoading(true);
      try {
        const data = await getAvailableCourses(request.signal);
        if (!request.signal.aborted) {
          setCourses(data.courses);
          setError('');
        }
      } catch (loadError) {
        if (!request.signal.aborted) {
          setError(loadError instanceof Error ? loadError.message : 'Không tải được danh sách khóa học.');
        }
      } finally {
        if (!request.signal.aborted) setLoading(false);
      }
    }

    void loadCourses();
    const interval = window.setInterval(() => {
      if (!document.hidden) void loadCourses();
    }, 15_000);
    return () => {
      window.clearInterval(interval);
      activeRequest.current?.abort();
    };
  }, [revision]);

  function refresh() {
    setLoading(true);
    setRevision((value) => value + 1);
  }

  function handleUpdated(result?: CourseEnrollment) {
    if (result && selection) {
      activeRequest.current?.abort();
      setCourses((previous) => previous?.filter((course) => course.id !== selection.id) ?? null);
    }
    refresh();
  }

  const liveSelection = courses?.find((course) => course.id === selection?.id);

  return (
    <>
      <header className="pks-page-heading"><h1>Đăng ký khóa học</h1></header>
      {error && (
        <div className="pks-course-error">
          <p className="error" role="alert">{error}</p>
          <button type="button" className="pks-course-secondary" disabled={loading} onClick={refresh}>
            {loading ? 'Đang tải lại…' : 'Thử lại'}
          </button>
        </div>
      )}
      {loading && !courses && !error && <p role="status">Đang tải danh sách khóa học…</p>}
      {!error && courses?.length === 0 && <p className="pks-course-empty">Không có khóa học để đăng ký.</p>}
      {sections.map(({ status, title }) => {
        const group = courses?.filter((course) => course.status === status);
        if (!group?.length) return null;
        return (
          <section className="pks-course-group" key={status} aria-labelledby={`course-group-${status}`}>
            <h2 id={`course-group-${status}`}>{title}</h2>
            <div className="pks-course-grid">
              {group.map((course) => <CourseCard key={course.id} course={course} onSelect={() => setSelection(course)} />)}
            </div>
          </section>
        );
      })}
      {selection && (
        <CourseRegistrationModal
          course={liveSelection ?? selection}
          stillListed={Boolean(liveSelection)}
          onClose={() => setSelection(null)}
          onUpdated={handleUpdated}
        />
      )}
    </>
  );
}
