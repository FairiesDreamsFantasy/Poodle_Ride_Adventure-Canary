import React from 'react';

export function GeneralFooter() {
  return (
    <div id="general-footer-content" className="w-full text-center py-4 border-t border-white/10 text-xs text-white/50 font-mono">
      <p id="copyright-text">&copy; {new Date().getFullYear()} Poodle Ride Adventure. All rights reserved.</p>
    </div>
  );
}
