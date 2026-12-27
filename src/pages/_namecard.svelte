<script lang="ts">
  /** 記事に添える小さい名刺にする */
  export let small = false;
</script>

<div class="namecard" class:namecard--small={small}>
  <div class="namecard__info">
    <div>
      <p class="namecard__intro">猫になって静かに暮らしたいプログラマ</p>
      <p class="namecard__name" lang="en">Hidehiro Nagatani</p>
    </div>

    <address class="namecard__links">
      <ul>
        <li><a href="mailto:hey@nagatani.me" aria-label="メール hey@nagatani.me">
          <span class="ti ti-mail">
            <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-mail" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round">
              <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
              <rect x="3" y="5" width="18" height="14" rx="2"></rect>
              <polyline points="3 7 12 13 21 7"></polyline>
            </svg>
          </span> hey@nagatani.me</a>
        </li>
        <li><a href="https://x.com/Nagatani" aria-label="X @Nagatani">
          <span class="ti ti-brand-x">
            <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-brand-x" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round">
              <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
              <path d="M4 4l11.733 16h4.267l-11.733 -16z"></path>
              <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772"></path>
            </svg>
          </span> @Nagatani</a>
        </li>
        <li><a href="https://github.com/Nagatani" aria-label="GitHub @Nagatani">
          <span class="ti ti-brand-github">
            <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-brand-github" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round">
              <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
              <path d="M9 19c-4.3 1.4 -4.3 -2.5 -6 -3m12 5v-3.5c0 -1 .1 -1.4 -.5 -2c2.8 -.3 5.5 -1.4 5.5 -6a4.6 4.6 0 0 0 -1.3 -3.2a4.2 4.2 0 0 0 -.1 -3.2s-1.1 -.3 -3.5 1.3a12.3 12.3 0 0 0 -6.2 0c-2.4 -1.6 -3.5 -1.3 -3.5 -1.3a4.2 4.2 0 0 0 -.1 3.2a4.6 4.6 0 0 0 -1.3 3.2c0 4.6 2.7 5.7 5.5 6c-.6 .6 -.6 1.2 -.5 2v3.5"></path>
            </svg>
          </span> @Nagatani</a>
        </li>
      </ul>
    </address>

    <!-- 上の X と GitHub へのリンクと同じ行き先なので、読み上げと Tab キーの対象から外す -->
    <div class="namecard__snsicons" aria-hidden="true">
      <a href="https://x.com/Nagatani" tabindex="-1"><img alt="" class="namecard__snsicon_tw" src="/images/tw_prof.webp" width="200" height="200" loading="lazy" decoding="async" /></a>
      <a href="https://github.com/Nagatani" tabindex="-1"><img alt="" class="namecard__snsicon_gh" src="/images/gh_prof.webp" width="200" height="200" loading="lazy" decoding="async" /></a>
    </div>

  </div>
  <div class="namecard__image-container">
    <img alt="机に向かい、赤いゴーグル型のゲーム機をのぞき込んでいる写真" class="namecard__image" src="/images/author.webp" width="300" height="300" loading="lazy" decoding="async" />
  </div>
</div>


<style>
.namecard {	
	margin: var(--space) auto;
	position: relative;
	width: 640px;
	max-width: 95vw;
	overflow: hidden;
  aspect-ratio: 91 / 55;

	border: 1px solid var(--dark-012);
	background: var(--bg-color);

	border-radius: 8px;
	box-shadow: 0 3px 6px rgba(0, 0, 0, 0.16), 0 3px 6px rgba(0, 0, 0, 0.23);
  
	display: flex;
	justify-content: flex-start;
}

.namecard__image-container {
	position: relative;
	width: 40%;
}
.namecard__image {
	position: relative;
	height: 100%;
	object-fit: cover;
	object-position: 20% 50%;
	line-height: 0;
	display: block;
}

.namecard__info {
	width: 60%;
	padding: 1rem;
	display: flex;
	flex-direction: column;
	justify-content: center;
	position: relative;

	color: var(--body-color);
	.namecard__name {
  	text-shadow: -1px 1px 0 rgba(255, 255, 255, 1);
		color: var(--body-color);
		font-size: 1.5rem;
		margin: 0;
		line-height: 1.5;
	}
}

.namecard__intro {
	font-size: .7rem;
	margin: 0;
}

.namecard__links {
	position: absolute;
	bottom: 1rem;
	margin: 0;
	font-style: normal;
	padding-top: 1rem;
	font-size: .8rem;
  text-shadow: -1px 1px 0 rgba(255, 255, 255, 1);
	ul {
		margin: 0;
		padding: 0;
		list-style: none;
		li {
			margin: 0;
			line-height: 1.8;
			a {
				color: var(--body-color);
				font-family: 'Azeret Mono', 'BIZ UDGothic', monospace;
				transition: all .3s;
				text-decoration: none;
				&:hover {
					color: #2c3e50;
					text-decoration: underline;
				}
				span {
					position: relative;
					top: 6px;
				}
			}
		}
	}
}
.namecard__snsicons {
	position: absolute;
	bottom: calc(1rem - 8px);
	right: 1rem;
	text-align: right;
	margin: 0;
	padding: 0;
	img {
		box-sizing: content-box;
		line-height: 1;
		width: 40px;
		height: 40px;
		border-radius: 100%;
		padding: 0 4px;
	}
}

@media screen and (max-width: 800px) {
	.namecard__info {
		padding: .5rem;
		justify-content: flex-start;
		.namecard__name {
			font-size: 1rem;
		}
	}
	.namecard__links {
		bottom: .5rem;
		font-size: 0.5rem;
		svg {
			width: 20px;
			height: 20px;
		}
	}
	.namecard__snsicons {
		display: none;
	}
}

/* 記事に添える小さい名刺 */
.namecard.namecard--small {
	width: 380px;
	max-width: 80vw;
	margin: 0;

	.namecard__info {
		padding: .5rem .75rem;
		justify-content: flex-start;
	}
	.namecard__intro {
		font-size: .5rem;
	}
	.namecard__name {
		font-size: .95rem;
	}
	.namecard__links {
		bottom: .4rem;
		padding-top: 0;
		font-size: .55rem;
		svg {
			width: 16px;
			height: 16px;
		}
		a span {
			top: 3px;
		}
	}
	.namecard__snsicons {
		display: none;
	}
}
@media screen and (max-width: 650px) {
	.namecard.namecard--small {
		width: 320px;
		.namecard__info {
			padding: .4rem .5rem;
		}
		/* 狭い画面でも、名前が1行に収まるようにする */
		.namecard__name {
			font-size: min(.8rem, 4.2vw);
		}
	}
}
</style>
