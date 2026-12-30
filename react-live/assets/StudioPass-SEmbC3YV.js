var e=`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,100..1000&display=swap');

.fm,
.fm * {
  box-sizing: border-box;
}
.fm {
  font:
    15px/1.4 'DM Sans',
    Arial,
    sans-serif;
  background: #faf9f6;
  color: #20201f;
}
.fm a,
.fm button {
  color: inherit;
  text-decoration: none;
  cursor: pointer;
  font: inherit;
}
.fm button {
  padding: 0;
  border: 0;
  background: none;
}
.fm a:hover {
  text-decoration: underline;
  text-underline-offset: 4px;
}
.fm :focus-visible {
  outline: 3px solid #3985e2;
  outline-offset: 3px;
}
.fm h2 {
  font: normal clamp(44px, 6vw, 108px)/0.98 Georgia;
  letter-spacing: -0.065em;
  margin: 0;
}
.fm img {
  max-width: 100%;
  display: block;
}
@media (prefers-reduced-motion: reduce) {
  .fm * {
    animation: none !important;
    transition: none !important;
  }
}
.fm h2 {
  font:
    850 clamp(38px, 5.5vw, 104px)/0.96 'DM Sans',
    Arial;
  letter-spacing: -0.077em;
}

.f-pass {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  background: #f95129;
  display: grid;
  align-items: center;
  padding: 7vw;
  min-height: 74svh;
  view-timeline: --pass;
}
.f-pass h2 {
  font-size: clamp(60px, 9vw, 168px);
  margin: 24px 0;
}
.f-pass button {
  border: 1px solid #171717;
  margin-right: 6px;
  padding: 12px 20px;
  border-radius: 30px;
}
.f-pass button[aria-pressed="true"],
.f-pass a {
  background: #171717;
  color: white;
}
.f-pass a {
  display: inline-block;
  padding: 14px 22px;
}
.f-pass b {
  position: absolute;
  right: -3vw;
  font: 55vw/1 Arial;
  color: #fce9ce;
  z-index: -1;
}
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .f-pass b {
      animation: fturn linear both;
      animation-timeline: --pass;
    }
    @keyframes fturn {
      to {
        transform: rotate(170deg);
      }
    }
  }
}
@media (max-width: 650px) {
  .f-pass b {
    top: -30px;
    right: -10vw;
    font-size: 52vw;
  }
  .f-pass {
    padding-top: 28vw;
  }
}

.f-pass button, .f-pass a { min-height: 44px; }
`;export{e as default};