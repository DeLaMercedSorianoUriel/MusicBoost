// modules/DistortionPedal.js
export class DistortionPedal {
    constructor(context) {
        this.context = context;

        // Nodos internos
        this.input = context.createGain();
        this.output = context.createGain();
        this.bypassGain = context.createGain();
        this.effectGain = context.createGain();
        this.distortion = context.createWaveShaper();

        // Configuración inicial
        this.distortion.curve = this.makeDistortionCurve(50);
        this.distortion.oversample = '2x'; // '4x' añade más retardo de grupo del necesario aquí

        // Enrutamiento interno
        this.input.connect(this.bypassGain);
        this.input.connect(this.effectGain);
        this.effectGain.connect(this.distortion);
        this.distortion.connect(this.output);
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

    // Método para controlar el drive
    setAmount(amount) {
        this.distortion.curve = this.makeDistortionCurve(amount);
    }

    // Función para crear la curva de distorsión
    makeDistortionCurve(amount) {
        let k = typeof amount === 'number' ? amount : 50;
        let n_samples = 44100;
        let curve = new Float32Array(n_samples);
        let deg = Math.PI / 180;
        let i = 0;
        let x;
        for ( ; i < n_samples; ++i ) {
            x = i * 2 / n_samples - 1;
            curve[i] = ( 3 + k ) * x * 20 * deg / ( Math.PI + k * Math.abs(x) );
        }
        return curve;
    }
}
