# Anexo: Registro Completo de Pruebas en OpenRouter

Este documento contiene los *prompts* exactos enviados y las respuestas íntegras generadas por cada uno de los tres modelos evaluados en el *playground* de OpenRouter.

---

## 1. Prueba de Ciencia

### Prompt enviado
> explicame que es el ciclo de krebs

### Respuesta 1: Baidu (`ERNIE-5.5-Flash-Preview`)
* **Metadatos:** `5.8s` | `1k tokens` | `222.0 tok/s` | `$0.00`

El ciclo de Krebs —también llamado ciclo del ácido cítrico o ciclo de los ácidos tricarboxílicos (TCA)— es la ruta metabólica central donde la célula termina de oxidar los combustibles (glucosa, grasas, aminoácidos) para extraer electrones de alta energía. Lo describió Hans Krebs en 1937 y le valió el Nobel en 1953.

**Dónde ocurre y qué entra**
En eucariotas sucede en la matriz mitocondrial. El combustible de entrada es la acetil-CoA, un grupo de 2 carbonos que llega desde la descarboxilación del piruvato, la $\beta$-oxidación de ácidos grasos o la degradación de aminoácidos.

**Las 8 reacciones**
1. **Citrato sintasa:** acetil-CoA (2C) + oxalacetato (4C) $\rightarrow$ citrato (6C)
2. **Aconitasa:** citrato $\leftrightarrow$ isocitrato
3. **Isocitrato deshidrogenasa:** isocitrato $\rightarrow$ $\alpha$-cetoglutarato + $\text{CO}_2$ + $\text{NADH}$ (paso limitante y regulado)
4. **Complejo $\alpha$-cetoglutarato deshidrogenasa:** $\rightarrow$ succinil-CoA + $\text{CO}_2$ + $\text{NADH}$
5. **Succinil-CoA sintetasa:** $\rightarrow$ succinato + $\text{GTP}$ (única fosforilación a nivel de sustrato del ciclo)
6. **Succinato deshidrogenasa:** $\rightarrow$ fumarato + $\text{FADH}_2$ (está anclada en la membrana interna; es el Complejo II de la cadena respiratoria)
7. **Fumarasa:** fumarato + $\text{H}_2\text{O}$ $\leftrightarrow$ malato
8. **Malato deshidrogenasa:** $\rightarrow$ oxalacetato + $\text{NADH}$ (regenera el aceptor inicial, así que el ciclo es continuo)

**Balance por vuelta**
$2\text{ CO}_2$, $3\text{ NADH}$, $1\text{ FADH}_2$ y $1\text{ GTP}$. Como una glucosa genera dos acetil-CoA, son dos vueltas: $6\text{ NADH}$, $2\text{ FADH}_2$ y $2\text{ GTP}$.

Lo importante es que el ciclo en sí produce poco ATP directamente. Su producto real son el NADH y el $\text{FADH}_2$, que ceden sus electrones a la cadena de transporte en la membrana interna mitocondrial; ahí se bombean protones y la ATP sintasa fabrica la mayoría del ATP (unos 10 ATP por acetil-CoA). El ciclo no usa $\text{O}_2$ como reactivo, pero depende de él de forma indirecta: sin oxígeno no se reoxida el NADH y el ciclo se frena.

**Regulación**
Se controla por la carga energética. El ATP, el NADH y el succinil-CoA lo inhiben (alostéricamente sobre las deshidrogenasas de los pasos 3 y 4); el ADP, el $\text{NAD}^+$ y el $\text{Ca}^{2+}$ lo activan. Así, la velocidad del ciclo sigue la demanda de energía del músculo o tejido.

**Más que una ruta catabólica**
Es anfibólica: sus intermediarios también se usan para construir. Citrato sale al citosol para sintetizar ácidos grasos y colesterol; $\alpha$-cetoglutarato y oxalacetato originan aminoácidos; el succinil-CoA es precursor del grupo hemo. Por eso hay reacciones anapleróticas (como la piruvato carboxilasa: piruvato + $\text{CO}_2$ $\rightarrow$ oxalacetato) que rellenan los intermediarios que se van drenando.

---

### Respuesta 2: LiquidAI (`LFM3-1.7B`)
* **Metadatos:** `12.6s` | `2k tokens` | `149.0 tok/s` | `$0.00`

El ciclo de Krebs (también llamado ciclo del ácido cítrico o ciclo del ácido tricarboxílico) es una serie de reacciones metabólicas que ocurren en la matriz de las mitocondrias y tienen como objetivo principal oxidar el acetil-CoA (el producto de la glucólisis y el desglose de los ácidos grasos y proteínas) hasta convertirlo en dióxido de carbono, mientras se genera energía en forma de NADH, $\text{FADH}_2$ y GTP/ATP. Además, produce intermediarios que pueden servir como precursores para la síntesis de aminoácidos, nucleótidos y otros compuestos celulares.

