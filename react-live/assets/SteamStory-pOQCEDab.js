var e=`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,100..1000&display=swap');

.hv {
  --sans: 'DM Sans', Arial, sans-serif;
  font: 16px/1.35 var(--sans);
  background: #f6f3ea;
  color: #252f27;
}
.hv,
.hv * {
  box-sizing: border-box;
}
.hv button,
.hv a {
  cursor: pointer;
  text-decoration: none;
  color: inherit;
}
.hv button {
  border: none;
  background: none;
  padding: 0;
  font: inherit;
}
.hv small {
  font: 14px var(--sans);
}
.hv h2 {
  font: normal clamp(46px, 6.2vw, 108px)/1 Georgia;
  letter-spacing: -0.065em;
  margin: 0.45em 0 0.7em;
}
.hv :focus-visible {
  outline: 3px solid #ba834e;
  outline-offset: 4px;
}
.hv a:hover {
  text-decoration: underline;
  text-underline-offset: 5px;
}

.hv-story {
  height: 250svh;
  --t: 0;
  background: #191916;
}
.hv-story > div {
  position: sticky;
  top: 0;
  height: 100svh;
  display: grid;
  place-items: center;
  overflow: hidden;
}
.hv-story img {
  position: absolute;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.68;
  transform: scale(calc(1 + 0.22 * var(--t)));
}
.hv-story h2 {
  position: absolute;
  text-align: center;
  font: normal clamp(48px, 7vw, 120px)/1 Georgia;
  letter-spacing: -0.065em;
  color: white;
  margin: 0 5%;
  opacity: clamp(0, calc(2.2 - 4 * var(--t)), 1);
  transform: translateY(calc(-15vh * var(--t)));
}
.hv-story h2 + h2 {
  font-style: italic;
  opacity: clamp(0, calc(4 * var(--t) - 1.8), 1);
  transform: translateY(calc(15vh * (1 - var(--t))));
}
@media (prefers-reduced-motion: reduce) {
  .hv-story img,
  .hv-story h2,
  .hv-story h2 + h2 {
    transform: none;
  }
}
`;export{e as default};