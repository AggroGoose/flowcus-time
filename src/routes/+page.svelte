<script lang="ts">
	import { SignIn, SignOut } from '@auth/sveltekit/components';
	const { data } = $props();
</script>

<h1>Welcome to SvelteKit</h1>
<p>Visit <a href="https://svelte.dev/docs/kit">svelte.dev/docs/kit</a> to read the documentation</p>
{#if !data.session}
	<SignIn provider="google" options={{ redirectTo: '/' }}>
		<span slot="submitButton">Sign In with Google</span>
	</SignIn>
	<SignIn provider="github" options={{ redirectTo: '/' }}>
		<span slot="submitButton">Sign In with Github</span>
	</SignIn>
{:else}
	<p>Hello {data.session.user?.name}</p>
	<img src={data.session.user?.image} alt="Profile avatar" referrerPolicy="no-referrer" />
	<SignOut>
		<span slot="submitButton">Sign Out</span>
	</SignOut>
{/if}
