<script lang="ts">
	import SideNav from '$lib/components/sideNav.svelte';
	const { data } = $props();

	let time = $state(3952000);
	let hh = $derived(Math.floor(time / 3600000));
	let mm = $derived(String(Math.floor((time % 3600000) / 60000)).padStart(2, '0'));
	let ss = $derived(String(Math.floor(((time % 3600000) % 60000) / 1000)).padStart(2, '0'));
</script>

<div class="grid grid-cols-[100px_1fr_100px] min-h-screen">
	<SideNav {data} />
	<main class="grid grid-rows-3 items-center text-center">
		<p class="text-4xl">Build Out Flocus Design</p>
		{#if hh > 0}
			<p class="font-display text-[12rem]">{String(hh).padStart(2, '0')}:{mm}:{ss}</p>
		{:else}
			<p class="font-display text-[12rem]">{mm}:{ss}</p>
		{/if}
		<section class="flex gap-30 justify-center text-6xl">
			<button>Start</button>
			<button>Stop</button>
		</section>
	</main>
</div>
