<script lang="ts">
  import type { PageData } from './$types';

  let { data }: { data: PageData } = $props();
  let isLoggedIn = $state(false);
  let demoMessage = $state('');

  function toggleDemoAuth() {
    isLoggedIn = !isLoggedIn;
    demoMessage = isLoggedIn
      ? 'สถานะ: ทดลองเข้าสู่ระบบ (mock UI เท่านั้น)'
      : 'สถานะ: ทดลองออกจากระบบ (mock UI เท่านั้น)';
  }
</script>

<main>
  <h1>รายการสินค้า</h1>

  {#if data.state === 'http-error' || data.state === 'invalid-data' || data.state === 'network-error'}
    <p>{data.message}</p>
  {:else if data.state === 'empty'}
    <p>ยังไม่มีข้อมูลตัวอย่าง</p>
  {:else}
    <ul>
      {#each data.resources as item (item.id)}
        <li>{item.code} — {item.name} ({item.isActive ? 'Active' : 'Inactive'})</li>
      {/each}
    </ul>
  {/if}

  <button type="button" onclick={toggleDemoAuth}>
    {isLoggedIn ? 'logout (ทดลอง)' : 'login (ทดลอง)'}
  </button>

  <p>{demoMessage || 'สถานะ: โหลดข้อมูลตัวอย่างผ่าน +page.ts (ยังไม่ตรวจสิทธิ์จริง)'}</p>
</main>