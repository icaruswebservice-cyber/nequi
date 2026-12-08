# Panel de simulación

`/laboratorio.html` en `nequi-ys45.onrender.com` abre el panel de Nequi del backend de simulación alojado en `tradelab-bot-vcnw.onrender.com/integration-lab/panel?app=nequi`. El servicio de TradeLab debe autorizar el origen de Nequi en `LAB_FRAME_ORIGINS`.

Consulta `de/integration-lab/README.md` para la configuración HTTPS y las pruebas locales. Los eventos se reconocen automáticamente al llegar al panel y quedan registrados en la base del laboratorio.

Para conectar los sitios desde sus menús, abre **Tu info → Estado de conexión de pruebas** y pulsa **Generar código**. Pega el código `CON-…` en **Datos personales → Vincular Nequi de prueba** en TradeLab antes de que caduque. El estado se actualiza en ambos sitios. Esta conexión usa la sesión y la base de datos de TradeLab.

Si el backend de TradeLab tiene Web Push configurado, selecciona **Abrir el panel para activar avisos** y concede permiso en la pestaña nueva. El aviso identifica el evento como simulación y abre su detalle.

Los retiros simulados enviados desde TradeLab aparecen en **Actividad de prueba**, dentro del estado de conexión. El sitio muestra la solicitud en estado **Pendiente**, con el neto después del 15 %, su estimación de prueba en pesos y una cuenta regresiva de cuatro minutos. Al terminar el contador, el registro pasa de **Pendientes** a **Movimientos de prueba** dentro de la misma pantalla. El detalle conserva la referencia de prueba y las horas en Bogotá.

Pulsa **Cargar retiros de prueba anteriores** para consultar el resto del historial de la vinculación activa. Los retiros nuevos aparecen automáticamente.
