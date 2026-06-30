import DashTopbar from '../components/layout/DashTopbar.jsx';
import DashSidebar from '../components/dashboard/DashSidebar.jsx';
import SubjectTabs from '../components/dashboard/SubjectTabs.jsx';
import TreeHeaderCard from '../components/dashboard/TreeHeaderCard.jsx';
import CourseDropdown from '../components/dashboard/CourseDropdown.jsx';
import SkillTree from '../components/dashboard/SkillTree.jsx';
import LessonPanel from '../components/dashboard/LessonPanel.jsx';
import AchievementToast from '../components/dashboard/AchievementToast.jsx';

export default function DashboardPage() {
  return (
    <div className="dashboard-page">
      <DashTopbar />
      <AchievementToast />
      <div className="dash-body">
        <DashSidebar />
        <main className="dash-main">
          <div className="dash-main-grid">
            <div className="dash-tree-col">
              <SubjectTabs />
              <TreeHeaderCard />
              <CourseDropdown />
              <div className="dash-skill-tree-wrap">
                <SkillTree />
              </div>
            </div>
          </div>
        </main>
      </div>
      <LessonPanel />
    </div>
  );
}
