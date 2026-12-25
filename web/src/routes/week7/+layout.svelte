<script>
  import { page } from '$app/state';
  let { children } = $props();
</script>

<nav>
  <a href="/week7" aria-current={page.url.pathname === '/week7' ? 'page' : undefined}>รายการ</a>
  |
  <a href="/week7/account" aria-current={page.url.pathname === '/week7/account' ? 'page' : undefined}>บัญชี</a>
</nav>

{@render children()}