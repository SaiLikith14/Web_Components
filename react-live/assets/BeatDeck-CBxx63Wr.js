var e=`.fk-beat {
  background: #e0e7da;
  color: #212321;
  min-height: 100svh;
  box-sizing: border-box;
  padding: 4vw 5vw;
  display: flex;
  flex-direction: column;
  font:
    16px Arial,
    sans-serif;
}
.fk-beat header,
.beat-top,
.beat-bottom,
.beat-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.fk-beat header b {
  font-size: 26px;
  letter-spacing: -1.5px;
}
.beat-content {
  flex: 1;
  gap: 32px;
  padding: 48px 0;
}
.fk-beat h1 {
  font: bold 9.5vw/0.85 Arial;
  letter-spacing: -0.1em;
  margin: 0;
}
.fk-beat p {
  line-height: 1.5;
  margin: 28px 0;
}
.fk-beat button {
  cursor: pointer;
  color: inherit;
  font: bold 14px Arial;
  border: none;
}
.fk-beat button:focus-visible {
  outline: 3px solid #2784ee;
  outline-offset: 3px;
}
.beat-play {
  background: #202320;
  color: white !important;
  padding: 18px 28px;
  border-radius: 50px;
}
.beat-unit {
  width: 55%;
  box-sizing: border-box;
  padding: 3%;
  background: linear-gradient(160deg, #484a48, #252626);
  color: #f1efe4;
  border-radius: 22px;
  box-shadow:
    inset 0 2px 2px #ffffff66,
    0 8px #101210,
    0 14px 8px #10181055,
    0 33px 45px -12px #19231e88;
  transform: rotate(-4deg);
}
.beat-top b {
  font: bold italic clamp(22px, 3.4vw, 60px) Arial;
  letter-spacing: -0.08em;
}
.beat-top output {
  background: #1c211a;
  color: #e2ff80;
  font: clamp(15px, 2vw, 34px) monospace;
  padding: 0.4em 0.8em;
  box-shadow: inset 0 2px 5px black;
  border-radius: 5px;
}
.beat-grid {
  display: grid;
  grid-template-columns: 1.2fr repeat(8, 1fr);
  gap: clamp(5px, 0.85vw, 18px);
  align-items: center;
  margin: 6% 0 8%;
  font: bold clamp(10px, 1vw, 16px) Arial;
}
.beat-grid div {
  display: contents;
  --pad: #ff7042;
}
.beat-grid div:nth-of-type(2) {
  --pad: #ffb0ce;
}
.beat-grid div:nth-of-type(3) {
  --pad: #f8d64e;
}
.beat-grid div:nth-of-type(4) {
  --pad: #b2edc4;
}
.beat-grid i {
  border-radius: 50%;
  margin: auto;
  background: #181b18;
  width: 7px;
  height: 7px;
}
.beat-grid i[data-lit="true"] {
  background: #ecff91;
  box-shadow: 0 0 10px #deff6f;
}
.beat-grid button {
  aspect-ratio: 1;
  background: linear-gradient(#848681, #62645f);
  border-radius: 14%;
  box-shadow:
    0 4px 0 #151714,
    inset 0 2px 2px #fff4,
    0 5px 4px #0006;
}
.beat-grid button[aria-pressed="true"] {
  background: var(--pad);
  box-shadow:
    0 3px #171914,
    inset 0 3px 3px #fff6,
    0 1px 10px color-mix(in srgb, var(--pad) 30%, transparent);
}
.beat-grid button:active {
  transform: translateY(3px);
}
.beat-bottom {
  flex-wrap: wrap;
  gap: 16px;
  font: bold 13px Arial;
}
.beat-bottom label {
  display: flex;
  align-items: center;
  gap: 10px;
  flex: 1;
}
.beat-bottom input {
  min-width: 85px;
  width: 100%;
  accent-color: #ff7747;
}
.beat-bottom button {
  background: #171a18;
  padding: 9px 10px;
  border-radius: 5px;
  margin-right: 4px;
  font-size: 12px;
}
.beat-bottom button:hover,
.beat-play:hover {
  background: #a5330d;
}
@media (max-width: 700px) {
  .fk-beat header {
    font-size: 12px;
  }
  .fk-beat header b {
    font-size: 21px;
  }
  .beat-content {
    flex-direction: column;
    align-items: start;
    justify-content: space-evenly;
    gap: 34px;
    padding: 24px 0;
  }
  .fk-beat h1 {
    font-size: 14vw;
  }
  .fk-beat p {
    font-size: 14px;
    margin: 18px 0;
  }
  .beat-unit {
    width: 100%;
    padding: 4%;
    transform: rotate(-2deg);
  }
  .beat-grid {
    row-gap: 9px;
  }
  .beat-bottom button {
    padding: 9px 7px;
  }
}


.beat-grid button { width: 100%; min-width: 0; min-height: 44px; }
.beat-bottom button { min-height: 44px; }
.beat-bottom label { min-height: 44px; }
`;export{e as default};