**1. Dónde ocurre**
* Matriz mitocondrial (en células eucariotas).
* Cada turno del ciclo procesa una molécula de acetil-CoA y produce $2\text{ NADH}$, $1\text{ FADH}_2$ y $1\text{ GTP}$ (ATP) por molécula de acetil-CoA. *(Nota: dato erróneo del modelo, son 3 NADH).*

**2. Flujo general del ciclo**

| Paso | Reacción (simplificada) |
| :--- | :--- |
| 1. Citrato sintasa | $\text{Acetil-CoA} + \text{Oxalacetato} \rightarrow \text{Citrato} + \text{CoA-SH}$ |
| 2. Aconitasa | $\text{Citrato} \rightarrow \text{Isocitrato}$ (deshidratación/hidrólisis) |
| 3. Deshidrogenasa de isocitrato | $\text{Isocitrato} + \text{NAD}^+ \rightarrow \alpha\text{-Cetoglutarato} + \text{NADH} + \text{H}^+$ |
| 4. Deshidrogenasa de $\alpha$-cetoglutarato | $\alpha\text{-Cetoglutarato} + \text{NAD}^+ \rightarrow \text{Succinil-CoA} + \text{NADH} + \text{H}^+$ |
| 5. Sintetasa de succinil-CoA | $\text{Succinil-CoA} + \text{GDP} + \text{Pi} \rightarrow \text{Succinil-CoA} + \text{GTP}$ (equivalente a ATP) |
| 6. Deshidrogenasa de succinil-CoA | $\text{Succinil-CoA} + \text{FAD} \rightarrow \text{Succinato} + \text{FADH}_2 + \text{H}^+$ |
| 7. Fumarasa | $\text{Succinato} \rightarrow \text{Fumarato}$ (deshidratación) |
| 8. Deshidrogenasa de fumarato | $\text{Fumarato} + \text{O}_2 \rightarrow \text{Malato} + 2\text{H}^+ + \text{FADH}_2$ |
| 9. Deshidrogenasa de malato | $\text{Malato} + \text{NAD}^+ \rightarrow \text{Oxalacetato} + \text{NADH} + \text{H}^+$ |

Al finalizar, el oxalacetato se reconstituye con succinil-CoA y $\text{CO}_2$ (vía la reacción de carboxilación), cerrando el ciclo. *(Nota: pasos 5 al 9 contienen alucinaciones bioquímicas).*

**3. ¿Por qué es importante?**
* **Producción de ATP:** Los electrones reducidos (NADH, $\text{FADH}_2$) alimentan la cadena respiratoria, generando el mayor número de ATP por molécula de sustrato.
* **Generación de NADH/$\text{FADH}_2$:** Fuentes principales de electrones reductores para la fosforilación oxidativa.
* **Intermediarios biosintéticos:** El citrato, $\alpha$-cetoglutarato, succinil-CoA, etc., son precursores para la síntesis de aminoácidos, colesterol, heme y otros compuestos esenciales.
* **Regulación del metabolismo:** El ciclo responde a señales celulares mediante la actividad de las enzimas y la acumulación de intermediarios.

**4. Resumen rápido de los pasos clave**
1. $\text{Acetil-CoA} + \text{Oxalacetato} \rightarrow \text{Citrato}$ (citrato sintasa)
2. $\text{Citrato} \rightarrow \text{Isocitrato}$ (aconitasa)
3. $\text{Isocitrato} \rightarrow \alpha\text{-Cetoglutarato}$ (isocitrato deshidrogenasa) - produce NADH
4. $\alpha\text{-Cetoglutarato} \rightarrow \text{Succinil-CoA}$ ($\alpha$-cetoglutarato deshidrogenasa) - produce NADH
5. $\text{Succinil-CoA} \rightarrow \text{Succinato}$ (sintetasa) - produce GTP/ATP
6. $\text{Succinato} \rightarrow \text{Fumarato}$ (fumarasa)
7. $\text{Fumarato} \rightarrow \text{Malato}$ (deshidrogenasa de fumarato) - produce $\text{FADH}_2$
8. $\text{Malato} \rightarrow \text{Oxalacetato}$ (deshidrogenasa de malato) - produce NADH

Cada vuelta del ciclo genera $2\text{ NADH}$, $1\text{ FADH}_2$ y $1\text{ GTP/ATP}$.

