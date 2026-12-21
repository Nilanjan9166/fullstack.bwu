import { useState } from 'react';
import { FitBuddyLogo } from './FitBuddyLogo';

export function Footer() {
  const [downloadNote, setDownloadNote] = useState('');

  const handleDownload = async (event, url, filename) => {
    event.preventDefault();
    setDownloadNote(`Preparing ${filename}...`);
    try {
      const response = await fetch(url, { credentials: 'include' });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.setTimeout(() => URL.revokeObjectURL(blobUrl), 2500);
      setDownloadNote(
        `Started download for ${filename}. If blocked inside the preview frame, open the app in a new tab first.`
      );
    } catch {
      setDownloadNote('');
      window.location.href = url;
    }
  };

  return (
    <footer className="border-t border-[#E0E3E6] bg-white">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-12 flex flex-col gap-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <FitBuddyLogo variant="dark" size="sm" />
            <p className="mt-2.5 text-sm text-[#525A62]">
              Partner strength, conditioning, and mobility studio.
            </p>
          </div>

          <nav
            className="flex flex-wrap items-center gap-6 text-sm font-medium text-[#525A62]"
            aria-label="Footer"
          >
            <a href="#programs" className="hover:text-[#111315] transition-colors">
              Programs
            </a>
            <a href="#builder" className="hover:text-[#111315] transition-colors">
              Workout Builder
            </a>
            <a href="#schedule" className="hover:text-[#111315] transition-colors">
              Schedule
            </a>
            <a href="#calculator" className="hover:text-[#111315] transition-colors">
              Macro Calculator
            </a>
            <a href="#trial" className="hover:text-[#111315] transition-colors">
              Free Trial
            </a>
            <a
              href="/Fit_Buddy_Project_Report.html"
              className="hover:text-[#111315] transition-colors"
            >
              Project Report
            </a>
            <a
              href="/Fit_Buddy_Project_Report.pdf?download=1"
              download="Fit_Buddy_Project_Report.pdf"
              onClick={(e) =>
                handleDownload(
                  e,
                  '/Fit_Buddy_Project_Report.pdf?download=1',
                  'Fit_Buddy_Project_Report.pdf'
                )
              }
              className="hover:text-[#111315] transition-colors"
            >
              Download Report PDF
            </a>
            <a
              href="/Fit_Buddy_Project.zip"
              download="Fit_Buddy_Project.zip"
              onClick={(e) =>
                handleDownload(e, '/Fit_Buddy_Project.zip', 'Fit_Buddy_Project.zip')
              }
              className="hover:text-[#111315] transition-colors"
            >
              Download Project ZIP
            </a>
          </nav>

          <p className="text-xs text-[#525A62]">
            © {new Date().getFullYear()} Fit Buddy. All rights reserved.
          </p>
        </div>

        {downloadNote ? (
          <p className="text-xs text-[#525A62] border-t border-[#ECEEF0] pt-4" role="status">
            {downloadNote}
          </p>
        ) : null}
      </div>
    </footer>
  );
}
