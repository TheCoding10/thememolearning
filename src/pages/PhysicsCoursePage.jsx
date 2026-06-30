import { useParams } from 'react-router-dom';
import CourseDetailPage from './CourseDetailPage.jsx';

export default function PhysicsCoursePage() {
  const { courseSlug } = useParams();
  return <CourseDetailPage subject="physics" courseSlug={courseSlug} />;
}
