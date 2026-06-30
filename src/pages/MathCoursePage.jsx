import { useParams } from 'react-router-dom';
import CourseDetailPage from './CourseDetailPage.jsx';

export default function MathCoursePage() {
  const { courseSlug } = useParams();
  return <CourseDetailPage subject="math" courseSlug={courseSlug} />;
}
