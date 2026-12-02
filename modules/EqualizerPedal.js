// modules/EqualizerPedal.js
export class EqualizerPedal {
    constructor(context) {
        this.context = context;

        // Nodos internos
        this.input = context.createGain();
        this.output = context.createGain();
        this.bypassGain = context.createGain();
        this.effectGain = context.createGain();

        this.bass = context.createBiquadFilter();
        this.mid = context.createBiquadFilter();
        this.treble = context.createBiquadFilter();

        // Configuración inicial: 3 bandas (graves, medios, agudos)
        this.bass.type = 'lowshelf';
        this.bass.frequency.value = 200;
        this.bass.gain.value = 0;

        this.mid.type = 'peaking';
        this.mid.frequency.value = 1000;
        this.mid.Q.value = 1;
        this.mid.gain.value = 0;

        this.treble.type = 'highshelf';
        this.treble.frequency.value = 3000;
        this.treble.gain.value = 0;

        // Enrutamiento interno
        this.input.connect(this.bypassGain);
        this.input.connect(this.effectGain);
        this.effectGain.connect(this.bass);
        this.bass.connect(this.mid);
        this.mid.connect(this.treble);
        this.treble.connect(this.output);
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

    // Métodos para controlar cada banda (-15 a 15 dB)
    setBass(value) {
        this.bass.gain.value = value;
    }

    setMid(value) {
        this.mid.gain.value = value;
    }

    setTreble(value) {
        this.treble.gain.value = value;
    }
}
