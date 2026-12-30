# Contact Sheet

Build this in React and TypeScript with strict types, as one `.tsx` file, with no dependency except React. Export it as `ContactSheet`. It must work with no props at all.

## What it is

A photo in a frame that is also a button. The photo is cut into fifteen frames that flip over one after another, starting at the pointer, into a second photo.

## How

Draw one large triangle in raw WebGL over an `img` of the same photo. Fit the photo like `object-fit: cover` and mirror it at the edges. Pass these uniforms: `mouse` (0 to 1, eased towards the pointer), `p` (0 to 1, eased towards 1 while the effect is on), `power` (the `intensity` prop), `time`, `ratio` (width divided by height, and 1) and `fitA`, `fitB` for the cover fit. Ease with `1 - exp(-dt * 12 * speed)`. The core of the fragment shader:

```glsl
vec2 reflectUV(vec2 q){return 1.-abs(mod(q,2.)-1.);}
vec3 photo(vec2 q){return texture2D(texA,reflectUV(.5+(q-.5)*fitA)).rgb;}
vec3 other(vec2 q){return texture2D(texB,reflectUV(.5+(q-.5)*fitB)).rgb;}
void main(){
 vec2 v=uv;
 vec3 col=photo(v);
 float r=length((v-mouse)*ratio);
 vec2 dir=(v-mouse)/max(.001,r);
 vec2 g=vec2(5.,3.);vec2 id=floor(g*v);vec2 h=fract(g*v)-.5;
float delay=length(((id+.5)/g-mouse)*vec2(1.23,1.))*.82;
float k=smoothstep(delay,delay+.29,p*.68);
float scale=abs(cos(k*3.14159));
vec2 q=(id+.5+vec2(h.x/max(.01,scale),h.y))/g;
col=k<.5?photo(q):other(q);
if(abs(h.x)>.5*scale-.012*p*power||abs(h.y)>.5-.016*p*power)col=vec3(.07);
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
