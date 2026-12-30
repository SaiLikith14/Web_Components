var e=`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,100..1000&display=swap');

.mg-scene {
  min-height: max(640px, 100svh);
  position: relative;
  display: grid;
  place-items: center;
  background: linear-gradient(145deg, #120946, #5747ff, #eb578e, #110822);
  color: white;
  font:
    16px 'DM Sans',
    Arial,
    sans-serif;
}
.mg-player {
  position: relative;
  box-sizing: border-box;
  width: min(86vw, 470px);
  padding: 30px 34px;
  border-radius: 36px;
  box-shadow: inset 0 0 0 1px #ffffff6b;
  display: grid;
  gap: 22px;
}
.mg-track,
.mg-buttons,
.mg-wave {
  display: flex;
  align-items: center;
}
.mg-art {
  height: 76px;
  aspect-ratio: 1;
  border-radius: 17px;
  overflow: hidden;
  display: grid;
  place-items: center;
  background: linear-gradient(145deg, #100d28, #241454);
  box-shadow: 0 8px 20px #13083a40;
}
.mg-art i {
  width: 72%;
  aspect-ratio: 1;
  border-radius: 100%;
  background:
    repeating-radial-gradient(
      ellipse at 24% 32%,
      transparent 0 5px,
      #ffffff40 6px,
      transparent 7px
    ),
    radial-gradient(
      ellipse at 25% 25%,
      #fff6ad,
      #ff7045 36%,
      #ac28ef 60%,
      #141454 78%
    );
  transform: rotate(40deg);
}
.mg-track strong,
.mg-track span {
  display: block;
  margin-left: 18px;
  text-shadow: 0 1px 6px #25124244;
}
.mg-track strong {
  font-size: clamp(23px, 4vw, 32px);
  letter-spacing: -0.045em;
  font-weight: 600;
}
.mg-track span {
  opacity: 0.89;
}
.mg-track svg {
  margin-left: auto;
}
.mg-wave {
  height: 40px;
  gap: 3px;
}
.mg-wave i {
  background: white;
  flex: 1;
  border-radius: 10px;
  opacity: 0.8;
}
.mg-buttons {
  justify-content: center;
  gap: 28px;
}
.mg-buttons button {
  width: 46px;
  height: 46px;
  display: grid;
  place-items: center;
  border: none;
  background: none;
  cursor: pointer;
  color: white;
  border-radius: 100%;
}
.mg-buttons button:hover {
  background: #fff3;
}
.mg-buttons button:nth-child(2) {
  background: white;
  color: #241e3e;
  width: 62px;
  height: 62px;
  box-shadow: 0 6px 18px #22064230;
}
.mg-buttons svg {
  fill: currentColor;
  width: 25px;
}
@media (prefers-reduced-motion: no-preference) {
  .mg-live i {
    animation: meter 0.72s ease-in-out infinite alternate;
  }
  @keyframes meter {
    to {
      transform: scaleY(0.24);
    }
  }
}
@media (max-width: 520px) {
  .mg-player {
    padding: 26px 22px;
  }
  .mg-art {
    height: 54px;
  }
  .mg-track span {
    font-size: 14px;
  }
  .mg-wave {
    gap: 2px;
  }
  .mg-track svg {
    width: 21px;
  }
}
`;export{e as default};