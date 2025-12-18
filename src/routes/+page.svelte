<script lang="ts">
	import SideNav from '$lib/components/sideNav.svelte';
	import TimeWorker from '$lib/worker/time-worker?worker';
	import { onMount } from 'svelte';
	const { data } = $props();

	let timer: Worker;

	onMount(async () => {
		timer = new TimeWorker();
		timer.onmessage = (e) => {
			time = +e.data;
		};
	});

	let time = $state(0);
	let hh = $derived(Math.floor(time / 3600));
	let mm = $derived(String(Math.floor((time % 3600) / 60)).padStart(2, '0'));
	let ss = $derived(String(Math.floor((time % 3600) % 60)).padStart(2, '0'));

	const startTimer = () => {
		timer.postMessage({ action: 'start', current: time });
	};
	const stopTimer = () => {
		timer.postMessage({ action: 'stop', current: 0 });
	};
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
			<button onclick={startTimer}>Start</button>
			<button onclick={stopTimer}>Stop</button>
		</section>
	</main>
</div>
