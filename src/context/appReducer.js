import { UI_ICONS, MAX_HEARTS, HEART_REGEN_MS, PROGRESS_STORAGE_KEY, PROFILE_STORAGE_KEY } from '../data/constants.js';

export const ACTIONS = {
  SET_ACTIVE_SUBJECT: 'SET_ACTIVE_SUBJECT',
  SELECT_COURSE: 'SELECT_COURSE',
  COMPLETE_NODE: 'COMPLETE_NODE',
  AWARD_XP: 'AWARD_XP',
  OPEN_LESSON_PANEL: 'OPEN_LESSON_PANEL',
  CLOSE_LESSON_PANEL: 'CLOSE_LESSON_PANEL',
  TOGGLE_DROPDOWN: 'TOGGLE_DROPDOWN',
  LOAD_SAVED_STATE: 'LOAD_SAVED_STATE',
  UPDATE_PROFILE: 'UPDATE_PROFILE',
  ADJUST_TOKENS: 'ADJUST_TOKENS',
  ADJUST_HEARTS: 'ADJUST_HEARTS',
  SYNC_EXTERNAL_COURSE: 'SYNC_EXTERNAL_COURSE',
  CLAIM_SEQUENTIAL_REWARD: 'CLAIM_SEQUENTIAL_REWARD',
};

export function getLevelFromXp(xp) {
  return Math.max(1, Math.floor(xp / 250) + 1);
}

function parseFiniteNumber(value, fallback) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

export function normalizeProfile(rawState) {
  const base = {
    xp: 0, tokens: 0, gems: 0, streak: 0,
    hearts: MAX_HEARTS, maxHearts: MAX_HEARTS,
    lastHeartUpdate: Date.now(), rewardClaims: {}
  };
  const state = rawState && typeof rawState === 'object' ? { ...base, ...rawState } : { ...base };

  state.xp = Math.max(0, Math.round(parseFiniteNumber(state.xp, 0)));
  state.gems = Math.max(0, Math.round(parseFiniteNumber(state.gems, 0)));
  state.tokens = Math.max(0, Math.round(parseFiniteNumber(state.tokens, state.gems)));
  state.streak = Math.max(0, Math.round(parseFiniteNumber(state.streak, 0)));
  state.maxHearts = Math.max(1, Math.round(parseFiniteNumber(state.maxHearts, MAX_HEARTS)));
  state.hearts = Math.max(0, Math.min(state.maxHearts, Math.round(parseFiniteNumber(state.hearts, state.maxHearts))));
  state.lastHeartUpdate = parseFiniteNumber(state.lastHeartUpdate, Date.now());
  state.rewardClaims = state.rewardClaims && typeof state.rewardClaims === 'object' ? state.rewardClaims : {};

  const now = Date.now();
  if (state.hearts >= state.maxHearts) {
    state.hearts = state.maxHearts;
    state.lastHeartUpdate = now;
    return state;
  }
  const elapsed = Math.max(0, now - state.lastHeartUpdate);
  const recovered = Math.floor(elapsed / HEART_REGEN_MS);
  if (recovered > 0) {
    state.hearts = Math.min(state.maxHearts, state.hearts + recovered);
    state.lastHeartUpdate = state.hearts >= state.maxHearts
      ? now
      : state.lastHeartUpdate + recovered * HEART_REGEN_MS;
  }
  return state;
}

export function cloneNodes(nodes) {
  return nodes.map(node => ({
    ...node,
    externalLesson: node.externalLesson ? { ...node.externalLesson } : undefined,
    topics: Array.isArray(node.topics) ? [...node.topics] : [],
    topicsDone: Array.isArray(node.topicsDone) ? [...node.topicsDone] : [],
    quiz: Array.isArray(node.quiz)
      ? node.quiz.map(item => ({ ...item, options: Array.isArray(item.options) ? [...item.options] : [] }))
      : []
  }));
}

