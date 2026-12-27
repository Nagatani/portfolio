<script lang="ts">
  import NameCard from "./_namecard.svelte";
</script>

<section class="name-card">
  <hgroup>
    <h2>名刺、置いておきます。</h2>
    <p>ご連絡は、メールかSNSよりどうぞ。</p>
  </hgroup>
  <div class="namecard">
    <NameCard />
  </div>
</section>

<style>
.name-card {
  height: 125vh;
  background: #fff;
  background-image: url("/images/bg.webp");
  background-image:
      linear-gradient(to bottom, rgba(255,255,255,0.15) 0%, rgba(0,0,0,0.15) 100%), radial-gradient(at top center, rgba(255,255,255,0.40) 0%, rgba(0,0,0,0.40) 120%),
      url("/images/bg.webp");
  background-blend-mode: multiply,multiply;
  background-size: cover;
  background-repeat: no-repeat;
  background-attachment: fixed;

  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  width: 100vw;
  max-width: 100%;
  overflow: hidden;

  hgroup {
    position: absolute;
    width: 100%;
    top: 4.75rem; left: 0;
    color: var(--bg-color);
    text-align: center;
    line-height: 1.6;
  }
  h2 {
    margin: 0;
    color: inherit;
    font-size: 1.25rem;
    line-height: inherit;
  }
  p {
    margin: 0;
    font-size: 0.75rem;
  }

  .namecard {
    transform: rotate(4deg);
  }
}
</style>
  