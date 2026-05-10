<script lang="ts">
	import { resolve } from '$app/paths';
	import PageTitle from '$lib/components/PageTitle.svelte';
	let { data } = $props();
</script>

<svelte:head>
	<title>Posts</title>
</svelte:head>

<PageTitle title="Posts." />

<table>
	<thead>
		<tr>
			<th scope="col" class="date">Date</th>
			<th scope="col">Title</th>
		</tr>
	</thead>
	<tbody>
		{#each data.posts as post (post.slug)}
			<tr>
				<td class="date">
					<time datetime={post.date}>{post.date.split('T')[0]}</time>
				</td>
				<td>
					<a href={resolve(`/posts/${post.slug}`)}>{post.title}</a>
				</td>
			</tr>
		{/each}
	</tbody>
</table>

<style>
	table {
		width: 100%;
	}

	thead {
		text-align: left;
	}

	.date {
		width: 20%;
		min-width: 6rem;
	}
</style>
