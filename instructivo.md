# Instructivo de Uso - Pedalera Virtual

Guía completa paso a paso para usar la Pedalera Virtual con Web Audio API.

---

## Índice

1. [Inicio Rápido](#inicio-rápido)
2. [Configuración Inicial](#configuración-inicial)
3. [Uso de los Efectos](#uso-de-los-efectos)
4. [Sistema de Grabación](#sistema-de-grabación)
5. [Consejos y Trucos](#consejos-y-trucos)
6. [Solución de Problemas](#solución-de-problemas)

---

## Inicio Rápido

### Paso 1: Abrir la Aplicación

1. **Abre tu navegador** (Chrome o Firefox)
2. **Navega a** la dirección donde está publicada la pedalera (debe ser HTTPS)

### Paso 2: Conectar tu Instrumento

- **Micrófono integrado**: No necesitas configuración
- **Interfaz de audio**: Conecta tu guitarra a la interfaz USB
- **Cable directo**: Conecta al puerto de micrófono (3.5mm)

### Paso 3: Elegir el Dispositivo de Entrada

1. Haz clic en **"Verificar Dispositivos"**
2. **Permite el acceso al micrófono** en el popup del navegador
3. Si solo hay un dispositivo disponible, el audio se activa automáticamente
4. Si hay más de uno, aparece un menú desplegable: elige el dispositivo y haz clic en **"Usar este dispositivo"**
5. El botón cambiará a "Audio Activado". Ya puedes usar los efectos

---

## Configuración Inicial

### Ajustar el Volumen
- Ajusta el volumen de entrada en tu sistema operativo
- Si usas interfaz de audio, ajusta la ganancia en el hardware
- Usa el compresor para nivelar la señal

### Evitar Retroalimentación
- **Usa auriculares** (solución más efectiva)
- Aleja el micrófono de los altavoces
- Reduce el volumen de salida

---

## Uso de los Efectos

### Pedal 1: Compresor

**¿Qué hace?** Nivela el volumen y añade sustain

**Controles:**
- **Threshold** (-100 a 0): Nivel donde comienza la compresión (-24 recomendado)
- **Ratio** (1 a 20): Intensidad de compresión (12 = moderado)
- **Attack** (0 a 1s): Rapidez de respuesta (0.003 = rápido)
- **Release** (0 a 1s): Tiempo de liberación (0.25 = estándar)

**Configuraciones recomendadas:**
- Guitarra limpia: Threshold -30, Ratio 4, Attack 0.01, Release 0.3
- Rock: Threshold -24, Ratio 8, Attack 0.003, Release 0.25
- Solista: Threshold -20, Ratio 12, Attack 0.005, Release 0.4

---

### Pedal 2: Overdrive

**¿Qué hace?** Añade saturación suave, sin llegar a una distorsión agresiva

**Controles:**
- **Drive** (1 a 100): Cantidad de saturación
- **Tono** (-15 a 15 dB): Brillo del efecto
- **Nivel** (0 a 2): Ganancia de salida

**Configuraciones recomendadas:**
- Realce sutil (líneas melódicas): Drive 30-35, Tono +2 a +4, Nivel 1
- Blues: Drive 40-50, Tono 0, Nivel 1
- Crunch moderado: Drive 55-65, Tono +3, Nivel 1.1

---

### Pedal 3: Distorsión

**¿Qué hace?** Añade saturación dura y "crunch"

**Controles:**
- **Drive** (1 a 100): Cantidad de distorsión

**Configuraciones recomendadas:**
- Blues/Overdrive pesado: 25-35
- Rock clásico: 45-55
- Metal: 70-85
- Fuzz extremo: 90-100

---

### Pedal 4: Ecualizador

**¿Qué hace?** Da forma al tono realzando o atenuando graves, medios y agudos

**Controles:**
- **Graves** (-15 a 15 dB): Cuerpo y peso de la señal
- **Medios** (-15 a 15 dB): Presencia y definición
- **Agudos** (-15 a 15 dB): Brillo y claridad

**Configuraciones recomendadas:**
- Realzar una línea melódica sobre teclados/bajo: Graves -3 a -5, Medios +2 a +3, Agudos +3 a +4
- Sonido más cálido: Graves +3, Medios 0, Agudos -2
- Plano (sin cambios): todo en 0

---

### Pedal 5: Chorus

**¿Qué hace?** Duplica el sonido con modulación

**Controles:**
- **Velocidad** (0.1 a 10 Hz): Rapidez de modulación (1.5 = estándar)
- **Profundidad** (0 a 0.01): Intensidad (0.005 = medio)
- **Mix** (0 a 1): Balance seco/húmedo (0.5 = 50/50)

**Configuraciones recomendadas:**
- Sutil: Velocidad 1.5, Profundidad 0.003, Mix 0.3
- Estándar: Velocidad 2.0, Profundidad 0.005, Mix 0.5
- Intenso: Velocidad 4.0, Profundidad 0.008, Mix 0.7

---

### Pedal 6: Delay

**¿Qué hace?** Crea ecos y repeticiones

**Controles:**
- **Tiempo** (0 a 1s): Tiempo entre ecos (0.5 = medio)
- **Feedback** (0 a 0.9): Número de repeticiones (0.4 = moderado)
- **Mix** (0 a 1): Balance seco/húmedo (0.4 = balanceado)

**Configuraciones recomendadas:**
- Slapback: Tiempo 0.12, Feedback 0.1, Mix 0.3
- Estándar: Tiempo 0.5, Feedback 0.4, Mix 0.4
- Ambiental: Tiempo 0.75, Feedback 0.6, Mix 0.5

---

### Pedal 7: Reverb

**¿Qué hace?** Simula espacios y añade profundidad

**Controles:**
- **Mix** (0 a 1): Cantidad de reverberación (0.3 = estándar)

**Configuraciones recomendadas:**
- Sutil: 0.15-0.25
- Estándar: 0.3-0.4
- Ambiental: 0.5-0.7

---

## Sistema de Grabación

### Cómo Grabar

1. **Configura tus efectos** y prueba el sonido
2. Haz clic en **"Grabar"** (el botón parpadeará)
3. **Toca tu música**
4. Haz clic en **"Detener Grabación"**
5. El archivo se descargará automáticamente como `.webm`

### Reproducir la Grabación
- Abre con VLC, Windows Media Player, o cualquier reproductor
- Convierte a MP3 con conversor online si lo necesitas

---

## Consejos y Trucos

### Rock Clásico
- Compresor ON, Overdrive OFF, Distorsión ON (50), Ecualizador OFF, Chorus OFF, Delay ON (0.4s), Reverb ON (0.2)

### Metal
- Compresor ON, Overdrive OFF, Distorsión ON (80), Ecualizador ON (Medios +2), Chorus OFF, Delay ON (0.25s), Reverb ON (0.15)

### Blues/Jazz
- Compresor ON, Overdrive ON (35), Distorsión OFF, Ecualizador OFF, Chorus ON, Delay ON (0.5s), Reverb ON (0.3)

### Línea Melódica sobre Teclados (pop-rock alternativo)
- Compresor ON, Overdrive ON (30-35, Tono +3), Distorsión OFF, Ecualizador ON (Graves -4, Medios +2, Agudos +3), Chorus opcional muy sutil, Delay ON (0.3-0.4s, Mix 0.15-0.2), Reverb ON (0.2-0.25)

### Ambient
- Compresor ON, Overdrive OFF, Distorsión OFF, Ecualizador OFF, Chorus ON, Delay ON (0.75s), Reverb ON (0.7)

---

## Solución de Problemas

### No aparece ningún dispositivo al verificar
- Verifica que tu sistema operativo detecte el micrófono o interfaz de audio
- Revisa los permisos de micrófono del navegador (candado en la barra de direcciones)
- Prueba conectar el dispositivo antes de recargar la página

### No escucho audio
- Verifica que permitiste el acceso al micrófono
- Revisa el volumen del sistema
- Prueba con auriculares
- Recarga la página e intenta de nuevo

### Hay mucha latencia
- Cierra otras aplicaciones
- Usa Chrome o Edge
- Conecta auriculares directamente (no Bluetooth)

### El audio se corta
- Reduce el número de efectos activos
- Cierra pestañas del navegador
- Verifica tu conexión a internet (si usas servidor remoto)

### No puedo grabar
- Safari no soporta grabación (usa Chrome/Firefox)
- Verifica que iniciaste el audio primero
- Asegúrate de tener espacio en disco

### Hay retroalimentación (pitido)
- **Usa auriculares** (mejor solución)
- Aleja el micrófono de los altavoces
- Reduce el volumen de salida

---

## Preguntas Frecuentes

**¿Funciona sin internet?**
Sí, una vez cargada la página, funciona offline.

**¿Puedo usar con bajo o voz?**
Sí, funciona con cualquier fuente de audio.

**¿Los efectos se graban?**
Sí, la grabación incluye todos los efectos activos.

**¿Qué navegador es mejor?**
Chrome o Edge (basados en Chromium) son los más recomendados.

**¿Funciona en móvil?**
Sí, pero con mayor latencia. Desktop es recomendado.

**¿Puedo añadir más efectos?**
Sí, el código es modular. Revisa README.md para instrucciones.

**¿Qué pasa si tengo varios micrófonos conectados?**
Al hacer clic en "Verificar Dispositivos" se listan todos y debes elegir uno antes de que se active el audio.

---

## Orden de los Efectos

La cadena está optimizada en este orden:

```
Micrófono → Compresor → Overdrive → Distorsión → Ecualizador → Chorus → Delay → Reverb → Salida
```

**¿Por qué este orden?**
1. **Compresor primero**: Nivela antes de procesar
2. **Overdrive y Distorsión**: Trabajan con señal controlada
3. **Ecualizador**: Da forma al tono ya saturado
4. **Chorus**: Enriquece el sonido resultante
5. **Delay**: Las repeticiones se procesan con reverb
6. **Reverb al final**: Añade espacio a toda la cadena

---

## Recursos Adicionales

- **README.md**: Documentación técnica completa
- **Código fuente**: Revisa `/modules` para entender cada efecto
- **Web Audio API**: [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API)

---

**Disfruta tu Pedalera Virtual**

Para soporte técnico, consulta README.md o revisa el código fuente.
