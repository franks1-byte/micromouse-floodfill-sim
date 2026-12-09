export const SKETCH_META = { slug: 'micromouse-floodfill-sim', board: 'Teensy 4.0 + VL53L0X', mode: 'FLOOD_FILL' };
export function simulateStep(state, targetX, targetY, kp = 18) {
  const dx = targetX - state.x;
  const dy = targetY - state.y;
  const dist = Math.hypot(dx, dy);
  const gain = Math.min(0.65, Math.max(0.05, kp / 60));
  const nx = state.x + dx * gain;
  const ny = state.y + dy * gain;
  const err = Math.hypot(targetX - nx, targetY - ny);
  return { x: Math.round(nx * 100) / 100, y: Math.round(ny * 100) / 100, distBefore: Math.round(dist * 100) / 100, errorAfter: Math.round(err * 100) / 100 };
}
export function buildStarterCode() {
  return `// Micromouse Flood-Fill Maze Solver (Teensy 4.0 + VL53L0X)\nconst float KP = 0.30;\nfloat curX = 0, curY = 0;\nvoid setup() { Serial.begin(115200); }\nvoid loop() {\n  float errX = 150.0 - curX, errY = 100.0 - curY;\n  curX += errX * KP; curY += errY * KP;\n  Serial.println(curX); delay(20);\n}`;
}
