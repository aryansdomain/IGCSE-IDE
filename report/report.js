const { initModeCtrl } = await import('../shared/modeCtrl.js');
const { REPORT_KEY }   = await import('../shared/openReport.js');

// API vars
const GH_OWNER   = 'aryansdomain';
const GH_REPO    = 'IGCSE-Pseudocode-IDE';
const WORKER_URL = 'https://api.igcse-ide.com';

(function init() {

    // ------------------------ Init ------------------------

    const $ = (id) => document.getElementById(id);

    // query string parameter
    function qs(key) {
        const v = new URL(location.href).searchParams.get(key);
        return v || '';
    }

    // get code, chart, errors from previous page
    let context = {};
    try { context = JSON.parse(sessionStorage.getItem(REPORT_KEY)) || {}; } catch {}

    const errorDialog = $('errorDialog');
    const title       = $('br-title');
    const body        = $('br-body');
    const contact     = $('br-contact');

    // ------------------------ Utilities ------------------------

    // show an error in the error dialog
    function showError(message, duration = 3000) {
        errorDialog.textContent = message;
        void errorDialog.offsetHeight;
        errorDialog.classList.add('visible');

        // hide after duration
        setTimeout(() => {
            errorDialog.classList.remove('visible');
            setTimeout(() => { errorDialog.textContent = ''; }, 300);
        }, duration);
    }

    // add contact information to the body
    function bodyPlusContact() {
        const c = contact.value.replace(/\s+/g, ' ').trim();
        return c ? `**Contact:** ${c}\n\n${body.value}` : body.value;
    }

    // set button state
    function setButtonState({ reset, submitBtnText = 'Submit (details will be public)',
                              gHBtnText = '<i class=\'fa-solid fa-arrow-up-right-from-square\'></i> Open in GitHub (requires account)' }) {
        submitBtn.disabled = !reset;
        openGHBtn.disabled = !reset;

        if (reset) {
            submitBtn.textContent = 'Submit (details will be public)';
            openGHBtn.innerHTML = '<i class=\'fa-solid fa-arrow-up-right-from-square\'></i> Open in GitHub (requires account)';
        } else {
            submitBtn.textContent = submitBtnText;
            openGHBtn.innerHTML = gHBtnText;
        }
    }

    // ------------------------ Init ------------------------

    // init mode control
    initModeCtrl({
        themeCtrl: null,
        modeBtn: $('mode'),
        defaultMode: qs('mode') || 'dark',
        page: 'report'
    });

    // flowchart or code?
    const chart = window.opener?.__reportChart?.() || context.chart;
    const content = chart
        ? '**Flowchart:**\n\n```json\n' + chart + '\n```'
        : '**IDE Code:**\n\n```\n' + (window.opener?.editor?.getValue?.() || context.code || '') + '\n```';

    // generate template
    body.value =
        '**Type (UI issue, runtime error, formatting bug, etc.):** \n\n' +
        '**Steps to reproduce:**\n' +
        '1. \n' +
        '2. \n' +
        '3. \n\n' +
        '**Expected result:**\n\n\n\n' +
        '**Actual result:**\n\n\n\n' +
        '**Additional information:**\n\n\n\n' +
        '**------------------------ PREFILLED INFORMATION ------------------------**\n\n' +
        `**UA:** ${navigator.userAgent}\n\n` +
        `**Page:** ${qs('page') || (chart ? 'flowcharts' : 'code')}\n\n\n` +
        '**Last JavaScript Error:**\n\n' +
        (context.jsError  || 'None') + '\n\n' +
        '**Last IDE Error:**\n\n' +
        (context.ideError || 'None') + '\n\n\n' +
        content;

    // ------------------------ Buttons ------------------------

    const closeBtn =  $('closeBtn');
    const openGHBtn = $('openGithub');
    const submitBtn = $('submit');

    closeBtn.onclick = () => window.close();

    // open in github
    openGHBtn.onclick = async () => {
        setButtonState({ reset: false, gHBtnText: 'Opening...' });

        try {
            const gh = new URL(`https://github.com/${GH_OWNER}/${GH_REPO}/issues/new`);
            gh.searchParams.set('title', title.value);
            gh.searchParams.set('labels', 'issue');
            gh.searchParams.set('body', bodyPlusContact());

            // open the page
            const opened = window.open(gh.toString(), '_blank', 'noopener');
            if (!opened) {
                showError('Popup blocked. Please allow popups for this site.');
                setButtonState({ reset: true });
                return;
            }
        } catch (e) {
            showError(`Error: ${e.message}`);
        }

        // reset
        setButtonState({ reset: true });
    };

    // submit through the worker
    submitBtn.onclick = async () => {
        setButtonState({ reset: false, submitBtnText: 'Submitting...' });

        try {
            // make sure title, body are present
            if (!title.value.trim() || !body.value.trim()) {
                showError('Submit failed: title and body required');
                setButtonState({ reset: true });
                return;
            }

            // talk to api to post to GitHub
            const res = await fetch(WORKER_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    title: title.value,
                    body: bodyPlusContact()
                })
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.error || 'Worker error');
            window.close(); // close report page
        } catch (e) {
            showError(`Submit failed: ${e.message}.`);
        }

        // reset
        setButtonState({ reset: true });
    };
})();
