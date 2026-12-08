# Panel de simulación

`/laboratorio.html` en `nequi-ys45.onrender.com` abre el panel de Nequi del backend de simulación alojado en `tradelab-bot-vcnw.onrender.com/integration-lab/panel?app=nequi`. El servicio de TradeLab debe autorizar el origen de Nequi en `LAB_FRAME_ORIGINS`.

Consulta `de/integration-lab/README.md` para la configuración HTTPS y las pruebas locales. Los eventos se reconocen automáticamente al llegar al panel y quedan registrados en la base del laboratorio.

En **Tu info → Estado de conexión de pruebas**, ingresa el código de acceso del laboratorio y genera un código `LAB-…`. Introdúcelo en **Datos personales → Vincular Nequi de prueba** en TradeLab. La opción de Tu info actualiza el estado de la conexión.

Si el backend de TradeLab tiene Web Push configurado, selecciona **Abrir el panel para activar avisos** y concede permiso en la pestaña nueva. El aviso identifica el evento como simulación y abre su detalle.