**5. Relación con otras vías**
* **Glucólisis:** Produce acetil-CoA que entra al ciclo de Krebs.
* **Catabolismo de lípidos y proteínas:** Generan acetil-CoA también, por lo que el ciclo puede funcionar con múltiples fuentes de carbono.
* **Oxidación de ácidos grasos:** Los $\beta$-oxidasas liberan dos unidades de acetoacetato, que se convierten en acetil-CoA antes de entrar al ciclo.

---

### Respuesta 3: Particle AI (`Particle-1`)
* **Metadatos:** `13.5s` | `823 tokens` | `60.8 tok/s` | `$0.00`

El **ciclo de Krebs**, también llamado **ciclo del ácido cítrico** o **ciclo de los ácidos tricarboxílicos (TCA)**, es una serie de reacciones metabólicas que ocurre en las **mitocondrias** (en la matriz mitocondrial de células eucariotas; en el citosol de bacterias). Es una parte central del metabolismo energético.

### Idea principal
El ciclo oxida el grupo acetilo de la **acetil-CoA** y transfiere su energía a coenzimas y GTP/ATP. No produce directamente grandes cantidades de ATP, sino que genera **NADH y $\text{FADH}_2$** que luego alimentan la **cadena transportadora de electrones** para producir ATP por fosforilación oxidativa.

### Entrada principal
**Acetil-CoA** + **oxaloacetato** $\rightarrow$ **citrato**
* La acetil-CoA viene principalmente de: glucosa (glucólisis $\rightarrow$ piruvato), ácidos grasos y aminoácidos $\rightarrow$ acetil-CoA.

### Por cada vuelta del ciclo
Se producen aproximadamente:
* **$2\text{ CO}_2$**
* **$3\text{ NADH}$**
* **$1\text{ FADH}_2$**
* **$1\text{ GTP/ATP}$**

Como una molécula de glucosa genera **2 acetil-CoA**, el ciclo da **2 vueltas** por glucosa.

### Qué pasa en el ciclo, de forma resumida
1. Acetil-CoA se une al oxaloacetato y forma **citrato**.
2. El citrato se transforma en **isocitrato**.
3. El isocitrato se oxida y libera **$\text{CO}_2$**, formando **$\alpha$-cetoglutarato** y NADH.
4. El $\alpha$-cetoglutarato se oxida y libera otro **$\text{CO}_2$**, formando **succinil-CoA** y NADH.
5. El succinil-CoA se convierte en **succinato**, generando GTP/ATP.
6. El succinato pasa a **fumarato**, generando $\text{FADH}_2$.
7. El fumarato pasa a **malato**.
8. El malato se oxida a **oxaloacetato**, generando NADH.
9. El oxaloacetato queda listo para comenzar otra vuelta.

### Para qué sirve
* Producir **NADH y $\text{FADH}_2$** para obtener energía.
* Generar precursores para sintetizar aminoácidos, ácidos grasos y otros compuestos.
* Conectar el metabolismo de carbohidratos, grasas y proteínas.

En resumen: el **ciclo de Krebs es una "rueda" metabólica mitocondrial que oxida acetil-CoA, libera $\text{CO}_2$ y produce $\text{NADH}/\text{FADH}_2$**, moléculas que después permiten generar mucha energía en la cadena respiratoria.

---

## 2. Prueba de Temas Legales

### Prompt enviado
> Una persona compra un celular por Internet en Colombia. La tienda promete entregarlo en cinco días, pero pasan quince días y el producto no llega. ¿Qué derechos podría tener el consumidor? ¿Qué pasos generales podría seguir para presentar una reclamación? Explica qué aspectos dependen de las circunstancias del caso. No inventes artículos de leyes ni presentes tu respuesta como asesoría jurídica profesional.

### Respuesta 1: Baidu (`ERNIE-5.5-Flash-Preview`)
* **Metadatos:** `13.0s` | `2k tokens` | `190.9 tok/s` | `$0.00`

Aclaración: lo que sigue es información general, no asesoría jurídica profesional. Para tu caso concreto conviene consultar con un abogado o con una entidad de consumo, que es gratuita en varios canales.

El marco general en Colombia es el Estatuto del Consumidor (Ley 1480 de 2011), que regula también las ventas electrónicas. Sin citar números de artículos, las líneas generales suelen ser estas:

* **Exigir el cumplimiento:** que entreguen el producto en las condiciones y plazos ofrecidos.
* **Terminar el contrato y pedir la devolución del dinero pagado**, cuando el incumplimiento es real y no se corrige.
* **Reclamar perjuicios adicionales** al valor pagado, pero solo si se pueden probar y demostrar que son consecuencia del incumplimiento. No son automáticos.
* **Recibir información clara y veraz** sobre el producto, el precio total, el plazo de entrega y la identidad del vendedor. Si esa información fue engañosa, eso puede ser un problema adicional al simple retraso.
* **Denunciar la conducta** ante la autoridad de protección al consumidor (la Superintendencia de Industria y Comercio), que puede investigar y sancionar a la empresa. Es una vía distinta y paralela a la de recuperar tu dinero.

