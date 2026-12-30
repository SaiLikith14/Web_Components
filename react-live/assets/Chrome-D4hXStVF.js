var e=`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,100..1000&display=swap');

.mc-scene {
  position: relative;
  min-height: max(640px, 100svh);
  display: flex;
  align-items: center;
  color: white;
  background: radial-gradient(
    ellipse at 66% 44%,
    #2b2b39,
    #101016 46%,
    #09090c 77%
  );
  font:
    16px 'DM Sans',
    Arial,
    sans-serif;
}
.mc-scene > div {
  position: relative;
  pointer-events: none;
  margin: 0 0 0 6%;
}
.mc-scene p {
  font: 14px monospace;
}
.mc-scene h1 {
  font:
    600 13.2vw/0.92 'DM Sans',
    Arial,
    sans-serif;
  letter-spacing: -0.095em;
  margin: 0.1em 0 0.23em;
}
.mc-scene sup {
  font: normal 0.19em Arial;
  vertical-align: top;
  letter-spacing: 0;
  display: inline-block;
  margin: 0.48em 0 0 0.25em;
}
.mc-scene span {
  color: #ccc;
}
@media (max-width: 760px) {
  .mc-scene {
    align-items: end;
  }
  .mc-scene > div {
    margin: 0 auto 21svh;
    text-align: center;
  }
  .mc-scene h1 {
    font-size: 18vw;
  }
  .mc-scene p,
  .mc-scene span {
    display: none;
  }
  .mc-scene canvas {
    transform: translateY(-7%);
  }
}
`;export{e as default};