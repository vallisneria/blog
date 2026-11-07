<script lang="ts">
	import PageTitle from '$lib/components/PageTitle.svelte';
	import SiteMeta from '$lib/components/SiteMeta.svelte';
	import avatar from '$lib/assets/vallisneria.png';
</script>

<SiteMeta title="About" description="블로그와 글쓴이 발리스네리아에 대한 소개." />

<PageTitle title="About." />

<section>
	<img
		class="profile-pic"
		src={avatar}
		alt="발리스네리아의 프로필 사진. 웃는 얼굴이 그려진 연두색 잎사귀 캐릭터."
		width="450"
		height="450"
	/>

	<p>저는 발리스네리아입니다.</p>
</section>

<section>
	<h2>Trajectory</h2>
	<dl class="trajectory">
		<dt>2010?</dt>
		<dd>프로그래머가 되고 싶다고 생각했음</dd>

		<dt>2015</dt>
		<dd>소프트웨어 전문 특성화고등학교에 불합격 후 일반고등학교 진학</dd>

		<dt>2018</dt>
		<dd>고등학교 졸업 후 대학교 컴퓨터공학과 입학</dd>

		<dt>2021</dt>
		<dd>코로나19에 걸림</dd>

		<dt>2022-2024</dt>
		<dd>법원에서 사회복무. 이 과정에서 법학에 관심을 가졌음.</dd>

		<dt>2026</dt>
		<dd>대학교 졸업</dd>
	</dl>
</section>

<style>
	.profile-pic {
		display: block;
		width: 6rem;
		height: auto;
	}

	dl.trajectory {
		display: grid;
		grid-template-columns: auto 1fr;
		gap: 0.5rem 2rem;
	}

	@media screen and (max-width: 500px) {
		dl.trajectory {
			grid-template-columns: 1fr;
		}
	}

	.trajectory dt {
		font-family: var(--mono);
	}

	dd {
		margin: 0;
		word-break: keep-all;
	}
</style>
