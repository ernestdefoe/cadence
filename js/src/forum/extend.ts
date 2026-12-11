import Extend from 'flarum/common/extenders';
import { StreakMomentNotification, StreakWarningNotification } from './streak/notifications';

export default [
  // 🚨 Both pages are their own chunks: nothing in them loads on other pages.
  new Extend.Routes()
    .add('cadence.streaks', '/streaks', () => import('./streak/StreaksPage'))
    .add('user.streak', '/u/:username/streak', () => import('./streak/StreakUserPage')),

  new Extend.Notification().add('cadenceStreakMoment', StreakMomentNotification).add('cadenceStreakWarning', StreakWarningNotification),
];
