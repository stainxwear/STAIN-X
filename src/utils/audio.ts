// Web Audio API Synthesizer for high-end cinematic streetwear branding
class StreetwearAudioEngine {
  private ctx: AudioContext | null = null;
  private droneOsc1: OscillatorNode | null = null;
  private droneOsc2: OscillatorNode | null = null;
  private filter: BiquadFilterNode | null = null;
  private masterGain: GainNode | null = null;
  private isCurrentlyPlaying: boolean = false;

  constructor() {
    // Lazy initialized on interaction
  }

  private init() {
    if (this.ctx) return;
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;
    
    this.ctx = new AudioContextClass();
    
    // Setup low-pass filter for massive deep-ocean drone feel
    this.filter = this.ctx.createBiquadFilter();
    this.filter.type = "lowpass";
    this.filter.frequency.setValueAtTime(80, this.ctx.currentTime);
    this.filter.Q.setValueAtTime(4.0, this.ctx.currentTime);

    // Master Volume configuration
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(0.0, this.ctx.currentTime); // Fade in on play

    this.filter.connect(this.masterGain);
    this.masterGain.connect(this.ctx.destination);
  }

  public toggleDrone(on: boolean): boolean {
    try {
      this.init();
      if (!this.ctx || !this.masterGain || !this.filter) return false;

      // Resume context if suspended
      if (this.ctx.state === "suspended") {
        this.ctx.resume();
      }

      if (on) {
        if (this.isCurrentlyPlaying) return true;

        // Subwoofer layer: Sine at 55Hz (A1 note for industrial authority)
        this.droneOsc1 = this.ctx.createOscillator();
        this.droneOsc1.type = "sine";
        this.droneOsc1.frequency.setValueAtTime(55, this.ctx.currentTime);

        // Tech layer: Sawtooth at 110Hz (A2) filtered down for deep cyber industrial hum
        this.droneOsc2 = this.ctx.createOscillator();
        this.droneOsc2.type = "sawtooth";
        this.droneOsc2.frequency.setValueAtTime(110.5, this.ctx.currentTime); // Slight detune

        // Modulator for slow wave movement (resembling breath focus loops)
        const lfo = this.ctx.createOscillator();
        lfo.type = "sine";
        lfo.frequency.setValueAtTime(0.18, this.ctx.currentTime); // Very slow breath loop
        const lfoGain = this.ctx.createGain();
        lfoGain.gain.setValueAtTime(25, this.ctx.currentTime); // Swing the frequency by 25Hz

        lfo.connect(lfoGain);
        if (this.filter.frequency) {
          lfoGain.connect(this.filter.frequency);
        }

        // Connect everything to the low-pass filter
        this.droneOsc1.connect(this.filter);
        this.droneOsc2.connect(this.filter);

        lfo.start();
        this.droneOsc1.start();
        this.droneOsc2.start();

        // Fade in volume slowly to prevent pops
        this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
        this.masterGain.gain.setValueAtTime(0.0, this.ctx.currentTime);
        this.masterGain.gain.linearRampToValueAtTime(0.28, this.ctx.currentTime + 2.5);

        this.isCurrentlyPlaying = true;
        return true;
      } else {
        if (!this.isCurrentlyPlaying) return false;

        // Fade out before stopping
        this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
        this.masterGain.gain.linearRampToValueAtTime(0.0, this.ctx.currentTime + 0.8);

        setTimeout(() => {
          try {
            if (this.droneOsc1) {
              this.droneOsc1.stop();
              this.droneOsc1.disconnect();
            }
            if (this.droneOsc2) {
              this.droneOsc2.stop();
              this.droneOsc2.disconnect();
            }
            this.droneOsc1 = null;
            this.droneOsc2 = null;
          } catch(e) {}
        }, 900);

        this.isCurrentlyPlaying = false;
        return false;
      }
    } catch (e) {
      console.warn("AudioContext failed to boot:", e);
      return false;
    }
  }

  // Play micro click sound for brutalist UI interaction
  public playTacticalClick() {
    try {
      this.init();
      if (!this.ctx) return;
      if (this.ctx.state === "suspended") {
        this.ctx.resume();
      }

      // Quick synthetic mechanical tap
      const clickOsc = this.ctx.createOscillator();
      const clickGain = this.ctx.createGain();

      clickOsc.type = "triangle";
      clickOsc.frequency.setValueAtTime(400, this.ctx.currentTime);
      clickOsc.frequency.exponentialRampToValueAtTime(10, this.ctx.currentTime + 0.08);

      clickGain.gain.setValueAtTime(0.04, this.ctx.currentTime);
      clickGain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.08);

      clickOsc.connect(clickGain);
      clickGain.connect(this.ctx.destination);

      clickOsc.start();
      clickOsc.stop(this.ctx.currentTime + 0.09);
    } catch (e) {}
  }

  // Play static white noise wave for custom popup display
  public playCyberStatic() {
    try {
      this.init();
      if (!this.ctx) return;
      if (this.ctx.state === "suspended") {
        this.ctx.resume();
      }

      // Generate brief digital static pulse
      const bufferSize = this.ctx.sampleRate * 0.12; // 120ms
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      const staticSource = this.ctx.createBufferSource();
      staticSource.buffer = buffer;

      const staticFilter = this.ctx.createBiquadFilter();
      staticFilter.type = "bandpass";
      staticFilter.frequency.setValueAtTime(1800, this.ctx.currentTime);

      const staticGain = this.ctx.createGain();
      staticGain.gain.setValueAtTime(0.02, this.ctx.currentTime);
      staticGain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.12);

      staticSource.connect(staticFilter);
      staticFilter.connect(staticGain);
      staticGain.connect(this.ctx.destination);

      staticSource.start();
    } catch (e) {}
  }
}

export const STX_AUDIO = new StreetwearAudioEngine();
