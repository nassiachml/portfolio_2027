/** Mouvement commun aux points et aux liaisons, pour qu'ils restent attachés. */
const motion = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  varying float vDepth;

  vec3 animate(vec3 p) {
    vec3 n = normalize(p);
    float wave = sin(n.x * 3.1 + uTime * 0.55) * sin(n.y * 2.7 - uTime * 0.42) * sin(n.z * 3.4 + uTime * 0.33);
    p += n * (wave * 0.055 + uScroll * 0.3);
    float a = uTime * 0.07;
    p.xz = mat2(cos(a), -sin(a), sin(a), cos(a)) * p.xz;
    return p;
  }

  vec4 project(vec3 p) {
    vec4 view = modelViewMatrix * vec4(p, 1.0);
    // 0 : face arrière, 1 : face avant.
    vDepth = smoothstep(-5.2, -3.0, view.z);
    return projectionMatrix * view;
  }
`;

export const pointVertex = /* glsl */ `
  ${motion}
  uniform float uPixelRatio;
  attribute float aSeed;
  varying float vSeed;
  void main() {
    vSeed = aSeed;
    gl_Position = project(animate(position));
    float size = mix(1.7, 4.3, vDepth) * mix(0.7, 1.5, aSeed * aSeed);
    gl_PointSize = max(size * uPixelRatio, 1.0);
  }
`;

export const pointFragment = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  varying float vDepth;
  varying float vSeed;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float disc = smoothstep(0.5, 0.18, d);
    float twinkle = 0.72 + 0.28 * sin(uTime * (0.6 + vSeed) + vSeed * 40.0);
    vec3 color = mix(vec3(0.09, 0.4, 0.5), vec3(0.133, 0.827, 0.933), vDepth);
    color = mix(color, vec3(0.78, 0.97, 1.0), step(0.86, vSeed) * vDepth);
    float alpha = disc * twinkle * mix(0.4, 1.0, vDepth) * (1.0 - uScroll * 0.8);
    gl_FragColor = vec4(color, alpha);
  }
`;

export const lineVertex = /* glsl */ `
  ${motion}
  attribute float aAlong;
  attribute float aSeed;
  varying float vAlong;
  varying float vSeed;
  void main() {
    vAlong = aAlong;
    vSeed = aSeed;
    gl_Position = project(animate(position));
  }
`;

export const lineFragment = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  varying float vDepth;
  varying float vAlong;
  varying float vSeed;
  void main() {
    // Une impulsion parcourt la liaison, puis marque une longue pause.
    float head = fract(uTime * 0.09 + vSeed) * 6.0;
    float pulse = smoothstep(0.3, 0.0, abs(vAlong - head)) * step(head, 1.3);
    float alpha = (0.24 + pulse * 0.76) * mix(0.25, 1.0, vDepth) * (1.0 - uScroll);
    gl_FragColor = vec4(mix(vec3(0.133, 0.827, 0.933), vec3(0.8, 0.98, 1.0), pulse), alpha);
  }
`;

export const orbitVertex = /* glsl */ `
  attribute float aAlong;
  varying float vAlong;
  varying float vDepth;
  void main() {
    vAlong = aAlong;
    vec4 view = modelViewMatrix * vec4(position, 1.0);
    vDepth = smoothstep(-5.4, -2.8, view.z);
    gl_Position = projectionMatrix * view;
  }
`;

export const orbitFragment = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  varying float vAlong;
  varying float vDepth;
  void main() {
    float trail = pow(1.0 - fract(uTime * 0.05 - vAlong), 14.0);
    float alpha = (0.16 + trail * 0.8) * mix(0.35, 1.0, vDepth) * (1.0 - uScroll);
    gl_FragColor = vec4(0.404, 0.91, 0.976, alpha);
  }
`;
