var e=`.fk-ridge {
  position: relative;
  isolation: isolate;
  min-height: max(540px, 100svh);
  color: #fffbed;
  background: #111f30;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  font:
    16px Georgia,
    serif;
}
.fk-ridge svg,
.fk-ridge:before {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: -2;
}
.fk-ridge:before {
  content: "";
  z-index: -1;
  background: linear-gradient(
    #13132170,
    transparent 27%,
    transparent 44%,
    #11112666 60%,
    #091728ef
  );
}
.fk-ridge header,
.fk-ridge footer {
  padding: clamp(25px, 4vw, 70px) 6vw;
}
.fk-ridge header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.fk-ridge b {
  font-size: clamp(19px, 2.3vw, 34px);
  letter-spacing: -1px;
}
.fk-ridge div {
  text-align: center;
  margin-top: auto;
  padding-top: 30vh;
}
.fk-ridge h1 {
  font:
    normal clamp(50px, 11vw, 170px)/1 Georgia,
    serif;
  letter-spacing: -0.07em;
  margin: 0;
}
.fk-ridge p {
  font:
    italic clamp(16px, 1.75vw, 28px) Georgia,
    serif;
}
.fk-ridge label {
  display: flex;
  align-items: center;
  gap: 3vw;
  font:
    15px Arial,
    sans-serif;
  border-top: 1px solid #fff7;
  padding-top: 24px;
}
.fk-ridge input {
  accent-color: #fff5c8;
  cursor: ew-resize;
  flex: 1;
  min-width: 0;
}
.fk-ridge output {
  font: 20px monospace;
}
@media (max-width: 520px) {
  .fk-ridge label,
  .fk-ridge header {
    font-size: 13px;
  }
  .fk-ridge output {
    font-size: 16px;
  }
  .fk-ridge h1 {
    font-size: 17vw;
  }
}

.fk-ridge label { min-height: 44px; }
`;export{e as default};