#ifdef GL_ES
precision mediump float;
#endif

varying vec2 vTexCoord;

uniform vec2 u_resolution;
uniform float u_time;

void main() {
    vec2 uv = vTexCoord;
    
    // Your shader code here
    vec3 color = vec3(uv.x, uv.y, sin(u_time));
    
    gl_FragColor = vec4(color, 1.0);
}

