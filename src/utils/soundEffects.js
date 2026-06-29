let audioContext;

const getAudioContext = () => {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return null;

  audioContext = audioContext || new AudioContext();
  if (audioContext.state === 'suspended') {
    audioContext.resume();
  }

  return audioContext;
};

export const playIgnitionSound = () => {
  const context = getAudioContext();
  if (!context) return;

  const now = context.currentTime;
  const master = context.createGain();
  master.gain.setValueAtTime(0.0001, now);
  master.gain.exponentialRampToValueAtTime(0.22, now + 0.012);
  master.gain.exponentialRampToValueAtTime(0.0001, now + 0.72);
  master.connect(context.destination);

  const spark = context.createOscillator();
  const sparkGain = context.createGain();
  spark.type = 'square';
  spark.frequency.setValueAtTime(1600, now);
  spark.frequency.exponentialRampToValueAtTime(180, now + 0.11);
  sparkGain.gain.setValueAtTime(0.12, now);
  sparkGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
  spark.connect(sparkGain);
  sparkGain.connect(master);
  spark.start(now);
  spark.stop(now + 0.13);

  const buffer = context.createBuffer(1, context.sampleRate * 0.65, context.sampleRate);
  const data = buffer.getChannelData(0);
  for (let index = 0; index < data.length; index += 1) {
    const fade = 1 - index / data.length;
    data[index] = (Math.random() * 2 - 1) * fade;
  }

  const flame = context.createBufferSource();
  const filter = context.createBiquadFilter();
  const flameGain = context.createGain();
  flame.buffer = buffer;
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(1100, now);
  filter.frequency.exponentialRampToValueAtTime(280, now + 0.62);
  flameGain.gain.setValueAtTime(0.0001, now);
  flameGain.gain.exponentialRampToValueAtTime(0.28, now + 0.08);
  flameGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.65);
  flame.connect(filter);
  filter.connect(flameGain);
  flameGain.connect(master);
  flame.start(now + 0.035);
};