function normalizeDashboardIcon(icon, subject) {
  if (!icon || typeof icon !== 'string') return UI_ICONS[subject] || '';
  const trimmed = icon.trim();
  if (trimmed === UI_ICONS.check || trimmed === UI_ICONS.lock || trimmed === UI_ICONS[subject]) return trimmed;
  if (trimmed.includes('🔒')) return UI_ICONS.lock;
  if (trimmed.includes('✓')) return UI_ICONS.check;
  return trimmed;
}

function unlockAllContent(subjectData, courseProgressState) {
  const newSubjectData = { ...subjectData };
  const newCps = { ...courseProgressState };

  Object.keys(newCps).forEach(subject => {
    newCps[subject] = { ...newCps[subject] };
    Object.keys(newCps[subject]).forEach(courseId => {
      const course = { ...newCps[subject][courseId] };
      course.nodes = course.nodes.map((node, i) => {
        if (node.state === 'done') return node;
        return {
          ...node,
          state: 'current',
          icon: node.icon === UI_ICONS.lock ? UI_ICONS[subject] || node.icon : node.icon,
          sub: node.sub === 'Locked' ? (i === 0 ? 'Start Here' : 'Available') : node.sub
        };
      });
      newCps[subject][courseId] = course;
    });
  });

  Object.keys(newSubjectData).forEach(subject => {
    const sd = { ...newSubjectData[subject] };
    sd.nodes = sd.nodes.map((node, i) => {
      if (node.state === 'done') return node;
      return {
        ...node,
        state: 'current',
        icon: node.icon === UI_ICONS.lock ? UI_ICONS[subject] || node.icon : node.icon,
        sub: node.sub === 'Locked' ? (i === 0 ? 'Start Here' : 'Available') : node.sub
      };
    });
    sd.completed = sd.nodes.filter(n => n.state === 'done').length;
    newSubjectData[subject] = sd;
  });

  return { subjectData: newSubjectData, courseProgressState: newCps };
}

function applySelectedCourseToSubject(subject, selectedCourse, courseProgressState, subjectData) {
  const courseId = selectedCourse[subject];
  const course = courseProgressState[subject]?.[courseId];
  if (!course) return subjectData;
  const newSubjectData = { ...subjectData };
  const sd = { ...newSubjectData[subject] };
  sd.nodes = course.nodes;
  sd.completed = sd.nodes.filter(n => n.state === 'done').length;
  newSubjectData[subject] = sd;
  return newSubjectData;
}

function deriveTokenReward(node) {
  if (Number.isFinite(node?.tokenReward)) return Math.max(0, Math.round(node.tokenReward));
  if (node?.externalLesson && Number.isFinite(node.externalLesson.tokenReward)) {
    return Math.max(0, Math.round(node.externalLesson.tokenReward));
  }
  const xp = parseFiniteNumber(node?.xp, 0);
  return xp > 0 ? Math.max(1, Math.round(xp / 25)) : 0;
}

