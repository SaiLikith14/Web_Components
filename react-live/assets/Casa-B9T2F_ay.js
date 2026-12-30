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
.fk-window,
.fk-paper {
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
.fk-dim {
  background: linear-gradient(
    #0003,
    transparent 25%,
    transparent 42%,
    #0006 100%
  );
}
.fk-casa .fk-cover {
  transform: scale(calc(1 + 0.48 * var(--drift)));
  object-position: 55% center;
}
.fk-casa header b {
  font:
    36px Georgia,
    serif;
  letter-spacing: -0.065em;
}
.fk-casa header b span {
  font-style: italic;
}
.fk-caption {
  position: absolute;
  bottom: 15%;
  left: 4%;
  transform: translateY(calc(140% * var(--a)));
  opacity: calc(1 - var(--a));
}
.fk-caption h1,
.fk-paper h2 {
  margin: 0;
  font:
    normal 14vw/1 Georgia,
    serif;
  letter-spacing: -0.078em;
}
.fk-caption span {
  margin-left: 0.7vw;
}
.fk-paper {
  display: flex;
  align-items: center;
  background: #eeeae1;
  color: #31291e;
  transform: translateY(calc(100% * (1 - var(--b))));
}
.fk-paper > div {
  padding: 5vw;
  opacity: var(--c);
  transform: translateY(calc(45px * (1 - var(--c))));
}
.fk-paper h2 {
  font-size: 7vw;
  margin: 3vw 0;
}
.fk-paper p {
  line-height: 1.6;
  max-width: 32ch;
  font-size: clamp(15px, 1.3vw, 24px);
}
.fk-window {
  clip-path: inset(
    calc(50% * (1 - var(--b)) + 15% * var(--c))
      calc(50% * (1 - var(--b)) + 4% * var(--c))
      calc(50% * (1 - var(--b)) + 13% * var(--c))
      calc(50% * (1 - var(--b)) + 45% * var(--c))
  );
}
.fk-window img {
  transform: translateX(calc(20% * var(--c)))
    scale(calc(1.33 - 0.33 * var(--b)));
  object-position: 55% center;
}
.fk-casa .fk-rail i {
  background: #bb8051;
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
  .fk-casa header b {
    font-size: 25px;
  }
  .fk-caption {
    left: 6%;
    bottom: 20%;
  }
  .fk-caption h1 {
    font-size: 17vw;
  }
  .fk-window {
    clip-path: inset(
      calc(50% * (1 - var(--b)) + 13% * var(--c))
        calc(50% * (1 - var(--b)) + 6% * var(--c))
        calc(50% * (1 - var(--b)) + 48% * var(--c))
        calc(50% * (1 - var(--b)) + 6% * var(--c))
    );
  }
  .fk-window img {
    transform: translateY(calc(-17% * var(--c)))
      scale(calc(1.22 - 0.22 * var(--b)));
  }
  .fk-paper {
    align-items: flex-start;
  }
  .fk-paper > div {
    padding: 55svh 6vw 0;
  }
  .fk-paper h2 {
    font-size: min(12vw, 7svh);
    margin: 1.4svh 0;
  }
  .fk-paper p {
    font-size: 14px;
    margin: 0;
  }
}
@media (max-height: 610px) {
  .fk-paper p {
    display: none;
  }
}
.fk-frame header,
.fk-frame footer {
  mix-blend-mode: normal;
  text-shadow: 0 1px 8px #0009;
}
.fk-casa header,
.fk-casa footer {
  color: rgb(
    calc(255 - 220 * var(--b)) calc(255 - 220 * var(--b))
      calc(255 - 220 * var(--b))
  );
  text-shadow: 0 1px 8px rgb(0 0 0 / calc(0.5 - 0.5 * var(--b)));
}
`;export{e as default};