// modules/DelayPedal.js
export class DelayPedal {
    constructor(context) {
        this.context = context;

        // Nodos internos
        this.input = context.createGain();
        this.output = context.createGain();
        this.bypassGain = context.createGain();
        this.effectGain = context.createGain();
        
        this.delayNode = context.createDelay();
        this.feedbackGain = context.createGain();
        this.dryGain = context.createGain();
        this.wetGain = context.createGain();

        // Configuración inicial
        this.delayNode.delayTime.value = 0.5;
        this.feedbackGain.gain.value = 0.4;
        this.dryGain.gain.value = 0.5;
        this.wetGain.gain.value = 0.5;

        // Enrutamiento interno
        this.input.connect(this.bypassGain);
        this.input.connect(this.effectGain);
        
        // Bypass directo
        this.bypassGain.connect(this.output);
        
        // Efecto con dry/wet
        this.effectGain.connect(this.dryGain);
        this.effectGain.connect(this.delayNode);
        
        // Feedback loop
        this.delayNode.connect(this.feedbackGain);
        this.feedbackGain.connect(this.delayNode);
        
        // Wet signal
        this.delayNode.connect(this.wetGain);
        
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
    setTime(value) {
        this.delayNode.delayTime.value = value;
    }

    setFeedback(value) {
        this.feedbackGain.gain.value = value;
    }

    setMix(value) {
        this.dryGain.gain.value = 1 - value;
        this.wetGain.gain.value = value;
    }
}
