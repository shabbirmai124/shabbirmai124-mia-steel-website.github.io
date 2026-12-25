// Procedural WebGL2 Alpine Terrain Relief, Topographic Contours & Studio Key Light Shader
export function initHeroCanvas(canvas: HTMLCanvasElement | null): () => void {
  if (!canvas) return () => {};
  const gl = canvas.getContext('webgl2', {
    alpha: true,
    antialias: false,
    powerPreference: 'low-power',
  });
  if (!gl) return () => {};

  const vsSource = `#version 300 es
  in vec2 a_pos;
  out vec2 v_uv;
  void main() {
    v_uv = a_pos * 0.5 + 0.5;
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }`;

  const fsSource = `#version 300 es
  precision highp float;
  in vec2 v_uv;
  out vec4 outColor;

  uniform float u_time;
  uniform vec2 u_mouse;
  uniform vec2 u_res;
  uniform float u_isDark;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float val = 0.0;
    float amp = 0.55;
    val += amp * noise(p);
    p = p * 2.03 + vec2(1.7, 9.2);
    amp *= 0.48;
    val += amp * noise(p);
    p = p * 2.01 - vec2(4.3, 2.8);
    amp *= 0.48;
    val += amp * noise(p);
    return val;
  }

  float terrainHeight(vec2 p, float t) {
    vec2 drift = vec2(t * 0.022, -t * 0.014);
    float ridge = fbm(p * 1.45 + drift);
    float detail = noise(p * 3.8 - drift * 0.8) * 0.14;
    return ridge + detail;
  }

  void main() {
    vec2 uv = v_uv;
    float aspect = u_res.x / max(u_res.y, 1.0);
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);

    float h = terrainHeight(p, u_time);
    float eps = 0.014;
    float hx = terrainHeight(p + vec2(eps, 0.0), u_time);
    float hy = terrainHeight(p + vec2(0.0, eps), u_time);

    // Subtle directional alpine hillshade relief
    vec3 nrm = normalize(vec3((h - hx) / eps * 0.28, (h - hy) / eps * 0.28, 1.0));
    vec3 lightDir = normalize(vec3(-0.45, 0.55, 0.7));
    float shade = dot(nrm, lightDir) * 0.5 + 0.5;

    // Fine minor & bold major topographic contour lines
    float minorWave = abs(fract(h * 14.0) - 0.5);
    float minorLine = 1.0 - smoothstep(0.0, 0.032, minorWave);

    float majorWave = abs(fract(h * 3.5) - 0.5);
    float majorLine = 1.0 - smoothstep(0.0, 0.026, majorWave);

    // Interactive soft key light & studio spotlight behind the hero flask stage
    vec2 mPos = (u_mouse - 0.5) * vec2(aspect, 1.0);
    float mouseGlow = exp(-dot(p - mPos, p - mPos) * 2.2);

    vec2 stagePos = (vec2(0.73, 0.50) - 0.5) * vec2(aspect, 1.0);
    float stageGlow = exp(-dot(p - stagePos, p - stagePos) * 2.4);

    // Subtle radial vignette around outer edges
    float edgeDist = length((uv - 0.5) * vec2(1.08, 1.0));
    float vignette = smoothstep(0.32, 0.92, edgeDist);

    // Light palette: Architectural Mineral Paper + Alpine Slate Sage
    vec3 lightBg = vec3(0.946, 0.958, 0.950);
    vec3 lightHill = vec3(0.892, 0.916, 0.899);
    vec3 lightLine = vec3(0.24, 0.34, 0.26);
    vec3 lightGlowCol = vec3(0.992, 0.996, 0.992);

    // Dark palette: Honed Basalt + Brushed Pine Sage
    vec3 darkBg = vec3(0.044, 0.058, 0.052);
    vec3 darkHill = vec3(0.088, 0.116, 0.098);
    vec3 darkLine = vec3(0.46, 0.62, 0.49);
    vec3 darkGlowCol = vec3(0.20, 0.30, 0.22);

    vec3 colLight = mix(lightHill, lightBg, shade * 0.85 + 0.15);
    colLight = mix(colLight, lightGlowCol, stageGlow * 0.52);
    colLight = mix(colLight, lightLine, minorLine * 0.065 + majorLine * 0.125);
    colLight = mix(colLight, lightLine, mouseGlow * 0.04);
    colLight = mix(colLight, vec3(0.875, 0.900, 0.882), vignette * 0.24);

    vec3 colDark = mix(darkBg, darkHill, shade * 0.8 + 0.1);
    colDark = mix(colDark, darkGlowCol, stageGlow * 0.42 + mouseGlow * 0.18);
    colDark = mix(colDark, darkLine, minorLine * 0.08 + majorLine * 0.16);
    colDark = mix(colDark, vec3(0.028, 0.036, 0.032), vignette * 0.38);

    vec3 finalCol = mix(colLight, colDark, u_isDark);
    outColor = vec4(finalCol, 1.0);
  }`;

  const compile = (type: number, src: string): WebGLShader | null => {
    const sh = gl.createShader(type);
    if (!sh) return null;
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      gl.deleteShader(sh);
      return null;
    }
    return sh;
  };

  const prog = gl.createProgram();
  if (!prog) return () => {};
  const vs = compile(gl.VERTEX_SHADER, vsSource);
  const fs = compile(gl.FRAGMENT_SHADER, fsSource);
  if (!vs || !fs) {
    if (vs) gl.deleteShader(vs);
    if (fs) gl.deleteShader(fs);
    gl.deleteProgram(prog);
    return () => {};
  }
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    gl.deleteProgram(prog);
    return () => {};
  }

  const buf = gl.createBuffer();
  if (!buf) {
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    gl.deleteProgram(prog);
    return () => {};
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
    gl.STATIC_DRAW
  );

  const aPos = gl.getAttribLocation(prog, 'a_pos');
  const uTime = gl.getUniformLocation(prog, 'u_time');
  const uMouse = gl.getUniformLocation(prog, 'u_mouse');
  const uRes = gl.getUniformLocation(prog, 'u_res');
  const uIsDark = gl.getUniformLocation(prog, 'u_isDark');

  let mouseX = 0.72;
  let mouseY = 0.50;
  let targetX = 0.72;
  let targetY = 0.50;
  let rafId = 0;
  let disposed = false;
  let contextLost = false;

  const prefersReduced = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;
  const start = performance.now();

  const resize = () => {
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.floor(canvas.clientWidth * dpr);
    const h = Math.floor(canvas.clientHeight * dpr);
    if (w <= 0 || h <= 0) return;
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
  };

  const renderFrame = (now: number) => {
    if (disposed || contextLost) return;
    resize();
    if (canvas.width <= 0 || canvas.height <= 0) return;

    mouseX += (targetX - mouseX) * 0.08;
    mouseY += (targetY - mouseY) * 0.08;

    const isDark =
      document.documentElement.getAttribute('data-theme') !== 'light'
        ? 1.0
        : 0.0;
    const t = prefersReduced ? 0.0 : (now - start) * 0.001;

    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.useProgram(prog);
    gl.enableVertexAttribArray(aPos);
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    gl.uniform1f(uTime, t);
    gl.uniform2f(uMouse, mouseX, mouseY);
    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform1f(uIsDark, isDark);

    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };

  const loop = (now: number) => {
    if (disposed || contextLost) return;
    renderFrame(now);
    if (!prefersReduced && !document.hidden) {
      rafId = requestAnimationFrame(loop);
    } else {
      rafId = 0;
    }
  };

  const requestStaticDraw = () => {
    if (disposed || contextLost || rafId !== 0) return;
    rafId = requestAnimationFrame((now) => {
      rafId = 0;
      renderFrame(now);
    });
  };

  const onPointerMove = (e: PointerEvent) => {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    targetX = (e.clientX - rect.left) / rect.width;
    targetY = 1.0 - (e.clientY - rect.top) / rect.height;
    if (prefersReduced) {
      mouseX = targetX;
      mouseY = targetY;
      requestStaticDraw();
    }
  };

  const onResize = () => {
    resize();
    if (prefersReduced) {
      requestStaticDraw();
    }
  };

  const onVisibilityChange = () => {
    if (document.hidden) {
      if (rafId !== 0) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    } else if (!prefersReduced && rafId === 0 && !disposed && !contextLost) {
      rafId = requestAnimationFrame(loop);
    }
  };

  const onContextLost = (e: Event) => {
    e.preventDefault();
    contextLost = true;
    if (rafId !== 0) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  };

  const onContextRestored = () => {
    contextLost = false;
    if (prefersReduced) {
      requestStaticDraw();
    } else if (!document.hidden && rafId === 0) {
      rafId = requestAnimationFrame(loop);
    }
  };

  const themeObserver = new MutationObserver(() => {
    if (prefersReduced) {
      requestStaticDraw();
    }
  });
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  });

  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('resize', onResize, { passive: true });
  document.addEventListener('visibilitychange', onVisibilityChange);
  canvas.addEventListener('webglcontextlost', onContextLost);
  canvas.addEventListener('webglcontextrestored', onContextRestored);

  resize();
  rafId = requestAnimationFrame(loop);

  return () => {
    disposed = true;
    if (rafId !== 0) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    themeObserver.disconnect();
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('resize', onResize);
    document.removeEventListener('visibilitychange', onVisibilityChange);
    canvas.removeEventListener('webglcontextlost', onContextLost);
    canvas.removeEventListener('webglcontextrestored', onContextRestored);
    if (!contextLost) {
      gl.deleteBuffer(buf);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteProgram(prog);
    }
  };
}
