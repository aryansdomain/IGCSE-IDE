export default {
    async fetch(request, env) {

        // read request and headers
        const ct = request.headers.get('Content-Type') || '';

        const origin = request.headers.get('Origin') || '';
        const allowed = String(env.ALLOWED_ORIGINS).split(',').map(s => s.trim()).filter(Boolean);
        const isLocalDevOrigin = /^https?:\/\/(?:localhost|127\.0\.0\.1)(?::\d+)?$/.test(origin);
        const allow = (origin && (allowed.includes(origin) || isLocalDevOrigin)) ? origin : (allowed[0] || '*');

        // which origin is allowed to interact with worker.js?
        const cors = {
            'Access-Control-Allow-Origin': allow,
            'Access-Control-Allow-Methods': 'POST, OPTIONS, GET',
            'Access-Control-Allow-Headers': 'Content-Type',
            'Vary': 'Origin'
        };

        // ------------------------ Methods of Request ------------------------

        // other GET requests return OK
        if (request.method === 'GET')     return new Response('OK', { status: 200, headers: cors });

        // OPTIONS returns empty 204 (browsers call this on startup)
        if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });

        // disallow any other request
        if (request.method !== 'POST')    return new Response('method not allowed', { status: 405, headers: cors });

        // rate limit per IP
        if (env.ISSUE_LIMITER) {
            const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
            const { success } = await env.ISSUE_LIMITER.limit({ key: ip });
            if (!success) {
                return new Response(JSON.stringify({ error: 'too many reports, try again later' }), {
                    status: 429, headers: { ...cors, 'Content-Type': 'application/json' }
                });
            }
        }

        // create GitHub Issue, POST to GitHub
        try {
            let issue = null;

             // is JSON
            if (ct.includes('application/json') || ct.includes('+json') || ct === '') {
                const target = ct === '' ? request.clone() : request;
                try {
                    issue = await target.json();
                } catch {
                    return new Response(JSON.stringify({ error: 'invalid JSON body' }), {
                        status: 400, headers: { ...cors, 'Content-Type': 'application/json' }
                    });
                }

            // is formData
            } else if (ct.includes('application/x-www-form-urlencoded')) {
                const form = await request.formData();
                issue = {
                    title: form.get('title'),
                    body: form.get('body')
                };
            } else { // unsupported
                return new Response(JSON.stringify({ error: 'unsupported content type', contentType: ct || 'unknown' }), {
                    status: 415, headers: { ...cors, 'Content-Type': 'application/json' }
                });
            }

            // get components of issue
            const { title, body } = issue || {};

            if (typeof title !== 'string' || typeof body !== 'string' || !title.trim() || !body.trim()) {
                return new Response(JSON.stringify({ error: 'title and body required' }), {
                    status: 400, headers: { ...cors, 'Content-Type': 'application/json' }
                });
            }

            // same limits as GitHub
            if (title.length > 256 || body.length > 65536) {
                return new Response(JSON.stringify({ error: 'title or body too long' }), {
                    status: 413, headers: { ...cors, 'Content-Type': 'application/json' }
                });
            }

            // create the GitHub Issue
            const ghEndpoint = `https://api.github.com/repos/${env.GITHUB_OWNER}/${env.GITHUB_REPO}/issues`;
            const gh = await fetch(ghEndpoint, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${env.GITHUB_TOKEN}`, // in wrangler secrets
                    'Accept': 'application/vnd.github+json',
                    'User-Agent': 'cloudflare-worker',
                    'X-GitHub-Api-Version': '2022-11-28',
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ title, body, labels: ['issue'] })
            });

            // read response
            const raw = await gh.text();
            let data = null;
            try { data = raw ? JSON.parse(raw) : null; } catch {}

            if (!gh.ok) {
                return new Response(JSON.stringify({
                    error: (data && data.message) || 'github error',
                    status: gh.status,
                    statusText: gh.statusText,
                    body: data ?? raw,
                    endpoint: ghEndpoint
                }), { status: gh.status, headers: { ...cors, 'Content-Type': 'application/json' } });
            }

            return new Response(JSON.stringify({ html_url: data?.html_url, number: data?.number }), {
                status: 201, headers: { ...cors, 'Content-Type': 'application/json' }
            });
        } catch (e) {
            return new Response(JSON.stringify({ error: 'server error', details: String(e) }), {
                status: 500, headers: { ...cors, 'Content-Type': 'application/json' }
            });
        }
    }
};
