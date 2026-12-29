import type { MDXContent } from 'mdx/types';
import RobotSafetyGuard from './posts/robot-safety-guard/content.mdx';
import RoboticsSoftwareFocus2027 from './posts/robotics-software-focus-2027/content.mdx';
import TestRobotAi from './posts/test-robot-ai/content.mdx';

/** The written body of each post, keyed by slug. */
export const postContent: Record<string, MDXContent> = {
  'robot-safety-guard': RobotSafetyGuard,
  'robotics-software-focus-2027': RoboticsSoftwareFocus2027,
  'test-robot-ai': TestRobotAi,
};
