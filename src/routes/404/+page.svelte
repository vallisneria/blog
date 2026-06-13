<script lang="ts">
	import ErrorPage from '$lib/components/ErrorPage.svelte';
	import SiteMeta from '$lib/components/SiteMeta.svelte';
</script>

<SiteMeta title="Not Found" description="요청한 페이지를 찾을 수 없습니다." />

<ErrorPage status={404} />