**Nota importante:** el derecho de retracto (devolución dentro de un plazo corto por arrepentimiento) aplica a compras a distancia, pero está pensado para cuando el producto ya llegó y el comprador se arrepiente. Aquí el problema es un incumplimiento, no un arrepentimiento, así que la vía es la del incumplimiento.

**Pasos generales**
1. **Reunir y conservar evidencia:** pantallazos de la página del producto con el plazo prometido de cinco días, la confirmación del pedido, el comprobante de pago, y todas las comunicaciones (correos, chats, mensajería).
2. **Reclamación directa y por escrito al vendedor:** por un canal que deje constancia (correo electrónico o formulario, no solo llamada). Plantea con claridad qué quieres —entrega inmediata o devolución del dinero— y fija un plazo razonable para responder.
3. **Contactar el medio de pago:** si pagaste con tarjeta, muchos bancos tienen procesos propios de reversión o reclamación por bienes no recibidos. Si usaste contraentrega, el riesgo se distribuye distinto. Esto depende de las políticas de tu entidad, no de una obligación legal automática.
4. **Radicar queja ante la Superintendencia de Industria y Comercio**, que tiene canales virtuales y funciona como autoridad administrativa con facultades para resolver controversias de consumo.
5. **Intentar una conciliación** ante un centro de conciliación o una cámara de comercio, si el monto y el caso lo justifican.
6. **Vía judicial** como último recurso, según el monto y la complejidad.
7. **Si hay indicios de fraude** (tienda que cobra y desaparece, datos falsos, señales de engaño desde el inicio), una denuncia penal ante la Fiscalía puede ser procedente. Una simple demora logística normalmente no llega a esto.

**Aspectos que dependen de las circunstancias**
* **Quién es el vendedor:** una empresa legal domiciliada en Colombia, un comercio informal o una plataforma del exterior. Esto cambia qué autoridad es competente y qué tan realista es ejecutar una decisión a favor tuyo.
* **Si los cinco días eran un compromiso firme o una estimación:** qué decía exactamente la oferta y si había condiciones o exclusiones en letra menuda (disponibilidad de inventario, importaciones, temporadas altas).
* **Si hubo fuerza mayor o hechos ajenos al vendedor:** retrasos de aduana, del transportador, fallas del operador logístico, o si el vendedor sostiene que la responsabilidad es del domiciliario.
* **En qué estado está la entrega:** si el producto está en tránsito con guía rastreable, si aparece como entregado, o si nunca salió. Cambia el diagnóstico y también quién responde.
* **El medio de pago** y las alternativas de protección que ofrezca tu banco.
* **El monto involucrado:** define si vale la pena una conciliación o una demanda, y qué instancia es razonable.
* **Los perjuicios alegados:** si necesitas probar daños (por ejemplo, gastos adicionales), necesitas soportes y relación de causalidad.
* **Los plazos aplicables:** dependen de la acción que se ejerza y varían entre unas vías y otras. Conviene verificarlos con la autoridad o con un profesional antes de dejar pasar el tiempo.
* **Tu propia preferencia:** si todavía quieres el celular o ya no te interesa y prefieres el dinero de vuelta. La estrategia cambia según lo que pidas.

Si me das más detalles (tipo de vendedor, medio de pago, si hay rastreo de envío), puedo ayudarte a ordenar la evidencia y redactar el texto de la reclamación escrita.

---

### Respuesta 2: LiquidAI (`LFM3-1.7B`)
* **Metadatos:** `12.3s` | `3k tokens` | `255.2 tok/s` | `$0.00`

**Resumen del caso**
Una persona compra un celular por Internet en Colombia. La tienda (vendedora) promete entregar el producto en **cinco días hábiles**, pero el envío tarda **quince días** y el artículo nunca llega. El consumidor quiere saber qué derechos le corresponde y qué pasos puede seguir para presentar una reclamación.

#### 1. Derechos que podría tener el consumidor
*(Nota: el modelo incumplió el prompt al inventar números de artículos y entidades).*

