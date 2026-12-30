var e=`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,100..1000&display=swap');

.vy,
.vy * {
  box-sizing: border-box;
}
.vy {
  font:
    15px/1.4 'DM Sans',
    Arial,
    sans-serif;
  background: #faf9f6;
  color: #20201f;
}
.vy a,
.vy button {
  color: inherit;
  text-decoration: none;
  cursor: pointer;
  font: inherit;
}
.vy button {
  padding: 0;
  border: 0;
  background: none;
}
.vy a:hover {
  text-decoration: underline;
  text-underline-offset: 4px;
}
.vy :focus-visible {
  outline: 3px solid #3985e2;
  outline-offset: 3px;
}
.vy h2 {
  font: normal clamp(44px, 6vw, 108px)/0.98 Georgia;
  letter-spacing: -0.065em;
  margin: 0;
}
.vy img {
  max-width: 100%;
  display: block;
}
@media (prefers-reduced-motion: reduce) {
  .vy * {
    animation: none !important;
    transition: none !important;
  }
}
.vy .v-pill {
  background: #faf9f6;
  color: #1d1d1c;
  padding: 15px 24px;
  display: inline-block;
  border-radius: 35px;
  font-size: 14px;
}

.v-portrait {
  isolation: isolate;
  position: relative;
  height: max(560px, 100svh);
  overflow: hidden;
  background: #8c8b86;
  color: #fff9ee;
}
.v-portrait img,
.v-portrait:after {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: -2;
}
.v-portrait:after {
  content: "";
  background: linear-gradient(
    #15130f63,
    transparent 38%,
    transparent 60%,
    #100d0baa
  );
  z-index: -1;
}
.v-portrait h1 {
  font: normal min(23vw, 30vh)/0.83 Georgia;
  text-align: center;
  letter-spacing: -0.072em;
  margin: 0;
  position: absolute;
  inset: 10% 0 auto;
  text-transform: uppercase;
  opacity: .94;
}
.v-portrait div {
  position: absolute;
  bottom: 7%;
  width: 100%;
  text-align: center;
}
.v-portrait i {
  display: block;
  font: italic clamp(38px, 5vw, 92px)/1 Georgia;
  letter-spacing: -0.06em;
  margin-bottom: 24px;
}
.v-portrait aside {
  position: absolute;
  bottom: 8%;
  left: 4%;
}
@media (max-width: 680px) {
  .v-portrait aside {
    display: none;
  }
  .v-portrait h1 {
    mix-blend-mode: normal;
  }
}
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .v-portrait {
      view-timeline: --portrait;
    }
    .v-portrait img,
    .v-portrait h1 {
      animation: vpush linear both;
      animation-timeline: --portrait;
      animation-range: exit 0% exit 100%;
    }
    .v-portrait h1 {
      animation-name: vtitle;
    }
    @keyframes vpush {
      to {
        transform: translateY(22%) scale(1.35);
      }
    }
    @keyframes vtitle {
      to {
        transform: translateY(-100%);
        opacity: 0;
      }
    }
  }
}
`;export{e as default};