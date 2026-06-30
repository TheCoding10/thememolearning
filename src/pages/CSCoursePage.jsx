import { useParams } from 'react-router-dom';
import CourseDetailPage from './CourseDetailPage.jsx';

export default function CSCoursePage() {
  const { courseSlug } = useParams();
  return <CourseDetailPage subject="cs" courseSlug={courseSlug} />;
}