export function appReducer(state, action) {
  switch (action.type) {

    case ACTIONS.LOAD_SAVED_STATE: {
      const { savedProgress, savedProfile, subjectCourseCatalog } = action.payload;
      let newState = { ...state };

      // Load profile
      if (savedProfile) {
        newState.profile = normalizeProfile(savedProfile);
      }

      if (!savedProgress) return newState;

      // Active subject
      if (savedProgress.activeSubject && newState.subjectData[savedProgress.activeSubject]) {
        newState.activeSubject = savedProgress.activeSubject;
      }

      // Selected course
      if (savedProgress.selectedCourse) {
        const newSC = { ...newState.selectedCourse };
        Object.keys(newSC).forEach(subject => {
          const sc = savedProgress.selectedCourse[subject];
          if (typeof sc === 'string' && subjectCourseCatalog[subject]?.courses[sc]) {
            newSC[subject] = sc;
          }
        });
        newState.selectedCourse = newSC;
      }

      // Course progress
      if (savedProgress.courseProgress) {
        const newCps = JSON.parse(JSON.stringify(newState.courseProgressState));
        Object.keys(savedProgress.courseProgress).forEach(subject => {
          if (!newCps[subject]) return;
          Object.keys(savedProgress.courseProgress[subject]).forEach(courseId => {
            const savedCourse = savedProgress.courseProgress[subject][courseId];
            const liveCourse = newCps[subject][courseId];
            if (!savedCourse || !liveCourse || !Array.isArray(savedCourse.nodes) || savedCourse.nodes.length !== liveCourse.nodes.length) return;
            savedCourse.nodes.forEach((s, i) => {
              const node = liveCourse.nodes[i];
              if (s && ['done', 'current', 'locked'].includes(s.state)) node.state = s.state;
              if (s && typeof s.icon === 'string') node.icon = normalizeDashboardIcon(s.icon, subject);
              if (s && typeof s.sub === 'string') node.sub = s.sub.replace(/\s*·\s*\d+\s*min/gi, '').trim();
              if (s && Array.isArray(s.topicsDone) && s.topicsDone.length === node.topicsDone.length) {
                node.topicsDone = s.topicsDone.map(Boolean);
              }
            });
          });
        });
        newState.courseProgressState = newCps;
      }

      // Apply selected courses
      let newSubjectData = { ...newState.subjectData };
      ['math', 'physics', 'cs', 'finance'].forEach(subject => {
        newSubjectData = applySelectedCourseToSubject(subject, newState.selectedCourse, newState.courseProgressState, newSubjectData);
      });

      // Unlock all
      const unlocked = unlockAllContent(newSubjectData, newState.courseProgressState);
      newState.subjectData = unlocked.subjectData;
      newState.courseProgressState = unlocked.courseProgressState;

      // Re-apply after unlock
      ['math', 'physics', 'cs', 'finance'].forEach(subject => {
        newState.subjectData = applySelectedCourseToSubject(subject, newState.selectedCourse, newState.courseProgressState, newState.subjectData);
      });

      return newState;
    }

    case ACTIONS.SET_ACTIVE_SUBJECT: {
      return { ...state, activeSubject: action.payload, isDropdownOpen: false };
    }

    case ACTIONS.TOGGLE_DROPDOWN: {
      const forceOpen = action.payload;
      const newOpen = typeof forceOpen === 'boolean' ? forceOpen : !state.isDropdownOpen;
      return { ...state, isDropdownOpen: newOpen };
    }

    case ACTIONS.SELECT_COURSE: {
      const { subject, courseId } = action.payload;
      const newSelectedCourse = { ...state.selectedCourse, [subject]: courseId };
      let newSubjectData = applySelectedCourseToSubject(subject, newSelectedCourse, state.courseProgressState, state.subjectData);
      const unlocked = unlockAllContent(newSubjectData, state.courseProgressState);
      newSubjectData = applySelectedCourseToSubject(subject, newSelectedCourse, unlocked.courseProgressState, unlocked.subjectData);
      return {
        ...state,
        selectedCourse: newSelectedCourse,
        subjectData: newSubjectData,
        courseProgressState: unlocked.courseProgressState,
        activeSubject: subject,
        isDropdownOpen: false
      };
    }

    case ACTIONS.COMPLETE_NODE: {
      const { subject, nodeIndex, xpEarned } = action.payload;
      const newSubjectData = JSON.parse(JSON.stringify(state.subjectData));
      const nodes = newSubjectData[subject].nodes;
      const node = nodes[nodeIndex];
      if (!node || node.state === 'done') return state;

      node.state = 'done';
      node.icon = UI_ICONS.check;
      node.sub = 'Completed';
      node.topicsDone = node.topicsDone.map(() => true);

      if (nodeIndex < nodes.length - 1) {
        const next = nodes[nodeIndex + 1];
        if (next.state === 'locked') {
          next.state = 'current';
          next.sub = next.sub.replace('Locked', 'In Progress');
        }
      }
      newSubjectData[subject].completed = nodes.filter(n => n.state === 'done').length;

      // Also update courseProgressState
      const courseId = state.selectedCourse[subject];
      const newCps = JSON.parse(JSON.stringify(state.courseProgressState));
      if (newCps[subject]?.[courseId]) {
        const cn = newCps[subject][courseId].nodes[nodeIndex];
        if (cn) {
          cn.state = 'done';
          cn.icon = UI_ICONS.check;
          cn.sub = 'Completed';
          cn.topicsDone = cn.topicsDone.map(() => true);
          if (nodeIndex < newCps[subject][courseId].nodes.length - 1) {
            const next = newCps[subject][courseId].nodes[nodeIndex + 1];
            if (next.state === 'locked') {
              next.state = 'current';
              next.sub = 'In Progress';
            }
          }
        }
      }

      // Award XP
      const claimKey = [subject, courseId || 'default', node.name].join('::');
      const newProfile = { ...state.profile };
      if (!newProfile.rewardClaims[claimKey]) {
        const gemReward = deriveTokenReward(node);
        newProfile.rewardClaims = { ...newProfile.rewardClaims, [claimKey]: { xp: xpEarned, gems: gemReward, claimedAt: Date.now() } };
        newProfile.xp += xpEarned;
        newProfile.tokens += gemReward;
        newProfile.gems += gemReward;
      }

      return {
        ...state,
        subjectData: newSubjectData,
        courseProgressState: newCps,
        profile: newProfile
      };
    }

    case ACTIONS.AWARD_XP: {
      const xpEarned = Math.max(0, Math.round(parseFiniteNumber(action.payload?.xp, 0)));
      if (!xpEarned) return state;
      return {
        ...state,
        profile: normalizeProfile({ ...state.profile, xp: state.profile.xp + xpEarned })
      };
    }

    case ACTIONS.ADJUST_TOKENS: {
      const amount = Math.round(parseFiniteNumber(action.payload?.amount, 0));
      if (!amount) return state;
      return {
        ...state,
        profile: normalizeProfile({ ...state.profile, tokens: state.profile.tokens + amount })
      };
    }

    case ACTIONS.ADJUST_HEARTS: {
      const amount = Math.round(parseFiniteNumber(action.payload?.amount, 0));
      if (!amount) return state;
      const currentProfile = normalizeProfile(state.profile);
      const nextHearts = Math.max(0, Math.min(currentProfile.maxHearts, currentProfile.hearts + amount));
      return {
        ...state,
        profile: normalizeProfile({
          ...currentProfile,
          hearts: nextHearts,
          lastHeartUpdate: Date.now()
        })
      };
    }

    case ACTIONS.UPDATE_PROFILE: {
      return { ...state, profile: normalizeProfile({ ...state.profile, ...action.payload }) };
    }

    case ACTIONS.CLAIM_SEQUENTIAL_REWARD: {
      const { key, tokens: tkn, xp: xpAmt } = action.payload || {};
      if (!key || state.profile.rewardClaims[key]) return state;
      const newProfile = { ...state.profile };
      newProfile.rewardClaims = { ...newProfile.rewardClaims, [key]: { claimedAt: Date.now() } };
      if (tkn) newProfile.tokens = Math.max(0, newProfile.tokens + Math.round(tkn));
      if (xpAmt) newProfile.xp = Math.max(0, newProfile.xp + Math.round(xpAmt));
      return { ...state, profile: normalizeProfile(newProfile) };
    }

    case ACTIONS.OPEN_LESSON_PANEL: {
      return { ...state, activeLessonNode: action.payload };
    }

    case ACTIONS.CLOSE_LESSON_PANEL: {
      return { ...state, activeLessonNode: null };
    }

    default:
      return state;
  }
}
