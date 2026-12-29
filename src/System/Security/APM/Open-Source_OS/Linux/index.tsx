// Linux Kernel Detection & Distribution Profiling
// Protected under 2000% Ultra-Broad Protections

export interface LinuxProfile {
  isLinux: boolean;
  distroHint: 'Ubuntu' | 'Debian' | 'Fedora' | 'Arch' | 'SteamOS' | 'Android_Linux' | 'Generic_Linux' | 'None';
  kernelVersionEstimate: string;
}

export const probeLinux = (): LinuxProfile => {
  if (typeof navigator === 'undefined') {
    return {
      isLinux: true,
      distroHint: 'Generic_Linux',
      kernelVersionEstimate: 'Linux 6.x Universal Server Container',
    };
  }

  const ua = (navigator.userAgent || '').toLowerCase();
  const platform = ((navigator as unknown as { platform?: string }).platform || '').toLowerCase();

  const isLinux = ua.includes('linux') || platform.includes('linux');

  let distroHint: LinuxProfile['distroHint'] = 'None';
  if (isLinux) {
    if (ua.includes('steamos') || ua.includes('valve')) distroHint = 'SteamOS';
    else if (ua.includes('ubuntu')) distroHint = 'Ubuntu';
    else if (ua.includes('debian')) distroHint = 'Debian';
    else if (ua.includes('fedora')) distroHint = 'Fedora';
    else if (ua.includes('arch')) distroHint = 'Arch';
    else if (ua.includes('android')) distroHint = 'Android_Linux';
    else distroHint = 'Generic_Linux';
  }

  return {
    isLinux,
    distroHint,
    kernelVersionEstimate: isLinux ? 'Linux Kernel 6.1+ Multi-Arch' : 'N/A',
  };
};

export const Linux = {
  probe: probeLinux,
};

export default Linux;
