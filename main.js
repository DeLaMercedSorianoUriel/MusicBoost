// main.js
import { CompressorPedal } from './modules/CompressorPedal.js';
import { OverdrivePedal } from './modules/OverdrivePedal.js';
import { DistortionPedal } from './modules/DistortionPedal.js';
import { EqualizerPedal } from './modules/EqualizerPedal.js';
import { ChorusPedal } from './modules/ChorusPedal.js';
import { DelayPedal } from './modules/DelayPedal.js';
import { ReverbPedal } from './modules/ReverbPedal.js';
import { AudioRecorder } from './modules/AudioRecorder.js';

const startButton = document.getElementById('startButton');
const recordButton = document.getElementById('recordButton');
const stopRecordButton = document.getElementById('stopRecordButton');
const deviceSelectorContainer = document.getElementById('deviceSelectorContainer');
const deviceSelect = document.getElementById('deviceSelect');
const confirmDeviceButton = document.getElementById('confirmDeviceButton');

let audioContext;
let micSource;
let compressor, overdrive, distortion, equalizer, chorus, delay, reverb;
let recorder;

// Conecta un slider a su función de control y al texto que muestra su valor actual
function bindRange(inputId, valueId, onChange, format = (v) => v) {
    const input = document.getElementById(inputId);
    const valueEl = document.getElementById(valueId);
    const update = (raw) => {
        const value = Number(raw);
        onChange(value);
        valueEl.textContent = format(value);
    };
    input.addEventListener('input', (e) => update(e.target.value));
    update(input.value);
}

// Paso 1: al pulsar el botón, se piden permisos y se listan los dispositivos de entrada disponibles
startButton.addEventListener('click', async () => {
    startButton.disabled = true;
    startButton.textContent = "Verificando...";

    try {
        // Se solicita un stream genérico solo para desbloquear los nombres de los dispositivos
        const tempStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const devices = await navigator.mediaDevices.enumerateDevices();
        const audioInputs = devices.filter(d => d.kind === 'audioinput');

        // Ya no se necesita este stream temporal
        tempStream.getTracks().forEach(track => track.stop());

        if (audioInputs.length === 0) {
            alert('No se encontró ningún dispositivo de entrada de audio.');
            startButton.disabled = false;
            startButton.textContent = "Verificar Dispositivos";
            return;
        }

        if (audioInputs.length === 1) {
            // Un solo dispositivo disponible: se usa directamente, sin necesidad de elegir
            await initAudio(audioInputs[0].deviceId);
            return;
        }

        // Más de un dispositivo: se debe elegir uno antes de continuar
        deviceSelect.innerHTML = '';
        audioInputs.forEach((device, index) => {
            const option = document.createElement('option');
            option.value = device.deviceId;
            option.textContent = device.label || `Micrófono ${index + 1}`;
            deviceSelect.appendChild(option);
        });

        deviceSelectorContainer.style.display = 'flex';
        startButton.style.display = 'none';

    } catch (err) {
        console.error('Error al listar dispositivos de audio:', err);
        alert('No se pudo acceder al micrófono.');
        startButton.disabled = false;
        startButton.textContent = "Verificar Dispositivos";
    }
});

// Paso 2 (solo si hay más de un dispositivo): confirmar el dispositivo elegido e iniciar el audio
confirmDeviceButton.addEventListener('click', async () => {
    const selectedDeviceId = deviceSelect.value;
    confirmDeviceButton.disabled = true;
    await initAudio(selectedDeviceId);
});

