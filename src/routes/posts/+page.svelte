<script lang="ts">
	import { resolve } from '$app/paths';
	import PageTitle from '$lib/components/PageTitle.svelte';
	import SiteMeta from '$lib/components/SiteMeta.svelte';
	import { formatDate } from '$lib/date';
	let { data } = $props();
</script>

<SiteMeta title="Posts" description="발리스네리아가 쓴 글 목록." />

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
					<time datetime={post.publishedAt.toISOString()}>{formatDate(post.publishedAt)}</time>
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

	time {
		font-family: var(--mono);
	}
</style>
