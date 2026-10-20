<script lang="ts">
	import { asset } from '$app/paths';
	import PageTitle from '$lib/components/PageTitle.svelte';
	import SiteMeta from '$lib/components/SiteMeta.svelte';
</script>

<SiteMeta title="License" description="이 사이트의 이용 조건에 대해" />

<PageTitle title="License." />

<section>
	<p>
		<time datetime="2026-10-19T00:00:00+09:00">2026년 10월 19일 0시(KST)</time>부터 게시되는
		게시물에 적용되는 라이선스를 변경했습니다. 생성형 AI를 제작하는 기업이 창작자의 동의 없이
		저작물을 대규모로 활용하는 방식에 동의하지 않기 때문입니다. 2026년 10월 19일부터 게시되거나
		변경된 글, 게시일과 관계없이 제가 직접 제작한 미디어는 AI 모델의 학습, 미세 조정, 학습용
		데이터셋 구축 등을 위한 이용을 허락하지 않습니다.
	</p>

	<p>
		이 거부 의사는 <a href={asset('/robots.txt')}>robots.txt</a>에도 기계가 읽을 수 있는 형태로
		표시되어 있습니다. robots.txt에 명시되지 않은 수집 도구나, 제3자가 수집한 데이터셋 등 다른
		경로를 통한 이용에도 이 조건은 동일하게 적용됩니다.
	</p>
</section>

<section>
	<h2>2026년 10월 18일까지 게시된 글</h2>
	<p>
		제가 작성한 글(텍스트)은 별도 표기가 없는 한
		<a href="https://creativecommons.org/licenses/by/4.0/deed.ko">CC BY 4.0</a>으로 공개되어 있으며,
		이 라이선스는 앞으로도 유지됩니다. 이용하실 때는 작성자(Vallisneria), 원본 주소, 라이선스를 밝혀
		주시고, 내용을 바꾸었다면 그 사실도 함께 밝혀 주세요.
	</p>

	<p>
		2026년 10월 19일부터 변경된 내용에 대해서는 대신 '2026년 10월 19일부터 게시된 글' 문단의 조건이
		적용됩니다.
	</p>
</section>

<section>
	<h2>2026년 10월 19일부터 게시된 글</h2>
	<p>
		제가 작성한 글(텍스트)은 별도 표기가 없는 한 모든 권리를 제가 보유합니다. 링크 공유나 출처를
		밝힌 인용 등 법률이 허용하는 이용은 자유롭게 할 수 있습니다. 그 외의 방식으로 제 저작물을
		사용하기를 원하시면 연락 바랍니다.
	</p>
</section>

<section>
	<h2>코드 예제</h2>
	<p>
		풀리지 않는 프로그래밍 문제를 들고 무작위 블로그를 뒤져보는 개발자가 요즘에도 있는지 모르겠지만,
		우연히 제 블로그에 찾아왔다면 환영합니다. 제가 직접 작성해 글에 포함시킨 코드 예제는 게시일과
		관계없이
		<a href="https://opensource.org/license/mit-0">MIT-0 라이선스</a>로 공개합니다. 출처 표시 없이
		자유롭게 사용해도 됩니다.
	</p>
</section>

<section>
	<h2>미디어</h2>
	<p>
		제가 직접 제작한 이미지&middot;영상 등의 미디어는 게시일과 관계없이, 별도 표기가 없는 한 법률이
		허용하는 경우(인용, 공정 이용 등)를 제외하고는 허락 없이 사용할 수 없습니다.
	</p>
</section>

<section>
	<h2>타인의 저작물</h2>
	<p>
		이 블로그에는 타인의 글이나 이미지&middot;영상 등의 미디어가 인용되거나 포함되어 있을 수도
		있습니다. 해당 부분의 권리는 원저작자에게 있습니다.
	</p>
</section>

<section>
	<h2>이 블로그의 소스 코드</h2>

	<p>소스 코드와 라이선스 표기를 정리하고 있으며, 추후 공개할 예정입니다.</p>
</section>

<section>
	<h2>면책 조항</h2>

	<p>저는 내용의 정확성을 보증하지 않고 이용에 따른 책임을 지지 않습니다.</p>
</section>

<section>
	<p><small>&copy; 2026 Vallisneria</small></p>
</section>
