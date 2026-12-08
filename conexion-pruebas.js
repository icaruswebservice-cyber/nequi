const endpoint = 'https://tradelab-bot-vcnw.onrender.com/integration-lab/api/link/';
const get = id => document.getElementById('lab-link-' + id);
const dialog = get('dialog');
const access = get('access');
const key = get('key');
const status = get('status');
const summary = get('summary');
const generated = get('issued');
const generate = get('generate');
const remove = get('remove');
const storageKey = 'simulation-nequi-settings-access';
let accessCode = '';
let busy = false;

try { accessCode = sessionStorage.getItem(storageKey) || ''; } catch {}

async function request(path, method) {
    const response = await fetch(endpoint + path, {
        method, credentials: 'omit', redirect: 'error', cache: 'no-store',
        headers: { Authorization: 'Bearer ' + accessCode, 'X-Lab-Role': 'nequi' },
        signal: AbortSignal.timeout(8000),
    });
    const result = await response.json();
    if (!response.ok) throw Object.assign(new Error(result.error), { status: response.status });
    return result;
}

function showConnection(linked) {
    const description = linked ? 'Conectado con Deriv (simulación)' : 'No conectado con Deriv';
    status.textContent = summary.textContent = description;
    access.hidden = true;
    generate.hidden = linked;
    remove.hidden = !linked;
    if (linked) generated.textContent = '';
}

async function run(action) {
    if (busy || !accessCode) return;
    busy = true;
    generate.disabled = remove.disabled = true;
    try {
        await action();
    } catch (error) {
        if (error.status === 401) {
            accessCode = '';
            try { sessionStorage.removeItem(storageKey); } catch {}
            access.hidden = false;
            generate.hidden = remove.hidden = true;
        }
        status.textContent = error.status ? error.message : 'El laboratorio de pruebas no está disponible.';
        summary.textContent = 'Estado de prueba sin confirmar';
    } finally {
        busy = false;
        generate.disabled = remove.disabled = false;
    }
}

function refresh() {
    return run(async () => showConnection((await request('status', 'GET')).linked));
}

get('option').addEventListener('click', () => {
    dialog.showModal();
    refresh();
});
access.addEventListener('submit', async event => {
    event.preventDefault();
    if (busy) return;
    accessCode = key.value.trim();
    key.value = '';
    await refresh();
    if (access.hidden && accessCode) {
        try { sessionStorage.setItem(storageKey, accessCode); } catch {}
    }
});
generate.addEventListener('click', () => run(async () => {
    const result = await request('code', 'POST');
    generated.textContent = result.code + ' · Válido durante cinco minutos.';
}));
remove.addEventListener('click', () => run(async () => {
    showConnection((await request('remove', 'POST')).linked);
    generated.textContent = '';
}));

document.getElementById('profile').addEventListener('click', refresh);
setInterval(() => {
    if (!document.hidden && document.getElementById('pg-info').classList.contains('show')) refresh();
}, 5000);