// Inicializa el contexto de audio y la cadena de pedales usando el dispositivo elegido
async function initAudio(deviceId) {
    if (!audioContext) {
        // latencyHint: 0 le pide al navegador el buffer de salida más pequeño posible
        // (en vez de 'interactive', que deja margen para evitar cortes en equipos lentos)
        audioContext = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 0 });
    }

    try {
        const stream = await navigator.mediaDevices.getUserMedia({
            audio: {
                deviceId: deviceId ? { exact: deviceId } : undefined,
                // Opciones para mejorar calidad de guitarra y minimizar la latencia:
                // el eco/ruido/ganancia automáticos añaden buffers de procesamiento extra
                echoCancellation: false,
                noiseSuppression: false,
                autoGainControl: false,
                latency: 0
            }
        });

        // Crear el nodo fuente desde el stream del micrófono
        micSource = audioContext.createMediaStreamSource(stream);

        // Crear instancias de los pedales
        compressor = new CompressorPedal(audioContext);
        overdrive = new OverdrivePedal(audioContext);
        distortion = new DistortionPedal(audioContext);
        equalizer = new EqualizerPedal(audioContext);
        chorus = new ChorusPedal(audioContext);
        delay = new DelayPedal(audioContext);
        reverb = new ReverbPedal(audioContext);

        // Conectar la cadena principal
        // Orden: Compresor → Overdrive → Distorsión → Ecualizador → Chorus → Delay → Reverb
        micSource.connect(compressor.input);
        compressor.output.connect(overdrive.input);
        overdrive.output.connect(distortion.input);
        distortion.output.connect(equalizer.input);
        equalizer.output.connect(chorus.input);
        chorus.output.connect(delay.input);
        delay.output.connect(reverb.input);
        reverb.output.connect(audioContext.destination);

        // Conectar la UI - Compresor
        document.getElementById('comp-toggle').addEventListener('change', (e) => {
            compressor.toggle(e.target.checked);
        });
        compressor.toggle(document.getElementById('comp-toggle').checked);
        bindRange('comp-threshold', 'comp-threshold-value', v => compressor.setThreshold(v));
        bindRange('comp-ratio', 'comp-ratio-value', v => compressor.setRatio(v));
        bindRange('comp-attack', 'comp-attack-value', v => compressor.setAttack(v), v => v.toFixed(3));
        bindRange('comp-release', 'comp-release-value', v => compressor.setRelease(v), v => v.toFixed(2));

        // Conectar la UI - Overdrive
        document.getElementById('od-toggle').addEventListener('change', (e) => {
            overdrive.toggle(e.target.checked);
        });
        overdrive.toggle(document.getElementById('od-toggle').checked);
        bindRange('od-drive', 'od-drive-value', v => overdrive.setDrive(v));
        bindRange('od-tone', 'od-tone-value', v => overdrive.setTone(v));
        bindRange('od-level', 'od-level-value', v => overdrive.setLevel(v), v => v.toFixed(2));

        // Conectar la UI - Distorsión
        document.getElementById('dist-toggle').addEventListener('change', (e) => {
            distortion.toggle(e.target.checked);
        });
        distortion.toggle(document.getElementById('dist-toggle').checked);
        bindRange('dist-amount', 'dist-amount-value', v => distortion.setAmount(v));

        // Conectar la UI - Ecualizador
        document.getElementById('eq-toggle').addEventListener('change', (e) => {
            equalizer.toggle(e.target.checked);
        });
        equalizer.toggle(document.getElementById('eq-toggle').checked);
        bindRange('eq-bass', 'eq-bass-value', v => equalizer.setBass(v));
        bindRange('eq-mid', 'eq-mid-value', v => equalizer.setMid(v));
        bindRange('eq-treble', 'eq-treble-value', v => equalizer.setTreble(v));

        // Conectar la UI - Chorus
        document.getElementById('chorus-toggle').addEventListener('change', (e) => {
            chorus.toggle(e.target.checked);
        });
        chorus.toggle(document.getElementById('chorus-toggle').checked);
        bindRange('chorus-rate', 'chorus-rate-value', v => chorus.setRate(v), v => v.toFixed(1));
        bindRange('chorus-depth', 'chorus-depth-value', v => chorus.setDepth(v), v => v.toFixed(4));
        bindRange('chorus-mix', 'chorus-mix-value', v => chorus.setMix(v), v => v.toFixed(2));

        // Conectar la UI - Delay
        document.getElementById('delay-toggle').addEventListener('change', (e) => {
            delay.toggle(e.target.checked);
        });
        delay.toggle(document.getElementById('delay-toggle').checked);
        bindRange('delay-time', 'delay-time-value', v => delay.setTime(v), v => v.toFixed(2));
        bindRange('delay-feedback', 'delay-feedback-value', v => delay.setFeedback(v), v => v.toFixed(2));
        bindRange('delay-mix', 'delay-mix-value', v => delay.setMix(v), v => v.toFixed(2));

        // Conectar la UI - Reverb
        document.getElementById('reverb-toggle').addEventListener('change', (e) => {
            reverb.toggle(e.target.checked);
        });
        reverb.toggle(document.getElementById('reverb-toggle').checked);
        bindRange('reverb-mix', 'reverb-mix-value', v => reverb.setMix(v), v => v.toFixed(2));

        // Crear el grabador de audio (graba la salida del reverb, con todos los efectos)
        recorder = new AudioRecorder(audioContext, reverb.output);

        // Ocultar el selector de dispositivos y mostrar el estado final
        deviceSelectorContainer.style.display = 'none';
        startButton.style.display = '';
        startButton.textContent = "Audio Activado";
        startButton.disabled = true;

        // Habilitar botones de grabación solo una vez que el audio está activo
        recordButton.disabled = false;

        // Mostrar la latencia real reportada por el navegador (entrada + salida)
        const latencyEl = document.getElementById('latencyInfo');
        if (latencyEl) {
            const totalLatencyMs = (audioContext.baseLatency + (audioContext.outputLatency || 0)) * 1000;
            latencyEl.textContent = `Latencia estimada: ${totalLatencyMs.toFixed(1)} ms`;
        }

    } catch (err) {
        console.error('Error al obtener el stream de audio:', err);
        alert('No se pudo acceder al micrófono.');

        // Restaurar la UI para permitir reintentar
        deviceSelectorContainer.style.display = 'none';
        startButton.style.display = '';
        startButton.disabled = false;
        startButton.textContent = "Verificar Dispositivos";
        confirmDeviceButton.disabled = false;
    }
}

