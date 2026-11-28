window.createTorchFlame = (sprite, width, height, dpr, wickX, wickY) => {
  const canvas = document.createElement('canvas');
  canvas.id = 'torchFire';
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  const gl = canvas.getContext('webgl', {alpha:true, premultipliedAlpha:false, antialias:false});
  if (!gl) return null;

  const vertex = `
    attribute vec2 position;
    varying vec2 point;
    uniform vec2 viewport;
    void main() {
      gl_Position = vec4(position, 0.0, 1.0);
      point = (position * .5 + .5) * viewport;
    }
  `;
  const fragment = `
    precision highp float;
    uniform sampler2D artwork;
    uniform vec4 flame;
    uniform vec4 flow;
    varying vec2 point;

    float hash(vec2 p) {
      p = fract(p * vec2(.3678794, .618034));
      p += dot(p, p + 19.19);
      return fract(p.x * p.y);
    }
    float noise(vec2 p) {
      vec2 cell = floor(p);
      vec2 weight = fract(p);
      weight *= weight * (3.0 - 2.0 * weight);
      return mix(
        mix(hash(cell), hash(cell + vec2(1.0, 0.0)), weight.x),
        mix(hash(cell + vec2(0.0, 1.0)), hash(cell + vec2(1.0, 1.0)), weight.x),
        weight.y
      ) * 2.0 - 1.0;
    }

    void main() {
      vec2 p = point - flame.xy;
      float rise = p.y / flame.w;
      if (abs(p.x) > flame.z + 23.0 || rise < -0.03 || rise > 1.19) {
        gl_FragColor = vec4(0.0);
        return;
      }

      float time = flow.x;
      float moving = flow.w;
      float z = clamp(rise, 0.0, 1.0);
      float weight = smoothstep(0.09, .86, z) * moving;
      // Small changes near the bundle feed larger disturbances toward the tip.
      float current = z * 3.1 - time * 4.6;
      float drift = 8.6 * noise(vec2(current, 7.0))
        + 3.6 * noise(vec2(current * 2.13, 19.0));
      float wind = flow.y * pow(z, 1.68);
      float lateral = p.x - wind - drift * weight;
      float curl = noise(vec2(lateral * .105, z * 4.6 - time * 4.4));
      float twist = noise(vec2(lateral * .063 + 2.7, z * 2.9 - time * 2.8));
      float breadth = 1.0 + weight * (.18 * twist + .10 * curl);
      float sourceHeight = rise + weight * (.105 * curl + .04 * twist);
      vec2 uv = vec2(.5 + lateral / (flame.z * breadth), 1.0 - sourceHeight);

      if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) {
        gl_FragColor = vec4(0.0);
        return;
      }

      vec4 pixel = texture2D(artwork, uv);
      float shimmer = noise(vec2(lateral * .13 + 35.0, z * 5.5 - time * 5.8));
      float brightness = .98 + .16 * (flow.z - .75) + .17 * weight * shimmer;
      pixel.rgb *= brightness;
      pixel.a *= 1.0 - weight * .18 * max(0.0, -shimmer);
      gl_FragColor = pixel;
    }
  `;

  function compile(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    return shader;
  }

  const program = gl.createProgram();
  const shaders = [compile(gl.VERTEX_SHADER, vertex), compile(gl.FRAGMENT_SHADER, fragment)];
  for (const shader of shaders) gl.attachShader(program, shader);
  gl.linkProgram(program);
  for (const shader of shaders) gl.deleteShader(shader);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }

  gl.useProgram(program);
  const vertexBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, 'position');
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
  gl.viewport(0, 0, canvas.width, canvas.height);
  gl.uniform2f(gl.getUniformLocation(program, 'viewport'), width, height);

  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, sprite);
  gl.uniform1i(gl.getUniformLocation(program, 'artwork'), 0);
  const shape = gl.getUniformLocation(program, 'flame');
  const flow = gl.getUniformLocation(program, 'flow');

  return {
    canvas,
    draw(time, wind, energy, still, breadth, length) {
      if (gl.isContextLost()) return false;
      gl.uniform4f(shape, wickX, height - wickY - 10, breadth, length);
      gl.uniform4f(flow, time, wind, energy, still ? 0 : 1);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      return true;
    },
  };
};
