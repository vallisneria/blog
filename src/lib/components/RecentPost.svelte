<script lang="ts">
	import { resolve } from '$app/paths';
	import { formatDate } from '$lib/date';
	import type { PostMeta } from '$lib/server/posts';

	interface RecentPostProps {
		posts: PostMeta[];
	}

	const { posts }: RecentPostProps = $props();
</script>

<section class="recent-posts">
	<header>
		<h2>Recent Posts.</h2>
	</header>

	<table>
		<thead>
			<tr>
				<th scope="col" class="date">Date</th>
				<th scope="col">Title</th>
			</tr>
		</thead>
		<tbody>
			{#each posts as post (post.slug)}
				<tr>
					<td class="date">
						<time datetime={post.publishedAt.toISOString()}>{formatDate(post.publishedAt)}</time>
					</td>
					<td class="title">
						<a href={resolve(`/posts/${post.slug}`)}>{post.title}</a>
					</td>
				</tr>
			{/each}
		</tbody>
	</table>
</section>

<style>
	section {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	h2 {
		margin: 0;
	}

	time {
		font-family: var(--mono);
	}

	table {
		width: 100%;
	}

	thead {
		text-align: left;
	}

	.date {
		min-width: 10rem;
	}

	.title {
		width: 100%;
	}
</style>
