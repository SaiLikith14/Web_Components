# Split Second

Build this in React and TypeScript with strict types, as one `.tsx` file, with no dependency except React. Export it as `SplitSecond`. It must work with no props at all.

## What it is

A photo in a frame that is also a button. Thin lines of the photo stretch sideways with your pointer, with red and blue edges like a long exposure.

## How

Draw one large triangle in raw WebGL over an `img` of the same photo. Fit the photo like `object-fit: cover` and mirror it at the edges. Pass these uniforms: `mouse` (0 to 1, eased towards the pointer), `p` (0 to 1, eased towards 1 while the effect is on), `power` (the `intensity` prop), `time`, `ratio` (width divided by height, and 1) and `fitA` for the cover fit. Ease with `1 - exp(-dt * 12 * speed)`. The core of the fragment shader:

```glsl
vec2 reflectUV(vec2 q){return 1.-abs(mod(q,2.)-1.);}
vec3 photo(vec2 q){return texture2D(texA,reflectUV(.5+(q-.5)*fitA)).rgb;}
float hash(vec2 v){return fract(sin(dot(v,vec2(127.1,311.7)))*43758.5453);}
void main(){
 vec2 v=uv;
 vec3 col=photo(v);
 float r=length((v-mouse)*ratio);
 vec2 dir=(v-mouse)/max(.001,r);
 float scan=floor(v.y*87.);
float strength=(.18+hash(vec2(scan,3.))*.82)*p*power;
float d=(v.x-mouse.x)*strength*.23;
vec3 sum=vec3(0.);
for(int i=0;i<9;i++){sum+=photo(v-vec2(d*float(i)*.09,0.))/9.;}
col=mix(sum,vec3(photo(v-vec2(d,0.)).r,sum.g,photo(v+vec2(d*.54,0.)).b),.65);
 gl_FragColor=vec4(col,1.);
}
```

## Interaction

The pointer moves it. A press pins it, a second press releases it. Arrow keys move it in steps of 6 percent, Escape releases it. Let the page scroll normally under a finger.

## Care

- Draw only while something changes, while it is in view and while the tab is visible. At most 1680 pixels on the long side.
- With `prefers-reduced-motion` it jumps to the end state without easing or drifting.
- Without WebGL, or when the photo does not allow it, keep the `img` and zoom it by 12 percent.
- Release textures, buffers, listeners and the WebGL context on unmount.

## Done when

- It works with a mouse, a finger and only a keyboard, from 320 to 1920 pixels wide.
- The one file works alone in an empty strict project.
