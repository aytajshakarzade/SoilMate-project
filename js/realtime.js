/**
 * SoilMate – realtime.js
 * Simulated real-time sensor streaming (WebSocket mock via setInterval)
 * In production: replace connectWS() with wss://your-backend/ws
 */

class SensorStream {
  constructor() {
    this.listeners = {};
    this.running = false;
    this._interval = null;
    this.lastValues = {
      moisture: 42.5,
      pH: 6.8,
      EC: 1.25,
      NDVI: 0.62,
      temperature: 24.1,
      humidity: 58,
      battery: 72,
      speed: 0.35,
    };
  }

  on(event, cb) {
    if (!this.listeners[event]) this.listeners[event] = [];
    this.listeners[event].push(cb);
    return this;
  }

  emit(event, data) {
    (this.listeners[event] || []).forEach(cb => cb(data));
  }

  _jitter(val, range = 0.05) {
    const delta = (Math.random() - 0.5) * 2 * range;
    return parseFloat((val + delta).toFixed(3));
  }

  start(intervalMs = 2000) {
    if (this.running) return;
    this.running = true;
    this._interval = setInterval(() => {
      const v = this.lastValues;
      const update = {
        ts: Date.now(),
        moisture:    Math.min(100, Math.max(0,  this._jitter(v.moisture, 1.5))),
        pH:          Math.min(14,  Math.max(4,   this._jitter(v.pH, 0.05))),
        EC:          Math.min(5,   Math.max(0,   this._jitter(v.EC, 0.06))),
        NDVI:        Math.min(1,   Math.max(-1,  this._jitter(v.NDVI, 0.02))),
        temperature: Math.min(50,  Math.max(0,   this._jitter(v.temperature, 0.4))),
        humidity:    Math.min(100, Math.max(20,  this._jitter(v.humidity, 1))),
        battery:     Math.max(0,   v.battery - 0.05),
        speed:       Math.max(0,   Math.min(2,   this._jitter(v.speed, 0.08))),
      };
      Object.assign(this.lastValues, update);
      this.emit('data', update);
    }, intervalMs);
    return this;
  }

  stop() {
    this.running = false;
    clearInterval(this._interval);
  }
}

window.sensorStream = new SensorStream();
