---
name: Modelo de IA (OpenRouter)
description: Reglas de modelos gratuitos, clave segura y modelo principal
type: constraint
---
- Usar OpenRouter con SDK oficial solo en el servidor; clave en el secreto OPENROUTER_API_KEY, nunca en frontend ni registros.
- Solo modelos ":free" de texto con precio de entrada y salida a cero, validados también en el servidor. Nunca un modelo de pago como alternativa automática.
- Modelo principal elegido por la usuaria: Google Gemma 4 31B (google/gemma-4-31b-it:free).
- Antes la usuaria eligió el modelo recomendado sin comparar; ahora pidió OpenRouter gratuito.
