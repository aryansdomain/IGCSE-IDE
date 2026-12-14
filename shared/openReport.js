import { formatJSError } from './catchError.js';
import { isLightMode }   from './modeCtrl.js';

export const REPORT_KEY = 'igcse_ide_report';

// open issue report page
function wireIssueButton() {
    const el = document.getElementById('issueReportBtn');
    if (!el) return;

    el.addEventListener('click', (e) => {
        e.preventDefault();

        // make report page URL and fill data
        const reportPath = '../report/';
        const url = new URL(reportPath, location.origin);

        // page content
        const chart = window.__reportChart?.() || '';

        try {
            sessionStorage.setItem(REPORT_KEY, JSON.stringify({
                code: window.editor?.getValue?.() || '',
                chart: chart.slice(0, 4000),
                jsError: formatJSError(window.__lastError),
                ideError: window.__lastIDEError || 'None'
            }));
        } catch {}

        url.searchParams.set('mode', isLightMode() ? 'light' : 'dark');
        url.searchParams.set('page', chart ? 'flowcharts' : 'code');

        // open report page
        window.open(url.toString(), '_blank');
    });
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wireIssueButton);
else wireIssueButton();
