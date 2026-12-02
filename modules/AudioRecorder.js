// modules/AudioRecorder.js
export class AudioRecorder {
    constructor(context, sourceNode) {
        this.context = context;
        this.sourceNode = sourceNode;
        this.mediaRecorder = null;
        this.chunks = [];
        this.isRecording = false;
    }

    async start() {
        if (this.isRecording) return;

        // Crear un MediaStreamDestination para capturar el audio procesado
        const destination = this.context.createMediaStreamDestination();

        // Conectar el nodo fuente al destino de grabación
        this.sourceNode.connect(destination);

        // MediaRecorder no puede generar MP3 directamente: se graba en WebM/Opus
        // y luego se convierte a MP3 al detener la grabación (ver stop()).
        this.mediaRecorder = new MediaRecorder(destination.stream, {
            mimeType: 'audio/webm;codecs=opus'
        });

        this.chunks = [];

        // Evento cuando hay datos disponibles
        this.mediaRecorder.ondataavailable = (e) => {
            if (e.data.size > 0) {
                this.chunks.push(e.data);
            }
        };

        // Evento cuando termina la grabación: se convierte el WebM capturado a MP3
        this.mediaRecorder.onstop = async () => {
            const webmBlob = new Blob(this.chunks, { type: 'audio/webm' });
            try {
                const mp3Blob = await this.encodeToMp3(webmBlob);
                this.downloadRecording(mp3Blob, 'mp3');
            } catch (err) {
                console.error('No se pudo convertir a MP3, se descarga en WebM:', err);
                this.downloadRecording(webmBlob, 'webm');
            }
        };

        // Iniciar grabación
        this.mediaRecorder.start();
        this.isRecording = true;
        console.log('Grabación iniciada');
    }

    stop() {
        if (!this.isRecording || !this.mediaRecorder) return;

        this.mediaRecorder.stop();
        this.isRecording = false;
        console.log('Grabación detenida');
    }

    // Decodifica el WebM grabado a PCM y lo codifica a MP3 con lamejs (modules/vendor/lame.min.js)
    async encodeToMp3(webmBlob) {
        const arrayBuffer = await webmBlob.arrayBuffer();
        const audioBuffer = await this.context.decodeAudioData(arrayBuffer);

        const channels = Math.min(audioBuffer.numberOfChannels, 2);
        const sampleRate = audioBuffer.sampleRate;
        const kbps = 128;

        const mp3Encoder = new lamejs.Mp3Encoder(channels, sampleRate, kbps);
        const left = this.floatTo16BitPCM(audioBuffer.getChannelData(0));
        const right = channels === 2 ? this.floatTo16BitPCM(audioBuffer.getChannelData(1)) : null;

        const sampleBlockSize = 1152;
        const mp3Chunks = [];

        for (let i = 0; i < left.length; i += sampleBlockSize) {
            const leftChunk = left.subarray(i, i + sampleBlockSize);
            const mp3buf = channels === 2
                ? mp3Encoder.encodeBuffer(leftChunk, right.subarray(i, i + sampleBlockSize))
                : mp3Encoder.encodeBuffer(leftChunk);
            if (mp3buf.length > 0) mp3Chunks.push(mp3buf);
        }

        const finalBuf = mp3Encoder.flush();
        if (finalBuf.length > 0) mp3Chunks.push(finalBuf);

        return new Blob(mp3Chunks, { type: 'audio/mp3' });
    }

    // Convierte muestras Float32 (-1 a 1) al formato Int16 que espera el codificador MP3
    floatTo16BitPCM(float32Array) {
        const int16Array = new Int16Array(float32Array.length);
        for (let i = 0; i < float32Array.length; i++) {
            const s = Math.max(-1, Math.min(1, float32Array[i]));
            int16Array[i] = s < 0 ? s * 0x8000 : s * 0x7FFF;
        }
        return int16Array;
    }

    downloadRecording(blob, extension) {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.style.display = 'none';
        a.href = url;
        a.download = `pedalera-recording-${Date.now()}.${extension}`;
        document.body.appendChild(a);
        a.click();

        // Limpiar
        setTimeout(() => {
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        }, 100);
    }

    getStatus() {
        return this.isRecording;
    }
}
