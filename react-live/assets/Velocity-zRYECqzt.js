var e=`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,100..1000&display=swap');

.fk-stage {
  --a: 0;
  --b: 0;
  --c: 0;
  --p: 0;
  --drift: 0;
  height: 325svh;
  position: relative;
  background: #141414;
  color: white;
  font:
    15px 'DM Sans',
    Arial,
    sans-serif;
}
.fk-frame {
  height: 100svh;
  position: sticky;
  top: 0;
  overflow: hidden;
  isolation: isolate;
}
.fk-frame img,
.fk-dim,
.fk-shutter,
.fk-shutter > div {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.fk-frame header,
.fk-frame footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: absolute;
  left: 4%;
  right: 4%;
  mix-blend-mode: difference;
  color: #fff;
  font-weight: 500;
}
.fk-frame header {
  top: 4svh;
}
.fk-frame footer {
  bottom: 5svh;
  font-size: 13px;
}
.fk-rail {
  position: absolute;
  bottom: 0;
  height: 3px;
  width: 100%;
  background: #ffffff35;
}
.fk-rail i {
  display: block;
  height: 100%;
  background: white;
  transform-origin: left;
  transform: scaleX(var(--p));
}
.fk-speed .fk-cover {
  transform: scale(calc(1 + var(--drift) * 0.66))
    translateX(calc(var(--drift) * -7%));
  object-position: 58% center;
}
.fk-dim {
  background: linear-gradient(
    #0003,
    transparent 25%,
    transparent 42%,
    #0006 100%
  );
}
.fk-word {
  position: absolute;
  left: 3%;
  bottom: 14%;
  display: flex;
  align-items: flex-start;
  transform: translateX(calc(-110% * var(--a))) skew(-10deg);
  color: #fffdf5;
}
.fk-word h1 {
  font:
    1000 18vw/0.8 'DM Sans',
    Arial,
    sans-serif;
  letter-spacing: -0.099em;
  margin: 0;
  text-transform: uppercase;
}
.fk-word sup {
  font: 3.8vw/0.95 Arial;
}
.fk-issue {
  position: absolute;
  left: 4%;
  top: 26%;
  font-size: clamp(14px, 1.5vw, 26px);
  letter-spacing: -0.045em;
  line-height: 1.1;
  opacity: calc(1 - var(--a));
}
.fk-shutter img {
  transform: scale(calc(1.22 - var(--b) * 0.22 + var(--c) * 0.1));
  object-position: 53% center;
}
.fk-last {
  position: absolute;
  inset: 0;
  color: #fe4122;
  opacity: var(--c);
  transform: translateY(calc(15% * (1 - var(--c))));
}
.fk-last strong {
  position: absolute;
  left: 4%;
  top: 17%;
  font-size: clamp(74px, 10vw, 220px);
  letter-spacing: -0.092em;
  line-height: 0.82;
}
.fk-last p {
  position: absolute;
  right: 4%;
  bottom: 11%;
  text-align: right;
  font-size: 18px;
  font-weight: 700;
  color: white;
  text-shadow: 0 1px 5px #000;
}
@media (max-width: 700px) {
  .fk-stage {
    font-size: 13px;
  }
  .fk-frame header,
  .fk-frame footer {
    left: 6%;
    right: 6%;
  }
  .fk-frame footer {
    font-size: 12px;
  }
  .fk-word {
    left: 4%;
    bottom: 19%;
  }
  .fk-word h1 {
    font-size: 19vw;
  }
  .fk-issue {
    top: 16%;
    left: 6%;
  }
  .fk-last strong {
    font-size: 17vw;
  }
}
@media (max-height: 610px) {
  .fk-issue {
    display: none;
  }
  .fk-word h1 {
    font-size: min(17vw, 36svh);
  }
}
.fk-frame header,
.fk-frame footer {
  mix-blend-mode: normal;
  text-shadow: 0 1px 8px #0009;
}
.fk-speed header {
  color: rgb(
    calc(255 - 245 * var(--b)) calc(255 - 245 * var(--b))
      calc(255 - 245 * var(--b))
  );
  text-shadow: none;
}
.fk-last p {
  bottom: 13%;
}
@media (max-width: 700px) {
  .fk-speed .fk-cover {
    object-position: 70% center;
  }
  .fk-speed .fk-shutter img {
    object-position: 61% center;
  }
  .fk-speed .fk-word {
    bottom: 13%;
  }
  .fk-last strong {
    font-size: 15vw;
    top: 18%;
  }
  .fk-last p {
    font-size: 14px;
  }
}
`;export{e as default};