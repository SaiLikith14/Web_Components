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
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .fm-card {
      animation: arrivefm linear both;
      animation-timeline: view();
      animation-range: entry 0% entry 72%;
    }
    @keyframes arrivefm {
      from {
        opacity: 0.25;
        transform: translateY(55px);
      }
      to {
        opacity: 1;
        transform: none;
      }
    }
  }
}
.fm h2 {
  font:
    850 clamp(38px, 5.5vw, 104px)/0.96 'DM Sans',
    Arial;
  letter-spacing: -0.077em;
}
.fm-art {
  width: 100%;
  aspect-ratio: 1.5;
  background-size: 200% 200%;
  border-radius: 6px;
}
.fm-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 30px 16px;
}
.fm-card {
  background: white;
  border-radius: 8px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
.fm-launch {
  width: 100%;
  text-align: left;
}
.fm-launch strong {
  display: block;
  font-size: clamp(21px, 1.75vw, 34px);
  line-height: 1.05;
  letter-spacing: -0.055em;
  margin: 18px;
}
.fm-launch span {
  display: block;
  margin: 18px;
  font-size: 14px;
}
.fm-card aside {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px;
  border-top: 1px solid #ddd;
  flex-wrap: wrap;
  gap: 8px;
}
.fm-card .fm-save,
.fm-card .fm-close {
  padding: 10px 14px;
  border-radius: 30px;
  background: #eee;
}
.fm-card .fm-save[aria-pressed="true"],
.fm-card .fm-save:hover {
  background: #dafa4a;
}
.fm-card dialog {
  width: min(90vw, 480px);
  border: none;
  border-radius: 12px;
  padding: 24px;
}
.fm-card dialog::backdrop {
  background: #191919a1;
  backdrop-filter: blur(6px);
}
.fm-card dialog h3 {
  font-size: 32px;
  line-height: 1;
  letter-spacing: -0.06em;
  margin: 16px 0;
}
.fm-card .fm-close {
  position: absolute;
  top: 32px;
  right: 32px;
}
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .fm-launch .fm-art {
    transition: background-size 0.6s;
  }
  .fm-launch:hover .fm-art {
    background-size: 210% 210%;
  }
}
@media (max-width: 950px) {
  .fm-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 570px) {
  .fm-grid {
    grid-template-columns: 1fr;
  }
}

.f-library {
  padding: 7vw 4%;
}
.f-filter {
  position: sticky;
  top: 0;
  z-index: 3;
  background: #faf9f6;
  display: flex;
  gap: 12px;
  padding: 16px 0;
  border-bottom: 1px solid #aaa;
  margin-top: 24px;
}
.f-filter input,
.f-filter select,
.f-filter button {
  padding: 14px;
  background: #fff;
  border: 1px solid #bbb;
  font: inherit;
  color: inherit;
  border-radius: 6px;
  min-width: 0;
}
.f-filter input {
  flex: 1;
}
.f-library .f-more {
  display: block;
  margin: 35px auto;
  padding: 16px 26px;
  background: #151515;
  color: white;
  border-radius: 50px;
}
@media (max-width: 670px) {
  .f-filter {
    display: grid;
    grid-template-columns: 1fr 1fr auto;
    gap: 5px;
    font-size: 13px;
  }
  .f-filter input {
    grid-column: 1/-1;
  }
  .f-filter input,
  .f-filter select,
  .f-filter button {
    padding: 10px;
  }
}

.fm-art { background-size: 100% 100%; background-position: center; }
@media (hover: hover) and (prefers-reduced-motion: no-preference) { .fm-launch:hover .fm-art { background-size: 106% 106%; } }
.fm button, .fm select, .fm input { min-height: 44px; }
`;export{e as default};