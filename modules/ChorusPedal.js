// modules/ChorusPedal.js
export class ChorusPedal {
    constructor(context) {
        this.context = context;

        // Nodos internos
        this.input = context.createGain();
        this.output = context.createGain();
        this.bypassGain = context.createGain();
        this.effectGain = context.createGain();
        
        this.chorusDelay = context.createDelay();
        this.chorusLFO = context.createOscillator();
        this.chorusDepth = context.createGain();
        this.dryGain = context.createGain();
        this.wetGain = context.createGain();

        // Configuración inicial
        this.chorusDelay.delayTime.value = 0.03; // 30ms
        this.chorusLFO.frequency.value = 1.5; // 1.5 Hz
        this.chorusLFO.type = 'sine';
        this.chorusDepth.gain.value = 0.005;
        this.dryGain.gain.value = 0.5;
        this.wetGain.gain.value = 0.5;

        // Conectar LFO al delay time
        this.chorusLFO.connect(this.chorusDepth);
        this.chorusDepth.connect(this.chorusDelay.delayTime);
        this.chorusLFO.start();

        // Enrutamiento interno
        this.input.connect(this.bypassGain);
        this.input.connect(this.effectGain);
        
        // Bypass directo
        this.bypassGain.connect(this.output);
        
        // Efecto con dry/wet
        this.effectGain.connect(this.dryGain);
        this.effectGain.connect(this.chorusDelay);
        
        this.chorusDelay.connect(this.wetGain);
        
        // Merge
        this.dryGain.connect(this.output);
        this.wetGain.connect(this.output);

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
    setRate(value) {
        this.chorusLFO.frequency.value = value;
    }

    setDepth(value) {
        this.chorusDepth.gain.value = value;
    }

    setMix(value) {
        this.dryGain.gain.value = 1 - value;
        this.wetGain.gain.value = value;
    }
}
