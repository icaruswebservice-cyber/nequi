const endpoint = 'https://tradelab-bot-vcnw.onrender.com/api/connections/device/';
const get = id => document.getElementById('lab-link-' + id);
const page = get('page');
const profile = document.getElementById('pg-info');
const option = get('option');
const movements = document.getElementById('pg-mov');
const movementsOption = get('movements');
const back = get('back');
const status = get('status');
const summary = get('summary');
const issued = get('issued');
const generate = get('generate');
const copy = get('copy');
const remove = get('remove');
const activity = document.getElementById('test-withdrawal-activity');
const activityStatus = document.getElementById('test-withdrawal-status');
const activityHeading = document.getElementById('test-withdrawal-heading');
const records = document.getElementById('test-withdrawal-records');
const money = new Intl.NumberFormat('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const dateTime = new Intl.DateTimeFormat('es-CO', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'America/Bogota' });
let displayedReferences = null;
const storageKey = 'nequi-test-connection';
let connection;
let busy = false;
let returnPage = profile;
let returnButton = option;
let jumpToActivity = false;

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
        pending ? 'Pega el código en TradeLab. Vence en cinco minutos.' : 'No conectado con Deriv';
    status.textContent = summary.textContent = description;
    generate.hidden = Boolean(linked || pending);
    remove.hidden = !linked;
    activity.hidden = !linked;
    if (!linked) {
        records.replaceChildren();
        displayedReferences = null;
    }
    issued.textContent = pending ? connection.code : '';
    issued.hidden = copy.hidden = !pending;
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
        if (!connection?.code || Date.now() >= connection.expiresAt) issued.hidden = copy.hidden = true;
        status.textContent = error.status ? error.message : 'La conexión de prueba no está disponible.';
        summary.textContent = 'Estado de prueba sin confirmar';
    } finally {
        busy = generate.disabled = remove.disabled = false;
    }
}

async function refreshActivity() {
    try {
        const { records: items } = await request('activity', { deviceKey: connection.deviceKey });
        const references = items.map(item => item.reference).join(',');
        if (references === displayedReferences) return;
        const previous = displayedReferences;
        displayedReferences = references;
        activityStatus.textContent = items.length
            ? (previous === null ? '' : 'Actividad de prueba actualizada.')
            : 'Aún no hay retiros de prueba disponibles.';
        const usd = cents => 'USD ' + money.format(cents / 100);
        records.replaceChildren(...items.map(item => {
            const entry = document.createElement('li');
            const details = document.createElement('dl');
            const title = document.createElement('strong');
            title.textContent = 'Retiro de prueba';
            for (const [label, value] of [
                ['Importe solicitado', usd(item.grossCents)],
                ['Descuento (15 %)', usd(item.feeCents)],
                ['Importe neto', usd(item.netCents)],
                ['Solicitud', dateTime.format(new Date(item.requestedAt))],
                ['Disponible desde', dateTime.format(new Date(item.availableAt))],
                ['Referencia de prueba', item.reference],
            ]) {
                const term = document.createElement('dt');
                const description = document.createElement('dd');
                term.textContent = label;
                description.textContent = value;
                details.append(term, description);
            }
            entry.append(title, details);
            return entry;
        }));
    } catch {
        displayedReferences = null;
        activityStatus.textContent = 'No se pudo actualizar la actividad de prueba.';
    }
}

function refresh() {
    if (!connection?.deviceKey) return;
    return run(async () => {
        const { linked } = await request('status', { deviceKey: connection.deviceKey });
        if (linked && connection.code) save({ deviceKey: connection.deviceKey });
        else if (!linked && Date.now() >= (connection.expiresAt ?? 0)) save(null);
        showConnection(linked);
        if (linked && page.classList.contains('show')) {
            await refreshActivity();
            if (jumpToActivity && page.classList.contains('show')) {
                jumpToActivity = false;
                activityHeading.focus();
            }
        }
    });
}

function openConnection(from, trigger) {
    returnPage = from;
    returnButton = trigger;
    jumpToActivity = from === movements;
    from.classList.remove('show');
    page.classList.add('show');
    page.querySelector('.in').scrollTop = 0;
    back.focus();
    refresh();
}

option.addEventListener('click', () => openConnection(profile, option));
movementsOption.addEventListener('click', () => openConnection(movements, movementsOption));
back.addEventListener('click', () => {
    jumpToActivity = false;
    page.classList.remove('show');
    returnPage.classList.add('show');
    returnButton.focus();
});
generate.addEventListener('click', () => run(async () => {
    save(await request('code'));
    showConnection(false);
}));
async function copyCode() {
    if (!connection?.code || Date.now() >= connection.expiresAt) {
        showConnection(false);
        return;
    }
    try {
        await navigator.clipboard.writeText(connection.code);
        status.textContent = 'Código copiado. Pégalo en TradeLab.';
    } catch {
        const selection = window.getSelection();
        const range = document.createRange();
        range.selectNodeContents(issued);
        selection.removeAllRanges();
        selection.addRange(range);
        status.textContent = 'Código seleccionado. Usa la opción Copiar del dispositivo.';
    }
}
copy.addEventListener('click', copyCode);
issued.addEventListener('click', copyCode);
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
    if (!document.hidden && (profile.classList.contains('show') || page.classList.contains('show'))) refresh();
}, 4000);
