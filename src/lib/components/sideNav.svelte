<script lang="ts">
	import HomeIcon from '$lib/svg/homeIcon.svelte';
	import SettingsIcon from '$lib/svg/settingsIcon.svelte';
	import StatsIcon from '$lib/svg/statsIcon.svelte';
	import EnterIcon from '$lib/svg/enterIcon.svelte';
	import ExitIcon from '$lib/svg/exitIcon.svelte';
	import { SignIn, SignOut } from '@auth/sveltekit/components';
	import type { Session } from '@auth/sveltekit';
	const {
		data
	}: {
		data: {
			session: Session | null;
		};
	} = $props();
</script>

<nav class="flex flex-col gap-16 items-center justify-center">
	<HomeIcon class="size-11 cursor-pointer" />
	<StatsIcon class="size-11 cursor-pointer" />
	<SettingsIcon class="size-11 cursor-pointer" />
	{#if !data.session}
		<SignIn provider="google" options={{ redirectTo: '/' }}>
			<span slot="submitButton"><EnterIcon class="size-11 hover:cursor-pointer" /></span>
		</SignIn>
	{:else}
		<SignOut>
			<span slot="submitButton"><ExitIcon class="size-11 hover:cursor-pointer" /></span>
		</SignOut>
	{/if}
</nav>
