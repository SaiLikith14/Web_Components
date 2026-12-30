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

.v-map {
  display: grid;
  place-items: center;
  height: 95svh;
  overflow: hidden;
  background: #221f1d;
  color: #fff6e6;
  view-timeline: --lens;
}
.v-map > * {
  grid-area: 1/1;
}
.v-map svg {
  width: min(100%, 82svh);
  opacity: 0.55;
}
.v-map h2 {
  text-align: center;
  max-width: 9ch;
}
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .v-map svg {
      animation: vspin linear both;
      animation-timeline: --lens;
    }
    @keyframes vspin {
      from {
        transform: scale(0.45) rotate(-40deg) rotateX(55deg);
      }
      to {
        transform: scale(1.6) rotate(100deg) rotateY(50deg);
      }
    }
  }
}
`;export{e as default};