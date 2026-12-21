# 웹사이트 작업 맥락 — 수정 이력, 데이터 구조, QA

> 원본: 사용자가 제공한 `01_WEBSITE_HANDOFF_KO.md`, `03_QA_AND_WORKFLOW.md`를 요약·정리한 문서.
> 기준 시점: 2026-10-29 18:34 KST, `main` 커밋 `8784e2a`. 2026-10-31에 PR #22–#31, 2026-11-15에 PR #32–#50 결과를 반영해 갱신 (`main` `34a2e2c`).
> **실제 파일과 최신 커밋이 이 문서보다 우선한다.** 작업 규칙 자체는 루트의 `CLAUDE.md`를 따른다.
> 방문자에게 공개되는 파일이 아니다 (Astro는 `src/pages/`와 `public/`만 빌드한다).

## 1. 프로젝트 개요

| 항목 | 값 |
|---|---|
| 공개 사이트 | https://mookphysics.org |
| 저장소 | https://github.com/Hyeongmuk/hyeongmuk.github.io (기본 브랜치 `main`) |
| 스택 | Astro 5 정적 사이트, Node.js 22, npm, CSS, 소량의 브라우저 JS, KaTeX/Markdown 수식 |
| 배포 | `main` push → GitHub Actions(테스트·빌드·QA) → GitHub Pages |
| 사용자 로컬 환경 | Mac, GitHub Desktop → Repository → Open in Terminal; `npm ci`, `npm run dev` |

"배포 성공"은 HTML이 빌드·업로드되었다는 뜻일 뿐, 데스크톱·모바일 시각 검수 완료를 뜻하지 않는다.

## 2. 수정 이력 (2026-10 ~ 11, KST)

GitHub PR/커밋과 이전 협업 대화를 종합한 재구성이며, 모든 중간 단계가 남아 있지는 않다.

