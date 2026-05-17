/**
 * Quantum Audio Synthesis Engine v2.0
 * Generational Presence & Harmonic Coherence
 */

class QuantumAudioEngine {
    private ctx: AudioContext | null = null;
    private masterGain: GainNode | null = null;
    private oscillators: { [key: string]: OscillatorNode } = {};
    private generationFrequencies = {
        G0: 440.0, // Self - Unity
        G1: 349.23, // Parents - Support
        G2: 261.63, // Grandparents - Foundation
        G3: 196.0,  // Great-Grandparents - Heritage
        G4: 146.83, // Ancestors - Root
        G5: 104.0   // Deep Ancestry - Primordial
    };

    constructor() {
        if (typeof window !== 'undefined') {
            this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
            this.masterGain = this.ctx.createGain();
            this.masterGain.connect(this.ctx.destination);
            this.masterGain.gain.value = 0.1;
        }
    }

    public async initialize() {
        if (this.ctx?.state === 'suspended') {
            await this.ctx.resume();
        }
    }

    public startGeneration(id: keyof typeof this.generationFrequencies) {
        if (!this.ctx || !this.masterGain) return;

        if (this.oscillators[id]) return;

        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(this.generationFrequencies[id], this.ctx.currentTime);
        
        gain.gain.setValueAtTime(0, this.ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.1, this.ctx.currentTime + 2);

        osc.connect(gain);
        gain.connect(this.masterGain);
        
        osc.start();
        this.oscillators[id] = osc;
    }

    public stopGeneration(id: keyof typeof this.generationFrequencies) {
        if (this.oscillators[id]) {
            this.oscillators[id].stop();
            delete this.oscillators[id];
        }
    }

    public setIntensity(val: number) {
        if (this.masterGain) {
            this.masterGain.gain.setTargetAtTime(val * 0.2, this.ctx?.currentTime || 0, 0.5);
        }
    }

    public stopAll() {
        Object.keys(this.oscillators).forEach(id => this.stopGeneration(id as any));
    }
}

export const quantumAudio = new QuantumAudioEngine();
