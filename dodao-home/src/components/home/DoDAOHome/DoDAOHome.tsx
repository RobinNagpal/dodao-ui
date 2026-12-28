import BlogSection from './components/BlogSection';
import DoDAOHomeHero from './components/DoDAOHomeHero';
import EarlierWork from './components/EarlierWork';
import EngagementSteps from './components/EngagementSteps';
import { Footer } from './components/Footer';
import HowWeHelp from './components/HowWeHelp';
import ModelOrCodeMap from './components/ModelOrCodeMap';
import RobotSafetySection from './components/RobotSafetySection';
import StartProject from './components/StartProject';
import UseCases from './components/UseCases';
import WhatWeBuild from './components/WhatWeBuild';

export default function DoDAOHome() {
  return (
    <div>
      {/* Robotics first: what we do, the work that proves it, how we help, and the model-vs-code call */}
      <DoDAOHomeHero />
      <UseCases />
      <HowWeHelp />
      <ModelOrCodeMap />

      {/* The ten technical areas (linking to /robotics/[area]) and how a project runs */}
      <WhatWeBuild />
      <EngagementSteps />

      {/* Second service line: getting an existing robot through safety and security checks (/robot-safety) */}
      <RobotSafetySection />

      {/* Earlier AI agent + DeFi work, linking out to each product page */}
      <EarlierWork />

      {/* Latest post, linking to /blogs */}
      <BlogSection />

      <StartProject />
      <Footer showSiteLinks />
    </div>
  );
}