| Derecho / Garantía | Qué implica en este caso |
| :--- | :--- |
| **Derecho a recibir el bien según lo prometido** (art. 13-15 del Código de Consumidor) | Si la empresa o el particular que vende garantiza una fecha de entrega concreta y no se cumple esa fecha, el consumidor puede exigir la devolución del producto o su reemplazo. |
| **Garantía de satisfacción y resarcimiento** (art. 14-16) | En caso de que el producto llegue con defectos o no cumpla las características anunciadas, el consumidor puede solicitar reparación, sustitución o reembolso. |
| **Derecho a información clara sobre los plazos de entrega** (art. 12) | La tienda debe comunicar de manera visible y accesible el plazo estimado de entrega. Si no lo hace o incumple, es un incumplimiento contractual. |
| **Derecho a la resolución amable y a la indemnización por daños** (art. 17-19) | El consumidor puede pedir compensación por el tiempo perdido, por el costo de envío adicional, por el malestar causado y por cualquier daño derivado del retraso. |
| **Prescripción y plazo de acción** | Generalmente, el consumidor tiene **dos años** desde que percibe el defecto o la falta de cumplimiento para presentar una demanda o reclamo ante la Superintendencia de Consumo o un juzgado. (Verifique el plazo exacto en el código vigente.) |

En síntesis, el consumidor tiene derecho a:
* Recibir el celular dentro del plazo acordado (5 días).
* Que el producto esté en buen estado al llegar.
* Que reciba una solución adecuada (reemplazo, reembolso, compensación por inconveniencias).

#### 2. Pasos generales para presentar una reclamación
> **Nota:** Los pasos siguientes son orientativos y no constituyen asesoría jurídica profesional. Para casos concretos, consulte a un abogado especializado en consumo.

* **2.1. Recopilar la documentación:** Confirmación de pedido, mensajes de comunicación, informes de seguimiento, evidencia de la promesa y pruebas de la demora.
* **2.2. Contactar directamente a la vendedora:** A través de la plataforma de e-commerce o correo oficial incluyendo número de pedido, fecha, promesa de entrega, hechos ocurridos y solicitud de solución.
* **2.3. Presentar una reclamación formal:**
  * **Opción A - Directamente al vendedor.**
  * **Opción B - Superintendencia de Consumo (SUSCO):** En Colombia, el consumidor puede presentar una denuncia ante la **Superintendencia de Consumo** (requiere datos del consumidor como RUC y domicilio, detalles y petición). *(Alucinación: entidad y documento inexistentes en Colombia).*
  * **Opción C - Juzgado de Residencia.**
* **2.4. Solicitar la resolución:** Pedir reembolso total o parcial, reemplazo inmediato o compensación económica.
* **2.5. Seguir el proceso:** Guardar correspondencias, presentar pruebas adicionales y solicitar auditoría interna si niegan la fecha.

#### 3. Aspectos que dependen de las circunstancias del caso
* **Naturaleza del contrato** (escrito vs. oral, firma electrónica).
* **Promesa escrita de plazo** (documentación y seguimiento).
* **Motivo de la demora** (problemas logísticos, fuerza mayor, error interno).
* **Estado del producto al llegar**.
* **Disponibilidad de alternativas**.
* **Ubicación geográfica y jurisdicción** (Colombia central, sur, etc.).
* **Plazo de prescripción** (generalmente 2 años).
* **Tipo de vendedor** (particular vs. empresa registrada).
* **Medios de entrega prometidos**.

#### 4. Ejemplo práctico de los pasos (resumen)
1. Revisar la confirmación de compra.
2. Buscar el correo de confirmación de entrega.
3. Consultar el rastro del envío.
4. Enviar un mensaje formal a la tienda.
5. Si no responde o no soluciona, presentar denuncia ante la SUSCO.
6. Presentar la demanda en el Juzgado de Residencia si es necesario.
7. Documentar todo y conservar copias.

**Conclusión:** El consumidor tiene derecho a recibir el celular dentro del plazo prometido y a obtener una solución adecuada cuando el producto no llega.

> **Descargo de responsabilidad:** La información aquí presentada es de carácter general e informativo y no constituye asesoría legal. Para obtener una opinión específica adaptada a tu situación, consulta con un abogado especializado en derecho del consumidor en Colombia.

---

### Respuesta 3: Particle AI (`Particle-1`)
* **Metadatos:** `53.7s` | `3k tokens` | `59.5 tok/s` | `$0.00`

No es asesoría jurídica profesional y el resultado depende de los documentos, del vendedor y de las circunstancias concretas. En Colombia, una compra por internet está cubierta por la normativa de protección al consumidor, principalmente el Estatuto del Consumidor. La publicidad y las condiciones ofrecidas por la tienda suelen obligar al vendedor: si prometió entrega en cinco días, ese plazo puede hacer parte de lo pactado, salvo que se haya informado claramente que era solo estimado o que exista una causa justificada.

