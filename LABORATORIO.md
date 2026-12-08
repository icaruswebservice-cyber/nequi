# Panel de simulación

`laboratorio.html` conecta el panel de Nequi con el backend de pruebas de `de/integration-lab`. El iframe apunta a la instancia local por defecto. Para otro entorno, cambia el origen de su `src` y registra el origen que sirve esta página en `LAB_FRAME_ORIGINS` del backend.

Consulta `de/integration-lab/README.md` para la instalación, la configuración HTTPS y las pruebas. Los eventos se reconocen automáticamente al llegar al panel y quedan registrados en la base del laboratorio.