// Event listeners para grabación
recordButton.addEventListener('click', () => {
    if (recorder) {
        recorder.start();
        recordButton.disabled = true;
        recordButton.classList.add('recording');
        stopRecordButton.disabled = false;
    }
});

stopRecordButton.addEventListener('click', () => {
    if (recorder) {
        recorder.stop();
        recordButton.disabled = false;
        recordButton.classList.remove('recording');
        stopRecordButton.disabled = true;
    }
});

// IDs de todos los controles que forman una configuración (preset) de la pedalera
const PRESET_FIELDS = [
    'comp-toggle', 'comp-threshold', 'comp-ratio', 'comp-attack', 'comp-release',
    'od-toggle', 'od-drive', 'od-tone', 'od-level',
    'dist-toggle', 'dist-amount',
    'eq-toggle', 'eq-bass', 'eq-mid', 'eq-treble',
    'chorus-toggle', 'chorus-rate', 'chorus-depth', 'chorus-mix',
    'delay-toggle', 'delay-time', 'delay-feedback', 'delay-mix',
    'reverb-toggle', 'reverb-mix'
];

const exportPresetButton = document.getElementById('exportPresetButton');
const importPresetButton = document.getElementById('importPresetButton');
const importPresetInput = document.getElementById('importPresetInput');

// Exporta el estado actual de todos los pedales a un archivo CSV descargable
exportPresetButton.addEventListener('click', () => {
    const rows = ['parametro,valor'];
    PRESET_FIELDS.forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        const value = el.type === 'checkbox' ? el.checked : el.value;
        rows.push(`${id},${value}`);
    });

    const blob = new Blob([rows.join('\n')], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `pedalera-preset-${Date.now()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
});

importPresetButton.addEventListener('click', () => {
    importPresetInput.click();
});

// Importa un CSV con el mismo formato y aplica cada valor a su control correspondiente
importPresetInput.addEventListener('change', () => {
    const file = importPresetInput.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
        const lines = reader.result.split(/\r?\n/).filter(Boolean);

        lines.slice(1).forEach((line) => {
            const [rawId, rawValue] = line.split(',');
            const el = document.getElementById((rawId || '').trim());
            if (!el) return;

            const value = (rawValue || '').trim();
            if (el.type === 'checkbox') {
                el.checked = value === 'true';
                el.dispatchEvent(new Event('change'));
            } else {
                el.value = value;
                el.dispatchEvent(new Event('input'));
            }
        });
    };
    reader.readAsText(file);
    importPresetInput.value = ''; // permite volver a importar el mismo archivo
});