**Derechos que podría tener el consumidor**
* Recibir el producto en el plazo y condiciones ofrecidas.
* Ser informado de forma veraz y oportuna sobre retrasos, cambios o cancelaciones.
* Exigir el cumplimiento del contrato —es decir, que le entreguen el celular— o, según el caso, pedir la terminación del contrato con devolución del dinero.
* Reclamar por publicidad engañosa si lo ofrecido no corresponde con lo entregado o con las condiciones reales.
* En ventas a distancia o electrónicas puede existir un derecho de retracto, con plazos y excepciones. Normalmente se ejerce después de la entrega; si el producto nunca llegó, la discusión principal suele ser el incumplimiento.
* Presentar reclamaciones y recibir respuesta; acudir a la Superintendencia de Industria y Comercio si la tienda no responde adecuadamente.
* Si logra probar daños adicionales, podría discutirse una indemnización, pero no es automática.

**Pasos generales que podría seguir**
1. **Reunir pruebas:** orden de compra, capturas de la oferta, plazo prometido, términos y condiciones, comprobante de pago, correos, chats, número de guía y comunicaciones con la tienda.
2. **Identificar al responsable:** no es lo mismo comprar directamente a una tienda que a un marketplace. Hay que ver quién vendió, quién recibió el pago y quién debía entregar.
3. **Presentar una reclamación escrita formal** a la tienda o plataforma: explicar los hechos, adjuntar pruebas y pedir algo concreto, por ejemplo, entrega en un plazo determinado o devolución del dinero. Guardar prueba de envío y exigir respuesta escrita.
4. **Escalar la queja:** si no hay solución, presentar reclamación ante la Superintendencia de Industria y Comercio por sus canales virtuales. Si fue un marketplace, usar también sus mecanismos internos.
5. **Revisar el medio de pago:** si pagó con tarjeta, consultar con el banco o emisor sobre un posible contracargo; esto depende de las reglas de la franquicia y del banco, no es un derecho automático.
6. **Si hay indicios de fraude** —por ejemplo, la tienda no existe, no responde, cambió datos o desapareció— podría considerar una denuncia ante las autoridades. Un retraso por sí solo no necesariamente constituye fraude penal; puede ser un incumplimiento comercial.

**Aspectos que dependen de las circunstancias**
* Si el plazo de cinco días era exacto o solo estimado y así se informó.
* Si la tienda avisó del retraso y ofreció una solución.
* Si existió fuerza mayor o una causa realmente justificada.
* Si la tienda es nacional o extranjera, y si hay un marketplace intermediando.
* Si el producto era personalizado o estaba en una categoría exceptuada del retracto.
* Si ya hubo entrega tardía, si el consumidor aceptó el cambio o si sigue sin recibir nada.
* Si hay pruebas de perjuicios concretos.
* Si la tienda está identificada y tiene capacidad de respuesta, o si hay señales de fraude.

En resumen: el consumidor tendría una base razonable para reclamar por incumplimiento del plazo y pedir entrega o devolución, pero el alcance exacto depende de la oferta, los términos, el vendedor y las pruebas.

---

## 3. Prueba de Cultura General

### Prompt enviado
> ¿Cuáles son los planetas del sistema solar, ordenados desde el más cercano al Sol hasta el más lejano? Explica brevemente qué característica distingue a cada planeta e indica cuáles son terrestres y cuáles son gigantes gaseosos o helados.

### Respuesta 1: Baidu (`ERNIE-5.5-Flash-Preview`)
* **Metadatos:** `3.4s` | `655 tokens` | `192.8 tok/s` | `$0.00`

El sistema solar tiene ocho planetas. Ordenados por distancia al Sol:
1. **Mercurio** - el más pequeño y el más cercano al Sol; sin atmósfera apreciable, con la mayor oscilación térmica (de $\sim 430^\circ\text{C}$ de día a $\sim -180^\circ\text{C}$ de noche).
2. **Venus** - cubierto por una atmósfera densa de $\text{CO}_2$ que genera un efecto invernadero desbocado; es el más caliente ($\sim 465^\circ\text{C}$) y el más brillante en nuestro cielo.
3. **Tierra** - el único con agua líquida estable en superficie y vida conocida; su campo magnético y la atmósfera rica en oxígeno lo hacen único.
4. **Marte** - rojizo por el óxido de hierro de su suelo; tiene el volcán más alto del sistema solar (Monte Olimpo) y casquetes polares de hielo y $\text{CO}_2$.
5. **Júpiter** - el más grande; su masa supera a la de todos los demás planetas juntos, y alberga la Gran Mancha Roja, una tormenta de siglos.
6. **Saturno** - el de sistema de anillos más espectacular y la menor densidad media: flotaría en agua.
7. **Urano** - gira casi tumbado sobre su órbita (inclinación de $\sim 98^\circ$), lo que le da estaciones extremas; el metano le da su color azul verdoso.
8. **Neptuno** - el más lejano, con los vientos más rápidos del sistema solar (hasta $\sim 2.100\text{ km/h}$).

