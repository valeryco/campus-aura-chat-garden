# Evidencia Semana 2 · IA responsable desde el inicio

## 1. Propósito

Este documento reúne la lista de **decisiones concretas y comprobables de uso responsable** aplicadas directamente en el asistente **Campus Aura Chat Garden**, detallando cómo actúa el sistema en las tres situaciones críticas de la sesión:

1. **Un dato privado** (privacidad y protección de PII).
2. **Una respuesta sesgada** (neutralidad, acotación de fuentes y revisión crítica).
3. **Una recomendación de alto impacto** (límites explícitos, trazabilidad y supervisión humana).

---

## 2. Decisiones concretas por situación crítica

### 2.1. Dato privado (PII y datos sensibles)

* **Decisión aplicada:** Antes de enviar cualquier consulta al modelo de IA, el asistente detecta y oculta información personal identificable (correos electrónicos, números de teléfono/celular y documentos de identidad), reemplazándola por marcadores neutros. Además, le muestra al usuario la comparación exacta entre su texto original y el texto anonimizado para que pueda verificar qué datos salieron del dispositivo.
* **Cómo comprobarlo en el proyecto:**
  * `src/lib/assistant/anonymize.ts`: lógica de detección y enmascaramiento de datos personales previa al envío al modelo.
  * `src/components/assistant/PrivacyCompare.tsx`: componente visual que muestra lado a lado el mensaje original vs. el mensaje anonimizado.
  * `src/lib/assistant/assistant.test.ts`: pruebas automatizadas que validan el comportamiento del flujo del asistente.

### 2.2. Respuesta sesgada (neutralidad y verificación)

* **Decisión aplicada:** Cada consulta pasa primero por una capa de clasificación para identificar intención y riesgo antes de generar una respuesta. El asistente prioriza y acota su conocimiento a fuentes locales verificadas, evitando emitir opiniones absolutas o inventar datos. Cuando detecta ambigüedad, riesgo de sesgo o falta de respaldo, despliega una tarjeta de revisión que invita a contrastar la información con fuentes oficiales.
* **Cómo comprobarlo en el proyecto:**
  * `src/lib/assistant/classify.ts`: clasificación y enrutamiento de la consulta según categoría y nivel de sensibilidad.
  * `src/lib/assistant/local-knowledge.ts` y `src/data/unalKnowledge.ts`: base de conocimiento acotada y controlada.
  * `src/components/assistant/ReviewCard.tsx`: tarjeta de apoyo que señala incertidumbre o posible sesgo y promueve la verificación crítica.

### 2.3. Recomendación de alto impacto (decisiones académicas, legales o personales)

* **Decisión aplicada:** El asistente tiene prohibido sustituir decisiones académicas, médicas, legales o administrativas de alto impacto. Ante este tipo de consultas, inserta advertencias fijas de límites (*disclaimers*), expone la traza técnica de cómo procesó la pregunta y redirige explícitamente al usuario a los canales oficiales o a atención con una persona.
* **Cómo comprobarlo en el proyecto:**
  * `src/lib/assistant/disclaimers.ts`: mensajes centralizados de advertencia, alcance y escalamiento humano.
  * `src/components/assistant/TraceDetails.tsx`: vista desplegable con la traza del procesamiento de la respuesta para auditoría.
  * `src/components/assistant/AnswerBlock.tsx`: renderizado conjunto de respuesta, fuentes, advertencias y controles de transparencia.

---

## 3. Controles transversales de transparencia

* **Explicación visible del funcionamiento:** `src/components/assistant/HowItWorks.tsx` le explica al usuario el paso a paso (anonimización → clasificación → consulta a fuentes → respuesta).
* **Orquestación centralizada:** `src/lib/assistant/engine.ts` asegura que los filtros de privacidad y clasificación se ejecuten de forma consistente en cada consulta.
* **Escenarios reproducibles para auditoría:** `src/lib/assistant/scenarios.ts` y `src/components/assistant/ScenariosMenu.tsx` permiten probar casos concretos con un clic.
* **Manejo honesto de errores:** `src/components/assistant/ErrorCard.tsx` comunica fallos o falta de información sin inventar respuestas.
