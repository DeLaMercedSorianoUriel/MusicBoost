// modules/OverdrivePedal.js
export class OverdrivePedal {
    constructor(context) {
        this.context = context;

        // Nodos internos
        this.input = context.createGain();
        this.output = context.createGain();
        this.bypassGain = context.createGain();
        this.effectGain = context.createGain();
        this.waveshaper = context.createWaveShaper();
        this.tone = context.createBiquadFilter();
        this.level = context.createGain();

        // Configuración inicial: saturación suave tipo "Tube Screamer"
        this.waveshaper.curve = this.makeOverdriveCurve(30);
        this.waveshaper.oversample = '2x'; // '4x' añade más retardo de grupo del necesario aquí

        this.tone.type = 'highshelf';
        this.tone.frequency.value = 3000;
        this.tone.gain.value = 0;

        this.level.gain.value = 1;

        // Enrutamiento interno
        this.input.connect(this.bypassGain);
        this.input.connect(this.effectGain);
        this.effectGain.connect(this.waveshaper);
        this.waveshaper.connect(this.tone);
        this.tone.connect(this.level);
        this.level.connect(this.output);
        this.bypassGain.connect(this.output);

        // Empezar en bypass
        this.bypassGain.gain.value = 1;
        this.effectGain.gain.value = 0;
    }

    // Método para encender/apagar
    toggle(state) {
        if (state) { // ON
            this.bypassGain.gain.setValueAtTime(0, this.context.currentTime);
            this.effectGain.gain.setValueAtTime(1, this.context.currentTime);
        } else { // OFF (Bypass)
            this.bypassGain.gain.setValueAtTime(1, this.context.currentTime);
            this.effectGain.gain.setValueAtTime(0, this.context.currentTime);
        }
    }

    // Método para controlar el drive (1-100)
    setDrive(amount) {
        this.waveshaper.curve = this.makeOverdriveCurve(amount);
    }

    // Método para controlar el brillo (-15 a 15 dB)
    setTone(value) {
        this.tone.gain.value = value;
    }

    // Método para controlar el nivel de salida (0-2)
    setLevel(value) {
        this.level.gain.value = value;
    }

    // Curva de saturación suave (soft-clip con tangente hiperbólica normalizada)
    makeOverdriveCurve(amount) {
        const drive = typeof amount === 'number' ? amount : 30;
        const k = 1 + drive / 10; // Rango suave, sin llegar al recorte duro de la distorsión
        const n_samples = 44100;
        const curve = new Float32Array(n_samples);
        for (let i = 0; i < n_samples; i++) {
            const x = i * 2 / n_samples - 1;
            curve[i] = Math.tanh(k * x) / Math.tanh(k);
        }
        return curve;
    }
}