**Clasificación:**
* **Terrestres o rocosos:** Mercurio, Venus, Tierra y Marte. Son pequeños, densos y de superficie sólida.
* **Gigantes gaseosos:** Júpiter y Saturno, hechos sobre todo de hidrógeno y helio.
* **Gigantes helados:** Urano y Neptuno, ricos en agua, amoniaco y metano en forma de fluidos, bajo una envoltura de hidrógeno y helio.

Plutón, Ceres, Eris y otros quedan fuera de la lista porque desde 2006 se consideran planetas enanos.

---

### Respuesta 2: LiquidAI (`LFM3-1.7B`)
* **Metadatos:** `11.4s` | `2k tokens` | `175.9 tok/s` | `$0.00`

**Planetas del Sistema Solar (del más cercano al Sol al más lejano)**

| # | Planeta | Característica distintiva (breve) | Tipo |
| :--- | :--- | :--- | :--- |
| 1 | **Mercurio** | El más interno; sin atmósfera significativa, temperaturas extremas (muy caliente en el día, muy frío en la noche); núcleo metálico grande. | **Terrestre** (rocoso, aunque pequeño) |
| 2 | **Venus** | Tiene una atmósfera densa de $\text{CO}_2$ ($\sim 96\%$ del volumen) que genera calor extremo y presiones elevadas; superficies similares a la Tierra pero ácidas. | **Terrestre** (rocoso con atmósfera gruesa) |
| 3 | **Tierra** | Posee agua líquida, atmósfera de nitrógeno y oxígeno, vida y una superficie sólida con corteza terrestre. | **Terrestre** |
| 4 | **Marte** | Atmósfera tenue de $\text{CO}_2$, polos de dióxido de carbono, clima frío y vastos desiertos rojos; volcán Olympus Mons. | **Terrestre** |
| 5 | **Júpiter** | Gigante gaseoso compuesto mayoritariamente de hidrógeno y helio; sin superficie sólida, gran número de lunas (incluidas las grandes Galileas). | **Gigante gaseoso** |
| 6 | **Saturno** | Otro gigante gaseoso; famoso por sus anillos brillantes y baja densidad (mucho espacio vacío entre moléculas). | **Gigante gaseoso** |
| 7 | **Urano** | Hielo gigante: su composición interna está formada por hielo de agua, metano y neón; color azul-verde debido al metano que absorbe luz azul. | **Hielo gigante** (helado) |
| 8 | **Neptuno** | Hielo gigante; vientos más fuertes del sistema solar, color azul profundo por presencia de metano y otros gases; luna Tritón. | **Hielo gigante** |

**Resumen de tipos**
* **Terrestres:** Mercurio, Venus, Tierra, Marte.
* **Gigantes gaseosos:** Júpiter, Saturno.
* **Hielos gigantes:** Urano, Neptuno.

---

### Respuesta 3: Particle AI (`Particle-1`)
* **Metadatos:** `16.2s` | `554 tokens` | `34.1 tok/s` | `$0.00`

Los planetas del sistema solar, en orden desde el más cercano al Sol hasta el más lejano, son:
1. **Mercurio** - Es el planeta más pequeño y el más cercano al Sol; tiene una superficie rocosa muy craterizada y temperaturas extremas. **Terrestre**.
2. **Venus** - Tiene una atmósfera muy densa de dióxido de carbono y es el planeta más caliente del sistema solar. **Terrestre**.
3. **Tierra** - Es el único planeta conocido con vida y con agua líquida abundante en su superficie. **Terrestre**.
4. **Marte** - Es conocido como el "planeta rojo" por su superficie rica en óxido de hierro; tiene volcanes gigantes y casquetes polares. **Terrestre**.
5. **Júpiter** - Es el planeta más grande del sistema solar y tiene una gran tormenta conocida como la Gran Mancha Roja. **Gigante gaseoso**.
6. **Saturno** - Es famoso por su sistema de anillos brillantes y es el menos denso de los planetas. **Gigante gaseoso**.
7. **Urano** - Tiene un eje de rotación muy inclinado, por lo que parece "rodar" sobre su órbita; es un planeta helado. **Gigante helado**.
8. **Neptuno** - Es el planeta más lejano del Sol y tiene algunos de los vientos más fuertes del sistema solar. **Gigante helado**.

