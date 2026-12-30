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

.v-reel {
  background: #e7e5dd;
}
.v-reel > div {
  overflow: auto;
  padding: 6vh 0;
}
.v-reel h2 {
  margin: 0 5vw 4vh;
}
.v-reel > div > div {
  display: flex;
  width: max-content;
  gap: 2vw;
  padding: 0 5vw;
}
.v-reel figure {
  margin: 0;
}
.v-reel img {
  width: 68vw;
  height: 57svh;
  object-fit: cover;
  object-position: center 37%;
}
.v-reel figcaption {
  margin-top: 10px;
}
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .v-reel {
      height: 265svh;
      view-timeline: --film;
    }
    .v-reel > div {
      position: sticky;
      top: 0;
      height: 100svh;
      overflow: hidden;
      align-content: center;
    }
    .v-reel > div > div {
      animation: vfilm linear both;
      animation-timeline: --film;
      animation-range: contain;
    }
    @keyframes vfilm {
      to {
        transform: translateX(calc(100vw - 100%));
      }
    }
  }
}
`;export{e as default};