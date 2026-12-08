export function applyGravity(body, dt, gravity = 1100) { body.vy += gravity * dt; body.y += body.vy * dt; }
