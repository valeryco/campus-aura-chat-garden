# Campus Aura – Asistente Virtual para la UNAL Sede Medellín

**Campus Aura** es una aplicación web de chat impulsada por inteligencia artificial, diseñada para orientar a los estudiantes de la **Universidad Nacional de Colombia – Sede Medellín** sobre trámites académicos, fechas institucionales y servicios universitarios.

* **Aplicación desplegada:** https://campus-aura-chat-garden.lovable.app
* **Repositorio del código fuente:** https://github.com/valeryco/campus-aura-chat-garden.git

## Propósito y Alcance del Proyecto

El desarrollo de este asistente abarca el diseño de una interfaz conversacional con enfoque en uso responsable de la IA y su conexión mediante API con modelos de lenguaje gratuitos a través de **OpenRouter**. 

El sistema incluye controles explícitos de transparencia y prevención de riesgos:
* Advertencia permanente sobre la naturaleza probabilística de las respuestas y la necesidad de verificar información en canales oficiales (SIA y portal institucional).
* Restricción preventiva para evitar que los usuarios ingresen datos personales sensibles (números de identificación, contraseñas o historiales privados).
* Manejo de estados de carga, validación de modelos gratuitos (`:free`) en el servidor y mensajes claros ante límites de uso o fallos de conexión.

## Estructura de este Repositorio

Este repositorio reúne la documentación técnica de evaluación, selección e integración del motor de inteligencia artificial que alimenta al chatbot:

* **`README.md`**: Descripción general de Campus Aura, arquitectura de integración y enlaces al proyecto.
* **`comparativa_modelos_ia.md`**: Informe técnico con la evaluación de modelos en OpenRouter Playground, métricas de latencia y velocidad, análisis de privacidad, matriz de decisión ponderada y documentación de la conexión con el backend en Lovable.
* **`respuestas_modelos.md`**: Anexo documental con los *prompts* exactos y las respuestas íntegras generadas por cada modelo durante las pruebas de validación (Ciencia, Marco Legal en Colombia, Cultura General y Consultas UNAL).

## Arquitectura e Integración de IA

### 1. Evaluación y Selección del Modelo
Se analizaron tres variantes gratuitas de distintos proveedores bajo las mismas condiciones de prueba:
* **`baidu/ernie-5.5-flash-preview:free`** (Puntaje ponderado: **4.68 / 5.00**): Mejor desempeño en precisión técnica, velocidad y cumplimiento de instrucciones sin alucinaciones.
* **`particle-ai/particle-1:free`** (Puntaje ponderado: **4.30 / 5.00**): Alta claridad didáctica y precisión sobre dependencias de la UNAL Medellín.
* **`liquid/lfm-3-1.7b:free`** (Puntaje ponderado: **2.90 / 5.00**): Descartado por presentar alucinaciones factuales y retener datos para entrenamiento.

### 2. Implementación en Producción
Al momento de conectar la API en **Lovable Cloud**, OpenRouter retiró las variantes `:free` de `baidu/ernie-5.5-flash-preview` y `particle-ai/particle-1` (pasando ambos a modalidad de pago). Para garantizar costo cero (`$0.00` en entrada y salida) sin afectar el funcionamiento del chatbot, se configuró **`google/gemma-4-31b:free`** como modelo principal en el backend, acompañado de un selector de modelos gratuitos compatibles con chat de texto.

### 3. Seguridad de Credenciales
* La autenticación contra OpenRouter se realiza exclusivamente desde el servidor utilizando el SDK oficial.
* La clave se almacena como variable de entorno cifrada bajo el nombre `OPENROUTER_API_KEY`, sin exposición en el código del frontend ni en el historial de control de versiones.
