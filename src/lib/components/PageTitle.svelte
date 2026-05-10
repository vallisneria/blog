<script lang="ts">
	interface PageTitle {
		title: string;
		description?: string;
	}

	const { title, description }: PageTitle = $props();
</script>

<hgroup>
	<h1>{title}</h1>

	{#if description}
		<p>{description}</p>
	{/if}
</hgroup>

<style>
	hgroup {
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
	}

	h1 {
		margin: 0;
	}

	p {
		margin: 0;
		font-size: 0.8rem;
		color: var(--accent);
	}
</style>
