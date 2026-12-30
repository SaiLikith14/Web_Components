# Silver Bloom

Build this in React and TypeScript with strict types, as one `.tsx` file, with no dependency except React. Export it as `SilverBloom`. It must work with no props at all.

## What it is

A photo in a frame that is also a button. The photo is silver grey until you touch it. Colour blooms around the pointer with a wet, uneven edge.

## How

Draw one large triangle in raw WebGL over an `img` of the same photo. Fit the photo like `object-fit: cover` and mirror it at the edges. Pass these uniforms: `mouse` (0 to 1, eased towards the pointer), `p` (0 to 1, eased towards 1 while the effect is on), `power` (the `intensity` prop), `time`, `ratio` (width divided by height, and 1) and `fitA` for the cover fit. Ease with `1 - exp(-dt * 12 * speed)`. The core of the fragment shader:

```glsl
vec2 reflectUV(vec2 q){return 1.-abs(mod(q,2.)-1.);}
vec3 photo(vec2 q){return texture2D(texA,reflectUV(.5+(q-.5)*fitA)).rgb;}
float hash(vec2 v){return fract(sin(dot(v,vec2(127.1,311.7)))*43758.5453);}
float noise2(vec2 q){
 vec2 i=floor(q),u=fract(q);u=u*u*(3.-2.*u);
 return mix(mix(hash(i),hash(i+vec2(1.,0.)),u.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),u.x),u.y);
}
void main(){
 vec2 v=uv;
 vec3 col=photo(v);
 float r=length((v-mouse)*ratio);
 vec2 dir=(v-mouse)/max(.001,r);
 float cloud=noise2(v*9.+time*.15)*.13+noise2(v*24.)*.045;
float border=p*(.27+power*.15+cloud)-r;
float grey=dot(col,vec3(.39,.47,.14));
col=mix(vec3(grey)*vec3(.98,.98,1.04),col,smoothstep(-.018,.018,border));
col+=.16*p*exp(-abs(border)*140.);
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
