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

.hv-tour {
  padding: 6vw 5%;
  background: #1b231f;
  color: #f8f4eb;
}
.hv-tour > div {
  position: relative;
}
.hv-tour img {
  width: 100%;
  display: block;
}
.hv-tour button {
  position: absolute;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  background: #141d19a8;
  color: white;
  border: 1px solid #fff;
  width: 44px;
  height: 44px;
}
.hv-tour button[aria-pressed="true"] {
  background: white;
  color: #161a18;
  box-shadow: 0 0 0 9px #fff4;
}
.hv-tour aside {
  display: flex;
  justify-content: space-between;
  gap: 15px;
  align-items: center;
  padding: 24px 0;
  flex-wrap: wrap;
}
.hv-tour b {
  font: 28px Georgia;
}
`;export{e as default};