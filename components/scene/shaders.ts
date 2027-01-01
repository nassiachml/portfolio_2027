/**
 * La scène passe devant les fonds de section et derrière les textes.
 * Chaque fragment sait sur quel fond il se trouve : encre sur l'ivoire, lumière sur le bordeaux.
 * uLight et uDark sont les limites (haut, bas) des zones claire et sombre, en pixels écran.
 */
const ground = /* glsl */ `
  uniform float uHeight;
  uniform vec2 uLight;
  uniform vec2 uDark;
  uniform float uOpacity;
  // 0 : fond clair, 1 : fond sombre, -1 : hors zone.
  float groundTone() {
    float y = uHeight - gl_FragCoord.y;
    if (y >= uDark.x && y < uDark.y) return 1.0;
    if (y >= uLight.x && y < uLight.y) return 0.0;
    return -1.0;
  }
`;

export const pointVertex = /* glsl */ `
  attribute vec3 p1;
  attribute vec3 p2;
  attribute vec3 p3;
  attribute vec3 p4;
  attribute float aSeed;
  uniform float uTime;
  uniform float uShape;
  uniform float uIntro;
  uniform float uPixel;
  uniform vec2 uPointer;
  varying float vSeed;
  varying float vDepth;

  vec3 shape(float i) {
    if (i < 0.5) return position;
    if (i < 1.5) return p1;
    if (i < 2.5) return p2;
    if (i < 3.5) return p3;
    return p4;
  }

  void main() {
    vSeed = aSeed;
    float from = floor(uShape);
    // Chaque point part à son tour : la forme se défait et se recompose.
    float t = clamp((uShape - from) * 1.6 - aSeed * 0.6, 0.0, 1.0);
    t = t * t * (3.0 - 2.0 * t);
    vec3 p = mix(shape(from), shape(min(from + 1.0, 4.0)), t);

    float loose = sin(t * 3.14159) * 0.55 + (1.0 - uIntro) * 2.2;
    vec3 drift = vec3(sin(aSeed * 91.0 + uTime * 0.5), cos(aSeed * 57.0 - uTime * 0.4), sin(aSeed * 33.0 + uTime * 0.3));
    p += drift * (0.012 + loose * (0.3 + aSeed * 0.7));

    vec4 view = modelViewMatrix * vec4(p, 1.0);
    view.xy += uPointer * (0.05 + aSeed * 0.07);
    vDepth = smoothstep(-8.0, -4.4, view.z);
    gl_Position = projectionMatrix * view;
    gl_PointSize = max(mix(1.6, 3.9, vDepth) * mix(0.65, 1.55, aSeed * aSeed * aSeed), 1.3) * uPixel;
  }
`;

export const pointFragment = /* glsl */ `
  ${ground}
  uniform float uTime;
  varying float vSeed;
  varying float vDepth;
  const vec3 BORDEAUX = vec3(0.231, 0.125, 0.153);
  const vec3 FORET = vec3(0.302, 0.353, 0.247);
  const vec3 KAKI = vec3(0.576, 0.541, 0.380);
  const vec3 IVOIRE = vec3(0.957, 0.945, 0.918);
  void main() {
    float tone = groundTone();
    if (tone < 0.0) discard;
    float disc = smoothstep(0.5, 0.32, length(gl_PointCoord - 0.5));
    float pick = fract(vSeed * 7.13);
    vec3 ink = pick < 0.5 ? BORDEAUX : (pick < 0.8 ? FORET : KAKI);
    vec3 glow = pick < 0.62 ? IVOIRE : KAKI;
    float shimmer = 0.78 + 0.22 * sin(uTime * (0.5 + vSeed) + vSeed * 50.0);
    float alpha = disc * shimmer * mix(0.35, 0.95, vDepth) * uOpacity;
    gl_FragColor = vec4(mix(ink, glow, tone), alpha);
  }
`;

export const lineVertex = /* glsl */ `
  void main() {
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const lineFragment = /* glsl */ `
  ${ground}
  uniform float uStrength;
  void main() {
    float tone = groundTone();
    if (tone < 0.0) discard;
    gl_FragColor = vec4(vec3(0.576, 0.541, 0.380), uStrength * uOpacity);
  }
`;
