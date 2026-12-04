# Nequi (demo PWA)

App web instalable (PWA). Un solo `index.html` + service worker (`sw.js`).

## Movimientos: "Hoy" y "Más Movimientos"

- Al crear un movimiento (enviar dinero o desde el gestor del perfil) se guarda su
  hora de creación en `createdAt`.
- Mientras no pasen **24 horas**, el movimiento se muestra en la pestaña **Hoy**.
- Al cumplir **24 horas sin eliminarlo**, pasa automáticamente a **Más Movimientos**.
  La app lo recomprueba cada minuto mientras está abierta, y también al abrirla.
- Si eliminas el movimiento, desaparece y nunca llega a "Más Movimientos".
- Editar un movimiento **no** reinicia el reloj: la antigüedad cuenta desde que se creó,
  no desde la fecha del comprobante (esa sí es editable).

## Actualización automática (sin reinstalar)

La app se actualiza sola cuando publicas una versión nueva:

1. `version.json` y el nombre de caché de `sw.js` llevan el SHA del commit.
2. La app consulta `version.json` cada minuto. Si cambió, pide la versión nueva.
3. El service worker nuevo se instala, toma el control y la app se recarga sola.
   El usuario ve el aviso "Nueva versión disponible, actualizando…".

No hay que desinstalar ni volver a instalar. Funciona en la app instalada en
**Windows** (Edge/Chrome), **Android** (PWA en pantalla de inicio) e **iOS/Safari**
(añadida a pantalla de inicio).

## Publicar con GitHub Pages (cada push actualiza la app)

1. Sube el proyecto a un repositorio de GitHub (rama `main`).
2. En GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Cada `git push` a `main` dispara `.github/workflows/deploy.yml`, que sella la versión
   y despliega. Las apps ya instaladas se actualizan en ~1 minuto.

```bash
git add .
git commit -m "Update"
git push
```

## Instalar en cada plataforma

- **Windows**: abre la URL en Edge o Chrome → icono **Instalar** en la barra de direcciones.
- **Android**: abre la URL en Chrome → menú → **Instalar app / Añadir a pantalla de inicio**.
- **iOS**: abre la URL en Safari → **Compartir** → **Añadir a pantalla de inicio**.

Todas reciben las actualizaciones automáticas descritas arriba.

## Sobre instaladores nativos (.exe / .apk / .ipa en Releases)

La ruta recomendada y gratuita para "Windows + Android + iOS con auto-actualización sin
reinstalar" es la PWA de arriba: una sola publicación cubre las tres plataformas y se
actualiza en cada push. Los binarios nativos son otra historia y tienen límites reales:

- **Android (.apk)**: se puede empaquetar la PWA (p. ej. con Bubblewrap/TWA) y subirla a
  GitHub Releases, pero un APK instalado fuera de Play Store **no se auto-actualiza** salvo
  que añadas un actualizador propio (descargar e instalar el APK nuevo). El contenido web
  del TWA sí se actualiza porque apunta a la misma PWA.
- **Windows (.exe)**: se puede envolver con Electron/Tauri y publicar en Releases con
  auto-update, pero es un pipeline aparte y más pesado que la PWA instalable.
- **iOS (.ipa)**: iOS **no permite** instalar ni auto-actualizar apps fuera de la App Store
  sin cuenta de Apple Developer y firma; no hay equivalente libre al APK. En iOS la vía
  realista es la PWA (Añadir a pantalla de inicio).

Si quieres, puedo montar después el empaquetado Android (TWA/APK) o el Electron/Tauri para
Windows como pipeline de Releases; dímelo y lo preparamos.
