// modules/ReverbPedal.js
export class ReverbPedal {
    constructor(context) {
        this.context = context;

        // Nodos internos
        this.input = context.createGain();
        this.output = context.createGain();
        this.bypassGain = context.createGain();
        this.effectGain = context.createGain();
        
        this.reverb = context.createConvolver();
        this.dryGain = context.createGain();
        this.wetGain = context.createGain();

        // Configuración inicial
        this.reverb.buffer = this.createReverbImpulse(context, 2, 2);
        this.dryGain.gain.value = 0.7;
        this.wetGain.gain.value = 0.3;

        // Enrutamiento interno
        this.input.connect(this.bypassGain);
        this.input.connect(this.effectGain);
        
        // Bypass directo
        this.bypassGain.connect(this.output);
        
        // Efecto con dry/wet
        this.effectGain.connect(this.dryGain);
        this.effectGain.connect(this.reverb);
        
        this.reverb.connect(this.wetGain);
        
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

    // Método para controlar el mix
    setMix(value) {
        this.dryGain.gain.value = 1 - value;
        this.wetGain.gain.value = value;
    }

    // Función para crear impulse response sintético
    createReverbImpulse(context, duration = 2, decay = 2) {
        const sampleRate = context.sampleRate;
        const length = sampleRate * duration;
        const impulse = context.createBuffer(2, length, sampleRate);
        
        for (let channel = 0; channel < 2; channel++) {
            const channelData = impulse.getChannelData(channel);
            for (let i = 0; i < length; i++) {
                channelData[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, decay);
            }
        }
        return impulse;
    }
}
