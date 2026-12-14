export function initRunCtrl({ traceRun, highlightNode, clearHighlight, showError = () => {}, onStateChange = () => {}, workerPath = '../code/runtime/runner.js' } = {}) {

    // ------------------------ Runtime State ------------------------

    let worker = null;
    let runId = 0;
    let isRunning  = false;

    function finishRun(localRunId) {
        if (localRunId !== runId) return; // stale run

        isRunning = false;
        onStateChange(false);
        traceRun.finishRun();

        try { worker && worker.terminate(); } catch {}
        worker = null;
    }

    // process execution results
    function attachWorkerHandlers(localRunId) {
        worker.onmessage = async (e) => {
            if (localRunId !== runId) return; // stale run
            const msg = e.data || {};

            switch (msg.type) {
                case 'variable':
                    if (!traceRun.setVar(msg.name, msg.value, msg.index)) finishRun(localRunId); // set a variable, if error finish the run
                    break;

                case 'iteration_start':
                    traceRun.startIterationNode();
                    break;

                case 'iteration':
                    if (!traceRun.endIterationNode()) finishRun(localRunId);
                    break;

                case 'output':
                    traceRun.setOutput(String(msg.text));
                    break;

                case 'input': {
                    const line = String(await traceRun.focusInput(msg.name, msg.index));
                    worker.postMessage({ type: 'input', line });
                    break;
                }

                case 'done':
                    finishRun(localRunId);
                    break;

                case 'error': {
                    const text = msg.formatted || msg.error || 'Error';

                    // highlight the node with the error, or report it on the card when the
                    // error belongs to no node (e.g. thrown while seeding the arrays)
                    if (msg.nodeId) highlightNode(msg.nodeId, text);
                    else            showError(text);

                    finishRun(localRunId);
                    break;
                }
            }
        };

        worker.onerror = (e) => {
            showError(`Worker error: ${e.message || 'unknown'}`);
            finishRun(localRunId);
        };
    }

    // ------------------------ Run/Stop ------------------------

    function run(graph, arraySpecs) {
        if (isRunning) return;
        clearHighlight();

        isRunning = true;
        const newRunId = ++runId;
        worker = new Worker(workerPath, { type: 'module' });
        attachWorkerHandlers(newRunId);
        worker.postMessage({ type: 'run', graph, arraySpecs, flowchart: true });
        onStateChange(true);
    }

    function stop() {
        if (!isRunning || !worker) return;
        try { worker.terminate(); } catch {}
        worker = null;
        finishRun(runId);
    }

    return { run, stop, isRunning: () => isRunning };
}
