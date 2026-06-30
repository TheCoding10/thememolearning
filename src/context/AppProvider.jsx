import { useReducer, useEffect, useCallback } from 'react';
import { AppContext } from './AppContext.jsx';
import { appReducer, ACTIONS, cloneNodes } from './appReducer.js';
import { PROGRESS_STORAGE_KEY, PROFILE_STORAGE_KEY } from '../data/constants.js';
import { subjectCourseCatalog } from '../data/courseCatalog.js';
import { buildDefaultSubjectData } from '../data/subjectData.js';
import OutOfHeartsOverlay from '../components/dashboard/OutOfHeartsOverlay.jsx';

const PERSONAL_FINANCE_STORAGE_KEY = 'personalFinanceState';

function initializeCourseProgressState() {
  const cps = { math: {}, physics: {}, cs: {}, finance: {} };
  Object.keys(cps).forEach(subject => {
    const config = subjectCourseCatalog[subject];
    if (!config) return;
    Object.keys(config.courses).forEach(courseId => {
      const course = config.courses[courseId];
      cps[subject][courseId] = {
        title: course.title,
        subtitle: course.subtitle,
        nodes: cloneNodes(course.nodes)
      };
    });
  });
  return cps;
}

const initialState = {
  activeSubject: 'math',
  isDropdownOpen: false,
  activeLessonNode: null,
  selectedCourse: {
    math: 'algebra-1',
    physics: 'classical-mechanics',
    cs: 'intro-to-computer-science',
    finance: 'personal-finance'
  },
  courseProgressState: initializeCourseProgressState(),
  subjectData: buildDefaultSubjectData(),
  profile: {
    xp: 0, tokens: 0, gems: 0, streak: 0,
    hearts: 5, maxHearts: 5,
    lastHeartUpdate: Date.now(),
    rewardClaims: {}
  }
};

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load saved state on mount
  useEffect(() => {
    try {
      const savedProgress = JSON.parse(localStorage.getItem(PROGRESS_STORAGE_KEY) || 'null');
      const savedProfile = JSON.parse(localStorage.getItem(PROFILE_STORAGE_KEY) || 'null');
      const personalFinanceState = JSON.parse(localStorage.getItem(PERSONAL_FINANCE_STORAGE_KEY) || 'null');
      let migratedProfile = savedProfile;

      if (personalFinanceState?.coins > 0 && !personalFinanceState?.coinsMigrated) {
        const baseProfile = migratedProfile && typeof migratedProfile === 'object' ? migratedProfile : initialState.profile;
        migratedProfile = {
          ...baseProfile,
          tokens: Number(baseProfile.tokens || 0) + Number(personalFinanceState.coins || 0)
        };
        localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(migratedProfile));
        localStorage.setItem(PERSONAL_FINANCE_STORAGE_KEY, JSON.stringify({
          ...personalFinanceState,
          coinsMigrated: true
        }));
      }

      if (savedProgress || migratedProfile) {
        dispatch({ type: ACTIONS.LOAD_SAVED_STATE, payload: { savedProgress, savedProfile: migratedProfile, subjectCourseCatalog } });
      }
    } catch (_) {}
  }, []);

  // Persist progress to localStorage whenever relevant state changes
  useEffect(() => {
    try {
      const payload = {
        activeSubject: state.activeSubject,
        selectedCourse: state.selectedCourse,
        courseProgress: {},
        subjects: {}
      };
      Object.keys(state.courseProgressState).forEach(subject => {
        payload.courseProgress[subject] = {};
        Object.keys(state.courseProgressState[subject]).forEach(courseId => {
          payload.courseProgress[subject][courseId] = {
            nodes: state.courseProgressState[subject][courseId].nodes.map(node => ({
              state: node.state,
              icon: node.icon,
              sub: node.sub,
              topicsDone: node.topicsDone
            }))
          };
        });
      });
      Object.keys(state.subjectData).forEach(subject => {
        payload.subjects[subject] = state.subjectData[subject].nodes.map(node => ({
          state: node.state,
          icon: node.icon,
          sub: node.sub,
          topicsDone: node.topicsDone
        }));
      });
      localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(payload));
    } catch (_) {}
  }, [state.activeSubject, state.selectedCourse, state.courseProgressState, state.subjectData]);

  // Persist profile to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(state.profile));
    } catch (_) {}
  }, [state.profile]);

  // Heart regen ticker - fires every 30s to apply natural regeneration
  useEffect(() => {
    const id = setInterval(() => {
      dispatch({ type: ACTIONS.UPDATE_PROFILE, payload: {} });
    }, 30 * 1000);
    return () => clearInterval(id);
  }, []);

  const setActiveSubject = useCallback((subject) => {
    dispatch({ type: ACTIONS.SET_ACTIVE_SUBJECT, payload: subject });
  }, []);

  const selectCourse = useCallback((subject, courseId) => {
    dispatch({ type: ACTIONS.SELECT_COURSE, payload: { subject, courseId } });
  }, []);

  const completeNode = useCallback((subject, nodeIndex, xpEarned) => {
    dispatch({ type: ACTIONS.COMPLETE_NODE, payload: { subject, nodeIndex, xpEarned } });
  }, []);

  const openLessonPanel = useCallback((node) => {
    dispatch({ type: ACTIONS.OPEN_LESSON_PANEL, payload: node });
  }, []);

  const closeLessonPanel = useCallback(() => {
    dispatch({ type: ACTIONS.CLOSE_LESSON_PANEL });
  }, []);

  const toggleDropdown = useCallback((forceOpen) => {
    dispatch({ type: ACTIONS.TOGGLE_DROPDOWN, payload: forceOpen });
  }, []);

  const value = {
    state,
    dispatch,
    setActiveSubject,
    selectCourse,
    completeNode,
    openLessonPanel,
    closeLessonPanel,
    toggleDropdown,
    subjectCourseCatalog
  };

  return (
    <AppContext.Provider value={value}>
      {children}
      <OutOfHeartsOverlay />
    </AppContext.Provider>
  );
}
