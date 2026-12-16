class UsbRecorderWorklet extends AudioWorkletProcessor {
  constructor() {
    super();
    this.recording = false;
    this.port.onmessage = (event) => {
      if (event.data && typeof event.data.recording === 'boolean') {
        this.recording = event.data.recording;
      }
    };
  }

  process(inputs) {
    if (!this.recording) return true;
    const input = inputs[0];
    if (!input || input.length === 0) return true;

    const ch0 = input[0];
    const ch1 = input.length > 1 ? input[1] : ch0;
    if (!ch0 || ch0.length === 0) return true;

    const left = new Float32Array(ch0);
    const right = new Float32Array(ch1);
    this.port.postMessage(
      { left, right, time: currentTime },
      [left.buffer, right.buffer]
    );
    return true;
  }
}

registerProcessor('usb-recorder-worklet', UsbRecorderWorklet);

