# Echo Cut

Build this in React and TypeScript with strict types, as one `.tsx` file, with no dependency except React. Export it as `EchoCut`. It must work with no props at all.

## What it is

A photo in a frame that is also a button. Four warm copies trail behind the dark shapes in the photo, away from your pointer.

## How

Draw one large triangle in raw WebGL over an `img` of the same photo. Fit the photo like `object-fit: cover` and mirror it at the edges. Pass these uniforms: `mouse` (0 to 1, eased towards the pointer), `p` (0 to 1, eased towards 1 while the effect is on), `power` (the `intensity` prop), `time`, `ratio` (width divided by height, and 1) and `fitA` for the cover fit. Ease with `1 - exp(-dt * 12 * speed)`. The core of the fragment shader:

```glsl
vec2 reflectUV(vec2 q){return 1.-abs(mod(q,2.)-1.);}
vec3 photo(vec2 q){return texture2D(texA,reflectUV(.5+(q-.5)*fitA)).rgb;}
void main(){
 vec2 v=uv;
 vec3 col=photo(v);
 float r=length((v-mouse)*ratio);
 vec2 dir=(v-mouse)/max(.001,r);
 vec2 tilt=(mouse-.5)*vec2(.19,.12)-vec2(.089,0.);
vec3 base=col;
for(int i=4;i>=1;i--){
float k=float(i);vec2 shift=p*tilt*k*power;
vec3 echo=photo(v+shift);
float shade=1.-smoothstep(.07,.37,echo.r);
base=mix(base,echo*1.3+vec3(.21,.016,.003)*k,shade*p*.89);
}
col=mix(base,col,1.-smoothstep(.25,.67,col.r));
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
