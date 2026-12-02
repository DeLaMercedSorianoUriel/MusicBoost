# Pedalera Virtual con Web Audio API

Una pedalera de efectos de audio profesional en tiempo real construida completamente con JavaScript y Web Audio API. Procesa audio de guitarra, voz o cualquier fuente de entrada sin necesidad de plugins externos, esta es una prueba beta la cual servirá para dar a conocer el proyecto.


---

## Tabla de Contenidos

- [Descripción General](#descripción-general)
- [Características Principales](#características-principales)
- [Requisitos del Sistema](#requisitos-del-sistema)
- [Instalación y Ejecución](#instalación-y-ejecución)
- [Arquitectura del Proyecto](#arquitectura-del-proyecto)
- [Tecnologías Utilizadas](#tecnologías-utilizadas)
- [Cadena de Efectos](#cadena-de-efectos)
- [Documentación Técnica](#documentación-técnica)
- [Compatibilidad](#compatibilidad)
- [Desarrollo](#desarrollo)
- [Licencia](#licencia)

---

## Descripción General

Este proyecto es una **pedalera virtual completa** que permite procesar audio en tiempo real utilizando únicamente tecnologías web nativas. Está diseñada para guitarristas, productores musicales, y cualquier persona interesada en el procesamiento de audio digital.

### ¿Qué hace?
- Detecta y permite elegir el dispositivo de entrada de audio (si hay más de uno disponible)
- Captura audio desde el micrófono o entrada de línea
- Aplica hasta 7 efectos profesionales en tiempo real
- Permite grabar el audio procesado
- Funciona completamente en el navegador, sin instalaciones

### ¿Para quién es?
- **Guitarristas**: Procesa tu guitarra sin hardware adicional
- **Productores**: Experimenta con cadenas de efectos
- **Estudiantes**: Aprende sobre procesamiento de audio digital
- **Desarrolladores**: Código modular y bien documentado

---

## Características Principales

### 7 Efectos Profesionales

#### 1. Compresor Dinámico
- Control de dinámica profesional
- Parámetros: Threshold, Ratio, Attack, Release
- Ideal para nivelar señales y añadir sustain

#### 2. Overdrive
- Saturación suave (soft-clip) tipo "Tube Screamer"
- Controles: Drive, Tono, Nivel de salida
- Ideal para dar cuerpo sin llegar a una distorsión agresiva

#### 3. Distorsión
- Algoritmo de wave shaping con curva tangente hiperbólica de recorte duro
- Oversampling 4x para calidad óptima
- Control de Drive de 1 a 100

#### 4. Ecualizador de 3 Bandas
- Graves, medios y agudos independientes (±15 dB)
- Basado en filtros biquad (lowshelf, peaking, highshelf)
- Permite moldear el tono antes de los efectos de modulación y espacio

#### 5. Chorus
- Efecto construido con LFO (Oscilador de Baja Frecuencia)
- Modulación de delay para efecto de duplicación
- Controles: Velocidad, Profundidad, Mix

#### 6. Delay
- Eco con retroalimentación configurable
- Feedback loop para repeticiones controladas
- Controles: Tiempo (0-1s), Feedback, Mix seco/húmedo

#### 7. Reverb
- Reverberación por convolución
- Impulse Response sintético de 2 segundos
- Control de Mix para ajustar la cantidad de efecto

### Procesamiento en Tiempo Real

- **Latencia ultra-baja**: menor a 10ms típicamente
- **Bypass individual**: Cada efecto puede activarse/desactivarse
- **Controles en vivo**: Los cambios se aplican instantáneamente, con lectura numérica junto a cada control
- **Sin clicks ni pops**: Transiciones suaves con `setValueAtTime()`

### Selección de Dispositivo de Entrada

- Al iniciar, la aplicación solicita permiso y enumera los dispositivos de entrada de audio disponibles
- Si hay un único dispositivo, se usa automáticamente
- Si hay más de uno, se debe elegir explícitamente antes de habilitar el resto de la interfaz

### Sistema de Grabación Integrado

- Graba el audio procesado con todos los efectos
- Formato WebM con codec Opus (alta calidad)
- Descarga automática con timestamp
- Sin límite de duración (limitado por memoria)

### Interfaz Moderna

- Encabezado y banner con tipografía clara y jerarquía visual definida
- Tema oscuro para el panel de pedales, con iconografía vectorial (sin emojis)
- Responsive y adaptable
- Interruptores tipo switch para activar/desactivar cada efecto
- Código de color por pedal para identificar cada etapa de la cadena

---

## Requisitos del Sistema

### Navegador
- **Chrome/Edge**: Versión 60+ (Recomendado)
- **Firefox**: Versión 55+
- **Safari**: Versión 11+ (con limitaciones)
- **Opera**: Versión 47+

### Hardware
- **Micrófono o entrada de audio**: Cualquier dispositivo compatible
- **Interfaz de audio** (opcional): Para conectar guitarra/bajo
- **Procesador**: Dual-core 2.0 GHz o superior
- **RAM**: 4 GB mínimo

### Conexión
- **HTTPS requerido**: No funciona con `file://` ni con HTTP plano

---

## Instalación y Ejecución

Es un sitio estático (HTML + CSS + JS), sin backend. Para subir en servidor, puede ser local con node.js.

### Importante

- **Requiere HTTPS**: los navegadores bloquean `getUserMedia()` sin contexto seguro (solo `localhost` es excepción).
- No funciona abriendo `index.html` con `file://`.

---

## Arquitectura del Proyecto

### Estructura de Archivos

```
/ (raíz)
│
├── index.html                 # Interfaz principal HTML
├── style.css                  # Estilos CSS
├── main.js                    # Lógica principal (ES6 Modules)
├── README.md                  # Documentación técnica (este archivo)
├── instructivo.md             # Guía de usuario
│
└── modules/                   # Módulos ES6
    ├── CompressorPedal.js     # Clase del compresor
    ├── OverdrivePedal.js      # Clase del overdrive
    ├── DistortionPedal.js     # Clase de distorsión
    ├── EqualizerPedal.js      # Clase del ecualizador de 3 bandas
    ├── ChorusPedal.js         # Clase del chorus
    ├── DelayPedal.js          # Clase del delay
    ├── ReverbPedal.js         # Clase del reverb
    └── AudioRecorder.js       # Clase de grabación
```

### Arquitectura de Clases

Cada pedal es una **clase ES6** independiente con:

```javascript
class Pedal {
    constructor(context)    // Inicializa nodos de audio
    toggle(state)          // Activa/desactiva el efecto
    set[Parameter](value)  // Controla parámetros
    input                  // Nodo de entrada
    output                 // Nodo de salida
}
```

### Patrón de Diseño

- **Modularidad**: Cada efecto es un módulo independiente
- **Encapsulación**: Lógica interna oculta, API pública simple
- **Composición**: Los pedales se conectan en cadena
- **Reutilización**: Los módulos pueden usarse en otros proyectos

---

## Tecnologías Utilizadas

### Web Audio API
- **AudioContext**: Motor de procesamiento de audio
- **AudioNode**: Nodos de procesamiento (Gain, Delay, etc.)
- **WaveShaperNode**: Distorsión y saturación no lineal
- **BiquadFilterNode**: Ecualización (lowshelf, peaking, highshelf)
- **DynamicsCompressorNode**: Compresión dinámica
- **ConvolverNode**: Reverberación por convolución
- **OscillatorNode**: LFO para modulación

### JavaScript ES6+
- **Modules**: Import/Export para modularidad
- **Classes**: Programación orientada a objetos
- **Async/Await**: Manejo de promesas
- **Arrow Functions**: Sintaxis moderna

### MediaStream API
- **enumerateDevices()**: Listado de dispositivos de entrada de audio
- **getUserMedia()**: Captura de audio del micrófono o dispositivo elegido
- **MediaRecorder**: Grabación de audio
- **MediaStreamDestination**: Enrutamiento de audio

### HTML5/CSS3
- **Semantic HTML**: Estructura clara (header, nav, main, footer)
- **CSS Grid/Flexbox**: Layout responsive
- **Custom Properties**: Variables CSS para color por pedal
- **SVG inline**: Iconografía vectorial sin dependencias externas

---

## Cadena de Efectos

### Orden de Procesamiento

```
Micrófono
    │
    ▼
Compresor      → Pedal 1: Nivela la dinámica
    │
    ▼
Overdrive      → Pedal 2: Saturación suave
    │
    ▼
Distorsión     → Pedal 3: Saturación agresiva
    │
    ▼
Ecualizador    → Pedal 4: Da forma al tono
    │
    ▼
Chorus         → Pedal 5: Duplicación y modulación
    │
    ▼
Delay          → Pedal 6: Eco con feedback
    │
    ▼
Reverb         → Pedal 7: Espacio y ambiente
    │
    ├──────────────┐
    ▼              ▼
Altavoces      Grabador
```

### Justificación del Orden

1. **Compresor primero**: Controla los picos antes de procesar
2. **Overdrive y Distorsión después**: Trabajan con señal nivelada
3. **Ecualizador post-saturación**: Da forma al tono ya distorsionado
4. **Chorus**: Enriquece la señal ecualizada
5. **Delay antes de Reverb**: Las repeticiones se espacializan
6. **Reverb al final**: Añade ambiente a toda la cadena

---

## Documentación Técnica

### Sistema de Bypass

Cada pedal implementa bypass mediante dos rutas paralelas:

```javascript
// Ruta de bypass (señal limpia)
input → bypassGain → output

// Ruta de efecto (señal procesada)
input → effectGain → [efecto] → output
```

**Estado OFF (Bypass)**:
- `bypassGain.gain.value = 1` (señal pasa)
- `effectGain.gain.value = 0` (efecto bloqueado)

**Estado ON (Efecto activo)**:
- `bypassGain.gain.value = 0` (señal bloqueada)
- `effectGain.gain.value = 1` (efecto pasa)

### Modelo Matemático del Compresor

`DynamicsCompressorNode` implementa un compresor de rodilla suave (soft-knee) con detector de nivel y suavizado exponencial de attack/release. Sea `x(t)` la señal de entrada y `L(t) = 20·log10(|x(t)|)` su nivel instantáneo en dB.

**Detector de nivel** (suavizado exponencial con constante de tiempo τ = attack o release según suba o baje el nivel):

```
Ldet[n] = Ldet[n-1] + (L[n] - Ldet[n-1]) · (1 - e^(-1 / (τ·Fs)))
```

**Curva estática de ganancia** (T = threshold, W = knee, R = ratio):

```
              Ldet                                   si Ldet < T - W/2
Gc(Ldet) =    Ldet + (1/R - 1)(Ldet - T + W/2)² / (2W)  si T - W/2 ≤ Ldet ≤ T + W/2
              T + (Ldet - T)/R                        si Ldet > T + W/2
```

**Reducción de ganancia y señal de salida**:

```
GR(t) = Gc(Ldet(t)) - Ldet(t)          (en dB, GR ≤ 0)
y(t)  = x(t) · 10^(GR(t)/20)
```

Valores por defecto del pedal: `T = -24 dB`, `W = 30 dB`, `R = 12`, `attack = 0.003 s`, `release = 0.25 s` (ajustables por el usuario en los rangos Threshold [-100, 0], Ratio [1, 20], Attack [0, 1] s, Release [0, 1] s).

### Algoritmo de Distorsión

Utiliza una curva de wave shaping basada en tangente hiperbólica (recorte duro):

```
curve[i] = (3 + k) · x · 20 · deg / (π + k · |x|)
```

Donde:
- `k`: Cantidad de distorsión, Drive (1-100)
- `x`: Muestra de audio normalizada (-1 a 1)
- `deg = π / 180`: Factor de conversión

La señal de salida es `y(t) = curve(x(t))` evaluada mediante `WaveShaperNode` con oversampling 2x.

### Algoritmo de Overdrive

Usa una curva de saturación suave (soft-clip), normalizada con tangente hiperbólica:

```
curve[i] = tanh(k · x) / tanh(k)         con   k = 1 + drive / 10
```

Frente a la distorsión, `tanh` se aproxima a una recta cerca de `x = 0` y solo satura gradualmente hacia los extremos, lo que produce un recorte mucho más suave. A la salida se aplica además un filtro de tono (`highshelf`, 3000 Hz, ganancia ajustable) y una ganancia de nivel:

```
y(t) = level · Tone{ tanh(k · x(t)) / tanh(k) }
```

### Ecualizador de 3 Bandas

Tres filtros biquad en cadena (graves → medios → agudos), cada uno un `BiquadFilterNode` cuya función de transferencia sigue el modelo estándar del "Audio EQ Cookbook":

```
H(z) = (b0 + b1·z⁻¹ + b2·z⁻²) / (a0 + a1·z⁻¹ + a2·z⁻²)
```

Con `ω0 = 2π·f0/Fs`, `α = sin(ω0) / (2Q)` y `A = 10^(gainDB/40)`:

**Graves — lowshelf, f0 = 200 Hz:**
```
b0 =  A[(A+1) - (A-1)cos ω0 + 2√A·α]      a0 =  (A+1) + (A-1)cos ω0 + 2√A·α
b1 = 2A[(A-1) - (A+1)cos ω0]              a1 = -2[(A-1) + (A+1)cos ω0]
b2 =  A[(A+1) - (A-1)cos ω0 - 2√A·α]      a2 =  (A+1) + (A-1)cos ω0 - 2√A·α
```

**Medios — peaking, f0 = 1000 Hz, Q = 1:**
```
b0 = 1 + α·A      a0 = 1 + α/A
b1 = -2cos ω0     a1 = -2cos ω0
b2 = 1 - α·A      a2 = 1 - α/A
```

**Agudos — highshelf, f0 = 3000 Hz:**
```
b0 =  A[(A+1) + (A-1)cos ω0 + 2√A·α]      a0 =  (A+1) - (A-1)cos ω0 + 2√A·α
b1 = -2A[(A-1) + (A+1)cos ω0]             a1 =  2[(A-1) - (A+1)cos ω0]
b2 =  A[(A+1) + (A-1)cos ω0 - 2√A·α]      a2 =  (A+1) - (A-1)cos ω0 - 2√A·α
```

Cada banda admite ganancia de -15 a +15 dB (`A = 1` cuando la ganancia es 0 dB, dejando la banda transparente).

### Chorus con LFO

El chorus modula el tiempo de un delay con un oscilador senoidal, y mezcla la señal retardada con la original:

```
τ(t) = τ0 + d · sin(2π · f_lfo · t)        (tiempo de delay modulado)
w(t) = x(t - τ(t))                        (señal retardada/modulada)
y(t) = (1 - m)·x(t) + m·w(t)               (mezcla seco/húmedo)
```

Donde `τ0 = 0.03 s` (delay base), `d` = Profundidad (0-0.01 s), `f_lfo` = Velocidad (0.1-10 Hz) y `m` = Mix (0-1).

### Modelo Matemático del Delay

Línea de retardo con retroalimentación (feedback delay line). Sea `D = round(T·Fs)` el retardo en muestras (`T` = Tiempo, 0-1 s), `fb` = Feedback (0-0.9) y `m` = Mix (0-1):

```
w[n] = x[n - D] + fb · w[n - D]           (señal húmeda recursiva)
y[n] = (1 - m)·x[n] + m·w[n]              (mezcla seco/húmedo)
```

Función de transferencia en el dominio Z:

```
H(z) = (1 - m) + m · z^(-D) / (1 - fb · z^(-D))
```

### Reverb por Convolución

Genera un impulse response sintético con decaimiento potencial y ruido blanco:

```
h[n] = r[n] · (1 - n/N)^p          n = 0 ... N-1,  r[n] ~ Uniforme(-1, 1)
```

Donde `N = Fs · Ddur` (`Ddur` = 2 segundos, `Fs` = sample rate) y `p = 2` (exponente de decaimiento). La reverberación se obtiene por convolución discreta entre la señal y el impulso, mezclada con la señal seca:

```
wet[n] = Σ (k=0 hasta N-1) x[n-k] · h[k]
y[n]   = (1 - m)·x[n] + m·wet[n]
```

Con `m` = Mix (0-1).

### Sistema de Grabación

Captura la salida final usando `MediaStreamDestination`:

```javascript
reverb.output → MediaStreamDestination → MediaRecorder → Blob → Download
```

---

## Compatibilidad

### Navegadores Soportados

| Navegador | Versión Mínima | Estado | Notas |
|-----------|----------------|--------|-------|
| Chrome    | 60+            | Completo | Recomendado |
| Edge      | 79+            | Completo | Basado en Chromium |
| Firefox   | 55+            | Completo | Excelente soporte |
| Safari    | 11+            | Parcial | Requiere permisos explícitos |
| Opera     | 47+            | Completo | Basado en Chromium |

### Características por Navegador

| Característica | Chrome | Firefox | Safari | Edge |
|----------------|--------|---------|--------|------|
| Web Audio API  | Sí     | Sí      | Sí     | Sí   |
| getUserMedia   | Sí     | Sí      | Parcial| Sí   |
| MediaRecorder  | Sí     | Sí      | No     | Sí   |
| ES6 Modules    | Sí     | Sí      | Sí     | Sí   |

### Limitaciones Conocidas

- **Safari**: Requiere interacción del usuario antes de `getUserMedia()`
- **Safari**: No soporta MediaRecorder (sin grabación)
- **Móviles**: Latencia mayor en dispositivos de gama baja
- **iOS**: Limitaciones en audio en segundo plano

---

## Desarrollo

### Metodología de Desarrollo

Este proyecto fue construido siguiendo una **metodología incremental**:

1. **Paso 1-2**: Configuración y canal limpio
2. **Paso 3-4**: Interfaz de usuario
3. **Paso 5-6**: Efectos básicos (Distorsión, Delay, Compresor)
4. **Paso 7**: Sistema de bypass
5. **Paso 8**: Efectos complejos (Chorus, Reverb)
6. **Paso 9**: Enrutamiento final optimizado
7. **Paso 10**: Refactorización y modularización
8. **Extra**: Sistema de grabación, selección de dispositivo, Overdrive, Ecualizador y rediseño de interfaz

### Añadir Nuevos Efectos

Para añadir un nuevo efecto:

1. Crea un nuevo módulo en `/modules/NuevoEfecto.js`
2. Implementa la clase con la estructura estándar
3. Importa en `main.js`
4. Añade UI en `index.html`
5. Conecta en la cadena de audio

Ejemplo de plantilla:

```javascript
export class NuevoEfecto {
    constructor(context) {
        this.context = context;
        this.input = context.createGain();
        this.output = context.createGain();
        this.bypassGain = context.createGain();
        this.effectGain = context.createGain();
        
        // Tu lógica aquí
        
        this.bypassGain.gain.value = 1;
        this.effectGain.gain.value = 0;
    }
    
    toggle(state) {
        if (state) {
            this.bypassGain.gain.setValueAtTime(0, this.context.currentTime);
            this.effectGain.gain.setValueAtTime(1, this.context.currentTime);
        } else {
            this.bypassGain.gain.setValueAtTime(1, this.context.currentTime);
            this.effectGain.gain.setValueAtTime(0, this.context.currentTime);
        }
    }
}
```

### Testing

Para probar el proyecto:

1. **Prueba de dispositivos**: Verifica que se detecten todos los dispositivos de entrada
2. **Prueba de audio**: Verifica que se capture correctamente
3. **Prueba de efectos**: Activa cada pedal individualmente
4. **Prueba de bypass**: Verifica que el bypass funcione
5. **Prueba de grabación**: Graba y reproduce el archivo
6. **Prueba de navegadores**: Prueba en diferentes navegadores

---

## Documentación Adicional

- **[instructivo.md](./instructivo.md)**: Guía paso a paso para usuarios
- **Comentarios en código**: Cada módulo está documentado
- **Ejemplos**: Ver `main.js` para uso de las clases

---

## Licencia

Este proyecto es de **uso educativo y libre**.

Puedes:
- Usar el código en proyectos personales
- Modificar y adaptar el código
- Aprender de la implementación
- Compartir y distribuir

---

## Contribuciones

Las contribuciones son bienvenidas. Puedes:

- Reportar bugs
- Sugerir nuevas características
- Enviar pull requests
- Mejorar la documentación
- Mejorar la interfaz

---

## Agradecimientos

- **Web Audio API**: Por hacer posible el audio en el navegador
- **Comunidad de desarrolladores**: Por compartir conocimiento
- **Profesores de guitarra que he tenido**: Por tanto apoyo aunque lo haya dejado un tiempo
- **A mis ganas de hacer algo por mí**: Porque entre pensarlo y ejecutarlo es un paso grande
- **A Claude**: Por el diseño de la interfaz y completar los cálculos, grande
- **A mis amigos y gran amor**: Por revisar y dar su crítiva aparte de apoyarme con correciones jaja, los TQM
- **A Isabel y Carlos**: Por siempre estar para mí, los quiero como no tienen idea y los extraño cada día <3
- **A mi familia**: Por llevarme a clases, conseguirme todo lo que necesitaba y por ellos tener lo que tengo ahora, los quiero
---

## Contacto y Soporte

Para preguntas, sugerencias o reportar problemas:

- Abre un issue en el repositorio
- Revisa la documentación en `instructivo.md`
- Consulta los comentarios en el código

---
