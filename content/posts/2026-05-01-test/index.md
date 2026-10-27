---
title: 마크다운 테스트
date: 2026-05-01T23:59+09:00
draft: true
tags: [meta]
excerpt: mdsvex에서 텍스트 서식, 제목, 목록, 인용문, 코드 블록, 표, 링크, 이미지 등 마크다운 요소가 어떻게 렌더링되는지 확인하는 테스트 글입니다.
---

## 마크다운 테스트

이 글은 mdsvex 렌더링을 확인하기 위한 테스트 글입니다.

---

## 텍스트 서식

**굵은 텍스트**, _기울임 텍스트_, ~~취소선~~, `inline code`를 한 줄에 섞어 쓸 수 있습니다.

**_굵고 기울임_** 도 가능합니다.

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum id mattis neque. Donec lacus erat, pharetra vel ligula ac, tincidunt ultrices augue. In convallis nunc non odio ultrices scelerisque. Sed ac dui leo. Sed vitae rutrum magna, quis elementum ligula. Interdum et malesuada fames ac ante ipsum primis in faucibus. Mauris bibendum blandit nisl vel pellentesque. Nulla nisl erat, pharetra vel dictum eu, malesuada quis est. Mauris consectetur erat eget diam auctor placerat. Duis ullamcorper mi non augue dictum tempus. Phasellus id nunc vitae nunc commodo accumsan. Vestibulum nec vestibulum lacus. Cras sodales odio ut leo viverra sagittis. Integer nec massa risus. Praesent hendrerit congue placerat.

---

## 제목 수준

# H1 제목

## H2 제목

### H3 제목

#### H4 제목

##### H5 제목

###### H6 제목

---

## 목록

### 순서 없는 목록

- 항목 A
- 항목 B
  - 중첩 항목 B-1
  - 중첩 항목 B-2
    - 더 깊은 항목
- 항목 C

### 순서 있는 목록

1. 첫 번째
2. 두 번째
   1. 중첩 첫 번째
   2. 중첩 두 번째
3. 세 번째

### 체크리스트

- [x] 완료된 항목
- [x] 이것도 완료
- [ ] 미완료 항목
- [ ] 이것도 미완료

---

## 인용문

> 단순한 인용문입니다.

> 여러 줄에 걸친 인용문입니다.
> 두 번째 줄입니다.
>
> 단락이 나뉜 인용문입니다.

> 중첩 인용문
>
> > 안쪽 인용문
> >
> > > 더 안쪽 인용문

---

## 코드

### 인라인 코드

변수 `x`에 `null`을 할당하면 `TypeError`가 발생할 수 있습니다.

### 코드 블록

```
언어 없는 코드 블록입니다.
들여쓰기와 공백이 그대로 보존됩니다.
```

```js
// JavaScript
const greet = (name) => {
	return `Hello, ${name}!`;
};

console.log(greet('world'));
```

```python
# Python
def greet(name: str) -> str:
    return f"Hello, {name}!"

print(greet("world"))
```

```bash
# Bash
echo "Hello, world!"
ls -la | grep ".md"
```

```json
{
	"name": "vallisneria",
	"version": "1.0.0",
	"description": "a blog",
	"private": true
}
```

---

## 표

| 이름       | 언어       | 용도          |
| ---------- | ---------- | ------------- |
| SvelteKit  | JavaScript | 웹 프레임워크 |
| mdsvex     | JavaScript | 마크다운 처리 |
| Cloudflare | -          | 배포 플랫폼   |

정렬을 지정한 표:

| 왼쪽 정렬 | 가운데 정렬 | 오른쪽 정렬 |
| :-------- | :---------: | ----------: |
| 데이터    |   데이터    |      데이터 |
| 긴 데이터 |  긴 데이터  |   긴 데이터 |

---

## 링크와 이미지

### 링크

[인라인 링크](https://example.com)

[타이틀이 있는 링크](https://example.com '예시 사이트')

자동 링크: <https://example.com>

참조 링크: [Svelte 공식 사이트][svelte]

[svelte]: https://svelte.dev

### 이미지

![대체 텍스트](https://picsum.photos/800/400)

---

## 수평선

세 가지 방식 모두 동일하게 렌더링됩니다.

---

---

---

---

## 각주

각주를 사용할 수 있습니다.[^1]

여러 개의 각주도 가능합니다.[^2]

[^1]: 첫 번째 각주 내용입니다.

[^2]: 두 번째 각주 내용입니다. 더 긴 내용도 들어갈 수 있습니다.

---

## 들여쓰기된 코드 블록

코드 앞에 네 칸 들여쓰기를 사용해도 코드 블록이 됩니다.

    이렇게 하면 코드 블록이 됩니다.
    두 번째 줄입니다.

---

## HTML 직접 삽입

mdsvex는 마크다운 안에 HTML을 직접 쓸 수 있습니다.

<details>
  <summary>접을 수 있는 섹션</summary>

안쪽 내용입니다. **마크다운**도 됩니다.

</details>

<kbd>Ctrl</kbd> + <kbd>C</kbd> 같은 키보드 표기도 가능합니다.
