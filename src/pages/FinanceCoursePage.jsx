import { useParams } from 'react-router-dom';
import CourseDetailPage from './CourseDetailPage.jsx';

export default function FinanceCoursePage() {
  const { courseSlug } = useParams();
  return <CourseDetailPage subject="finance" courseSlug={courseSlug} />;
}
