import React from 'react';
import { CURRENT_GAME_VERSION } from '../../../Maintenance/Updates/Version_Check';

export const LandingPageVersion: React.FC = () => {
  return (
    <p className="text-stone-500 font-mono text-sm" id="landing-page-version">Version: {CURRENT_GAME_VERSION}</p>
  );
};