| 시기 | 변화/결정 | 주의점 |
|---|---|---|
| 10/25 | 정식 H 디자인 확립: B안의 좌측 고정 사이드바 + A안의 논문·노트 카드. PR #6 `hybrid-design-release` | 시각적 기준선 |
| 10/26 | Home/Research/About, CV, 사진, 논문·Notes 데이터, 모바일, SEO를 PR #7–17로 확장·복원 (PR #12 `restore-astro-pages-404` 포함) | 과거 ZIP 전체 덮어쓰기로 누락·충돌 발생 |
| 10/26 | Home 대표 논문 2편, Research 3개 범주, Notes PDF·본문·자동 필터 | 확립된 성과와 향후 관심 구분 |
| 10/27 | PR #18 `261027-research`: Research 페이지·메타데이터 통합. CI 실패 후 PR #19 `fix-ci-20261027` | Home/Research/Publications가 같은 BibTeX + 메타데이터 사용 |
| 10/29 오후 | PR #20 `261029-students`: For Students / Physics Stories 에세이, 도해, 공통 제목 위계 | Students와 Research가 같은 QK SVG 경로 참조 |
| 10/29 18:15 | PR #21 `261029-patch`: UX/코드/그림 후속 패치. 배포 실패 (§3 오류 A) | 링크를 지우지 않고 금지 테스트만 추가 |
| 10/29 18:18 | `9b9a3f2` Students 링크 수정 → 배포 성공 | |
| 10/29 18:22 | `9586337` `node_modules`, `dist`, `.astro` Git 추적 해제 | `.gitignore`만으로는 이미 추적된 파일이 해제되지 않음 |
| 10/29 18:31 | `2a73851` Research SVG·캡션을 `18f71e4` 기준으로 복원. 테스트 1개 실패 (§3 오류 B) | 복원이 아니라 오래된 테스트가 문제 |
| 10/29 18:34 | `8784e2a` `tests/visitor-polish.test.mjs` 수정 → 29/29 통과, 빌드·배포 성공 (run `40850677396`) | |
| 10/29 | PR #22 `CLAUDE.md`와 이 문서 추가. PR #23 Students 에세이 모바일: 마일스톤 박스 겹침 수정, TeX 수식 크기 규칙 | 수식 폭은 `--tex-w` (§5 Students) |
| 10/29 | PR #24 에세이 그림 6개를 `figures-source/`에서 글자 1.5배로 재생성 | webp 직접 편집 금지 |
| 10/31 | PR #25 노트 *The 27 Lines on a Smooth Cubic Surface* 추가, PR #28 저자 수정본(6쪽)으로 교체 | 노트 PDF는 저자 원고를 컴파일 (§5 Notes) |
| 10/31 | PR #26 논문 카드에 출판 연월, PR #27 Research 관련 논문도 최신순(`researchOrder` 삭제) | §5 Publications |
| 10/31 | PR #29 홈 첫 화면: "Selected publications" 링크 삭제, 버튼과 CV를 한 줄에 | |
| 10/31 | PR #30 Notes·Publications 분야 탭(`?area=`), 노트는 흰 카드 + 간결한 내용, 탭 선택 시 분야 제목 숨김. 노트 제목 "Quantization of Constrained Systems"로 단축, 짝 노트 Toric Code PDF 재컴파일 | §5 Notes, §6 |
| 10/31 | PR #31 한국어 이름 임형묵: 홈·About 제목, 페이지 `<title>`, JSON-LD `alternateName` | 검색 노출용 (§5 About) |
| 10/31 | PR #32 Students 접근성(흐린 글자 대비, 마일스톤 제목 수준). PR #33 Publications 아래 Talks, Clear 버튼을 Keywords 옆으로. PR #34 스크립트 URL에 내용 해시(`src/lib/asset-version.mjs`) | 배포 직후 옛 스크립트가 캐시되던 문제 |
| 11/08 | PR #35 노트 *Källén–Lehmann and Nambu–Goldstone theorems* 추가, PR #36 저자 최종 PDF로 교체 | 사용자가 확인한 PDF만 받아 교체해도 됨 |
| 11/10 | PR #37 노트 "Quantization of Constrained Systems" 삭제, Toric Code의 짝 노트 문단 제거 | |
| 11/13 | PR #38 *Reeh–Schlieder and Bisognano–Wichmann theorems*. PR #39 미완성 노트 2개: *Quantization of Abelian Higgs model*(옛 slug `quantization-constrained-systems-abelian-higgs` 재사용), *2D Conformal Field Theory*. PR #40 Toric Code 검토 표시(`\fx`, `\dr`) 해제 후 Complete | slug 재사용 이유: Toric Code PDF 안의 하이퍼링크 5개가 이 주소를 가리킴 |
| 11/13–14 | PR #41 *Notes on Derived SymTFT and Chromatic Homotopy*(미완성, Mathematics). PR #42 *The Cohomology Proposal for Anomalies and SPT*(Complete, Condensed) | |
| 11/14 | PR #43 Notes 하단 문구를 "How these notes are written." 문단으로 교체, Students의 Claude 그림 크레딧 삭제 | §5 Notes |
| 11/14 | PR #44 Home 대표 노트를 연구와 가까운 3개로 고정. PR #45 Research §03에 "Related study notes" | 포닥 지원 대비 개선 (사용자 제공 개선 문서 `mookphysics-notes-revision.md`) |
| 11/14 | PR #46 노트 카드에 설명·연구 스레드 태그 → PR #47에서 **되돌림**(카드가 커짐). PR #47은 Research 패널 제목 크기 버그 수정, Toric Code에 Wegner 인용, 제목을 "From the Abelian Higgs Model to the Toric Code"로 변경 | §6 사용자 결정 |
| 11/14 | PR #48 Research Band Topology에 Hopf 절연체 상전이 그림(Fig. 1a,b) | QK 그림 블록은 건드리지 않음 |
| 11/15 | PR #50 PDF·CV 링크 버전 해시, 미사용 CSS 삭제(선택자 66개), 모바일 노트 카드 "·" 정리, 작은 링크 터치 영역 24px 이상, 흐린 글자색 진하게. 마지막으로 검증된 상태 (run `43682220074`, 30/30) | 미사용 CSS 삭제 전후 16장 스크린샷 픽셀 동일 |
| 11/15 | PR #49 (보류 중) Toric Code PDF 다듬기: 근거 없는 Remark·중복 표·곁가지 삭제 | 사용자가 병합 보류 지시 |

### 이전 AI 작업에서 반복된 사고

