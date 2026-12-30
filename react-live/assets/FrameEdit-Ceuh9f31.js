var e=`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,100..1000&display=swap');

.vy,
.vy * {
  box-sizing: border-box;
}
.vy {
  font:
    15px/1.4 'DM Sans',
    Arial,
    sans-serif;
  background: #faf9f6;
  color: #20201f;
}
.vy a,
.vy button {
  color: inherit;
  text-decoration: none;
  cursor: pointer;
  font: inherit;
}
.vy button {
  padding: 0;
  border: 0;
  background: none;
}
.vy a:hover {
  text-decoration: underline;
  text-underline-offset: 4px;
}
.vy :focus-visible {
  outline: 3px solid #3985e2;
  outline-offset: 3px;
}
.vy h2 {
  font: normal clamp(44px, 6vw, 108px)/0.98 Georgia;
  letter-spacing: -0.065em;
  margin: 0;
}
.vy img {
  max-width: 100%;
  display: block;
}
@media (prefers-reduced-motion: reduce) {
  .vy * {
    animation: none !important;
    transition: none !important;
  }
}
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .v-edit button {
      animation: arrivevy linear both;
      animation-timeline: view();
      animation-range: entry 0% entry 72%;
    }
    @keyframes arrivevy {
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

.v-edit {
  padding: 7vw 4%;
}
.v-edit > div {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2vw;
  margin-top: 4vw;
}
.v-edit button {
  text-align: left;
}
.v-edit button div {
  aspect-ratio: 1.2;
  position: relative;
  overflow: hidden;
  background: #f3f1ed;
  margin-bottom: 18px;
}
.v-edit img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
  mix-blend-mode: multiply;
}
.v-edit img + img {
  object-fit: cover;
  opacity: 0;
  mix-blend-mode: normal;
  transition: opacity 0.45s;
}
.v-edit button[aria-pressed="true"] img + img {
  opacity: 1;
}
.v-edit small {
  float: right;
}
@media (hover: hover) {
  .v-edit button:hover:not(:focus) img + img {
    opacity: 1;
  }
}
@media (max-width: 600px) {
  .v-edit > div {
    grid-template-columns: 1fr;
    gap: 32px;
  }
}
`;export{e as default};