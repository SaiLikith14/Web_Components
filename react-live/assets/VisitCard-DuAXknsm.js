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
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .hv-visit > div {
      animation: hv-appear linear both;
      animation-timeline: view();
      animation-range: entry 0% entry 85%;
    }
    @keyframes hv-appear {
      from {
        opacity: 0.2;
        transform: translateY(50px);
      }
      to {
        opacity: 1;
        transform: none;
      }
    }
  }
}

.hv-visit {
  min-height: 95svh;
  display: grid;
  place-items: center;
  position: relative;
  padding: 50px 6%;
}
.hv-visit img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.hv-visit > div {
  position: relative;
  width: min(100%, 400px);
  background: #f8f5ea;
  padding: clamp(24px, 4vw, 46px);
}
.hv-visit h2 {
  font-size: clamp(46px, 5vw, 66px);
}
.hv-visit select,
.hv-visit a {
  display: block;
  width: 100%;
  font: inherit;
  padding: 14px;
  margin-top: 10px;
  background: transparent;
  color: inherit;
  border: 1px solid #2225;
}
.hv-visit a {
  background: #24392f;
  color: white;
  text-align: center;
  margin-top: 20px;
}

.hv-visit { min-height: 100svh; }
`;export{e as default};