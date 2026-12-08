# Panel de simulación

`/laboratorio.html` en `nequi-ys45.onrender.com` abre el panel de Nequi del backend de simulación alojado en `tradelab-bot-vcnw.onrender.com/integration-lab/panel?app=nequi`. El servicio de TradeLab debe autorizar el origen de Nequi en `LAB_FRAME_ORIGINS`.

Consulta `de/integration-lab/README.md` para la configuración HTTPS y las pruebas locales. Los eventos se reconocen automáticamente al llegar al panel y quedan registrados en la base del laboratorio.

Para conectar los sitios desde sus menús, abre **Tu info → Estado de conexión de pruebas** y pulsa **Generar código**. Pega el código `CON-…` en **Datos personales → Vincular Nequi de prueba** en TradeLab antes de que caduque. El estado se actualiza en ambos sitios. Esta conexión usa la sesión y la base de datos de TradeLab.

Si el backend de TradeLab tiene Web Push configurado, selecciona **Abrir el panel para activar avisos** y concede permiso en la pestaña nueva. El aviso identifica el evento como simulación y abre su detalle.

Los retiros simulados enviados desde TradeLab aparecen en **Actividad de prueba**. Puedes acceder desde la pestaña **Movimientos** o desde el estado de conexión de **Tu info**. El sitio muestra el importe solicitado y el neto tras el 15 % cuando se cumplen cuatro minutos desde el registro en TradeLab.
