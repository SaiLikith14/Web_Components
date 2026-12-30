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
    .hv-gallery figure {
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

.hv-gallery {
  display: grid;
  grid-template-columns: 45% 55%;
  padding: 9vw 5%;
}
.hv-gallery > div:first-child {
  position: sticky;
  top: 17vh;
  align-self: start;
}
.hv-gallery h2 {
  max-width: 7ch;
}
.hv-gallery figure {
  margin: 0 0 6vw;
}
.hv-gallery img {
  width: 100%;
  aspect-ratio: 1.55;
  object-fit: cover;
}
.hv-gallery figcaption {
  display: flex;
  gap: 12%;
  border-top: 1px solid #bbb8ad;
  margin-top: 12px;
  padding-top: 15px;
}
.hv-gallery h3 {
  margin: 0 0 5px;
  font: normal 34px Georgia;
  letter-spacing: -0.05em;
}
@media (max-width: 650px) {
  .hv-gallery {
    display: block;
  }
  .hv-gallery > div:first-child {
    position: static;
  }
  .hv-gallery figure {
    margin-bottom: 40px;
  }
  .hv-gallery h2 {
    max-width: none;
  }
}
`;export{e as default};