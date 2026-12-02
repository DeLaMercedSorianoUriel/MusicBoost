// modules/CompressorPedal.js
export class CompressorPedal {
    constructor(context) {
        this.context = context;

        // Nodos internos
        this.input = context.createGain();
        this.output = context.createGain();
        this.bypassGain = context.createGain();
        this.effectGain = context.createGain();
        this.compressor = context.createDynamicsCompressor();

        // Configuración inicial
        this.compressor.threshold.value = -24;
        this.compressor.knee.value = 30;
        this.compressor.ratio.value = 12;
        this.compressor.attack.value = 0.003;
        this.compressor.release.value = 0.25;

        // Enrutamiento interno
        this.input.connect(this.bypassGain);
        this.input.connect(this.effectGain);
        this.effectGain.connect(this.compressor);
        this.compressor.connect(this.output);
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

    // Métodos para controlar parámetros
    setThreshold(value) {
        this.compressor.threshold.value = value;
    }

    setRatio(value) {
        this.compressor.ratio.value = value;
    }

    setAttack(value) {
        this.compressor.attack.value = value;
    }

    setRelease(value) {
        this.compressor.release.value = value;
    }
}
