const endpoint = 'https://tradelab-bot-vcnw.onrender.com/api/connections/device/';
const get = id => document.getElementById('lab-link-' + id);
const dialog = get('dialog');
const status = get('status');
const summary = get('summary');
const issued = get('issued');
const generate = get('generate');
const copy = get('copy');
const remove = get('remove');
const storageKey = 'nequi-test-connection';
let connection;
let busy = false;

try { connection = JSON.parse(localStorage.getItem(storageKey)); } catch {}

function save(value) {
    connection = value;
    try {
        if (value) localStorage.setItem(storageKey, JSON.stringify(value));
        else localStorage.removeItem(storageKey);
    } catch {}
}

async function request(action, payload) {
    const response = await fetch(endpoint + action, {
        method: 'POST', credentials: 'omit', redirect: 'error', cache: 'no-store',
        headers: payload ? { 'Content-Type': 'application/json' } : {},
        body: payload ? JSON.stringify(payload) : undefined,
        signal: AbortSignal.timeout(8000),
    });
    const result = await response.json();
    if (!response.ok) throw Object.assign(new Error(result.error), { status: response.status });
    return result;
}

function showConnection(linked) {
    const pending = !linked && connection?.code && Date.now() < connection.expiresAt;
    const description = linked ? 'Conectado con Deriv · conexión de prueba' :
        pending ? 'Esperando que ingreses el código en TradeLab.' : 'No conectado con Deriv';
    status.textContent = summary.textContent = description;
    generate.hidden = Boolean(linked || pending);
    remove.hidden = !linked;
    issued.textContent = pending ? connection.code : '';
    copy.hidden = !pending;
}

async function run(action) {
    if (busy) return;
    busy = generate.disabled = remove.disabled = true;
    try {
        await action();
    } catch (error) {
        if (error.status === 401) {
            save(null);
            showConnection(false);
        }
        copy.hidden = true;
        status.textContent = error.status ? error.message : 'La conexión de prueba no está disponible.';
        summary.textContent = 'Estado de prueba sin confirmar';
    } finally {
        busy = generate.disabled = remove.disabled = false;
    }
}

function refresh() {
    if (!connection?.deviceKey) return;
    return run(async () => {
        const { linked } = await request('status', { deviceKey: connection.deviceKey });
        if (linked && connection.code) save({ deviceKey: connection.deviceKey });
        else if (!linked && Date.now() >= (connection.expiresAt ?? 0)) save(null);
        showConnection(linked);
    });
}

get('option').addEventListener('click', () => {
    dialog.showModal();
    refresh();
});
generate.addEventListener('click', () => run(async () => {
    save(await request('code'));
    showConnection(false);
}));
copy.addEventListener('click', async () => {
    try {
        await navigator.clipboard.writeText(connection.code);
        status.textContent = 'Código copiado. Pégalo en TradeLab.';
    } catch {
        status.textContent = 'Selecciona y copia el código que aparece abajo.';
    }
});
remove.addEventListener('click', () => run(async () => {
    await request('remove', { deviceKey: connection.deviceKey });
    save(null);
    showConnection(false);
}));

showConnection(false);
if (connection?.deviceKey && !connection.code) {
    generate.hidden = true;
    status.textContent = summary.textContent = 'Consultando la conexión de prueba…';
}
document.getElementById('profile').addEventListener('click', refresh);
setInterval(() => {
    if (!document.hidden && document.getElementById('pg-info').classList.contains('show')) refresh();
}, 4000);
