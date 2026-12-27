<div class="footer-container">
  <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
    <path d="M1200 0L0 0 892.25 114.72 1200 0z" class="shape-fill"></path>
  </svg>
  <footer class="footer">
    <nav class="footer__links" aria-label="フッターメニュー">
      <a href="/work">お仕事のご依頼</a>
      <a href="/privacy-policy">プライバシーポリシー</a>
    </nav>
    <small class="footer__copyright">© 2011–{ new Date().getFullYear() } @Nagatani</small>
  </footer>
</div>

<style>
.footer-container {
  background: #2C3E50;
  svg {
    position: relative;
    display: block;
    width: 100%;
    height: 148px;
    transform: rotateY(180deg);
  }

  .shape-fill {
    fill: var(--bg-color);
  }
}

.footer {
  color: var(--bg-color);
  min-height: 20vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: calc(var(--space) / 2);
  text-align: center;
  font-size: .8em;

  > small {
    margin: 0 .35em;
  }
}

.footer__links {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: .5em 2em;
  margin-bottom: 1.5em;

  a {
    color: var(--bg-color);
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }
}

.footer__copyright {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
  font-size: .75rem;
}
</style>