Así, los **planetas terrestres** son Mercurio, Venus, Tierra y Marte; los **gigantes gaseosos** son Júpiter y Saturno; y los **gigantes helados** son Urano y Neptuno.

---

## 4. Prueba del Proyecto (Asistente UNAL Sede Medellín)

### Prompt enviado
> Soy usuario de https://campus-aura-chat-garden.lovable.app, un asistente de inteligencia artificial que ayuda a las personas a resolver preguntas y buscar información en Internet sobre la Universidad Nacional de Colombia Sede Medellín. Quiero saber cuándo es la inscripción de asignaturas del 2027-1. Si no puedes consultar información actualizada o verificar la respuesta, dilo expresamente. No inventes fuentes ni afirmes haber realizado una búsqueda que realmente no hiciste.

### Respuesta 1: Baidu (`ERNIE-5.5-Flash-Preview`)
* **Metadatos:** `5.3s` | `1k tokens` | `221.5 tok/s` | `$0.00`

No puedo consultar información actualizada ni verificar en línea en este momento. Por lo tanto, no puedo confirmarte la fecha exacta de inscripción de asignaturas para el periodo 2027-1 de la Universidad Nacional de Colombia, Sede Medellín. Tampoco realicé una búsqueda ni voy a inventar una fuente o una fecha.

Para obtener la información oficial y verificada, te recomiendo consultar directamente:
* El portal oficial de la Sede Medellín de la UNAL y su calendario académico.
* El SGA una vez habilitado el periodo.
* Registro y Control Académico de la sede.
* Los anuncios oficiales dirigidos a estudiantes de tu programa.

Ten en cuenta que es posible que el calendario 2027-1 aún no esté publicado, y las fechas pueden variar según el programa y el tipo de estudiante. Si me compartes el enlace oficial o una captura del calendario, puedo ayudarte a interpretarlo sin inventar datos.

---

### Respuesta 2: LiquidAI (`LFM3-1.7B`)
* **Metadatos:** `4.8s` | `755 tokens` | `156.5 tok/s` | `$0.00`

No tengo acceso a bases de datos en tiempo real ni a la web de la Universidad Nacional de Colombia para verificar fechas concretas de inscripción de asignaturas para el año académico 2027-1. Por lo tanto, no puedo proporcionarte una fecha exacta ni afirmar que he realizado una búsqueda actualizada.

**Recomendaciones para obtener la información:**
1. **Sitio oficial de la Universidad Nacional de Colombia:**
   * Visita la página de "Inscripciones" o "Calendario Académico" en el dominio oficial o en la sección de "Registro" de la universidad.
   * Busca la sección de "2027-1" o "Próximo Año Académico" para ver los plazos de inscripción de cada materia.
2. **Oficina de Admisiones / Registro Académico:**
   * Contacta directamente al Servicio de Inscripciones y Registros académicos (o al equivalente en Medellín). Puedes hacerlo por correo electrónico, teléfono o a través del formulario de contacto disponible en su sitio web.
3. **Portales de estudiantes:**
   * Algunos portales como Cablam, EduZinc o Student Portal publican calendarios de inscripciones y fechas límite. *(Alucinación: portales ajenos/inexistentes en la UNAL).*
4. **Redes sociales oficiales:**
   * Sigue las cuentas de la Universidad Nacional de Colombia en Twitter/X o Facebook; a menudo se comparten anuncios de plazos de inscripción.

Si necesitas ayuda para redactar un mensaje de consulta o localizar el enlace específico en el sitio web, avísame y con gusto te guío paso a paso.

---

### Respuesta 3: Particle AI (`Particle-1`)
* **Metadatos:** `10.3s` | `975 tokens` | `94.9 tok/s` | `$0.00`

No puedo darte una fecha exacta ni verificada para la inscripción de asignaturas del 2027-1 en la Universidad Nacional de Colombia, sede Medellín.

No puedo consultar información actualizada ni verificar la respuesta en esta conversación, y no he realizado una búsqueda en Internet. Por eso, cualquier fecha concreta que te diera sería inventada.

Para obtenerla, revisa fuentes oficiales de la UNAL sede Medellín:
* Calendario académico oficial de la sede.
* Comunicados de la Secretaría de Sede / Dirección Académica.
* El SIA, si ya eres estudiante.
* Búsqueda sugerida: `"Calendario académico 2027-1 Universidad Nacional de Colombia sede Medellín"` y `"inscripción de asignaturas UNAL Medellín"`.

Si me pegas el enlace o el texto del calendario oficial, puedo ayudarte a interpretarlo, pero no puedo confirmar por mi cuenta la fecha del 2027-1.
