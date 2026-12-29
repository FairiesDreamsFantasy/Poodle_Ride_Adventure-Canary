// Extended Operating System Detection Architecture & Universal Matrix
// Protected under 2000% Ultra-Broad Protections

import { APMOSProfile } from '../General';
import { MSDOS, createMSDOSVirtualState } from './MSDOS';
import { probeLinux } from '../Open-Source_OS/Linux';

export * from './MSDOS';

export const probeOperatingSystem = (): APMOSProfile => {
  if (typeof navigator === 'undefined') {
    return {
      osFamily: 'Linux',
      kernelHint: 'Linux 6.x Universal Server Container',
      isOpenSource: true,
      isLegacy16BitEmulated: false,
      userAgentString: 'NodeJS/CloudRun Server Runtime',
    };
  }

  const ua = (navigator.userAgent || '').toLowerCase();
  const platform = ((navigator as unknown as { platform?: string }).platform || '').toLowerCase();

  let osFamily: APMOSProfile['osFamily'] = 'Unknown_Universal';
  let kernelHint = 'Universal Kernel Layer';
  let isOpenSource = false;
  let isLegacy16BitEmulated = false;

  if (ua.includes('windows') || platform.includes('win')) {
    osFamily = 'Windows';
    kernelHint = 'Windows NT Universal Core';
    isOpenSource = false;
  } else if (ua.includes('macintosh') || ua.includes('mac os') || platform.includes('mac')) {
    osFamily = 'macOS';
    kernelHint = 'Darwin / XNU Kernel';
    isOpenSource = false;
  } else if (ua.includes('iphone') || ua.includes('ipad') || ua.includes('ipod')) {
    osFamily = 'iOS';
    kernelHint = 'Darwin / iOS Embedded Core';
    isOpenSource = false;
  } else if (ua.includes('android')) {
    osFamily = 'Android';
    kernelHint = 'Android Linux Core';
    isOpenSource = true;
  } else if (ua.includes('linux') || platform.includes('linux')) {
    osFamily = 'Linux';
    kernelHint = 'Linux Monolithic Kernel';
    isOpenSource = true;
  } else if (ua.includes('bsd')) {
    osFamily = 'BSD';
    kernelHint = 'FreeBSD/OpenBSD Kernel';
    isOpenSource = true;
  }

  return {
    osFamily,
    kernelHint,
    isOpenSource,
    isLegacy16BitEmulated,
    userAgentString: navigator.userAgent || 'Universal_User_Agent',
  };
};

export const OS = {
  probe: probeOperatingSystem,
  MSDOS,
};

export default OS;
