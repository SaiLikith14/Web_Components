var e=`.fk-press {
  display: grid;
  grid-template-columns: 36% 60%;
  justify-content: space-between;
  align-items: center;
  box-sizing: border-box;
  min-height: 100svh;
  padding: 3vw 5vw;
  gap: 2vw;
  font:
    16px Arial,
    sans-serif;
}
.fk-press header {
  grid-column: 1/-1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 2px solid;
  padding-bottom: 16px;
}
.fk-press b {
  font: bold 32px Arial;
  letter-spacing: -2px;
}
.fk-press h1 {
  font: bold 5.6vw/0.92 Arial;
  letter-spacing: -0.08em;
  margin: 0;
}
.fk-press p {
  max-width: 27ch;
  line-height: 1.45;
  margin: 24px 0;
}
.fk-press label {
  display: grid;
  gap: 6px;
  font: 14px monospace;
  margin-bottom: 20px;
  max-width: 250px;
}
.fk-press input,
.fk-press button {
  font: bold 18px Arial;
  color: inherit;
  background: none;
  border: 1px solid;
  padding: 10px;
  accent-color: currentColor;
  min-width: 0;
}
.fk-press button {
  cursor: pointer;
  border-radius: 50px;
  padding: 12px 22px;
}
.fk-press svg {
  width: 100%;
  max-height: 73svh;
  touch-action: pan-x;
  cursor: ns-resize;
  overflow: visible;
}
@media (max-width: 700px) {
  .fk-press {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    padding: 20px;
    gap: 22px;
  }
  .fk-press header {
    font-size: 12px;
  }
  .fk-press b {
    font-size: 24px;
  }
  .fk-press svg {
    order: 1;
    max-height: 43svh;
  }
  .fk-press .press-copy {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 14px;
    order: 2;
  }
  .fk-press h1 {
    font-size: 9vw;
  }
  .fk-press p {
    margin: 0;
    font-size: 14px;
  }
  .fk-press label {
    min-width: 0;
    margin: 0;
  }
  .fk-press button {
    grid-column: 1/-1;
  }
}

.fk-press input, .fk-press button { min-height: 44px; box-sizing: border-box; }
`;export{e as default};