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
    .v-notes article {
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

.v-notes {
  padding: 5vw;
}
.v-notes article {
  display: flex;
  align-items: center;
  text-align: center;
}
.v-notes article:nth-child(even) {
  flex-direction: row-reverse;
}
.v-notes article > * {
  width: 50%;
}
.v-notes img {
  height: 65svh;
  object-fit: cover;
}
.v-notes blockquote {
  font: italic clamp(24px, 3.4vw, 66px)/1 Georgia;
  letter-spacing: -0.05em;
  margin: 5vw;
}
@media (max-width: 640px) {
  .v-notes article {
    display: block;
  }
  .v-notes article > * {
    width: 100%;
    margin-bottom: 30px;
  }
  .v-notes img {
    height: 48svh;
  }
}
`;export{e as default};