1. Research 그림 아래 한 줄 캡션과 논문 링크를 키우고 긴 설명 문단(`figure-explainer`)을 추가해 화면을 어지럽힘.
2. `public/research/quaternion-kahler-geometry.svg`의 "제목 수정"을 이유로 SVG 내부 텍스트 좌표를 옮겨 `Quaternion–Kähler geometry` 제목이 수학식과 겹침.
3. 사용자가 삭제를 요청한 Students의 `Browse study notes ↗`를 그대로 둔 채 CI 금지 검사만 추가해 배포 실패.
4. 원본 그림을 복원하자, AI가 만든 테스트가 정상 원본을 실패로 판정해 배포를 막음.
5. 방문자 화면에 `Publication metadata is maintained in BibTeX`, `New papers are added by editing src/data/publications.bib` 같은 개발자용 문구 노출.

## 3. CI 실패 이력과 교훈

**오류 A — 금지 문구가 실제 HTML에 남음** (run [40848277632](https://github.com/Hyeongmuk/hyeongmuk.github.io/actions/runs/40848277632))

```text
students/index.html: developer-only copy appears publicly (Browse study notes ↗)
Error: Public-site verification found 1 problem(s).
```

원인: `src/data/students-landing.html`의 링크는 그대로 두고 검사만 추가. 해결: 원문에서 링크 제거(`9b9a3f2`).

**오류 B — 정상 원본 복원을 테스트가 거부** (run [40850282470](https://github.com/Hyeongmuk/hyeongmuk.github.io/actions/runs/40850282470))

29개 중 `geometry figure title is real editable vector text, not split words` 1개 실패. 이전 AI의 테스트가 잘못 바뀐 SVG 제목과 `figure-explainer`를 강제하고 있었음. 해결: 원본 그림·캡션 보존을 확인하도록 테스트 수정(`8784e2a`).

**원칙:** 테스트가 실패하면 방문자 콘텐츠나 연구 그림을 바꾸기 전에 *테스트의 전제가 정당한지* 먼저 판단한다. 테스트는 사용자의 결정을 보호해야 하며, 실수로 만든 구현을 고정해서는 안 된다.

### Actions 실패 스텝 해석

워크플로: `pr-check.yml`(PR to `main` 검증), `deploy.yml`(push to `main` → 검증 → Pages 배포).

| 실패 스텝 | 의미 |
|---|---|
| `Install dependencies` | npm lock/registry/Node 문제. `package.json`/lock 대조 |
| `Test metadata and BibTeX parser` (`npm test`) | 콘텐츠·회귀 테스트 실패. 어느 테스트인지, 전제가 타당한지 확인 |
| `Verify site source files` | bib 메타데이터, 노트 링크·PDF·관계 문제 |
| `Build Astro` | Astro/JS/Markdown 컴파일 오류 |
| `Verify generated site pages` | dist route·공개 노트 route 누락, 또는 빌드 결과 검사 실패: 두 아카이브의 공용 필터, 논문 제목이 링크가 아님, 논문 카드에 PDF 링크 없음, Research 섹션별 관련 논문, Home 대표 노트 순서, Home 소개 17px·논문 제목 hover 색 |
| `Check public-facing links and copy` | 빌드된 HTML의 내부 링크 깨짐 또는 금지된 개발자 문구 |
| `Upload Pages artifact` / `Deploy` | 앞 단계가 모두 성공했다면 Pages 환경·권한 로그 확인 |

## 4. 페이지별 역할과 변경 경계

| URL | 파일 | 유지할 내용 |
|---|---|---|
| `/` | `src/pages/index.astro` | 연구 질문, 프로필 사진, 소속/학위 예정, 첫 화면 버튼 줄은 `Explore research →`와 `Academic CV ↗` 두 개만, 연구 분야 3개, 대표 논문 3편(Selected publications), 대표 Study Notes 3개(노트 frontmatter의 `featured: 1|2|3`이 Home 위치: Toric Code → Haldane–LSM → Källén–Lehmann) |
| `/research/` | `src/pages/research.astro`, `src/data/research.json` | `#geometry` / `#topology` / `#manybody`. 섹션 문구·그림·관련 노트는 `research.json`. QK 원본 그림 + 원래 캡션(geometry), Hopf 상전이 그림(topology). §03에만 "Related study notes" 4개(`relatedNotes`); 01·02는 논문만 |
| `/publications/` | `src/pages/publications.astro` | 논문 4편, 분야 탭·검색·키워드 패널, 연도별 분류. 개발자 안내 금지 |
| `/notes/` | `src/pages/notes/index.astro` | 공개 노트 13개, 분야 탭·검색·키워드 패널, 흰 카드에 제목·정보 한 줄·PDF 링크만 (설명은 상세 페이지에만), 하단 "How these notes are written." 문단 |
| `/notes/[slug]/` | `src/pages/notes/[slug].astro` | 노트 상세, Markdown 본문, PDF, 관련 노트 |
| `/students/` | `src/pages/students/index.astro`, `src/data/students-landing.html` | Physics Stories 목록/소개. Notes CTA 추가 금지 |
| `/students/band-theory/` | `src/pages/students/band-theory.astro`, `src/data/students-essay.html` | "How Does an Electron See Its Universe?" 에세이, 도해 6개, 참고문헌 |
| `/about/` | `src/pages/about.astro` | 소개, 학위/지도교수, CV 보기·다운로드, 연락처/학술 프로필 |
| `/sitemap.xml` | `src/pages/sitemap.xml.ts` | 정적 색인 (노트 route 포함) |

### Research의 세 범주

1. **Quantum Geometry (established):** Chern band의 Kähler 기하, 시간반전 대칭 Kramers 쌍의 quaternion-Kähler / 비가환 양자기하. 이 기하 프레임워크가 상관 위상 상태 자체를 입증했다고 과장하지 않는다.
2. **Band Topology (established):** Real Hopf insulator, 점유/비점유 상태의 전체 wave-function 구조와 delicate topology, unconventional transitions.
3. **Correlated Quantum Matter (broader interests):** many-body correlations, topological order, SPT, generalized symmetries. **확립된 성과가 아닌 향후 방향**임을 분명히 구분한다.

`CONTENT_REVIEW_EN.md`에 사용자가 검토한 영문 카피와 과학적 표현 범위가 기록되어 있다. 전문적 주장을 바꿀 때는 사용자 확인을 받는다.

### Research의 Quaternion–Kähler 그림 (회귀 방지 핵심)

- 자산: `public/research/quaternion-kahler-geometry.svg`, 복원 기준 커밋 `18f71e41d8de66483cba4b8add7b4ff445b0eba0`. `src/pages/research.astro`와 SVG는 이 커밋과 blob SHA가 일치하도록 복원되었다.
- `src/data/students-essay.html`도 같은 SVG를 참조한다. 이 파일을 바꾸면 두 화면 모두 영향을 받는다.
- 원래 캡션 (문자열 그대로 보존):
  - `Comparison of Kähler geometry in Chern bands with quaternion-Kähler geometry of Kramers pairs.`
  - `View larger ↗` (SVG를 새 탭으로; 가능하면 캡션과 같은 행, 좁은 화면에서는 자연스럽게 줄바꿈)
  - `Associated paper: Quaternion-Kähler geometry of time reversal symmetric crystals (2026) ↗`
- 캡션 스타일은 `src/pages/research.astro`의 scoped CSS(`.research-figure figcaption` 12px/1.6, `.figure-source` 11.5px). 요청 없이 바꾸지 않는다. 그림은 `src/data/research.json`의 섹션별 `figure` 항목에서 한 템플릿으로 그린다. QK 캡션 문자열은 그 JSON에 그대로 있고, 보호 테스트가 정확한 문자열을 확인한다.
- 이 SVG는 벡터와 내장 raster image가 섞여 있다. 제목·label·transform 좌표를 자동 검색/치환하거나 파일을 재생성하지 않는다. 변경이 꼭 필요하면 사용자에게 정확한 원본/요청을 받고 → 여러 뷰포트에서 비교 → 작은 diff → 검증.
- 과거 사용자가 새 그림을 별도로 제공했는데 반영되지 않았다는 지적이 있었다. 현재 저장소의 SVG가 그 최신 파일인지는 **확인된 바 없다**. 임의로 생성·대체하지 말고 필요하면 사용자 제공 원본과 비교한다.

## 5. 데이터 출처

### Publications

- `src/data/publications.bib`: BibTeX 원본 (현재 4편)
- `src/data/publication-meta.json`: `featured`, `summary`, `tags`, `areas`(복수) 등 수동 큐레이션. 논문 순서는 모든 탭에서 출판 연월 최신순(`publications.bib`의 `year`, `month`). 수동 순서(`researchOrder`)는 없앴다.
- **출판 연월 규칙:** 저널에 실린 논문은 저널 출판 연월(Crossref의 온라인 출판일), 프리프린트는 arXiv 최초 제출 연월(arXiv 번호 앞 네 자리). 프리프린트가 저널에 실리면 `month`를 저널 출판 월로 바꾼다. 카드에는 월이 연도 위에 표시된다.
- `src/lib/bibtex.mjs`: BibTeX 파서
- `src/lib/publications.mjs`: 단일 `publications` 집합, Home의 `featuredPublications`, Research의 `researchPublications(area)`
- `src/components/PaperCard.astro`: 공통 논문 카드. URL/출처를 중복 구현하지 않는다 (PDF 링크 중복 문제를 고친 이력 있음).
- Featured는 정확히 3편: `lim2026delicate`, `lim2026quaternion`, `lim2023hopf`.
- Google Scholar와 자동 동기화하지 않는다. 근거는 `PUBLICATION_SOURCES.md` (Scholar 429, 4편 수기 대조). 새 논문의 출판 상태는 임의로 확정하지 않는다.

### Notes

- `src/content/notes/*.md`: Astro 콘텐츠 컬렉션, `src/content.config.ts`의 Zod schema.
- 필드: `title`, `description`, `date`, `topic`, `category`, `tags`, `relations`, `featured`(Home 위치 숫자, 없으면 비노출), `complete`, `pages`, `status`, `pdf`, `downloads`. `verify-site-source.mjs`가 위치 중복과 `research.json`의 노트 slug를 검사한다.
- `status: published`만 공개. `complete: true`는 작성 완결을 뜻하며 peer review가 아니다.
- PDF는 `public/downloads/`. `src/components/NoteCard.astro`는 목록용 간결한 카드(제목, Complete·주제·쪽수·연도, Read PDF ↗·Download ↓). 설명, 목차, 연구 스레드 태그는 카드에 넣지 않는다 (사용자 결정, PR #46을 PR #47에서 되돌림). Research §03 패널도 같은 카드를 `notes-results` 래퍼 안에서 쓴다.
- PDF·CV 링크는 `versioned()`로 내용 해시(`?v=…`)를 붙인다. GitHub Pages가 10분간 캐시하므로, 해시가 없으면 PDF 교체 후 옛 파일이 보인다.
- `relations`는 한쪽 노트에만 적으면 된다. `[slug].astro`가 반대쪽 페이지에도 자동으로 "Related notes"를 표시한다.
- **노트 PDF 만들기:** 사용자가 보내 준 LaTeX 원고(`.tex`, `.bib`)를 `latexmk -pdf`(biber)로 컴파일한다. 함께 온 PDF가 있어도 원고를 컴파일한 것을 쓴다(사용자가 이미 확인한 PDF만 보낸 경우는 그대로 교체 가능). 원고 내용은 요청 없이 고치지 않는다. 필요 패키지: `texlive-latex-extra texlive-fonts-extra texlive-pictures texlive-science texlive-bibtex-extra texlive-plain-generic biber latexmk`. bib의 URL에는 `\textasciitilde`가 아니라 `~`를 써야 링크가 깨지지 않는다. `main_public.tex`가 있으면(검토 표시 `\hm`, `\dr`, `\fx`를 숨김) 그것을 컴파일한다. 미완성 노트는 검토 표시 색이 남아도 된다.
- **노트 내용 수정 원칙 (사용자 지시):** 문장을 덧붙이지 말고, 흐름에서 빼도 되는 내용을 지우거나 같은 길이 안에서 고친다. 내용(주장·증명)에 관한 수정은 고칠 문구를 먼저 보여 주고 승인 후 반영한다. 수정한 LaTeX 소스는 zip으로 사용자에게 돌려준다.
- 노트 제목을 바꿀 때는 짝 노트의 소개 문단과 PDF 안 언급도 함께 고치고, 주소(slug)와 PDF 파일 이름은 유지한다. LaTeX에서는 `\title{}`과 별도로 hyperref `pdftitle`도 바꾼다.
- 범주: qft, mathematics, condensed (`src/data/categories.mjs`).
- 공개 노트 13개:
  - qft: `reeh-schlieder-bisognano-wichmann`, `kallen-lehmann-nambu-goldstone`, `quantization-constrained-systems-abelian-higgs`(제목 "Quantization of Abelian Higgs model", 미완성), `planar-diagram-algebra-3d-tqft`, `bv-formalism`, `2d-conformal-field-theory`(미완성)
  - mathematics: `27-lines-cubic-surface`, `cotangent-complex`, `derived-symtft-chromatic-homotopy`(미완성), `noncommutative-geometry`
  - condensed: `cohomology-proposal-spt`, `haldane-gap-lsm`, `toric-code-demystified`(제목 "From the Abelian Higgs Model to the Toric Code")
- BV, Non-commutative Geometry 노트는 Myung Jin Jeong의 세미나 발표 기반이며, 본문에 출처가 적혀 있다.
- `src/components/SearchFilter.astro` + `public/scripts/search-filter.js`: Publications/Notes 공유. 개수가 붙은 분야 탭, 선택한 분야는 주소 `?area=<id>`에 유지, 검색창, 접히는 Keywords 패널, 결과 수, 초기화. Notes에서는 탭을 고르면 목록 안의 분야 제목(`data-area-heading`)을 숨긴다. 두 탭의 디자인은 항상 같게 유지한다.

### Students 에세이 그림

- `public/students/fig*.webp` 6개는 `figures-source/`의 matplotlib 스크립트로 생성한다. 그림을 고칠 때는 webp를 직접 편집하지 말고 스크립트를 고친 뒤 다시 빌드한다 (절차: `figures-source/README.md`의 "Website export").
- 2026-10-29: 예전 webp는 원본 PNG 위에 글자를 덧그린 편집본이었고 FIG. 05 제목 위에 잔상이 있었다. 소스에서 글자 1.5배(`WEB_TEXT_SCALE`)로 다시 생성해 교체했다. 휴대폰에서는 그림 속 글자가 여전히 7~10px로 작다 (휴대폰용 세로 배치 그림은 미정).
- 에세이 수식(TeX SVG 이미지)은 `style="--tex-w:<px>"`로 데스크톱 폭을 갖는다. 690px 이하에서는 그 85%로 표시하고, 박스에 맞춰 줄되 75% 아래로는 줄지 않는다(수식 글자가 본문 14px보다 크게 유지; 사용자 요구). 더 넓으면 박스 안에서만 가로 스크롤.

### About / 신원 정보 (현재 공개 소스 기준)

- 이름: **Hyeongmuk Lim (Mook)**, 한국어 이름 **임형묵**. 홈·About 제목에 `(Mook · 임형묵)`, 홈 `<title>`, JSON-LD `alternateName`에 들어 있다 (구글에서 한국어 이름 검색용; 한글은 `lang="ko"`, 기울임체 안에서도 똑바로). 사용자가 Google Search Console에 사이트를 등록했다.
- Ph.D. Candidate, 서울대학교 물리천문학부 석박사통합과정, 지도교수 **Prof. Bohm-Jung Yang**.
- 학위 완료 예상: **August 2027** (시간이 지나면 사용자 확인 후 수정).
- 프로필 `public/profile-hyeongmuk-lim.webp`, CV `public/downloads/Hyeongmuk_Lim_CV.pdf`, ORCID `https://orcid.org/0009-0001-0036-5355`.
- 이메일·Google Scholar 링크·경력 정보는 사용자 확인 없이 바꾸지 않는다.

## 6. 디자인 기준

- H안: 데스크톱 좌측 고정 내비게이션, 모바일 상단 햄버거 메뉴, Publications/Notes는 읽기 쉬운 editorial 카드/행 목록.
- 따뜻한 오프화이트 배경, 차분한 녹색 강조, 간결한 학술 분위기. 장식용 그림, 과한 강조문/배지는 피한다.
- 사용자는 전반적 글자 크기가 작다고 지적한 적이 있다. 다만 국소 수정을 이유로 다른 페이지의 글꼴·밀도를 일괄 바꾸지 않는다.
- `mailto:`는 새 탭 링크가 아니므로 `↗`를 붙이지 않는다.
- Study notes는 흰 카드(오프화이트 배경 위 흰 바탕·테두리)를 유지한다. 사용자가 Publications식 줄 목록보다 선호한다고 밝혔다. 2026-11-17부터 논문·발표 목록(`PaperCard`, `TalkRow`)도 같은 흰 카드로 통일했다(가로줄 구분은 보기 불편하다는 사용자 의견). 노트 카드는 Home·Study notes·Research에서 같은 `NoteCard`를 `notes-results` 안에서 쓴다.
- Home은 섹션 라벨과 중복 소개 문장 없이 제목만 두고, 섹션 사이 여백으로 구분한다. Home 논문은 요약 없이 보인다(요약은 Publications 페이지).
- 분야 탭은 밑줄 탭 모양이며 휴대폰에서는 잘리지 않게 줄바꿈한다.
- 키보드 포커스, 모바일 터치 영역(작은 인라인 링크는 보이지 않는 `::after`로 24px 이상), `prefers-reduced-motion`, alt 텍스트, 좁은 폭에서의 줄바꿈을 확인한다.
- 흐린 보조 글자(`--faint`)는 모든 배경에서 대비 4.5:1 이상을 유지한다 (현재 메인 `#626b60`, Students `#646a61`).

## 7. 기술부채 (별도 승인 전에는 손대지 않음)

- `src/styles/site.css` (약 610줄, PR #52에서 효과 없는 선언 정리): `BASE`, `B`, `HYBRID`, `PRODUCTION`, `REFINEMENT`, `VISITOR POLISH` 등 역사적 오버라이드가 누적됨. `<body>`에 `design-b design-h`가 항상 함께 붙어 기본·B·H 세 층이 동시에 적용되며, `.note-row h3` 같은 규칙은 최대 10번 다시 정의된다. 정리는 사이트 전역 변경이므로 범위 승인과 전후 스크린샷 비교가 필수. 실제로 층끼리 충돌한 사례: 600px 규칙이 690px 규칙을 덮어 에세이 마일스톤 연도가 수식 위에 겹침(PR #23), 홈 버튼 줄의 grid 규칙(PR #29), 자손 선택자 `.design-h .related-papers h3`가 안에 들어간 노트 카드 제목까지 12px로 줄임(PR #47). 새 규칙은 파일 끝에 날짜가 붙은 블록으로 추가해 왔다. 미사용 클래스 규칙은 PR #50·#52에서 지웠다. PR #52는 모든 페이지·11개 폭·상호작용 상태에서 계산된 스타일을 바꾸지 않는 선언만 지웠다(hover/focus 규칙, 인쇄·reduced-motion 규칙, `.sr-only` 같은 유틸리티는 손대지 않음). 세 층 구조 자체(접두사 선택자)는 그대로이며, 이를 하나로 합치려면 선택자 우선순위가 바뀌므로 별도 검토가 필요하다.
- 테스트 상당수가 소스 파일 문자열을 정규식으로 확인한다. 코드 모양(컴포넌트 import, 클래스명, CSS 구간 주석)을 확인하던 단언은 빌드 결과 검사(`scripts/verify-built-site.mjs`)로 옮겼다. 남은 단언은 주로 내용·사용자 결정(과장 금지 문구, 대표 논문, 저자 정보)을 지킨다. 새 검사는 가능하면 빌드 결과 쪽에 추가한다.
- `src/data/students-essay.html`: 큰 raw HTML. 자동 포매터나 정규식 치환이 도해·인용·수식을 망가뜨릴 수 있으므로 부분 수정 후 검증.
- `.gitignore`에 `node_modules/`, `dist/`, `.astro/`, `.DS_Store`가 중복 선언됨 (기능상 문제 없음).
- `.DS_Store` 4개(`/`, `public/`, `src/content/`, `src/pages/`)가 여전히 Git에 추적됨.
- `README.md`의 "title typography repaired" 표현은 원본 SVG 복원 이후 맥락과 맞지 않는다. 고친다면 문서 표현만 고치고, SVG를 그 문구에 맞추지 않는다.
- `package.json`, `package-lock.json`은 계속 추적해야 한다 (`node_modules`, `dist`, `.astro`만 추적 해제 대상).

## 8. 열린 검토 항목 (자동으로 전부 고칠 목록이 아님)

1. **브라우저 시각 검수:** 원본 복원 후 QK 그림의 제목·수식 겹침이 사라졌는지 데스크톱/모바일 스크린샷으로 확인.
2. **연구 그림 최신성:** §4 참조. 사용자 제공 최신 원본과 대조 필요.
3. **디자인 세부:** 글자 크기·정보 밀도, 모바일 메뉴, 캡션을 여러 뷰포트에서 점검.
4. **기술부채:** §7. 독립된 소규모 패치로 제안.
5. **콘텐츠 정합성:** 논문/학위/CV 정보가 최신인지 사용자 확인.
6. **실제 기기:** 화면 확인은 지금까지 모두 Chromium(Playwright)으로 했다. 실제 아이폰 Safari 확인은 아직 없다.
7. **향후 후보 (2026-10-31 논의):** 노트 사이 `relations` 연결(27 lines ↔ Cotangent complex 등), 링크 공유 미리보기 이미지(현재 webp 프로필 사진), Lighthouse 성능·접근성 점검, 노트가 15~20개를 넘으면 분야별 페이지. (Talks는 PR #33에서 추가됨)
8. **포닥 지원 대비 개선 문서 (2026-11-14):** Task 1·5는 반영. Task 2(Complete 대신 Worked note/Survey 유형 라벨), Task 3(다른 노트에 [rigorous]/[standard]/[heuristic] 태그), Task 4(노트별 오류 수정: Planar diagram, BV, Cotangent complex, 27 Lines, NCG)는 노트별 LaTeX 소스를 받아 진행해야 한다.

## 9. 브라우저 QA 체크리스트

`npm run dev` 후 권장 뷰포트: 1440×900, 1280×800, 768×1024, 390×844, 320×700.

- [ ] Home: 사진이 얼굴을 어색하게 자르거나 텍스트와 겹치지 않음. Featured 논문 정확히 3편, 대표 노트 3개.
- [ ] Research: 세 범주의 established / broader interests 구분 정확. Band Topology 그림과 캡션, §03 "Related study notes" 카드가 Study notes 카드와 같은 모양.
- [ ] Research QK 그림: 제목과 `k_t + k_y J` 등 수식이 겹치지 않음. 내부 label이 잘리거나 덮이지 않음.
- [ ] QK 캡션: 한 줄 비교 문장 + `View larger ↗`, 다음 행 `Associated paper`만. `figure-explainer` 없음.
- [ ] Research "Related publications": 제목 대소문자 자연스러움, 중복 링크 없음.
- [ ] Publications: 제목/저자/연도 검색, area, keyword, 복합 필터, reset, 결과 수, no-results. 개발자 문구 없음.
- [ ] Notes: 13개 route, 분야 탭(`?area=` 직접 진입 포함)·키워드·reset, PDF 새 탭/다운로드(링크에 `?v=` 해시), 상세·관련 노트 링크. 모바일에서 메타 줄 끝에 "·"가 매달리지 않음.
- [ ] Students: 제목 위계, 에세이 도해 6개·참고문헌·공유 SVG 링크. `Browse study notes ↗` 없음.
- [ ] About: 프로필, CV 열기/다운로드, 이메일/ORCID/Scholar 링크.
- [ ] 모바일: 햄버거 메뉴 열기/닫기/Escape, 포커스 표시, 가로 스크롤 없음.
- [ ] `↗`(새 탭) / `→`(내부 이동) 표시와 실제 동작 일치.
- [ ] 요청하지 않은 페이지에서 간격·글자 크기·색·이미지 너비가 바뀌지 않았는지 전후 스크린샷 비교. 결과를 고쳤다면 같은 뷰포트의 before/after와 커밋 SHA를 남긴다.

## 10. 보고 양식

- **요구사항:** 바꾸라고 한 것과 바꾸지 말라고 한 것.
- **Diff:** 변경 파일, 핵심 변경, 다른 화면에 영향이 없는 이유.
- **테스트:** 실행 명령, 결과, 통과 개수, 실행하지 않은 항목.
- **시각 QA:** 실제 브라우저 확인 여부, 뷰포트, 스크린샷.
- **배포:** PR/커밋/Actions run ID와 성공 여부. 코드만 작성했다면 배포 완료라고 하지 않는다.
- **롤백:** 새 커밋 revert 또는 특정 파일 복구 방법. 사용자의 미커밋 변경을 파괴하지 않는다.

## 11. 참고 링크

- 최종 성공 CI/배포: https://github.com/Hyeongmuk/hyeongmuk.github.io/actions/runs/43682220074 (2026-11-15, PR #50, `main` `34a2e2c`)
- 이전 기준 배포: https://github.com/Hyeongmuk/hyeongmuk.github.io/actions/runs/41192279041 (2026-10-31, PR #31), https://github.com/Hyeongmuk/hyeongmuk.github.io/actions/runs/40850677396
- 그림·캡션 복원 기준: https://github.com/Hyeongmuk/hyeongmuk.github.io/commit/18f71e41d8de66483cba4b8add7b4ff445b0eba0
- 검증 기준 HEAD: https://github.com/Hyeongmuk/hyeongmuk.github.io/commit/8784e2a36e68e14ba2253eeae5780a23b4abe2a0
- PR #20 Students: https://github.com/Hyeongmuk/hyeongmuk.github.io/pull/20
- PR #21 Oct 29 patch: https://github.com/Hyeongmuk/hyeongmuk.github.io/pull/21
