import type { MDXContent } from 'mdx/types';
import OneRobotJob from './posts/one-robot-job/content.mdx';
import RobotForceControl from './posts/robot-force-control/content.mdx';
import RobotSafetyGuard from './posts/robot-safety-guard/content.mdx';
import RobotTrainingData from './posts/robot-training-data/content.mdx';
import RoboticsSoftwareFocus2027 from './posts/robotics-software-focus-2027/content.mdx';
import TestRobotAi from './posts/test-robot-ai/content.mdx';

/** The written body of each post, keyed by slug. */
export const postContent: Record<string, MDXContent> = {
  'one-robot-job': OneRobotJob,
  'robot-force-control': RobotForceControl,
  'robot-safety-guard': RobotSafetyGuard,
  'robot-training-data': RobotTrainingData,
  'robotics-software-focus-2027': RoboticsSoftwareFocus2027,
  'test-robot-ai': TestRobotAi,
};
