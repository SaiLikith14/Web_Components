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
.hv .hv-link {
  display: inline-block;
  border: 1px solid #fff9;
  padding: 14px 22px;
  border-radius: 40px;
}
.hv .hv-link:hover {
  color: #18201b;
  background: white;
}
.hv :focus-visible {
  outline: 3px solid #ba834e;
  outline-offset: 4px;
}
.hv a:hover {
  text-decoration: underline;
  text-underline-offset: 5px;
}

.hv-hero {
  height: max(590px, 100svh);
  position: relative;
  isolation: isolate;
  display: grid;
  align-items: center;
  background: #141a15;
  color: #fff;
  padding: 0 5%;
}
.hv-hero img,
.hv-hero:before {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: -2;
}
.hv-hero:before {
  content: "";
  background:
    linear-gradient(90deg, #09151095, transparent 75%),
    linear-gradient(#0005, transparent 35%, transparent 68%, #0008);
  z-index: -1;
}
.hv-hero h1 {
  font: normal clamp(74px, 9vw, 162px)/0.92 Georgia;
  letter-spacing: -0.075em;
  max-width: 7.2ch;
  margin: 0 0 0.4em;
}
.hv-hero aside {
  position: absolute;
  bottom: 5%;
  left: 5%;
  right: 5%;
  display: flex;
  justify-content: space-between;
  font-size: 13px;
}
@media (max-width: 650px) {
  .hv-hero img {
    object-position: 72% center;
  }
  .hv-hero h1 {
    font-size: 17vw;
  }
  .hv-hero div {
    align-self: end;
    margin-bottom: 17vh;
  }
  .hv-hero aside {
    font-size: 11px;
  }
}

.hv-hero .hv-link { min-height: 44px; }
`;export{e as default};