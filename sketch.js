import p5 from 'p5';

// Import shader files as raw text for Vite bundling
// Replace these with your actual shader file names
import shaderVert from './shader.vert?raw';
import shaderFrag from './shader.frag?raw';

// Create p5 instance with all sketch code
const sketch = (p) => {
  let theShader;

  p.preload = function() {
      theShader = p.createShader(shaderVert, shaderFrag);
      console.log('Shader loaded:', theShader ? 'SUCCESS' : 'FAILED');
  };

  p.setup = function() {
      p.createCanvas(p.windowWidth, p.windowHeight, p.WEBGL);
      p.background(0);
      p.noStroke();
      p.pixelDensity(2);
      p.shader(theShader);
      
      // Set initial shader uniforms
      theShader.setUniform('u_resolution', [p.width, p.height]);
      theShader.setUniform('u_time', 0);
  };

  p.draw = function() {
      // Update time uniform
      theShader.setUniform('u_time', p.millis() / 1000);
      theShader.setUniform('u_resolution', [p.width, p.height]);
      
      // Draw fullscreen quad
      p.beginShape();
      p.vertex(-1, -1, 0, 0, 0);
      p.vertex(1, -1, 0, 1, 0);
      p.vertex(1, 1, 0, 1, 1);
      p.vertex(-1, 1, 0, 0, 1);
      p.endShape(p.CLOSE);
  };

  p.windowResized = function() {
      p.resizeCanvas(p.windowWidth, p.windowHeight);
      theShader.setUniform('u_resolution', [p.width, p.height]);
  };
};

new p5(sketch);

