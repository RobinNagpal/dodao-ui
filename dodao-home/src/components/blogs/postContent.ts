import type { MDXContent } from 'mdx/types';
import ReplayRobotFailures from './posts/replay-robot-failures/content.mdx';
import RobotSafetyGuard from './posts/robot-safety-guard/content.mdx';
import RoboticsSoftwareFocus2027 from './posts/robotics-software-focus-2027/content.mdx';

/** The written body of each post, keyed by slug. */
export const postContent: Record<string, MDXContent> = {
  'replay-robot-failures': ReplayRobotFailures,
  'robot-safety-guard': RobotSafetyGuard,
  'robotics-software-focus-2027': RoboticsSoftwareFocus2027,
};
