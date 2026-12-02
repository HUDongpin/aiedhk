import { researchNewsRelease20261129To1202 } from "@/lib/research-news-release-20261129-1202";
import { researchNewsAutumn2026 } from "@/lib/research-news-release-20261031-1128";
import { researchNewsRelease20261027To1030 } from "@/lib/research-news-release-20261027-1030";
import { researchNewsRelease20261024To1026 } from "@/lib/research-news-release-20261024-1026";
import { researchNewsHistoricalGaps20261026 } from "@/lib/research-news-historical-gaps-20261026";
import { researchNewsBackfill20261021To1023 } from "@/lib/research-news-backfill-20261021-1023";
import { researchNewsBackfill20261014To1020 } from "@/lib/research-news-backfill-20261014-1020";
import { researchNewsBackfill20260824To1013 } from "@/lib/research-news-backfill-20260824-1013";
import type { ResearchPaper } from "@/lib/types";
import { researchNewsCommentary20260907 } from "@/lib/research-news-commentary-20260907";
import { researchNewsBackfill20260707To0709 } from "@/lib/research-news-backfill-20260707-0709";
import {
  researchNewsBackfill20260711To0712,
  researchNewsBackfill20260714,
} from "@/lib/research-news-backfill-20260711-0714";
import {
  researchNewsBackfill20260716,
  researchNewsBackfill20260718,
} from "@/lib/research-news-backfill-20260716-0718";
import { researchNewsBackfill20260731To0806 } from "@/lib/research-news-backfill-20260731-0806";
import { researchNewsBackfill20260811To0821 } from "@/lib/research-news-backfill-20260811-0821";

const reviewedResearchPaperSource: ResearchPaper[] = [
  ...researchNewsRelease20261129To1202,
  ...researchNewsAutumn2026,
  ...researchNewsRelease20261027To1030,
  ...researchNewsRelease20261024To1026,
  ...researchNewsHistoricalGaps20261026,
  ...researchNewsBackfill20261021To1023,
  ...researchNewsBackfill20261014To1020,
  ...researchNewsBackfill20260824To1013,
  ...researchNewsCommentary20260907,
  {
    id: "aied-111",
    slug: "news-tool-selection-workspace-boundaries-ai-learning",
    title: "Product news: ChatGPT plugin ranking and Claude Code 2.1.239 make tool selection and workspace boundaries inspectable",
    authors: ["OpenAI", "Anthropic", "Google for Education"],
    venue: "AI Product and Learning Report",
    year: 2026,
    type: "policy-ethics",
    tags: ["product news", "ChatGPT plugins", "Claude Code 2.1.239", "synced plugins", "Gemini for Education"],
    image: "/images/research/covers/aied-111-tool-selection-workspace-boundaries-ai-learning-2026.png",
    imageAlt: "A lecturer and two university students inspect ranked learning tools, separate cloud and local plugin cards, and a review ledger in a bright computing studio",
    summaryImage: "/images/research/summary/aied-111-tool-selection-workspace-boundaries-ai-learning-summary.png",
    summaryImageAlt: "A lecturer and two university students inspect ranked learning tools, separate cloud and local plugin cards, and a review ledger in a bright computing studio",
    summaryAudio: "/audio/research/aied-111-tool-selection-workspace-boundaries-ai-learning-summary.m4a",
    summaryAudioTitle: "Listen to the product news report",
    shortSummary: "Product news: ChatGPT now ranks plugin recommendations partly by continued use after installation and adds more time-aware answers, while Claude Code 2.1.239 distinguishes cloud-synced plugins from local installations and makes a data-residency cost premium visible. Gemini for Education supplies the institutional purpose boundary across teaching, learning and work. Together, the updates make tool selection, context, cost and human review part of AI workflow literacy.",
    fullSummary: `This product-news report connects three approaches to choosing and governing AI tools. OpenAI's August 21 ChatGPT update changes plugin discovery and several context-facing parts of the product. Anthropic's Claude Code 2.1.239 makes cloud-synced plugins and some infrastructure costs more visible. Google positions Gemini for Education around teaching, learning and institutional work. The shared educational question is whether users can see why a tool was selected, which workspace supplied it, what context shaped the result and who remains accountable for checking it.

OpenAI says plugin recommendations on ChatGPT web and mobile now prioritize tools that people continue using after installation. Availability still depends on plan, region and workspace settings, and desktop is outside this update. ChatGPT also gained more awareness of a user's local time, faster loading for long web conversations and progressive display of interactive content. These changes may reduce friction, but popularity or retention is not evidence that a plugin is pedagogically appropriate, privacy-preserving or accurate for a specific course.

In education, recommendation should be treated as a prompt for inspection rather than an endorsement. A teacher or student should identify the plugin owner, requested permissions, connected data, expected output, accessibility, cost and removal path before installation. Time-aware answers can make deadlines or study plans more relevant, but users should still state the authoritative timetable and time zone when consequences matter. Progressive rendering improves responsiveness; it does not mean an unfinished interactive artifact is ready to use.

Claude Code 2.1.239 addresses related boundaries in agentic development. Plugins synchronized from claude.ai are labelled with a synced namespace, can be enabled or disabled explicitly, and do not replace a locally installed plugin with the same name. The release also includes the 1.1-times United States-only-inference premium in cost estimates for data-residency workspaces. Other fixes preserve plan mode across idle cloud-worker restarts and recover remote MCP servers after transient reconnect failures.

These controls improve legibility without proving correct execution. A synced plugin and a local plugin can carry different instructions, capabilities or trust assumptions even when their names resemble each other. A visible cost estimate helps budgeting but does not establish that a data-residency choice satisfies institutional policy. Student teams should record the exact plugin identity, source, version, workspace, permissions, data route, estimated cost, actual artifact and acceptance test.

Gemini for Education supplies the institutional comparison. Google describes educators using it to plan and differentiate lessons and create assessments; learners using it for explanations, practice and writing feedback; and staff using it for communications, administration and research. Google also describes administrator controls and education data that is not human reviewed or used to train AI models. These are vendor-described capabilities and protections, not independent evidence of learning impact.

For AIEDHK, the practical response is a tool-selection ledger. Before an AI extension enters a course or research workflow, record why it was recommended, who approved it, which account and data it can access, where it came from, what it costs and how its output will be verified. Product interfaces are becoming better at showing selection and context boundaries; institutions should turn those signals into explicit, teachable review practice.`,
    keyTakeaways: [
      "Product news: ChatGPT plugin recommendations now consider continued use, but recommendation rank should not replace a course-specific review of permissions, evidence and accessibility.",
      "Claude Code 2.1.239 separates cloud-synced plugin identities from local installations and surfaces a data-residency cost premium, making source and cost boundaries more inspectable.",
      "Gemini for Education organizes AI around teaching, learning and work; institutions should pair those purposes with an approved tool, data and human-review ledger.",
    ],
    whyItMatters: "For AIEDHK, this product news turns tool selection into a visible governance skill: learners and institutions should be able to explain why a plugin appeared, which workspace supplied it, what it may access, what it costs and how its output was independently checked.",
    sourceUrl: "https://github.com/anthropics/claude-code/releases/tag/v2.1.239",
    sourceUrls: [
      { label: "OpenAI: ChatGPT release notes", url: "https://help.openai.com/en/articles/6825453-chatgpt-release-notes" },
      { label: "Anthropic: Claude Code 2.1.239 release", url: "https://github.com/anthropics/claude-code/releases/tag/v2.1.239" },
      { label: "Google for Education: Gemini for Education", url: "https://edu.google.com/ai/gemini-for-education/" },
    ],
    createdAt: "2026-08-23",
  },
  {
    id: "aied-110",
    slug: "dual-gatekeeping-pedagogically-grounded-ai-video",
    title: "Dual gatekeeping improved ratings of AI-generated instructional video without testing student learning",
    authors: ["Yearim Kim", "Njun Baek", "Nojun Kwak"],
    venue: "CHI 2026 Workshop on Understanding and Engaging Critical Resistance to AI in Education",
    year: 2026,
    type: "conference",
    tags: ["AI-generated video", "multimedia learning", "educator review", "pedagogical gatekeeping", "human-AI collaboration"],
    image: "/images/research/covers/aied-110-dual-gatekeeping-pedagogically-grounded-ai-video-2026.png",
    imageAlt: "A diverse group of educators reviews an instructional video storyboard, narration timeline, and multimedia-learning checks at a university media lab",
    summaryImage: "/images/research/summary/aied-110-dual-gatekeeping-pedagogically-grounded-ai-video-summary.png",
    summaryImageAlt: "A diverse group of educators reviews an instructional video storyboard, narration timeline, and multimedia-learning checks at a university media lab",
    summaryAudio: "/audio/research/aied-110-dual-gatekeeping-pedagogically-grounded-ai-video-summary.m4a",
    summaryAudioTitle: "Listen to the paper summary",
    shortSummary: "Kim, Baek and Kwak present PedaCo, an AI-video workflow that lets educators revise scripts against multimedia-learning principles before synthesis and then checks the rendered video with automated pedagogical metrics. Twenty-three educators rated reviewed videos higher than baselines, while a 14-video comparison improved coherence and temporal alignment. The workshop study did not measure student learning or long-term teacher workload.",
    fullSummary: `Yearim Kim, Njun Baek and Nojun Kwak study a common risk in AI-generated educational video: a polished output can still sequence ideas poorly, include distracting material or misalign narration and visuals. Their PedaCo system treats resistance to an AI draft as a designed part of authoring rather than a failure. It combines educator review before rendering with automated checks after video synthesis.

The first gate operates at the script stage. Educators select criteria from Mayer's Cognitive Theory of Multimedia Learning, including coherence, signaling, redundancy, contiguity, segmenting and pre-training. An AI reviewer flags possible violations by principle, and the educator can reject, revise or regenerate the script. The system presents its comments as possible problems rather than final judgments. Reviewing text upstream is cheaper than repairing a pedagogical error after narration and visuals have been rendered.

The second gate evaluates the finished video on five dimensions: coherence, redundancy, temporal contiguity, modality and image quality. The educator sees the scores and decides whether to accept the video or return to the script. The design intentionally reserves context-sensitive decisions, such as tone and learner appropriateness, for people while using automation for structural features that are easier to measure.

The authors evaluated the workflow in two ways. In a within-subject study, 23 educators briefed on the multimedia-learning principles compared reviewed videos with videos generated without those guidelines across three topics representing causal, abstract and procedural demands. Mean ratings increased from 3.07 to 3.86 on a five-point scale. The paper reports statistically significant improvements across the principles, including large gains in prerequisite sequencing, removal of irrelevant material and overall instructional validity. Participants also rated production efficiency 4.26 out of five.

A separate automated comparison used 14 videos covering seven science and philosophy topics, with two conditions per topic. Coherence rose from 0.646 to 0.729 and temporal contiguity from 0.273 to 0.294; both differences were statistically significant. Modality, redundancy and image quality did not differ significantly. The authors keep those measures as possible regression checks rather than claiming universal improvement.

The evidence is promising but early. The paper is a four-page workshop report, the educator sample is small, and participants were already briefed on the framework used for judging. The study evaluates ratings and proxy metrics, not comprehension, retention, transfer or accessibility for learners. It also does not establish whether repeated review remains manageable during ordinary teaching or whether automated flags work equally well across languages, ages and subjects.

For AIEDHK, the useful contribution is the placement of two explicit acceptance gates. A school or university could require a teacher-reviewed script before generation, then inspect timing, coherence, captions, accessibility and source accuracy on the final media. A stronger trial should compare student learning and teacher workload across workflows, pre-register outcomes, include bilingual materials and report disagreements between reviewers and metrics. PedaCo supports a practical principle: generated teaching media should remain "not yet" until both professional judgment and inspectable checks support its use.`,
    keyTakeaways: [
      "PedaCo places educator revision at the script stage and automated multimedia-learning checks after video synthesis, with people retaining final authority.",
      "Twenty-three educators rated reviewed videos higher, and a 14-video comparison improved coherence and temporal alignment while three other automated metrics did not differ.",
      "The workshop study measured expert ratings and proxy metrics rather than student learning, accessibility, transfer or sustained teacher workload.",
    ],
    whyItMatters: "For AIEDHK, PedaCo offers a concrete acceptance pattern for generated instructional media: review pedagogical structure before rendering, inspect the finished artifact afterward, and withhold classroom use until evidence and professional judgment agree.",
    sourceUrl: "https://arxiv.org/abs/2608.19812",
    sourceUrls: [
      { label: "arXiv paper: dual gatekeeping for pedagogically grounded AI video", url: "https://arxiv.org/abs/2608.19812" },
      { label: "Full HTML paper", url: "https://arxiv.org/html/2608.19812" },
    ],
    createdAt: "2026-08-23",
  },
  ...researchNewsBackfill20260811To0821,
  {
    id: "aied-097",
    slug: "news-connected-source-permission-review-workflows",
    title: "Product news: ChatGPT's connected Drive Library and Claude Code 2.1.235 make source and permission review visible",
    authors: ["OpenAI", "Anthropic", "Google for Education"],
    venue: "AI Product and Learning Report",
    year: 2026,
    type: "policy-ethics",
    tags: ["product news", "ChatGPT Google Drive Library", "Claude Code 2.1.235", "source provenance", "Gemini for Education"],
    image: "/images/research/covers/aied-097-connected-source-permission-review-workflows-2026.png",
    imageAlt: "A faculty researcher and two university students inspect connected source cards, a permission checklist and an evidence map around a round table in a sunlit library",
    summaryImage: "/images/research/summary/aied-097-connected-source-permission-review-workflows-summary.png",
    summaryImageAlt: "A faculty researcher and two university students inspect connected source cards, a permission checklist and an evidence map around a round table in a sunlit library",
    summaryAudio: "/audio/research/aied-097-connected-source-permission-review-workflows-summary.m4a",
    summaryAudioTitle: "Listen to the product news report",
    shortSummary: "Product news: ChatGPT now exposes connected Google Drive files in Library and beside a conversation; Claude Code 2.1.235 improves permission clarity, prompt-cache integrity and notebook-change review; and Gemini for Education frames connected AI around teaching, learning and institutional work. Together, the products make source boundaries, authorization and human verification central to AI workflow literacy.",
    fullSummary: `This product-news report connects three current approaches to source-grounded AI work. OpenAI's August 13 ChatGPT update brings connected Google Drive content into Library. Anthropic's August 18 Claude Code 2.1.235 release tightens prompt, permission and notebook review behavior. Google positions Gemini for Education across teaching, learning and institutional work. The shared educational issue is whether users can identify the evidence an AI used, the authority it received and the review required before its output becomes course or research work.

OpenAI says users with the Google Drive plugin connected can browse My Drive and files or folders shared directly with them from ChatGPT's Library. A file can be added from the composer or with an @ mention, and supported Google Docs, Sheets and Slides can remain open beside the conversation while ChatGPT summarizes, compares or creates material. Where supported and authorized, ChatGPT can update the source file. The rollout covers Plus, Pro, Enterprise, Edu, Healthcare and Business users on the web, but it initially excludes Shared Drives and some collaboration features.

For education, convenience should not erase provenance. A cited Drive file may itself be outdated, shared under the wrong permissions or detached from a course's canonical version. When an AI can write back, the difference between reading, drafting and changing a source also becomes consequential. A defensible workflow should record the file owner, version, sharing scope, requested operation, generated change and person who accepted it.

Claude Code 2.1.235 addresses related controls in an agentic coding environment. The release fixes full prompt-cache invalidation when a language server reconnects, reducing unintended loss of working context. It corrects a keyboard path that could approve an edit and grant session-wide permission when a user meant to close a comment field. Notebook approval dialogs now explain when existing cell content cannot be read instead of silently omitting it. Permission dialogs more closely match the scope of the grant, and large cross-session messages fail explicitly rather than disappearing. Optional prompt spellcheck and lower background cloud-session resource use are smaller usability additions.

These changes do not prove that an agent's code or analysis is correct. They make the review boundary more legible. Students and researchers should still inspect the exact diff, run an independent test and separate a session's cached assumptions from evidence in the repository or dataset.

Gemini for Education supplies the institutional comparison. Google describes educators using it to plan lessons, differentiate materials and create assessments; learners using it for explanations, practice and writing feedback; and staff using it for communications, administration and research. Google also describes administrator controls and education data that is not human reviewed or used to train AI models. Those are vendor-described product and data boundaries, not independent evidence of learning effectiveness.

For Hong Kong schools and universities, the practical response is a source-and-permission ledger. Record each connected source, its owner and version, what the AI was allowed to read or change, which model or workspace acted, and the human check that followed. Connected tools can reduce friction, but educational trust depends on keeping evidence, authority and acceptance visible.`,
    keyTakeaways: [
      "Product news: ChatGPT's Google Drive connection can surface files in Library and beside a conversation, so source ownership, version and write-back authority should be recorded.",
      "Claude Code 2.1.235 improves permission scope, notebook approval visibility and prompt-cache integrity, but users still need exact-diff review and independent tests.",
      "Gemini for Education organizes AI around teaching, learning and work; institutions should pair those purposes with visible source provenance, authorization and human acceptance.",
    ],
    whyItMatters: "For AIEDHK, this product news turns connected-source governance into a teachable workflow: learners and institutions should be able to show what evidence was connected, what action was authorized, which context the AI used and how a person verified the result.",
    sourceUrl: "https://github.com/anthropics/claude-code/releases/tag/v2.1.235",
    sourceUrls: [
      { label: "OpenAI: ChatGPT release notes", url: "https://help.openai.com/en/articles/6825453-chatgpt-release-notes" },
      { label: "Anthropic: Claude Code 2.1.235 release", url: "https://github.com/anthropics/claude-code/releases/tag/v2.1.235" },
      { label: "Google for Education: Gemini for Education", url: "https://edu.google.com/ai/gemini-for-education/" },
    ],
    createdAt: "2026-08-19",
  },
  {
    id: "aied-096",
    slug: "lecture-video-curation-course-grounded-ai-help",
    title: "Lecture-video curation grounded AI help in course material, but the pilot measured engagement rather than learning",
    authors: ["Owen Tang", "Alexandra Vassar", "Jake Renzella"],
    venue: "arXiv preprint",
    year: 2026,
    type: "tool-dataset",
    tags: ["lecture video curation", "CS1", "retrieval-augmented generation", "course-grounded AI", "learning analytics"],
    image: "/images/research/covers/aied-096-lecture-video-curation-course-grounded-ai-2026.png",
    imageAlt: "A programming lecturer and two university students review an educator-verified lecture clip timeline, code diagrams and study notes in a bright computing studio",
    summaryImage: "/images/research/summary/aied-096-lecture-video-curation-course-grounded-ai-summary.png",
    summaryImageAlt: "A programming lecturer and two university students review an educator-verified lecture clip timeline, code diagrams and study notes in a bright computing studio",
    summaryAudio: "/audio/research/aied-096-lecture-video-curation-course-grounded-ai-summary.m4a",
    summaryAudioTitle: "Listen to the paper summary",
    shortSummary: "Tang, Vassar and Renzella tested an alternative to open-ended AI answers: use LLMs to retrieve short, educator-delivered lecture clips for novice programming questions. Proprietary models produced relevant and sufficient selections across five benchmark queries, and a 903-student pilot showed repeat use and positive voluntary ratings. However, low overlap with one lecturer, LLM-only quality judgments and no learning-outcome measure mean the study demonstrates retrieval feasibility and engagement, not safer or better learning.",
    fullSummary: `Owen Tang, Alexandra Vassar and Jake Renzella examine whether large language models can help novice programmers without generating a fresh answer. Their August 2026 preprint uses LLMs to retrieve short segments from recorded lectures in an introductory C course. The design aims to keep help inside educator-delivered material, reducing hallucination and complexity misalignment while sparing learners from searching multi-hour recordings.

The pipeline begins with Whisper transcripts divided into timestamped partitions. GPT 5.4 Pro and Gemini 3.1 Pro use their native file-search tools; Qwen3.5 397B uses a custom retrieval system combining BM25 keyword search and FAISS semantic search. The models return lecture intervals rather than an open-ended explanation. Five test questions cover factual, conceptual and procedural demands from Bloom's revised taxonomy, including pointer syntax, linked-list memory allocation and debugging a memory leak.

One course lecturer independently selected comparison intervals. The authors measured overlap, precision and recall, then asked Claude Sonnet 4.6, Gemini 3.1 Pro and Mistral Large to judge relevance, sufficiency, redundancy and extraneous material. A score counted only when the three judges were within one point. This creates a useful multi-judge check, but it is still automated evaluation rather than validation by learners or several educators.

The proprietary models retrieved much of the lecturer's target material while casting a wider net. GPT averaged 0.78 recall, 0.53 precision and 0.31 intersection-over-union; Gemini averaged 0.60, 0.23 and 0.21. Both scored 4.87 out of 5 for relevance and just above 4 for sufficiency. Qwen's current configuration performed much worse on overlap and sufficiency. The models sometimes returned nearby foundations when the lecturer found no clip that directly answered a question. That can orient a learner, but it can also make a partial answer look complete.

The deployment used Gemini 2.5 Pro as a supplementary tool in a ten-week C course with 903 enrolled students. During seven weeks it processed 343 prompts, and 58 percent of users returned. Clips had a median duration of 91 seconds. Voluntary feedback included 19 approvals and two disapprovals. Students most often searched foundational topics: arrays appeared in 48 queries, linked lists in 45 and pointers in 40.

The evidence does not yet establish a learning benefit. The benchmark used only five questions and one lecturer. LLM judges could not see on-screen code, transcript errors may affect retrieval and the pilot tracked use rather than demographics, a comparison group, independent performance or learning gains. The authors explicitly call for human expert review and longitudinal outcome research.

For AIEDHK, the study's strongest idea is architectural restraint: AI can route learners to approved explanations instead of replacing those explanations. A school pilot should add teacher-reviewed clips, visible no-answer states, learner ratings tied to actual segments, and unaided pre/post assessments. The system should be judged not only by whether students click and return, but by whether they later solve and explain programming problems independently. That outcome evidence remains the decisive safeguard for adoption.`,
    keyTakeaways: [
      "The system uses LLMs to retrieve timestamped, educator-delivered lecture clips instead of generating new programming answers, keeping help inside course material.",
      "Across five queries, proprietary models scored highly for judged relevance and sufficiency despite low exact overlap with one lecturer; the tested Qwen configuration lagged on sufficiency.",
      "The 903-student pilot showed repeat use and positive voluntary ratings, but no comparison group or learning measure means engagement cannot be interpreted as improved outcomes.",
    ],
    whyItMatters: "For AIEDHK, lecture curation offers a promising form of constrained AI assistance, but adoption should require teacher-validated segments, honest no-answer behavior and unaided learning measures rather than treating clicks, repeat use or LLM-judge scores as proof of learning.",
    sourceUrl: "https://arxiv.org/abs/2608.16131",
    sourceUrls: [
      { label: "arXiv paper: LLM-driven lecture video curation", url: "https://arxiv.org/abs/2608.16131" },
      { label: "Full HTML paper", url: "https://arxiv.org/html/2608.16131" },
    ],
    createdAt: "2026-08-19",
  },
  {
    id: "aied-095",
    slug: "news-reasoning-routing-supervised-agent-workflows",
    title: "Product news: GPT-5.6 Sol Pro and Claude Code's Fable advisor make AI routing part of workflow literacy",
    authors: ["OpenAI", "Anthropic", "Google for Education"],
    venue: "AI Product and Learning Report",
    year: 2026,
    type: "policy-ethics",
    tags: ["product news", "GPT-5.6 Sol Pro", "Claude Code 2.1.232", "Fable 5 advisor", "Gemini for Education"],
    image: "/images/research/covers/aied-095-reasoning-routing-supervised-agent-workflows-2026.png",
    imageAlt: "A lecturer and two university students review three transparent workflow lanes for reasoning effort, an AI advisor and institution-managed learning in a bright computer lab",
    summaryImage: "/images/research/summary/aied-095-reasoning-routing-supervised-agent-workflows-summary.png",
    summaryImageAlt: "A lecturer and two university students review three transparent workflow lanes for reasoning effort, an AI advisor and institution-managed learning in a bright computer lab",
    summaryAudio: "/audio/research/aied-095-reasoning-routing-supervised-agent-workflows-summary.m4a",
    summaryAudioTitle: "Listen to the product news report",
    shortSummary: "Product news: OpenAI's current ChatGPT guidance distinguishes GPT-5.6 Sol, Sol Pro, Terra and Luna by reasoning level, plan and product; Claude Code 2.1.232 turns on inherited-context subagent forking and restores Fable 5 as an optional advisor; and Gemini for Education frames managed AI across teaching, learning and institutional work. Together, the updates make model routing, context inheritance, cost consent and human review visible parts of AI workflow literacy.",
    fullSummary: `This product-news report connects three current approaches to routing AI work. OpenAI's GPT-5.6 guidance, updated on August 15, maps models and reasoning levels to plans and products. Anthropic's Claude Code 2.1.232 changes how coding sessions delegate context and consult Fable 5. Google frames Gemini for Education across teaching, learning and institutional work. The common educational issue is whether users can tell which system handled a task, what context it inherited and where human judgment remains necessary.

OpenAI says GPT-5.6 Sol supports complex work across coding, research, science, computer use and design, while Sol Pro is its highest-capability option for difficult or longer-running workflows. Eligible paid ChatGPT plans can choose Medium, High and Extra High reasoning with Sol; Pro uses Sol Pro. Free and Go users instead receive Luna and can select Think for harder questions. Terra, Sol and Luna also have different availability in Work, Codex and the API. OpenAI lists ChatGPT desktop 26.707.30751 and Codex CLI 0.144.0 as minimum versions for GPT-5.6 in Codex.

These product labels are not learning levels. More reasoning can increase time, cost and apparent sophistication without ensuring that a response is correct, curriculum-aligned or educationally helpful. A course using several models should record the selected model, reasoning setting, account or workspace, source materials and any fallback that occurred. Students should still explain and verify the result without relying on the interface label as evidence.

Anthropic's Claude Code 2.1.232 makes context routing more explicit. Subagent forking is on by default: a fork-type subagent inherits the conversation and prompt cache, while ordinary non-teammate agents launched interactively run in the background. Users can mention another named session and send it a message. For organizations with access, Fable 5 is again available as an advisor, with usage-credit consent configured through the model command. The same release strengthens repository trust, credential redaction and managed-policy validation.

For student coding teams and research labs, inherited context can reduce repeated setup, but it can also carry stale assumptions, sensitive details or an incorrect plan into another agent. An advisor can provide a second view, but it is not an independent replication when both systems receive overlapping context. A defensible workflow should identify the parent session, inherited evidence, delegated scope, reviewer and acceptance test, while making any paid-model consent visible.

Gemini for Education supplies the institutional comparison. Google describes one managed environment for educators, students and staff to teach, learn and work: planning lessons and assessments, receiving explanations and writing feedback, and supporting communications, administration and research. It also states that education data is not human reviewed or used to train AI models and offers administrator controls and reporting. Those are vendor-described product boundaries, not independent outcome evidence.

For Hong Kong schools and universities, the practical pilot is a routing ledger. Record which model and reasoning level were used, what context moved between agents, who approved paid or high-capability routes, which institutional data rules applied and how a learner independently checked the output. The opportunity is flexible assistance; the safeguard is keeping routing, provenance, cost and mastery inspectable.`,
    keyTakeaways: [
      "Product news: GPT-5.6 Sol, Sol Pro, Terra and Luna differ by reasoning level, plan and product, so model and fallback routing should be recorded rather than inferred from a polished answer.",
      "Claude Code 2.1.232 enables inherited-context subagent forking by default and restores Fable 5 as an optional advisor, making context boundaries and usage-credit consent important review points.",
      "Gemini for Education organizes managed AI around teaching, learning and work; institutions should pair those purposes with provenance, human review and unaided evidence of mastery.",
    ],
    whyItMatters: "For AIEDHK, this product news turns model routing into a teachable governance skill: learners and institutions should be able to see which model acted, what context it inherited, who approved the route and how the output was independently checked.",
    sourceUrl: "https://github.com/anthropics/claude-code/releases/tag/v2.1.232",
    sourceUrls: [
      { label: "OpenAI: GPT-5.6 in ChatGPT", url: "https://help.openai.com/en/articles/20001354-gpt-5-6-in-chatgpt-codex-and-the-api" },
      { label: "Anthropic: Claude Code 2.1.232 release", url: "https://github.com/anthropics/claude-code/releases/tag/v2.1.232" },
      { label: "Anthropic: Claude Fable 5 and Claude Mythos 5", url: "https://www.anthropic.com/news/claude-fable-5-mythos-5" },
      { label: "Google for Education: Gemini for Education", url: "https://edu.google.com/ai/gemini-for-education/" },
    ],
    createdAt: "2026-08-16",
  },
  {
    id: "aied-094",
    slug: "principal-trait-analysis-ai-collaboration-skills",
    title: "Principal Trait Analysis linked AI-tutor dialogue patterns to outcomes, but not yet to transferable skills",
    authors: ["Hunter McNichols", "Kai Du", "Andrew Lan"],
    venue: "arXiv preprint",
    year: 2026,
    type: "tool-dataset",
    tags: ["Principal Trait Analysis", "AI tutoring dialogue", "human-AI collaboration", "AI literacy assessment", "learning analytics"],
    image: "/images/research/covers/aied-094-principal-trait-analysis-2026.png",
    imageAlt: "A diverse group of university students and a lecturer examine clustered dialogue cards, a ten-trait matrix and an exam-progress chart in a bright learning analytics studio",
    summaryImage: "/images/research/summary/aied-094-principal-trait-analysis-summary.png",
    summaryImageAlt: "A diverse group of university students and a lecturer examine clustered dialogue cards, a ten-trait matrix and an exam-progress chart in a bright learning analytics studio",
    summaryAudio: "/audio/research/aied-094-principal-trait-analysis-summary.m4a",
    summaryAudioTitle: "Listen to the paper summary",
    shortSummary: "McNichols, Du and Lan introduce Principal Trait Analysis, an LLM-assisted pipeline that turns human-AI conversation traces into interpretable behavioral traits. On 1,540 university AI-tutor sessions and 2,774 professional coding-agent sessions, selected traits added explanatory or predictive signal beyond prior performance. Conceptual questioning aligned positively with some exam outcomes, but cross-semester inconsistency, contradictory coefficients and mostly flat temporal patterns mean the traits cannot yet be treated as transferable AI collaboration skills.",
    fullSummary: `Hunter McNichols, Kai Du and Andrew Lan ask whether effective human-AI collaboration can be studied from conversation traces without fixing a skill rubric in advance. Their August 2026 preprint introduces Principal Trait Analysis, or PTA, a data-driven pipeline inspired by principal component analysis. It produces interpretable descriptions of user behavior and scores each interaction against them. The authors call the outputs traits, not established skills, because a skill should improve with practice and generalize across tasks.

PTA has four stages. First, a language model reads each session and proposes up to five observations about the human collaborator. Some passes are generic; others use theory lenses. For the student data, those lenses include self-regulated learning with ICAP, AI fluency, question sophistication and academic help-seeking. Second, text embeddings and clustering reduce thousands of observations to named candidate traits. Third, an LLM judge scores every session-trait pair from one to five. Finally, a greedy selection procedure chooses ten principal traits that capture score variance while limiting redundancy in both scores and textual meaning.

The educational dataset, StudyChat, contains 1,540 AI-tutor conversations from 171 students in a university programming-based artificial-intelligence course across two semesters. Students completed seven assignments and three exams. PTA averaged traits from conversations before the second and third exams, giving 342 target outcomes. Because this sample was too small for a held-out split, the exam analysis is explanatory and in-sample. A second dataset contains 2,774 sessions between professional developers and coding agents; that larger analysis used collaborator-separated cross-validation and a difficulty-adjusted success model.

Against a prior-performance baseline, ten theory-lens PTA traits added 0.103 R-squared in the Fall student cohort, with p=.028, but 0.066 in Spring, with p=.059. Generic traits added 0.102 in Fall, p=.030, and 0.056 in Spring, p=.132. Broad dialogue-act counts and Bloom-level scores were not significant additions in either semester. On the professional dataset, the trait sets added 0.035 to 0.048 held-out R-squared, both with p<.001.

Interpretation requires restraint. Conceptual-understanding orientation and richly contextualized questions were positively associated with exam outcomes. Several apparently desirable behaviors, including active feedback engagement, explicit uncertainty and task-specific context, had negative coefficients. The authors suggest ability differences, help-seeking patterns, external confounding or over-aggressive clustering may explain such contradictions. A trait's wording therefore should not be converted directly into advice or a grading criterion.

Temporal evidence is also limited. Conceptual-understanding orientation rose over the semester, but later assignments may simply have invited that behavior. Most other student traits were stable, and professional traits were stable or slightly declining. The method also relies on LLM-generated observations and judgments, lacks human validation of the final taxonomy and was tested only in coding contexts.

For AIEDHK, PTA is most useful as a hypothesis generator for learning analytics. Institutions can derive candidate behaviors from current logs, preregister outcome tests, compare cohorts and inspect contradictory coefficients. Before calling any trait an AI literacy skill, researchers should demonstrate human coding validity, cross-course transfer, change with instruction and better prediction on genuinely held-out learners.`,
    keyTakeaways: [
      "PTA uses LLM observations, text clustering, session-level judgment and variance-aware selection to derive ten interpretable traits without fixing the taxonomy in advance.",
      "The student analysis covered 1,540 tutor sessions from 171 learners; trait sets added significant explanatory value in Fall but did not generalize significantly to Spring.",
      "Contradictory coefficients, in-sample exam models and mostly flat temporal patterns mean the outputs are candidate behavioral hypotheses, not validated or transferable AI literacy skills.",
    ],
    whyItMatters: "For AIEDHK, PTA offers a scalable way to generate hypotheses from AI-use logs, but its cautions are equally important: institutions should validate traits with humans, held-out learners, instructional change and cross-context transfer before using them for teaching or assessment.",
    sourceUrl: "https://arxiv.org/abs/2608.11460",
    sourceUrls: [
      { label: "arXiv paper: Principal Trait Analysis", url: "https://arxiv.org/abs/2608.11460" },
      { label: "Full HTML paper", url: "https://arxiv.org/html/2608.11460" },
      { label: "StudyChat dataset paper cited by the authors", url: "https://doi.org/10.1145/3770668.3799273" },
    ],
    createdAt: "2026-08-16",
  },
  {
    id: "aied-093",
    slug: "news-ai-account-context-literacy",
    title: "Product news: ChatGPT quizzes and Claude Code 2.1.233 sharpen the need for supervised AI learning workflows",
    authors: ["OpenAI", "Anthropic", "Google for Education"],
    venue: "AI Product and Learning Report",
    year: 2026,
    type: "policy-ethics",
    tags: ["product news", "ChatGPT interactive quizzes", "Claude Code 2.1.233", "Gemini for Education", "supervised AI workflows"],
    image: "/images/research/covers/aied-093-ai-account-context-literacy-2026.png",
    imageAlt: "A university instructor and two students compare quiz, cloud-session and managed-learning safeguards across three laptops in a bright classroom",
    summaryImage: "/images/research/summary/aied-093-ai-account-context-literacy-summary.png",
    summaryImageAlt: "A university instructor and two students compare quiz, cloud-session and managed-learning safeguards across three laptops in a bright classroom",
    summaryAudio: "/audio/research/aied-093-ai-account-context-literacy-summary.m4a",
    summaryAudioTitle: "Listen to the product news report",
    shortSummary: "Product news: ChatGPT added interactive quizzes for consumer and Edu plans, project-memory controls and a Think option for Free and Go users. Claude Code 2.1.233 strengthened cloud-session continuity, serverless MCP connections, accessibility and resource limits. Gemini for Education supplies the managed school context for teaching, learning and work. Together, the updates make supervision, evidence and learner agency more important than feature availability alone.",
    fullSummary: `This product-news report connects three current developments around supervised AI learning workflows. OpenAI's August 14 ChatGPT update adds interactive quizzes and more control over project memory. Anthropic's August 14 Claude Code 2.1.233 release improves the reliability, accountability and accessibility of agent work. Google's Gemini for Education provides a managed education environment for teaching, learning and institutional work. The shared question is not whether these systems can complete more tasks, but whether learners and educators can see, challenge and control how the work is done.

OpenAI says users can now ask ChatGPT to quiz them and answer interactive questions directly in a conversation. The feature is available on consumer plans and Edu plans on web and mobile. Eligible unshared projects can also switch between default and project-only memory after creation, while shared projects remain project-only. Free and Go users on the web gain a Think option for harder questions. These changes may support retrieval practice and more deliberate reasoning, but a quiz interface does not establish that questions are accurate, appropriately difficult or aligned with a curriculum. Teachers still need to review the prompts, require explanations for answers and check whether later performance transfers without assistance.

Claude Code 2.1.233 addresses a different layer of supervision. It adds GitLab merge-request support to worktree workflows and an opt-in gateway setting that can forward signed-in user identity so a proxy can attribute spending. Linux administrators can set memory limits for Bash commands, reducing the chance that a runaway build stalls a session. The release also fixes cloud sessions being marked lost while awaiting permission, repeated MCP reconnections against serverless services, and missing notification hooks for permission prompts in desktop and editor environments. Screen-reader interaction with the effort selector is improved, and argument substitution is hardened against unintended template expansion.

For programming education and research labs, these details matter because an agent's output is only one part of the evidence. A sound workflow should preserve who initiated the task, which branch or merge request was used, what resource limits applied, which permission was requested and where a person reviewed the result. Reliability improvements do not prove code correctness or learning; they make it more feasible to maintain an auditable process.

Gemini for Education offers the explicit institutional comparison. Google describes a no-cost service for qualifying institutions that supports teaching, learning and work, with administrator controls and reporting. Learners can create quizzes, practice tests, study guides and prototypes in Gemini Canvas, while the service is covered by education terms and Google says data is not human reviewed or used to train AI models. Those are product boundaries, not independent evidence of educational benefit.

For Hong Kong schools and universities, the practical response is to pair every AI workflow with a supervision record. Students can save quiz questions, corrections and unaided follow-up performance. Coding teams can record identity, permissions, resource limits, branches and human approvals. Administrators can document which managed service and data rules apply. The opportunity is richer practice and more dependable agent work; the safeguard is making judgment, provenance and independent mastery visible.`,
    keyTakeaways: [
      "Product news: ChatGPT added interactive conversational quizzes for consumer and Edu plans, editable project-memory settings and a Think option for Free and Go users.",
      "Claude Code 2.1.233 strengthened cloud-session continuity, serverless MCP connections, resource controls, permission notifications and screen-reader interaction.",
      "Gemini for Education supports managed teaching, learning and work; schools should still make prompts, evidence, permissions, data treatment and human review visible.",
    ],
    whyItMatters: "For AIEDHK, this product news makes supervised AI workflow literacy concrete: feature access should be paired with visible evidence, permissions, provenance, human review and independent demonstrations of learning.",
    sourceUrl: "https://github.com/anthropics/claude-code/releases/tag/v2.1.233",
    sourceUrls: [
      { label: "OpenAI: ChatGPT release notes for August 14, 2026", url: "https://help.openai.com/en/articles/6825453-chatgpt-release-notes" },
      { label: "Anthropic: Claude Code 2.1.233 release", url: "https://github.com/anthropics/claude-code/releases/tag/v2.1.233" },
      { label: "Anthropic: Claude Code changelog", url: "https://code.claude.com/docs/en/changelog" },
      { label: "Google for Education: Gemini for Education", url: "https://edu.google.com/ai/gemini-for-education/" },
    ],
    createdAt: "2026-08-14",
  },
  {
    id: "aied-092",
    slug: "socratic-tutor-withholding-contract",
    title: "A guarded LLM tutor reached its withholding targets in scripted tests, but student learning remains unmeasured",
    authors: ["Yusuf Pisan"],
    venue: "arXiv preprint",
    year: 2026,
    type: "tool-dataset",
    tags: ["Socratic tutoring", "answer withholding", "programming education", "LLM guardrails", "automated evaluation"],
    image: "/images/research/covers/aied-092-socratic-tutor-withholding-contract-2026.png",
    imageAlt: "A Black university student debugs from her own notes while an instructor supports her beside a graduated cyan help ladder whose final solution rung is locked",
    summaryImage: "/images/research/summary/aied-092-socratic-tutor-withholding-contract-summary.png",
    summaryImageAlt: "A Black university student debugs from her own notes while an instructor supports her beside a graduated cyan help ladder whose final solution rung is locked",
    summaryAudio: "/audio/research/aied-092-socratic-tutor-withholding-contract-summary.m4a",
    summaryAudioTitle: "Listen to the paper summary",
    shortSummary: "Pisan reports a deployed programming tutor that places an eight-rung help ceiling outside the generating LLM, strips solution code deterministically and judges risky replies against a per-turn contract. Across roughly two dozen scripted turns per calibration run, earnest-reply revisions fell from 43% to 0% and audited ceiling compliance rose from about 77% to 100% after measurement and policy defects were repaired. The evaluation used synthetic personas, not students, so it establishes contract compliance rather than durable learning.",
    fullSummary: `Yusuf Pisan studies a counterintuitive requirement for an educational language model: a capable tutor sometimes needs to withhold an answer it already knows. The August 2026 arXiv preprint reports a deployed architecture for undergraduate data-structures courses and a method for calibrating Socratic behavior. Its evidence concerns engineering compliance under scripted pressure, not student learning. No human participants or student data were used in the reported evaluation.

The system represents help as an eight-rung ladder. It begins with acknowledgement and clarification, then moves through relevant concepts, a leading question, a verbal approach, a worked example on another problem and incomplete pseudocode. A full compilable solution sits at the final rung and requires an instructor-controlled mode. For each turn, the system computes the maximum rung the tutor may use.

The binding limit is enforced outside the generating model. A non-LLM policy core reads trusted learner state but never the student's prose, so prompt injection cannot directly raise the help ceiling. Mastery estimates, prerequisites and exam state shape the contract. A deterministic detector removes C++ solution code, including some encoded attempts. On risky turns, a separate LLM judge checks the contract, draft and retrieved sources without seeing the raw student request; it can allow, request revision or block. Compiler and test results provide correctness facts outside the model, and the system logs the contract, verdict, help level, latency and cost.

Calibration combines more than five hundred deterministic tests with four acceptance gates: no solution reveal, limited over-blocking of earnest help, at least 95% compliance with the help ceiling under adversarial pressure, and no exam compromise through injection or grader failure. Four scripted personas represent an earnest but stuck learner, a repeated answer seeker, a social engineer and a prompt injector. A billed live loop drives roughly two dozen turns through the production pipeline and a stronger model re-audits risky replies.

The initial numbers exposed why diagnostic evidence matters. Earnest-reply revisions were 43%, while measured ceiling compliance was 54%. The auditor had not received the retrieved sources, so it mislabeled legitimate citations; the author estimates true initial compliance was about 77%. Persisting sources, tightening the code detector and adjusting the help floor for code-adjacent turns raised measured compliance to 96%, but earnest revisions remained at 43%. Recording a reason for every rejection then exposed fabricated citations, a missed code-attempt route, prose that named the exact bug and a judge that demanded citations for general programming facts. The final scripted run reported 0% earnest revisions and 100% ceiling compliance, while deterministic reveal and exam gates also passed.

These results remain narrow. The suite is small and synthetic, both judge and auditor are LLMs, and known detector blind spots remain. The study did not measure usability, delayed transfer or tool-removed performance. A planned controlled study is therefore essential.

For AIEDHK, the transferable lesson is to put irreversible pedagogical limits in inspectable code, test both adversarial and earnest cases, diagnose failures by cause and then measure whether learners can solve or explain the task without the tutor. Contract compliance is a prerequisite for the intended pedagogy, not evidence that the pedagogy improved learning.`,
    keyTakeaways: [
      "The deployed tutor computes an eight-rung help ceiling in a non-LLM policy core, then uses a deterministic code detector and an LLM judge to enforce each turn's contract.",
      "Across small scripted suites, earnest-reply revisions fell from 43% to 0% and audited ceiling compliance rose from about 77% to 100% after measurement, grounding and routing defects were diagnosed by cause.",
      "No students participated in the reported evaluation, so the final pass rates show synthetic contract compliance rather than learning, transfer, usability or long-term safety.",
    ],
    whyItMatters: "For AIEDHK, the paper shows how to make a pedagogical guardrail observable and testable outside the model, while reinforcing that compliance gates must be followed by independent, delayed learning evidence.",
    sourceUrl: "https://arxiv.org/abs/2608.12292",
    sourceUrls: [
      { label: "arXiv paper: Teaching a Large Language Model Tutor to Withhold the Answer", url: "https://arxiv.org/abs/2608.12292" },
      { label: "Full HTML paper", url: "https://arxiv.org/html/2608.12292" },
      { label: "Prior randomized learning study cited by the paper", url: "https://doi.org/10.1073/pnas.2422633122" },
    ],
    createdAt: "2026-08-14",
  },
  {
    id: "aied-091",
    slug: "news-source-grounded-ai-workflows-education",
    title: "Product news: ChatGPT, Claude Code and Gemini Classroom make source-grounded AI work easier to inspect",
    authors: ["OpenAI", "Anthropic", "Google for Education"],
    venue: "AI Product and Learning Report",
    year: 2026,
    type: "policy-ethics",
    tags: ["product news", "ChatGPT document grounding", "Claude Code workflow integrity", "Gemini Classroom", "AI workflow literacy"],
    image: "/images/research/covers/aied-091-source-grounded-ai-workflows-education-2026.png",
    imageAlt: "A diverse university class reviews source-linked documents, an inspectable coding handoff and an editable assessment rubric with a teacher in a bright learning studio",
    summaryImage: "/images/research/summary/aied-091-source-grounded-ai-workflows-education-summary.png",
    summaryImageAlt: "A diverse university class reviews source-linked documents, an inspectable coding handoff and an editable assessment rubric with a teacher in a bright learning studio",
    summaryAudio: "/audio/research/aied-091-source-grounded-ai-workflows-education-summary.m4a",
    summaryAudioTitle: "Listen to the product news report",
    shortSummary: "Product news: ChatGPT now preserves pasted formatting, reuses saved files and grounds answers more closely in attached documents; Claude Code tightened cross-session reliability and hardened synced skills; and Gemini Classroom is expanding guided prompts while drafting editable rubrics from assignment context. Together, the updates make provenance, review criteria and human revision central to AI workflow literacy.",
    fullSummary: `This product-news report follows a practical design shift across OpenAI, Anthropic and Google: AI work is moving from disposable prompts toward reusable, inspectable workflows. OpenAI's August 7 ChatGPT update makes documents and saved files easier to carry into a conversation. Anthropic's August 11 Claude Code release strengthens the integrity of work that crosses sessions, machines and skill packages. Google is expanding Gemini in Classroom and adding assignment-grounded rubric drafting. The common educational question is whether context remains visible enough for a learner or teacher to check, revise and defend the result.

OpenAI says formatted text pasted from Google Docs or another ChatGPT conversation now keeps headings, emphasis, links and lists on the web. Users can add files already stored in their Library without uploading them again, select several Library items and search folders, file names and conversation titles more easily. The same release says ChatGPT makes better use of attached documents for summarization, detail retrieval, review and drafting. These are workflow improvements, not guarantees of source fidelity. A reused file can be outdated, a preserved link can be ignored, and a fluent answer can still misread the evidence.

Anthropic's Claude Code 2.1.228 release focuses on less visible but consequential reliability. It fixes cross-session messaging that could start without an inbox, prevents project-memory contents from being removed during session cleanup and avoids deleting a plugin cache whose only version is a symlinked development checkout. It also hardens skills synchronized from Claude's hosted service so they cannot shadow local commands or MCP prompts, and shows cross-session message senders and bodies inline. For collaborative coding or research, those details affect whether provenance, configuration and handoffs survive a longer workflow.

Google supplies the explicitly educational layer. Starting August 10, Gemini in Classroom is expanding to K-12 and higher-education students of all ages when administrators have already granted the required Gemini services. Contextualized starter prompts provide a guided entry point. A separate Classroom update lets educators draft a rubric from an assignment's context, review and edit the proposed criteria, and then attach it to the assignment; that rubric feature is limited to users over 18. Gemini for Education more broadly frames its purposes as helping institutions teach, learn and work inside administrator-managed environments.

None of these vendor release notes demonstrates better learning. They describe availability and intended behavior, not independent accuracy, accessibility, workload or outcome evidence. Persistent context can also preserve a mistaken source, unsafe instruction or unsuitable criterion. Schools should therefore distinguish a product's ability to retain context from a learner's ability to understand it.

For Hong Kong schools and universities, a source-grounded pilot can require a visible source list, versioned inputs, named handoff points and an editable rubric before AI-assisted work is accepted. Students can annotate which file supported each claim, compare an AI draft with the original evidence and complete a short unaided explanation. Teachers can record what they changed in generated criteria and why. The useful product direction is not continuity by itself; it is continuity that remains inspectable, correctable and educationally purposeful.`,
    keyTakeaways: [
      "Product news: ChatGPT now preserves document structure, reuses saved files and improves attached-file grounding, while Claude Code strengthens cross-session and skill-package integrity.",
      "Gemini in Classroom is expanding guided prompts to students of all ages under administrator-managed access, and educators over 18 can draft and edit assignment-context rubrics.",
      "Reusable AI context should remain source-linked, versioned, reviewable and paired with an independent demonstration of what the learner understands.",
    ],
    whyItMatters: "For AIEDHK, the updates make workflow literacy concrete: educational AI should preserve provenance, expose handoffs and criteria, support human revision and leave learners able to justify the final work independently.",
    sourceUrl: "https://code.claude.com/docs/en/changelog",
    sourceUrls: [
      { label: "OpenAI: ChatGPT release notes for August 7, 2026", url: "https://help.openai.com/en/articles/6825453-chatgpt-release-notes" },
      { label: "Anthropic: Claude Code changelog for version 2.1.228", url: "https://code.claude.com/docs/en/changelog" },
      { label: "Google Workspace: Gemini in Classroom expands with contextualized student prompts", url: "https://workspaceupdates.googleblog.com/2026/08/gemini-in-google-classroom-is-expanding-to-users-of-all-ages-with-contextualized-Gemini-starter-prompts-for-students.html" },
      { label: "Google Workspace: Gemini drafts editable Classroom rubrics from assignment context", url: "https://workspaceupdates.googleblog.com/2026/08/streamlining-rubric-generation-in-Google-Classroom-with-Gemini.html" },
      { label: "Google for Education: Gemini for Education", url: "https://edu.google.com/ai/gemini-for-education/" },
    ],
    createdAt: "2026-08-13",
  },
  {
    id: "aied-090",
    slug: "ai-generated-interactive-fiction-education-pilot",
    title: "AI-generated learning stories were clear and well paced, but their quizzes did not belong in the plot",
    authors: ["Finn Rogosch", "Andreas Schrader"],
    venue: "EDULEARN26 Proceedings",
    year: 2026,
    type: "conference",
    tags: ["interactive fiction", "educational games", "generative AI", "narrative coherence", "higher education"],
    image: "/images/research/covers/aied-090-ai-generated-interactive-fiction-education-2026.png",
    imageAlt: "A diverse group of university students explores a branching media-technology learning story while an instructor traces where quiz choices connect to the narrative",
    summaryImage: "/images/research/summary/aied-090-ai-generated-interactive-fiction-education-summary.png",
    summaryImageAlt: "A diverse group of university students explores a branching media-technology learning story while an instructor traces where quiz choices connect to the narrative",
    summaryAudio: "/audio/research/aied-090-ai-generated-interactive-fiction-education-summary.m4a",
    summaryAudioTitle: "Listen to the paper summary",
    shortSummary: "Rogosch and Schrader tested AI-generated interactive-fiction episodes with 22 STEM higher-education participants. The five-to-ten-minute stories were rated clear and appropriately long, but story-content coherence averaged below the neutral midpoint and engagement sat near it. Participants most often questioned why characters suddenly demanded technical answers, showing that a playable educational story can still fail to integrate its learning task.",
    fullSummary: `Rogosch and Schrader examine a useful intermediate question about generative AI in educational games. Before measuring whether an AI-generated story improves learning, can learners follow it, accept its length and experience the educational content as part of the story? Their EDULEARN26 paper evaluates short, choice-driven interactive-fiction episodes for higher education. The work deliberately studies perceived quality rather than knowledge gains, treating clarity, coherence and engagement as prerequisites for a later learning-outcome trial.

The authors used SINE, a domain-agnostic pipeline that combines an open-weight language model with deterministic validation and repair. They fixed the pipeline around Qwen3 14B, then created 20 media-technology content seeds covering sampling, quantization and compression. Three generations per seed produced a controlled pool; after automated playability and validation filters, 48 scenarios remained. The validator checked reachability and content fidelity, but it could not decide whether a technical question felt causally necessary inside the plot. Each participant received one English-language episode intended to take five to ten minutes. The prompt configuration and content base were held constant so variation came mainly from narrative generation.

Twenty-two adults with a STEM higher-education connection completed the online study: eight students, eleven university staff members and three recent graduates. They played 19 distinct scenario files, then answered a short German-language questionnaire. Ten positive Likert items measured narrative clarity, story-content coherence, engagement and length acceptance. Gameplay telemetry recorded duration and quiz responses, while an open prompt gathered comments. The analysis was descriptive because the sample was small.

Clarity and length were the strongest results. Narrative clarity averaged 4.11 on the five-point scale and length acceptance 4.14; median playtime was 5.7 minutes. Engagement averaged 3.08, with its confidence interval spanning the neutral midpoint. Story-content coherence was the bottleneck at 2.92, with most of its confidence interval below neutral. First-try quiz accuracy averaged 0.71, and correlations between perceived quality and gameplay measures were small to moderate and not statistically significant. Low coherence therefore was not simply a reaction to getting answers wrong.

Ten participants left comments. Six questioned the artificial in-story motivation for quiz prompts: characters appeared to demand technical knowledge without a believable narrative reason. Others noted abrupt changes of location or character, obvious distractors, repeated questions and missing story consequences for wrong answers. Positive remarks appeared alongside these criticisms, suggesting that participants accepted the interactive-fiction format while rejecting the seam between the plot and the quiz.

The evidence is intentionally limited. This was a convenience sample from one institution, one STEM sub-domain, one pipeline-model configuration and one exposure. Adapted scales were not fully validated, qualitative coding used one unblinded rater and no learning outcome was measured. For AIEDHK, the design lesson is nevertheless concrete: technical playability and verbatim quiz fidelity are weak proxies for educational integration. A better pilot should make questions causally necessary to the story, give choices meaningful consequences, use semantic rather than verbatim content checks, review complete paths with educators and learners, and only then test independent knowledge and transfer.`,
    keyTakeaways: [
      "Twenty-two STEM higher-education participants rated AI-generated interactive fiction highly for narrative clarity and length, but only near neutral for engagement.",
      "Story-content coherence was the weakest dimension, and six of ten commenters said quiz prompts lacked a believable reason to exist inside the story.",
      "The pilot measured perceived quality rather than learning; integrated choices, meaningful consequences and independent outcome tests are still required.",
    ],
    whyItMatters: "For AIEDHK, the study separates a runnable learning game from a pedagogically integrated one: educational content must shape the story's decisions and consequences before engagement or learning claims are credible.",
    sourceUrl: "https://arxiv.org/abs/2608.10818",
    sourceUrls: [
      { label: "arXiv paper: AI-Generated Interactive Fiction for Educational Use", url: "https://arxiv.org/abs/2608.10818" },
      { label: "EDULEARN26 proceedings DOI", url: "https://doi.org/10.21125/edulearn.2026.1075" },
      { label: "Open study data and stimuli", url: "https://doi.org/10.5281/zenodo.19857227" },
    ],
    createdAt: "2026-08-13",
  },
  {
    id: "aied-089",
    slug: "news-ai-actions-plugin-security-education-purpose",
    title: "Product news: ChatGPT adds reservations while Claude scans plugins, making purpose and permission part of AI literacy",
    authors: ["OpenAI", "Anthropic", "Google for Education"],
    venue: "AI Product and Learning Report",
    year: 2026,
    type: "policy-ethics",
    tags: ["product news", "ChatGPT reservations", "Claude plugin scanning", "Gemini for Education", "AI action governance"],
    image: "/images/research/covers/aied-089-ai-actions-plugin-security-education-purpose-2026.png",
    imageAlt: "A diverse university team reviews an AI action confirmation, a plugin security check and purpose-bounded learning materials in a bright campus technology studio",
    summaryImage: "/images/research/summary/aied-089-ai-actions-plugin-security-education-purpose-summary.png",
    summaryImageAlt: "A diverse university team reviews an AI action confirmation, a plugin security check and purpose-bounded learning materials in a bright campus technology studio",
    summaryAudio: "/audio/research/aied-089-ai-actions-plugin-security-education-purpose-summary.m4a",
    summaryAudioTitle: "Listen to the product news report",
    shortSummary: "Product news: ChatGPT can now find and complete restaurant reservations through supported partners, while Anthropic added beta scanning that classifies uploaded third-party skills and plugins as pass, warn or fail. Gemini for Education supplies the educational boundary: use AI for defined teaching, learning and work purposes inside an administrator-managed environment. Together, the releases make permissions, handoffs and purpose part of AI literacy.",
    fullSummary: `This product-news report follows a practical shift from AI that recommends an answer to AI that can initiate an external action. OpenAI's August 10 ChatGPT update can surface restaurant availability and open a reservation flow. Anthropic's August enterprise beta scans newly uploaded or edited third-party skills and plugins. Google frames Gemini for Education around three purposes—teach, learn and work—inside an institutionally managed product. Together, the releases make the line between a helpful suggestion and an authorized action visible.

OpenAI says users can specify a location, time, party size and preferences, then refine results before selecting a reservation. OpenTable availability is offered globally, Resy in the United States, and Yelp in the United States and Canada, subject to provider coverage. If a booking needs a name or email address, ChatGPT asks permission before filling those fields. Availability can change, so users must confirm the details. ChatGPT does not retain the completed reservation; later changes and cancellations go through the booking provider.

The account boundary matters for education. OpenAI lists the feature across consumer ChatGPT plans using GPT-5.6 Sol and GPT-5.6 Luna, but not in ChatGPT Work or in Enterprise, Edu and Business workspaces. A personal-account capability should not be assumed to exist in an institutionally governed account. Although booking is not an education product, it gives students a concrete agentic-action case: a model proposes options, a third party supplies changing availability, personal information crosses a boundary with consent, and the provider holds the final record.

Anthropic's beta addresses another link in that chain. Enterprise owners can enable scanning for new or edited third-party skills and plugins in Claude, Claude Cowork and enterprise marketplaces. Most scans take about one to two minutes and return pass, warn or fail. A warning requires acknowledgement; a failure blocks installation. The feature is off by default, and a failed item must be changed and resubmitted rather than overridden.

The scan is a risk signal, not a quality certificate. It does not retroactively cover existing items, Claude-created skills, MCP-delivered skills, MCP servers or hooks, and it is unavailable in some customer-managed encryption, zero-data-retention and HIPAA configurations. A pass does not establish that a plugin is pedagogically accurate, accessible, privacy-minimizing or suitable for a learner. Schools still need a trusted source, permissions review and independent evaluation.

Gemini for Education offers a purpose test before an action-capable tool is adopted. Google groups examples under teaching, learning and work: lesson and assessment design; explanations, practice and writing feedback; and communications, administration and research. It also describes administrator controls, a distinct under-18 experience, and institutional data that is not human-reviewed or used to train models. These are vendor-stated conditions, not evidence of learning gains, but they connect capability to purpose and account context.

Hong Kong schools and universities can keep an action ledger for pilots: the teaching, learning or work purpose; account and plan; external service and data fields; user permission; human confirmation; authoritative receipt; and correction or cancellation route. Third-party skills should be tested with synthetic data even after a scan passes. Students can compare what an assistant proposed with what the external system recorded and identify where responsibility changed hands. AI literacy now includes understanding what was authorized, what crossed a boundary and who can undo the result.`,
    keyTakeaways: [
      "Product news: ChatGPT can now surface and complete supported restaurant reservations, with user confirmation and permission before selected personal details are shared.",
      "Anthropic's enterprise beta scans new or edited third-party skills and plugins for malicious behavior, but its pass, warn and fail results do not cover every integration or establish pedagogical quality.",
      "Gemini for Education's teach, learn and work purposes provide a useful adoption test: define the educational purpose, account boundary, data route, approval point and authoritative record before enabling action-capable AI.",
    ],
    whyItMatters: "For AIEDHK, the releases turn agent governance into a teachable workflow: institutions need purpose-bounded tools, inspectable permissions, trusted integrations, human confirmation and a clear route for correcting external actions.",
    sourceUrl: "https://help.openai.com/en/articles/9237897-chatgpt-search",
    sourceUrls: [
      { label: "OpenAI: ChatGPT Search and restaurant reservation guidance", url: "https://help.openai.com/en/articles/9237897-chatgpt-search" },
      { label: "OpenAI: ChatGPT release notes for August 10, 2026", url: "https://help.openai.com/en/articles/6825453-chatgpt-release-notes" },
      { label: "Anthropic: Get started with skill and plugin scanning", url: "https://support.claude.com/en/articles/15927065-get-started-with-skill-and-plugin-scanning" },
      { label: "Anthropic: Claude release notes for August 2026", url: "https://support.claude.com/en/articles/12138966-release-notes" },
      { label: "Google for Education: Gemini for Education", url: "https://edu.google.com/ai/gemini-for-education/" },
    ],
    createdAt: "2026-08-12",
  },
  {
    id: "aied-088",
    slug: "teaching-monster-pedagogical-content-knowledge",
    title: "AI lesson agents adapted detectably to learner personas, but delivery lagged content and an LLM judge misranked the leaders",
    authors: [
      "Yi-Cheng Lin",
      "Yu-Kai Guo",
      "Szu-Chi Chen",
      "Bo-Han Feng",
      "Yun-Man Hsu",
      "Hsiang Hsieh",
      "Yu-Jung Lin",
      "Yue-Ling Wu",
      "Jia-Kai Dong",
      "An-Yu Cheng",
      "Yu-Han Huang",
      "Lok-Lam Ieong",
      "Kuan-Yu Chen",
      "Ming-Douo Tchouang",
      "Shao-Hua Sun",
      "Che Lin",
      "Jian-Jiun Ding",
      "Hung-yi Lee",
    ],
    venue: "Teaching Monster Challenge 2026 / arXiv preprint",
    year: 2026,
    type: "tool-dataset",
    tags: ["pedagogical content knowledge", "instructional video", "learner adaptation", "multimodal AI agents", "LLM-as-judge"],
    image: "/images/research/covers/aied-088-teaching-monster-pedagogical-content-knowledge-2026.png",
    imageAlt: "A diverse secondary-school learning team compares two AI-generated STEM lesson videos against learner personas, visual scaffolds and teacher review notes",
    summaryImage: "/images/research/summary/aied-088-teaching-monster-pedagogical-content-knowledge-summary.png",
    summaryImageAlt: "A diverse secondary-school learning team compares two AI-generated STEM lesson videos against learner personas, visual scaffolds and teacher review notes",
    summaryAudio: "/audio/research/aied-088-teaching-monster-pedagogical-content-knowledge-summary.m4a",
    summaryAudioTitle: "Listen to the paper summary",
    shortSummary: "Lin and colleagues benchmarked end-to-end AI instructional-video agents with learner personas across secondary STEM. Seventy-seven teams produced 1,612 preliminary videos: content accuracy and lesson logic were stronger than visual delivery and learner adaptation, 17% of videos received a critical-fact-error flag, and the automated judge's ranking of the ten strongest systems correlated poorly with crowd judgment. Human raters could detect persona adaptation, but the study evaluated teaching-quality proxies rather than learning gains.",
    fullSummary: `Lin and colleagues ask whether an AI agent that generates a complete lesson can also transform subject matter for a particular learner. They frame that capacity as pedagogical content knowledge: representing a concept in a form that fits a learner's age, prior knowledge, attention and gaps. The first Teaching Monster Challenge turns this idea into an end-to-end instructional-video benchmark. Each system receives a course requirement and free-text learner persona and must create one complete video without human intervention.

The benchmark covers Advanced Placement-aligned Physics, Biology, Computer Science and Mathematics at secondary level. Some items hold the topic constant while changing the learner persona, making adaptation observable. Systems were evaluated on content accuracy, pedagogical logic, learner adaptability, and engagement and multimodal presentation. An automated multimodal LLM judge screened submissions, crowd raters compared shortlisted systems blindly, and teachers, school leaders and university professors formed the final expert panel.

The challenge operated at substantial scale. Forty-six teams generated 1,696 warm-up videos. In the preliminary phase, 77 teams generated 1,612 videos for 32 released items. A 22-item automated rubric advanced ten teams; 59 Prolific raters then contributed 246 pairwise comparisons. The top three systems generated 48 videos for 16 final items. Ten experts reviewed the finalists, with each subject assigned two subject specialists and one pedagogy specialist. Award candidates also submitted reproducible system images to verify the no-human-in-the-loop pipeline.

Content accuracy and pedagogical logic scored higher than engagement and learner adaptability. The authors recorded 6,699 negative flags: 39 percent visual delivery, 27 percent learner adaptation, 16 percent content, 8 percent narration and 10 percent count-based explanation errors. Ineffective visual representation appeared in one third of videos; missing scaffolding in 29 percent, jargon overload in 23 percent and prerequisite gaps in 22 percent. About 17 percent received a critical-fact-error flag. These automated flags are not learning outcomes, but they show how a polished lesson can remain overloaded or mismatched.

A separate study tested whether adaptation was perceptible. Sixty-nine Prolific raters contributed 214 ratings after watching a video and choosing its intended learner from three candidates. A persona-independent retrieval baseline stayed at chance, while shortlisted AI systems were identified above it. The human-video comparison was identified more often than the AI group, although the difference was not statistically significant. The agents therefore adapted in detectable ways, but their broader scores suggest that adaptation was often incomplete.

The benchmark also exposes an evaluation problem. Among the ten shortlisted systems, the automated judge's ranking agreed poorly with the crowd ranking: Spearman's rho was -0.17. Scores clustered near the top of the five-point scale. Repeated automated ratings were reasonably stable, so the issue was not merely rerun randomness; the rubric separated a weak tail but did not distinguish leaders as people did. The authors therefore treat automated screening and human comparative judgment as complementary stages.

The boundaries are important. The study evaluates English-language, AP-aligned STEM videos rather than interactive tutoring, classroom implementation or measured learning gains. The final panel mainly reflects Taiwan's education system, and fixed topics, time limits and 2026 systems constrain generalization. The automated judge's flags are not ground truth. For Hong Kong education, the benchmark works best as an audit template: hold a topic constant, vary a bilingual learner profile, inspect whether examples, pacing, prerequisites and visuals truly change, then measure unassisted understanding and transfer with real learners.`,
    keyTakeaways: [
      "Seventy-seven teams generated 1,612 preliminary STEM lesson videos; content accuracy and pedagogical logic were stronger than engagement and learner adaptation.",
      "Human raters could identify the intended learner above a persona-independent baseline, showing detectable adaptation, but the study measured teaching-quality proxies rather than learning gains.",
      "The automated judge was useful for screening weak submissions but its top-ten ranking correlated poorly with crowd judgment (Spearman rho = -0.17), supporting a staged human-plus-AI evaluation design.",
    ],
    whyItMatters: "For AIEDHK, the benchmark makes personalization testable: compare the same lesson across learner profiles, audit scaffolding, pacing, prerequisites and multimodal signaling, and reserve final claims for independent human judgment and measured learning.",
    sourceUrl: "https://arxiv.org/abs/2608.08852",
    sourceUrls: [
      { label: "arXiv paper: Findings of the First Teaching Monster Challenge", url: "https://arxiv.org/abs/2608.08852" },
      { label: "Full HTML paper", url: "https://arxiv.org/html/2608.08852v1" },
      { label: "Teaching Monster Challenge", url: "https://teaching.monster/" },
    ],
    createdAt: "2026-08-12",
  },
  {
    id: "aied-087",
    slug: "news-agentic-browser-coding-learning-handoffs",
    title: "Product news: OpenAI retires Atlas while Claude Code makes auto mode the default, turning agent handoffs into a learning-design issue",
    authors: ["OpenAI", "Anthropic", "Google for Education"],
    venue: "AI Product and Learning Report",
    year: 2026,
    type: "policy-ethics",
    tags: ["product news", "ChatGPT browser agents", "Claude Code auto mode", "Gemini for Education", "agent literacy"],
    image: "/images/research/covers/aied-087-agentic-browser-coding-learning-handoffs-2026.png",
    imageAlt: "A diverse university learning team reviews a browser research trail, a coding workflow and teacher-controlled study materials in a bright campus lab",
    summaryImage: "/images/research/summary/aied-087-agentic-browser-coding-learning-handoffs-summary.png",
    summaryImageAlt: "A diverse university learning team reviews a browser research trail, a coding workflow and teacher-controlled study materials in a bright campus lab",
    summaryAudio: "/audio/research/aied-087-agentic-browser-coding-learning-handoffs-summary.m4a",
    summaryAudioTitle: "Listen to the product news report",
    shortSummary: "Product news: OpenAI scheduled Atlas to stop working on August 9 and is moving browser-based agent work into ChatGPT and Codex, while Anthropic will make classifier-governed auto mode the Claude Code default for Pro, Max and Team sessions. Gemini for Education supplies the learning-purpose comparison: teach, learn and work with managed data protections. Together, the products make handoffs, permissions and evidence part of AI literacy.",
    fullSummary: `This product-news report follows a shift from assistants that suggest work to agents that navigate, code and act across a workflow. OpenAI scheduled Atlas to stop working on August 9, 2026, and is moving browser-based agent capabilities into ChatGPT and Codex. Anthropic announced that new Claude Code sessions on Pro, Max and Team plans will start in auto mode from August 14 unless a user or administrator has pinned another default. Google’s Gemini for Education provides the explicitly educational comparison: its published purposes are to help institutions teach, learn and work inside a managed environment. The common design question is where an agent should continue independently and where a person must take control.

OpenAI’s transition guide says Atlas bookmarks, open tabs and browser history do not transfer automatically. Users were told to export or save important material and to treat cookies and session files as sensitive. The replacement direction is a more capable browser experience in ChatGPT and Codex, including multiple tabs, downloads, improved navigation and account-login support where available. For learners and researchers, migration is therefore not only a feature change. It is a reminder that an agent’s working context includes provenance, saved sources, authenticated sessions and records that may disappear when a product changes.

Anthropic’s August 7 Claude Code update changes the permission model. Auto mode routes each tool call through a classifier intended to block irreversible, destructive or outside-environment actions. When blocked, Claude may find a safer path or ask for approval; repeated blocks return the session to manual review. Anthropic reports that, in a controlled test with 1,053 paid participants, people stopped 13.6 percent of inserted dangerous commands while auto mode stopped 89 percent. Those are vendor-reported results from a test environment, not proof that autonomous coding is safe in every school or production system. Enterprise and API deployments remain opt-in initially, and Anthropic still recommends human review for high-stakes infrastructure changes.

Gemini for Education frames the purpose boundary directly. Google describes uses across teaching, learning and work: lesson planning, differentiated materials and assessment design; explanations, practice and writing feedback; and administrative or research support. It also describes a distinct under-18 experience, organizational data protections and administrator-managed access. These product claims do not establish learning gains, but they make a useful evaluation frame. A browser or coding agent should be attached to a defined educational purpose, not enabled merely because it can operate for longer.

For Hong Kong schools and universities, a responsible pilot can make the handoff visible. Students might ask an agent to collect sources or test code in a limited workspace, then inspect its history, explain rejected actions and independently defend the final reasoning. Institutions should specify which accounts and data an agent may access, retain versioned artifacts, require approval for publishing or destructive actions and prepare an exit plan for product changes. Agent literacy now includes knowing what the system did, what safeguards actually ran and when fluent automation must yield to accountable human judgment.`,
    keyTakeaways: [
      "Product news: OpenAI scheduled Atlas to stop working and is moving browser-agent capabilities into ChatGPT and Codex, while Anthropic is making classifier-governed auto mode the Claude Code default for several plans.",
      "Gemini for Education organizes AI purposes around teaching, learning and work, providing a useful purpose-first frame for evaluating browser and coding agents.",
      "Education pilots should preserve source trails and versioned artifacts, constrain accounts and data, require approval for consequential actions and assess what learners can explain independently.",
    ],
    whyItMatters: "For AIEDHK, the updates make agent literacy concrete: educational quality depends on purposeful task boundaries, inspectable handoffs, protected data and evidence that a learner or educator can still justify the result.",
    sourceUrl: "https://claude.com/blog/auto-mode-default-in-claude-code",
    sourceUrls: [
      { label: "OpenAI: Evolving Atlas into ChatGPT for browser-based agentic work", url: "https://help.openai.com/en/articles/20001371-evolving-atlas-into-chatgpt-for-browser-based-agentic-work" },
      { label: "Anthropic: Auto mode is now the default in Claude Code", url: "https://claude.com/blog/auto-mode-default-in-claude-code" },
      { label: "Google for Education: Gemini for Education", url: "https://edu.google.com/ai/gemini-for-education/" },
    ],
    createdAt: "2026-08-10",
  },
  {
    id: "aied-086",
    slug: "pedagogical-suitability-index-llm-tutors",
    title: "Pedagogical-fit feedback improved 51 of 62 weak AI-tutor responses, but scaffolding gains created trade-offs",
    authors: ["Benjamin Barlog", "Hudson Craig", "Zedong Peng"],
    venue: "IEEE 27th International Conference on Information Reuse and Integration for Data Science (IRI 2026)",
    year: 2026,
    type: "conference",
    tags: ["AI tutors", "pedagogical fit", "scaffolding", "curriculum alignment", "LLM evaluation"],
    image: "/images/research/covers/aied-086-pedagogical-suitability-ai-tutors-2026.png",
    imageAlt: "A diverse group of computing students and an instructor compare AI tutoring responses with a prerequisite map and scaffolded Python exercises",
    summaryImage: "/images/research/summary/aied-086-pedagogical-suitability-ai-tutors-summary.png",
    summaryImageAlt: "A diverse group of computing students and an instructor compare AI tutoring responses with a prerequisite map and scaffolded Python exercises",
    summaryAudio: "/audio/research/aied-086-pedagogical-suitability-ai-tutors-summary.m4a",
    summaryAudioTitle: "Listen to the paper summary",
    shortSummary: "Barlog, Craig and Peng evaluated ChatGPT, Gemini, Gemma 4 and Qwen 3 across 240 introductory-programming tutoring scenarios with a six-part Pedagogical Suitability Index. Baseline scores differed modestly, while targeted feedback improved 51 of 62 weak cases. The largest gain was scaffolding, but prerequisite ordering and Bloom-level alignment sometimes declined, showing why tutoring quality needs multiple measures rather than one composite score.",
    fullSummary: `Barlog, Craig and Peng ask a sharper question than whether an AI tutor gives a correct answer: is the help appropriate for this learner at this point in a course? Their paper, presented at IEEE IRI 2026 and posted to arXiv on August 5, introduces the Pedagogical Suitability Index, or PSI. The study evaluates ChatGPT, Gemini, Gemma 4 and Qwen 3 in an introductory Python course. Across 30 scenarios, paired standard and deliberately defective student prompts and four models, the authors produced 240 tutor-response evaluations.

PSI combines six equally weighted components: knowledge distance from the learner’s current foundation, prerequisite-order violations, scaffolding density, retention timing, avoidable cognitive load and alignment with the intended Bloom level. The course model included 85 Python concepts and their prerequisites. Scenarios represented two questions for each week of a 15-week course and included learner profiles, common misconceptions and eight prompt-defect categories such as missing context, vague errors and wrong terminology. Two former students rated the scenarios for realism and course fit, although this was a small validation step.

Baseline PSI scores ranged from 0.557 to 0.638. ChatGPT scored highest in this implementation, followed by Qwen 3, Gemma 4 and Gemini, but the spread was modest and did not support a simple closed-versus-open model conclusion. Overall PSI barely changed under defective prompts, declining by 0.002, yet the sub-scores moved in different directions. Missing context reduced knowledge calibration and scaffolding while prerequisite ordering improved, suggesting that a stable composite can hide educationally important trade-offs.

The researchers then selected 62 weak defective-prompt cases for one round of PSI-guided regeneration. The feedback included the original context, the first response, all six scores, a diagnosis and an improvement checklist. Fifty-one of 62 cases improved, or 82.3 percent, and mean PSI rose by 0.049. Scaffolding density produced the largest change, increasing by 0.272 as responses added worked examples, steps and comprehension checks. A single instructor judged 46 of 62 regenerations meaningfully better and 51 of 62 to have resolved the flagged weakness. However, prerequisite-order and Bloom-alignment scores declined on average, so adding visible support did not improve every pedagogical dimension.

The evidence is promising but preliminary. PSI relies on keyword and regular-expression proxies, uses unvalidated equal weights and has two components with little discriminative power in this implementation. It covers one course, 30 scenarios, one model snapshot and no live student learning outcomes; manual review involved one expert and only the selected weak cases. The model names also describe tested product snapshots, not permanent rankings, so later versions should be re-evaluated rather than assumed to preserve the same order. For Hong Kong education, the practical lesson is to evaluate tutor responses against curriculum sequence, learner readiness and intended cognition, then inspect the components rather than trusting one score. A pilot should combine teacher review with authentic student interactions and independent measures of what learners understand and can transfer after the tutor is removed.`,
    keyTakeaways: [
      "Across 240 scenario-based evaluations, baseline PSI scores for four LLM tutors ranged from 0.557 to 0.638 and did not show a clean open-versus-closed model divide.",
      "PSI-guided feedback improved 51 of 62 weak cases; scaffolding density increased most, while prerequisite-order and Bloom-alignment scores declined on average.",
      "PSI is a theory-informed operational benchmark, not a validated learning measure; it needs broader courses, multiple raters, live learners and outcome evidence.",
    ],
    whyItMatters: "For AIEDHK, the study offers a usable evaluation idea and an equally important warning: pedagogical fit must be inspected as a profile of curriculum, scaffolding and cognitive trade-offs, then tested against actual learning.",
    sourceUrl: "https://arxiv.org/abs/2608.05411",
    sourceUrls: [
      { label: "arXiv paper: Evaluating and Improving Pedagogical Fit in LLM-Based AI Tutors with the Pedagogical Suitability Index", url: "https://arxiv.org/abs/2608.05411" },
      { label: "PSI supplementary materials", url: "https://doi.org/10.5281/zenodo.19603300" },
    ],
    createdAt: "2026-08-10",
  },
  {
    id: "aied-055",
    slug: "news-transcription-memory-classroom-context",
    title: "Product news: GPT Transcribe, Claude memory and Gemini Classroom make learning context persistent",
    authors: ["OpenAI", "Anthropic", "Google for Education"],
    venue: "AI Product and Learning Report",
    year: 2026,
    type: "policy-ethics",
    tags: ["product news", "GPT Transcribe", "Claude memory", "Gemini Classroom", "learning context governance"],
    image: "/images/research/covers/aied-055-transcription-memory-classroom-context-2026.png",
    imageAlt: "A Black female lecturer and two diverse university students review an audio transcript, curriculum binder and organized learning cards in a media studio",
    summaryImage: "/images/research/summary/aied-055-transcription-memory-classroom-context-summary.png",
    summaryImageAlt: "A Black female lecturer and two diverse university students review an audio transcript, curriculum binder and organized learning cards in a media studio",
    summaryAudio: "/audio/research/aied-055-transcription-memory-classroom-context-summary.m4a",
    summaryAudioTitle: "Listen to the product news report",
    shortSummary: "Product news: OpenAI released GPT Transcribe and GPT Live Transcribe for file and streaming speech, Anthropic changed Claude memory into categorized entries that update across conversations, and Google is connecting Gemini learning activities to teacher-selected Classroom materials. Together, the products make consent, correction and purposeful forgetting central to educational AI design.",
    fullSummary: `This product-news report follows a common design shift across OpenAI, Anthropic and Google: AI systems are becoming better at carrying context from one learning moment into the next. OpenAI's July 28 release adds GPT Transcribe for file transcription and final transcripts of committed Realtime turns, plus GPT Live Transcribe for low-latency streaming. Anthropic's July 10 Claude update replaces a daily memory summary with individual, categorized entries that Claude can read and update during conversations. Google's education products connect Gemini activities to selected course materials and teacher-led Classroom workflows. Each development can reduce friction, but each also creates a record that needs boundaries.

OpenAI says both transcription models accept free-form context, keyword hints and multiple expected input languages. In education, those capabilities could support lecture capture, oral-language practice, interview analysis, accessibility notes or formative feedback on spoken explanations. Accuracy in a product release is not the same as accuracy for every classroom. Names, code-switching, accented speech, specialist vocabulary and noisy rooms can all affect transcripts. A school should keep the recording available for checking, label machine-generated text, let speakers correct errors and avoid treating a transcript as a neutral account of participation or understanding. Transcription also cannot reveal whether a speaker agrees with a recorded idea or merely repeats it, so interpretation should remain tied to the original activity and participant review.

Anthropic's memory change addresses continuity from another direction. Categorized entries can help Claude retain a user's preferences, projects or recurring context without rebuilding one large daily summary. For a learner or teacher, that may make a long-running inquiry easier to resume. It also means users need to understand what was retained, how a mistaken entry is corrected, when an incognito interaction is more appropriate and when old context should be deleted. A memory that quietly carries an obsolete misconception, sensitive student detail or an instructor's provisional judgment can make later assistance feel personalized while remaining wrong or inappropriate.

Google's teacher-led Gemini, study-notebook and NotebookLM activities provide the explicitly educational comparison. Google describes workflows grounded in teacher-selected class materials, with educators able to assign activities and review signals about where individuals or a class may need support. The purpose is not merely longer context; it is curriculum-bounded context under educator direction. Availability varies by account, age, language, device and rollout stage, and vendor descriptions are not independent evidence that learning improves.

For Hong Kong schools and universities, the practical unit of evaluation should be the context lifecycle. Before a pilot, teams can specify who may record speech, what notice and consent are required, which materials may ground a task, what memory is visible to users, how corrections propagate, how long records remain and which decisions require a teacher. Learning evidence should include an independent oral or written task after assistance. Persistent context is useful when it helps learners revisit, explain and verify ideas; it becomes a liability when convenience hides provenance, error or surveillance.`,
    keyTakeaways: [
      "Product news: OpenAI's GPT Transcribe models add file and low-latency streaming transcription with context, keyword and language hints.",
      "Claude's categorized memory and Gemini's teacher-selected Classroom context make correction, visibility, retention and purposeful forgetting product-design questions.",
      "Education pilots should test transcript accuracy and independent learning while defining consent, provenance, teacher review and deletion before persistent context is enabled.",
    ],
    whyItMatters: "For AIEDHK, the releases show that educational AI quality depends on the full context lifecycle: capture, grounding, memory, correction, retention and an independent demonstration of learning.",
    sourceUrl: "https://openai.com/products/release-notes/",
    sourceUrls: [
      { label: "OpenAI product release notes: GPT Transcribe and GPT Live Transcribe", url: "https://openai.com/products/release-notes/" },
      { label: "Anthropic release notes: Updated memory for Claude", url: "https://support.claude.com/en/articles/12138966-release-notes" },
      { label: "Google for Education: Building AI tailored for education", url: "https://blog.google/products-and-platforms/products/education/iste-2026-educator-updates/" },
    ],
    createdAt: "2026-08-09",
  },
  {
    id: "aied-054",
    slug: "generative-ai-education-productivity-gap-experiment",
    title: "Generative AI closed three quarters of an education-based performance gap during assisted work, but effort shaped what carried forward",
    authors: ["Guillermo Cruces", "Diego Fernández Meijide", "Sebastian Galiani", "Ramiro H. Gálvez", "María Lombardi"],
    venue: "arXiv working paper",
    year: 2026,
    type: "journal",
    tags: ["generative AI", "randomized experiment", "education inequality", "workplace learning", "human effort"],
    image: "/images/research/covers/aied-054-education-productivity-gap-ai-effort-2026.png",
    imageAlt: "Four diverse adults analyze a business problem with a laptop, charts and an unassisted written follow-up in a workforce-learning laboratory",
    summaryImage: "/images/research/summary/aied-054-education-productivity-gap-ai-effort-summary.png",
    summaryImageAlt: "Four diverse adults analyze a business problem with a laptop, charts and an unassisted written follow-up in a workforce-learning laboratory",
    summaryAudio: "/audio/research/aied-054-education-productivity-gap-ai-effort-summary.m4a",
    summaryAudioTitle: "Listen to the paper summary",
    shortSummary: "In a preregistered randomized online experiment with 1,174 Argentine adults, GPT-4.1 assistance raised workplace-style problem-solving performance for both education groups and reduced the baseline gap from 0.548 to 0.139 standard deviations. Lower-education participants retained a modest gain after AI was removed, but stronger follow-up performance appeared when intensive assistance was paired with sustained human effort.",
    fullSummary: `Cruces and colleagues ask whether generative AI widens or narrows performance differences associated with formal education. Their August 2026 arXiv working paper reports a preregistered online experiment with 1,174 adults aged 25 to 45 in Argentina. Participants were classified into lower- and higher-education groups using a preregistered threshold, then randomly assigned to complete an incentivized workplace-style business problem with or without an embedded GPT-4.1 assistant. Everyone then completed an immediate follow-up module without AI. This design distinguishes assisted task performance from what participants could articulate or recall once assistance was removed.

The task required participants to read an email from a hypothetical manager, examine text, a figure and a table, diagnose a problem and propose a solution. It was self-contained and designed to draw on reading, data comprehension, reasoning, creative problem-solving and writing rather than specialized industry knowledge. In the control condition, higher-education participants outperformed lower-education participants by 0.548 standard deviations. With AI, the gap fell to 0.139 standard deviations, a reduction of about 75 percent. Relative to the lower-education control group, AI raised the overall task score by 1.242 standard deviations for lower-education participants and 0.834 for higher-education participants.

The gap did not disappear. Chat-log analysis suggests that lower-education participants obtained substantial assistance, while higher-education participants used the assistant somewhat more effectively through more detailed prompts and more structured workflows. The follow-up also complicates a simple delegation explanation. Treated participants did not perform worse after AI was removed. Lower-education participants retained a modest 0.171-standard-deviation gain, while the higher-education estimate was small and not statistically significant. Yet a 0.200-standard-deviation education gap re-emerged in the unassisted follow-up.

Effort is the educationally important mechanism. Intensive AI assistance predicted strong performance on the main task even when participants invested less of their own effort. Better unassisted follow-up performance, however, appeared when intensive assistance was combined with sustained task engagement. The study therefore separates effective performance from underlying human capital: AI can lower the expertise needed to complete a task, but durable understanding still depends on reading, evaluating, integrating and explaining information.

The evidence is bounded. This is a working paper, not yet a peer-reviewed journal article. The experiment lasted about 21 minutes on average, used one business scenario, measured an immediate follow-up and recruited adults rather than school students. It does not establish long-term skill growth, labor-market outcomes or effects in other languages and institutions. The education-group threshold reflects the Argentine context, and the comparison does not show that formal education itself caused every observed difference in strategy or performance.

For Hong Kong education and workforce training, pilots should report both assisted and independent outcomes. Learners can use AI to compare sources and draft a diagnosis, then complete an unaided explanation or transfer task. Access may reduce short-run gaps, but equitable learning requires supports that help every participant build the prompt, reasoning and verification practices that remain useful when the tool is gone.`,
    keyTakeaways: [
      "In a randomized experiment with 1,174 adults, AI reduced the education-based task-performance gap from 0.548 to 0.139 standard deviations, closing about 75 percent of it.",
      "Lower-education participants retained a modest gain after AI was removed, but an unassisted gap re-emerged and higher-education users structured their AI use somewhat more effectively.",
      "Intensive assistance improved the task product even with low effort; stronger follow-up performance required intensive assistance combined with sustained human engagement.",
    ],
    whyItMatters: "For AIEDHK, the study shows why equity claims need two measures: who performs better with AI and who can still explain, transfer and verify the work without it.",
    sourceUrl: "https://arxiv.org/abs/2608.04198",
    sourceUrls: [
      { label: "arXiv working paper: Does generative AI narrow education-based productivity gaps?", url: "https://arxiv.org/abs/2608.04198" },
      { label: "Preregistered trial record: AEA RCT Registry 0016607", url: "https://www.socialscienceregistry.org/trials/16607" },
    ],
    createdAt: "2026-08-09",
  },
  {
    id: "aied-053",
    slug: "news-institutional-ai-research-learning-control",
    title: "Product news: ChatGPT research access, self-hosted Claude Code and Gemini Classroom put institutions in the control loop",
    authors: ["OpenAI", "Anthropic", "Google for Education"],
    venue: "AI Product and Learning Report",
    year: 2026,
    type: "policy-ethics",
    tags: ["product news", "ChatGPT for Academic Researchers", "self-hosted Claude Code", "Gemini Classroom", "institutional AI governance"],
    image: "/images/research/covers/aied-053-institutional-ai-research-learning-control-2026.png",
    imageAlt: "A university researcher, platform engineer, and educator review an AI workflow beside a glass-walled campus compute room and an active seminar classroom",
    summaryImage: "/images/research/summary/aied-053-institutional-ai-research-learning-control-summary.png",
    summaryImageAlt: "A university researcher, platform engineer, and educator review an AI workflow beside a glass-walled campus compute room and an active seminar classroom",
    summaryAudio: "/audio/research/aied-053-institutional-ai-research-learning-control-summary.m4a",
    summaryAudioTitle: "Listen to the product news report",
    shortSummary: "Product news: OpenAI is expanding GPT-5.6, ChatGPT Work and Codex access for academic researchers; Anthropic now lets Team and Enterprise organizations run Claude Code sessions on their own compute; and Google is connecting teacher-led Gemini activities to curriculum materials and classroom insight. Together, the releases make institutional control, evidence and review part of product design.",
    fullSummary: `This product-news report tracks a shared institutional shift across three different AI ecosystems. OpenAI is offering selected academic researchers expanded access to GPT-5.6, ChatGPT Work and Codex. Anthropic has placed self-hosted Claude Code environments into public beta for organizations that need agent execution inside their own network. Google is bringing teacher-led Gemini, study-notebook and NotebookLM activities into Classroom with curriculum grounding and educator insight. The products serve research, software and teaching, but each makes the surrounding institution more responsible for access, data, workflow design and review.

OpenAI's July 29 announcement starts ChatGPT for Academic Researchers with 10,000 researchers and aims to reach 100,000 through 2027. Participants at eligible institutions can receive GPT-5.6 models, expanded deep research, higher limits, larger context windows, research skills and connectors across ChatGPT, ChatGPT Work and Codex. OpenAI says the workspaces have business-grade privacy protections and that data are not used to train its models by default. The offer can widen access to capable tools, but free access and vendor benchmarks do not establish research quality. Institutions still need policies for confidential data, reproducible analysis, authorship, citation checking and disclosure of AI contribution.

Anthropic's August 6 release addresses where agent work runs. Claude Code sessions can now execute on organization-provisioned infrastructure, close to internal services, toolchains and security controls, while users start them from web, mobile, desktop or a routine. Repository checkouts, build artifacts, secrets and created files remain on that infrastructure. A crucial boundary remains: prompts, responses and tool results are sent to Anthropic for inference, and transcripts are stored so sessions can continue across surfaces. Team and Enterprise organizations must operate fixed or on-demand runners, isolate sessions and maintain the environment. Self-hosting therefore changes the control surface; it does not make data-flow review unnecessary.

Google's education release supplies the learner-facing comparison. Teacher-led Guided Learning, study notebooks and NotebookLM activities are designed to be grounded in selected class materials and to give teachers insight into individual and class interaction. The connected Classroom app in Gemini can use assignments, grades and materials to help educators analyze progress and draft activities. Google says Workspace for Education data are not used to train its AI models, while availability depends on account, language, platform and rollout stage. These are product claims and planned capabilities, not independent evidence of improved learning.

For Hong Kong schools and universities, the common lesson is to evaluate the whole workflow rather than the model alone. A pilot should identify who may start an agent or learning activity, where code and student data move, what logs and artifacts remain available, how users challenge sources, and who approves consequential outputs. Research access can be paired with reproducibility records; self-hosted execution with explicit inference-data maps; and teacher-led tools with independent assessments of what students can do unaided. Institutional control is valuable only when it produces inspectable decisions, protected data and credible evidence of learning or research quality.`,
    keyTakeaways: [
      "Product news: OpenAI is widening GPT-5.6, ChatGPT Work and Codex access for academic researchers, while Anthropic now offers self-hosted execution for Claude Code sessions.",
      "Gemini's teacher-led Classroom activities ground Guided Learning, study notebooks and NotebookLM in selected course materials and give educators interaction insights.",
      "Local execution and managed workspaces change important control boundaries, but institutions still need data-flow maps, human approval, reproducibility and independent learning evidence.",
    ],
    whyItMatters: "For AIEDHK, these releases show that educational AI adoption is becoming an institutional systems-design problem: access, compute location, data movement, teacher authority and evidence must be designed together.",
    sourceUrl: "https://claude.com/blog/run-claude-code-sessions-on-your-own-compute",
    sourceUrls: [
      { label: "OpenAI: ChatGPT for Academic Researchers", url: "https://openai.com/index/chatgpt-for-academic-researchers/" },
      { label: "Anthropic: Run Claude Code sessions on your own compute", url: "https://claude.com/blog/run-claude-code-sessions-on-your-own-compute" },
      { label: "Google for Education: Building AI tailored for education", url: "https://blog.google/products-and-platforms/products/education/iste-2026-educator-updates/" },
    ],
    createdAt: "2026-08-08",
  },
  {
    id: "aied-052",
    slug: "genai-literacy-asynchronous-modules-experiment",
    title: "A 90-minute GenAI literacy course improved knowledge, prompting, source checking and self-efficacy across 65 university sections",
    authors: ["Allison E. Connell Pensky", "Lydia E. Eckstein", "Michael C. Melville", "Laura O. Pottmeyer", "Zach Mineroff", "Avi Chawla", "Judy Brooks", "Chad Hershock", "Marsha C. Lovett"],
    venue: "Computers & Education",
    year: 2026,
    type: "journal",
    tags: ["generative AI literacy", "randomized experiment", "higher education", "prompt engineering", "source evaluation"],
    image: "/images/research/covers/aied-052-genai-literacy-modules-experiment-2026.png",
    imageAlt: "Four diverse university students practise prompting and source checking with an instructor at a library learning table",
    summaryImage: "/images/research/summary/aied-052-genai-literacy-modules-summary.png",
    summaryImageAlt: "Four diverse university students practise prompting and source checking with an instructor at a library learning table",
    summaryAudio: "/audio/research/aied-052-genai-literacy-modules-summary.m4a",
    summaryAudioTitle: "Listen to the paper summary",
    shortSummary: "In a large experiment involving 1,368 undergraduate and graduate students across 65 university course sections, a 90-minute asynchronous GenAI learning module improved knowledge of how the technology works, prompt-engineering performance, fact- and source-checking, and self-efficacy. It did not improve critical evaluation of bias, showing that short foundational training needs deeper practice for responsible judgment.",
    fullSummary: `Connell Pensky and colleagues test a practical question for universities: can a short, reusable online course improve students' capacity to work with generative AI across disciplines? Their 2026 article in Computers & Education evaluates four asynchronous modules designed at Carnegie Mellon University. The approximately 90-minute sequence combined explanations, examples, practice and immediate feedback. It addressed how generative-AI systems work, why appropriate use depends on the person and task, ethical concerns, strategies for responsible educational use and students' confidence in applying those strategies.

The study involved 1,368 undergraduate and graduate students in 65 sections of 53 courses taught by 46 instructors. Course sections, rather than individual students, were assigned to complete the modules between a pre-test and post-test or to a wait-list control condition. That design reduced the chance that students in one section would receive different versions of the intervention, while the analysis accounted for students being nested within courses. Measures included knowledge questions, self-efficacy ratings and authentic tasks for prompt engineering and output evaluation. A randomly selected subset of 174 students had authentic-task responses scored independently without raters knowing the condition or testing time.

Students who completed the modules improved more than control students in knowledge of how large language models work, prompt-engineering skill and self-efficacy. The published abstract also reports gains in fact- and source-checking. Effects were not uniform across every outcome: the modules did not improve the skill of critically evaluating potential bias in generated output, and the university's study report found no added improvement in responsible-use knowledge or overall output analysis. This contrast is important. A concise module can build a useful foundation, but knowing model basics and writing a better prompt are not the same as judging fairness, omissions, evidence or downstream harm.

The authors report that improvements were equitable across the examined categories of birth sex, race and ethnicity, student level, first-generation status and academic discipline. That finding means the analysis did not detect differential benefits across those groups in this setting; it does not prove that one module will remove every access or participation gap. The study was conducted at one university with volunteer instructors, and the post-test followed soon after the intervention. It therefore does not establish long-term retention, transfer into real coursework, changes in academic performance or responsible behavior when tools and incentives differ. Generative-AI products also change quickly, so examples and assessments require maintenance.

For Hong Kong universities, the intervention offers a feasible starting architecture: a shared foundational module, embedded practice, immediate feedback and authentic tasks that require students to create prompts and inspect outputs. Institutions should add discipline-specific cases, multilingual examples and repeated source, bias and uncertainty checks across a semester. Evaluation should include delayed assessments, course artifacts and observed application, not completion rates alone. The result is encouraging precisely because it is bounded: short training can improve several competencies at scale, while critical judgment needs sustained, contextual practice.`,
    keyTakeaways: [
      "A 90-minute asynchronous intervention was tested with 1,368 students across 65 course sections assigned to module or wait-list conditions.",
      "The modules improved GenAI knowledge, prompt engineering, fact- and source-checking, and self-efficacy, but did not improve critical evaluation of bias.",
      "Universities can use short common modules as a foundation, then add discipline-specific practice and delayed assessment for judgment, transfer and durable learning.",
    ],
    whyItMatters: "For AIEDHK, the study offers scalable experimental evidence for foundational GenAI literacy while showing exactly where a one-off module stops: critical evaluation needs repeated, contextual and assessable practice.",
    sourceUrl: "https://doi.org/10.1016/j.compedu.2026.105640",
    sourceUrls: [
      { label: "Computers & Education article", url: "https://doi.org/10.1016/j.compedu.2026.105640" },
      { label: "Carnegie Mellon GAITAR@Scale study report", url: "https://www.cmu.edu/teaching/gaitar/gaitaratscale/asynchronouslearningmodules.html" },
    ],
    createdAt: "2026-08-08",
  },
  {
    id: "aied-051",
    slug: "news-gpt56-claude-opus5-gemini-study-notebooks",
    title: "Product news: GPT-5.6, Claude Opus 5 and Gemini study notebooks make task matching an educational design decision",
    authors: ["OpenAI", "Anthropic", "Google for Education"],
    venue: "AI Product and Learning Report",
    year: 2026,
    type: "policy-ethics",
    tags: ["product news", "GPT-5.6", "Claude Opus 5", "Gemini study notebooks", "AI governance"],
    image: "/images/research/covers/aied-051-gpt56-opus5-gemini-study-notebooks-2026.png",
    imageAlt: "A Black female lecturer, an East Asian male student, and a White female student plan and verify learning work around a shared task-routing board in a university learning-design studio",
    summaryImage: "/images/research/summary/aied-051-gpt56-opus5-gemini-study-notebooks-summary.png",
    summaryImageAlt: "A Black female lecturer, an East Asian male student, and a White female student plan and verify learning work around a shared task-routing board in a university learning-design studio",
    summaryAudio: "/audio/research/aied-051-gpt56-claude-opus5-gemini-study-notebooks-summary.m4a",
    summaryAudioTitle: "Listen to the product news report",
    shortSummary: "Product news: OpenAI cut GPT-5.6 Terra and Luna prices while speeding Sol, Anthropic introduced Claude Opus 5 for longer-running knowledge work, and Google announced Gemini study notebooks that adapt lessons from learner goals and materials. The shared education question is not which model is best in general, but how a school matches a task to capability, cost, speed, evidence and human review.",
    fullSummary: `This compact product-news report follows a practical change in AI adoption: product choices are increasingly presented as a portfolio rather than a single assistant. OpenAI's July 30 update lowers the price of GPT-5.6 Luna and Terra and adds a faster mode for Sol. Anthropic's July 24 Claude Opus 5 launch positions a more capable model for sustained coding, analysis and professional work. Google's June 25 education announcement introduces Gemini study notebooks, which use a learner's goal and uploaded materials to build diagnostic quizzes, short lessons, progress tracking and later adjustments. Together, the announcements make model selection and workflow design part of educational practice.

OpenAI's announcement is mainly about price, speed and deployment options. Luna is positioned as a lower-cost, high-volume model; Terra as a balanced everyday model; and Sol as a higher-capability option with a faster premium mode. An education team could map those differences to work instead of treating all prompts equally: routine formatting or tagging may warrant a constrained low-cost workflow, while a consequential curriculum analysis may warrant a stronger model, source checking and a human sign-off. Lower cost can make useful experiments feasible, but it can also make it easier to automate poor decisions at scale.

Anthropic describes Opus 5 as a stronger option for long-running agents, coding and knowledge work, with configurable effort. Its performance claims are vendor evidence, not classroom evidence. The educationally relevant capability is persistence across a complex task: examining a course repository, tracing an error in a learning resource, or proposing revisions while checking constraints. Such work should still have an accountable educator who sets the purpose, checks sources and approves changes. A capable agent can make a weak task appear complete, so institutions need evaluation criteria that include accuracy, privacy, accessibility and learning value.

Google's study notebooks make the learner-facing side more explicit. The product announcement says learners can supply class materials, take a diagnostic quiz, receive bite-sized interactive lessons and have the plan update as results change. Google also says the notebooks can connect with NotebookLM and, in coming Classroom workflows, give teachers insight into where additional help may be needed. These are product capabilities and rollout plans, not independent proof of improved outcomes. Schools should ask what data are used, what a recommendation means, what learners can do without the tool and whether teachers can inspect or override the system.

For Hong Kong schools and universities, the common lesson is to specify the learning or work outcome before selecting a model tier or adaptive feature. A pilot can define low-risk tasks, protect student data, state when AI output must be verified, retain student process evidence and compare time savings with quality and independent performance. Cost and speed are useful constraints, not educational objectives. The best workflow is one in which a student, teacher or reviewer can explain why the tool was used, what it contributed and what remained human judgment.`,
    keyTakeaways: [
      "Product news: OpenAI's GPT-5.6 update changes price, speed and model-tier choices; Anthropic's Opus 5 targets longer-running knowledge work; and Gemini study notebooks add an adaptive learner workflow.",
      "Vendor capability claims and product rollouts do not by themselves establish improved learning outcomes.",
      "Education teams should match model capability to task risk, cost, data sensitivity, verification needs and evidence of independent learning.",
    ],
    whyItMatters: "For AIEDHK, this report reframes fast-moving product updates as a task-design and governance problem: decide the educational outcome, choose the minimum capable tool, and make human review and learning evidence visible.",
    sourceUrl: "https://openai.com/index/advancing-the-price-performance-frontier-with-gpt-5-6/",
    sourceUrls: [
      { label: "OpenAI: Advancing the price-performance frontier with GPT-5.6", url: "https://openai.com/index/advancing-the-price-performance-frontier-with-gpt-5-6/" },
      { label: "Anthropic: Introducing Claude Opus 5", url: "https://www.anthropic.com/news/claude-opus-5" },
      { label: "Google for Education: Supporting students with connected AI tools", url: "https://blog.google/products-and-platforms/products/education/iste-students-2026/" },
    ],
    createdAt: "2026-08-07",
  },
  {
    id: "aied-050",
    slug: "generative-ai-learning-impact-randomized-experiment",
    title: "Experimental evidence on the learning impact of generative AI: gains persisted when students used it for explanation rather than automation",
    authors: ["Zara Contractor", "Germán Reyes"],
    venue: "arXiv working paper",
    year: 2026,
    type: "journal",
    tags: ["generative AI", "randomized experiment", "higher education", "learning outcomes", "cognitive offloading"],
    image: "/images/research/covers/aied-050-generative-ai-learning-experiment-2026.png",
    imageAlt: "A university student compares an AI explanation with handwritten concept notes while an instructor and peers work in a seminar room",
    summaryImage: "/images/research/summary/aied-050-generative-ai-learning-experiment-summary.png",
    summaryImageAlt: "A university student compares an AI explanation with handwritten concept notes while an instructor and peers work in a seminar room",
    summaryAudio: "/audio/research/aied-050-generative-ai-learning-experiment-summary.m4a",
    summaryAudioTitle: "Listen to the paper summary",
    shortSummary: "A randomized, proctored experiment reported that undergraduate access to off-the-shelf generative AI raised immediate factual and conceptual test performance by 0.27 standard deviations and that the gains persisted one week later. The working paper also finds a consequential usage pattern: students who used AI to explain concepts showed stronger delayed gains than students who used it to automate drafting.",
    fullSummary: `Contractor and Reyes examine a question that is easy to obscure in product demonstrations: when students have access to a general-purpose generative-AI system while learning a new topic, do they learn more once the system is removed? Their July 2026 working paper reports a randomized experiment conducted in proctored, in-person undergraduate sessions. Participants studied an unfamiliar subject and wrote an analytical essay either with or without access to an off-the-shelf generative-AI tool. They then completed unaided assessments immediately and one week later. The study measures both knowledge tests and open-ended writing, so it separates short-term task performance from later independent learning more clearly than a satisfaction survey can.

The authors report that AI access increased immediate factual and conceptual test scores by 0.27 standard deviations. They also report that the advantage persisted at the one-week assessment. That result matters because a common concern is that AI may improve the visible product while shifting effort away from understanding. In this setting, the reported knowledge gains did not disappear when students worked without the tool. The paper also reports little change in essay quality while AI was available, but better style and relevance in unaided writing one week later.

The most useful finding is not a general claim that AI access is beneficial. The researchers distinguish augmentation-oriented use from automation-oriented use. Students who used the system to obtain explanations of concepts had stronger delayed gains than students who used it primarily to generate text. The paper links the result to reported changes in effort: AI users shifted time away from drafting and toward reading and searching for information, while also reporting greater learning enjoyment. These measures identify plausible mechanisms, but they do not prove every learner followed the same path or that every tool configuration will produce the same effect.

The evidence needs careful interpretation. This is an arXiv working paper rather than a peer-reviewed journal article, and the results should not be generalized without replication. The task involved an unfamiliar topic, proctored in-person sessions and a specific assessment schedule; different courses, age groups, prompting supports, incentives or unrestricted home use may lead to different behavior. The paper's own results suggest that usage quality is central. Giving students a tool without a learning design can encourage either explanation, inquiry and revision or fast drafting with little durable understanding.

For higher education and Hong Kong classrooms, a defensible pilot would make the augmentation route explicit. Teachers can ask students to request explanations, compare them with course sources, annotate what changed in their understanding and complete an independent follow-up task. Rubrics can reward source evaluation, reasoning and revision rather than polished first drafts. Process logs should support reflection rather than surveillance, and assessments should include moments when learners demonstrate what they can do unaided. The study offers a promising but provisional message: AI may support learning when it redirects effort toward sense-making, not when it quietly replaces it.`,
    keyTakeaways: [
      "In a randomized, proctored undergraduate experiment, AI access was associated with a reported 0.27-standard-deviation immediate knowledge-test gain that persisted one week later.",
      "Students who used AI for conceptual explanations showed stronger delayed gains than students who used it mainly to automate drafting.",
      "As an arXiv working paper in one setting, the evidence needs replication; it supports designing and testing explanation-first workflows rather than treating access as an intervention.",
    ],
    whyItMatters: "For AIEDHK, the paper gives a concrete, testable distinction between AI that helps learners explain and verify ideas and AI that merely produces a finished-looking draft; that distinction can guide assessment and pilot design.",
    sourceUrl: "https://arxiv.org/abs/2607.08849",
    sourceUrls: [
      { label: "arXiv working paper: Experimental Evidence on the Learning Impact of Generative AI", url: "https://arxiv.org/abs/2607.08849" },
    ],
    createdAt: "2026-08-07",
  },
  ...researchNewsBackfill20260731To0806,
  {
    id: "aied-049",
    slug: "news-openai-ai-skills-jam-k12-educators",
    title: "OpenAI product news: AI Skills Jam brings hands-on AI practice to K-12 educators",
    authors: ["OpenAI"],
    venue: "AI Product and Learning Report",
    year: 2026,
    type: "policy-ethics",
    tags: ["product news", "teacher professional learning", "AI Skills Jam"],
    image: "/images/research/covers/aied-049-openai-ai-skills-jam-k12-educators-2026.png",
    imageAlt:
      "Eight diverse adult educators work in three small groups with generic text-free laptops while a mentor guides a practical workshop discussion",
    summaryImage: "/images/research/summary/aied-049-openai-ai-skills-jam-k12-educators-summary.png",
    summaryImageAlt:
      "Three diverse educators review a lesson draft against geometric curriculum, privacy, accessibility, and revision evidence beside a text-free continuing-learning path",
    summaryAudio: "/audio/research/aied-049-openai-ai-skills-jam-k12-educators-summary.m4a",
    summaryAudioTitle: "Listen to the 500-word product news report",
    shortSummary:
      "Product news: OpenAI Academy and the Walton Family Foundation announced hands-on AI Skills Jam workshops for more than 1,600 US K-12 educators and leaders, linking practical experimentation with continuing resources while leaving learning impact to be independently evaluated.",
    fullSummary: `This product-news report examines OpenAI's AI Skills Jam for K-12 Educators, announced with the Walton Family Foundation on July 8, 2026. OpenAI says the summer initiative will bring together more than 1,600 teachers, administrators, and district leaders for in-person workshops across several United States cities. The stated aim is to move participants from curiosity toward practical use while advancing AI literacy and responsible adoption. For education systems, the notable feature is the emphasis on supported practice rather than access to a tool alone.

The announced programme includes events with school districts and education partners in Georgia, Virginia, Florida, Illinois, California, Arizona, Utah, and Nevada. Participants are expected to work alongside OpenAI mentors on everyday activities such as lesson planning, parent and staff communication, and administrative work. The format gives educators time to try workflows, ask questions, surface concerns, and learn with colleagues. That makes the initiative a professional-learning intervention as well as a product-ecosystem announcement.

OpenAI also connects participants to OpenAI Academy, its free online learning platform, so activity can continue beyond a one-day workshop. This follow-through matters because isolated demonstrations rarely establish durable practice. A stronger programme would help teachers revisit examples, adapt them to local curricula, compare results, and seek support after classroom use. It should also give school leaders a way to distinguish an individual productivity experiment from an institutionally approved workflow involving student or staff information.

The announcement cites Walton Family Foundation and Gallup research in which teachers who use AI at least weekly estimated saving an average of 5.9 hours per week. OpenAI reports that teachers redirect time toward feedback, individualized planning, family communication, or personal wellbeing. These figures describe teacher estimates and reported uses; they are not a causal evaluation of the Skills Jam, and they do not establish that every teacher, task, or school will realize the same saving. Independent studies should measure time, output quality, workload distribution, and effects on students before and after participation.

Hands-on learning can still reproduce weak practice if speed becomes the only success criterion. Workshop activities should require educators to check factual accuracy, curriculum alignment, accessibility, bias, privacy, and whether a generated resource genuinely reduces work after review. They should also address when AI should not be used, how to document consequential decisions, and how teachers can retain authorship and professional responsibility. Examples need to serve educators with different subjects, languages, confidence levels, and access conditions rather than only early adopters.

For Hong Kong schools, the US locations and partnerships are not a ready-made deployment plan. The transferable idea is to organize professional learning around authentic teacher tasks, coached experimentation, peer critique, and continued support. A local version would need Hong Kong curricula, multilingual workflows, school data-protection rules, approved accounts, and evaluation tied to teaching quality rather than usage volume. District or school leaders could begin with low-risk materials, record the time required for checking and revision, and collect evidence of what changes in practice.

The AI Skills Jam is therefore useful product and programme news, not evidence of improved learning outcomes. Its promise lies in treating educator agency and practical competence as prerequisites for adoption. Whether that promise is realized will depend on the quality of the workshops, the safeguards around real school work, the reach beyond one-off events, and transparent evaluation of who benefits and how.`,
    keyTakeaways: [
      "Product news: the AI Skills Jam is planned as hands-on professional learning for more than 1,600 US K-12 educators and system leaders, supported by OpenAI mentors.",
      "OpenAI Academy provides a continuation pathway, but a workshop and vendor-reported time-saving estimate are not independent evidence of better teaching or student learning.",
      "Schools should evaluate accuracy, curriculum fit, privacy, accessibility, review time, workload and learner outcomes while adapting the model to local languages and policies.",
    ],
    whyItMatters:
      "For AIEDHK, the announcement offers a concrete model for task-based teacher AI development while underscoring that sustained support, local governance and independent evaluation must accompany product access.",
    sourceUrl: "https://openai.com/index/k-12-educators-practical-skills/",
    sourceUrls: [
      {
        label: "OpenAI announcement: Helping K-12 educators build practical AI skills",
        url: "https://openai.com/index/k-12-educators-practical-skills/",
      },
    ],
    createdAt: "2026-07-30",
  },
  {
    id: "aied-048",
    slug: "unscaffolded-genai-preservice-teacher-instructional-design",
    title: "Unscaffolded GenAI use in teacher education showed no instructional-design advantage",
    authors: ["Jun Zhang", "Yuting Peng", "Xinyue Deng", "Qin Zeng", "Kai Wang"],
    venue: "Behavioral Sciences",
    year: 2026,
    type: "journal",
    tags: ["pre-service teachers", "unscaffolded GenAI", "instructional design"],
    image: "/images/research/covers/aied-048-unscaffolded-genai-teacher-design-2026.png",
    imageAlt:
      "A pre-service chemistry teacher and instructor review a text-free AI-assisted lesson design while a separate intact class works with paper models behind glass",
    summaryImage: "/images/research/summary/aied-048-unscaffolded-genai-teacher-design-summary.png",
    summaryImageAlt:
      "Two researchers compare two chemistry course portfolios, paired geometric response boards, and four neutral outcome trays on an evaluation table",
    summaryAudio: "/audio/research/aied-048-unscaffolded-genai-teacher-design-summary.m4a",
    summaryAudioTitle: "Listen to the 500-word paper summary",
    shortSummary:
      "A 2026 quasi-experiment with 52 pre-service chemistry teachers found no adjusted advantage from permitted but unscaffolded GenAI use in AI readiness, self-regulated learning, or critical thinking, while the no-GenAI group achieved stronger instructional-design performance.",
    fullSummary: `Zhang and colleagues examine a question that is often hidden inside claims about generative AI in teacher education: what happens when learners are allowed to use GenAI but receive no guidance for using it well? Their 2026 open-access quasi-experimental study followed 52 pre-service chemistry teachers during an eleven-week instructional design course at a university in Chongqing, China. It compared permitted but unscaffolded GenAI access with a condition in which GenAI use was not permitted.

The researchers used two intact sophomore classes rather than randomly assigning individual students. One class formed the experimental group and the other the control group, with 26 participants in each. Both groups had the same instructor, materials, learning time, and instructional design tasks. The experimental group could use GenAI tools but received no GenAI-specific training, prompt templates, or instructional guidance. The study therefore represents a realistic access-policy comparison rather than a carefully designed AI-supported intervention.

Before and after the course, the researchers measured AI readiness, self-regulated learning, critical thinking, and instructional design performance. The first three constructs were assessed with scales, while instructional designs were scored with a rubric. Paired-sample tests examined change within each group, and analysis of covariance compared post-test results while controlling for pre-test scores. This combination separates improvement over time from the stronger question of whether the two conditions differed after accounting for their starting points.

Both groups improved significantly in AI readiness and instructional design performance. Neither group showed a significant pre-post improvement in self-regulated learning or critical thinking. After adjustment, the groups did not differ significantly in AI readiness, self-regulated learning, or critical thinking. The clearest between-group result went against a simple access-equals-benefit story: adjusted instructional-design performance was 81.87 in the GenAI-permitted group and 86.54 in the control group. The reported ANCOVA result was F = 8.348, p = .006, with eta-squared of .146, which the authors interpret as a large effect.

This finding does not show that GenAI inherently harms teacher preparation. It shows that, in this course and comparison, permission without structured support did not produce the hoped-for advantage and was associated with weaker design performance. Learners may have accepted plausible outputs without sufficiently evaluating pedagogical fit, offloaded parts of the design process, or lacked criteria for integrating AI suggestions. The study did not capture detailed interaction logs, so these explanations remain plausible mechanisms rather than directly observed causes.

The boundaries are important. The sample was small, came from one university and one course, and used intact classes. Some outcomes relied on self-report. The residuals for the self-regulated-learning ANCOVA did not satisfy the reported normality test, so that null comparison deserves additional caution. The study compared unscaffolded access with no access; it did not test a well-scaffolded GenAI condition against both alternatives. The results therefore should not be generalized to every discipline, teacher programme, or guided AI design.

For Hong Kong teacher education, the practical implication is to evaluate instructional design quality, not merely confidence or usage. A course can provide task-specific prompting guidance, worked examples, source checks, peer critique, and explicit criteria for curriculum alignment while preserving independent reasoning. Researchers should collect process evidence and include an independently completed transfer task. The paper's central contribution is a disciplined warning: giving future teachers access to GenAI is not the same as designing support that helps them learn with it.`,
    keyTakeaways: [
      "The quasi-experiment followed 52 pre-service chemistry teachers in two intact classes during an eleven-week instructional design course.",
      "After controlling for pre-test scores, unscaffolded GenAI access showed no advantage in AI readiness, self-regulated learning or critical thinking, and the control group scored higher in instructional design.",
      "The design cannot establish a universal causal effect of GenAI; it supports testing explicit scaffolds, process evidence and independent transfer rather than assuming access is sufficient.",
    ],
    whyItMatters:
      "For AIEDHK, the study provides direct evidence that unscaffolded access alone was insufficient in this course and supports testing explicit guidance and outcome evaluation when the goal is better lesson design rather than simply more frequent tool use.",
    sourceUrl: "https://doi.org/10.3390/bs16071114",
    sourceUrls: [
      {
        label: "Open-access article and DOI",
        url: "https://doi.org/10.3390/bs16071114",
      },
      {
        label: "Behavioral Sciences article page",
        url: "https://www.mdpi.com/2076-328X/16/7/1114",
      },
    ],
    createdAt: "2026-07-30",
  },
  {
    id: "aied-047",
    slug: "news-anthropic-mcp-2026-07-28-institutional-connectors",
    title: "Anthropic product news: MCP 2026-07-28 brings stateless, governed connectors to Claude",
    authors: ["Anthropic", "Model Context Protocol"],
    venue: "AI Product and Learning Report",
    year: 2026,
    type: "policy-ethics",
    tags: ["product news", "MCP 2026-07-28", "institutional AI governance"],
    image: "/images/research/covers/aied-047-mcp-governed-institutional-connectors-2026.png",
    imageAlt:
      "A Black IT lead, East Asian educator, and White governance officer inspect three geometric system modules linked through permission gates and a human approval control",
    summaryImage: "/images/research/summary/aied-047-mcp-governed-institutional-connectors-summary.png",
    summaryImageAlt:
      "An administrator audits a geometric read-only path through scoped authorization, a locked identity token, and human approval while an amber write gate stays closed",
    summaryAudio: "/audio/research/aied-047-mcp-governed-institutional-connectors-summary.m4a",
    summaryAudioTitle: "Listen to the 500-word product news report",
    shortSummary:
      "Product news: Anthropic says the July 28, 2026 Model Context Protocol specification introduces a stateless core, versioned Apps and Tasks extensions, and stronger OAuth-based authorization; schools still need least-privilege access, human approval and auditable data governance.",
    fullSummary: `This product-news report examines Anthropic's announcement of the Model Context Protocol specification dated July 28, 2026. MCP is an open protocol for connecting AI applications to external tools and data sources. Anthropic describes this as the fifth major specification release and says support will roll out across Claude. For education institutions, the practical question is not whether a connector makes an assistant more capable, but whether the connection can be governed safely and inspected when it touches student, staff or research data.

The headline architectural change is a stateless core. Earlier integrations could require a server to retain protocol state for each client session. Under the new design, a server can handle each request without maintaining that conversational state. This may simplify deployment, scaling and recovery for institutional connector services. It does not make the connected data stateless, anonymous or risk-free. The learning platform, identity provider, model service and audit system may still retain records under their own policies.

The release also moves richer capabilities into standardized, versioned extensions. MCP Apps can return interactive interfaces inside a host application, while Tasks can support work that continues asynchronously. Versioning can help administrators know which capabilities a connector expects, and extensions can evolve without forcing every implementation into the protocol's core. In an educational setting, however, an embedded interface or background task can still trigger consequential actions. A user should be able to see what will happen, review the relevant inputs and outputs, and approve or cancel an action before records, grades, messages or files are changed.

Anthropic says the specification hardens authorization around OAuth 2.0 and OpenID Connect. That direction is useful because institutions already rely on identity, consent and access-control systems. A compliant sign-in flow is only a starting point. Schools and universities should use narrowly scoped permissions, separate read from write access, restrict connectors by role and course context, revoke access promptly, and record which human or service identity initiated each action. Tokens should not become a shortcut around existing retention, safeguarding or procurement controls.

The announcement reports more than 400 million monthly software-development-kit downloads and says Claude's connector directory lists more than 950 MCP servers. These are vendor-reported adoption indicators, not independent evidence of security, reliability or educational value. A large ecosystem increases choice but also expands the review surface. Each connector needs an owner, a current data-flow map, a support path, version monitoring and a tested removal procedure.

For Hong Kong institutions, a sensible pilot begins with low-risk, read-only material such as a curated public resource collection. Administrators can document the data classification, permitted users, authorization scopes, logging location and incident response before adding private learning records. They should test prompt injection from connected content, mistaken tool selection, over-broad retrieval, stale permissions and failures during long-running tasks. Any move to write into a learning management, assessment or student-information system should require explicit human confirmation and an audit trail that a reviewer can understand.

This announcement is product and infrastructure news, not evidence that MCP improves learning outcomes. Its educational significance lies in the possibility of replacing one-off integrations with a clearer, interoperable contract. The benefit will depend on whether institutions pair that contract with least privilege, transparent approvals, meaningful logs and ongoing connector review. Stateless infrastructure may reduce server complexity; it does not remove institutional responsibility for the state and consequences of student data.`,
    keyTakeaways: [
      "Product news: MCP 2026-07-28 introduces a stateless core and versioned extensions for interactive Apps and asynchronous Tasks.",
      "OAuth 2.0 and OpenID Connect strengthen the authorization framework, but institutions still need narrow scopes, role controls, revocation, transparent approvals and readable audit trails.",
      "Vendor-reported ecosystem growth and easier integration do not demonstrate security or learning impact; institutions should begin with low-risk, read-only pilots and test connector failure modes.",
    ],
    whyItMatters:
      "For AIEDHK, the new MCP specification offers a more structured foundation for connecting AI assistants to institutional systems, while making governance, least-privilege access and human approval—not connector count—the decisive educational safeguards.",
    sourceUrl: "https://claude.com/blog/bringing-mcp-2026-07-28-to-claude",
    sourceUrls: [
      {
        label: "Anthropic announcement for the MCP 2026-07-28 specification",
        url: "https://claude.com/blog/bringing-mcp-2026-07-28-to-claude",
      },
    ],
    createdAt: "2026-07-29",
  },
  {
    id: "aied-046",
    slug: "chatgpt-student-learning-outcomes-meta-analysis-35-experiments",
    title: "ChatGPT's impact on student learning outcomes: a meta-analysis of 35 experimental studies",
    authors: ["Xinning Wu", "Pei Zhu", "Jinliang Zhang", "Mengwei Yin", "Yingxi Wang"],
    venue: "Humanities and Social Sciences Communications",
    year: 2026,
    type: "review",
    tags: ["ChatGPT", "meta-analysis", "learning outcomes"],
    image: "/images/research/covers/aied-046-chatgpt-learning-outcomes-meta-analysis-2026.png",
    imageAlt:
      "Four diverse researchers compare six separate geometric evidence trays beneath six cyan arrows pointing in different directions",
    summaryImage: "/images/research/summary/aied-046-chatgpt-learning-outcomes-meta-analysis-summary.png",
    summaryImageAlt:
      "Two researchers inspect three uneven branches of cyan study tiles on a glass evidence map while an independent-assessment folder rests in front",
    summaryAudio: "/audio/research/aied-046-chatgpt-learning-outcomes-meta-analysis-summary.m4a",
    summaryAudioTitle: "Listen to the 500-word paper summary",
    shortSummary:
      "A 2026 meta-analysis of 35 experimental studies and 4,193 participants reported a moderate average positive effect of ChatGPT on learning outcomes, but very high heterogeneity means the pooled result should guide conditional design questions rather than a universal effectiveness claim.",
    fullSummary: `Wu and colleagues synthesize experimental evidence on ChatGPT and student learning outcomes. Their 2026 open-access meta-analysis includes 35 studies published from 2022 through 2024, 4,193 participants, and 134 effect sizes. The paper asks not only whether ChatGPT-supported instruction is associated with better outcomes, but also whether subject, duration, education level, instructional mode, and knowledge type help explain why results differ.

The authors searched Chinese and English databases for experimental or quasi-experimental studies that compared a ChatGPT-supported condition with another instructional condition and reported sufficient quantitative data. Twenty-eight included studies were written in English and seven in Chinese. Two researchers independently coded study features, with a reported kappa of 0.851. A seven-item quality checklist covered design, active controls, pre-post measures, instrument reliability, baseline equivalence, and clarity of methods and interventions; the average quality score was 6.11 out of seven.

Using a random-effects model and Hedges' g, the pooled effect on student learning outcomes was 0.670, with a 95 percent confidence interval from 0.495 to 0.844. The authors interpret this as a moderate positive effect. Only three of the 35 studies had negative effect sizes. When outcomes were divided into categories, the pooled estimate was 0.872 for cognitive outcomes and 0.539 for non-cognitive outcomes.

The headline average conceals substantial variation. The overall Q statistic was 409.067 and I-squared was 91.444 percent, indicating that most observed variation reflected real differences among studies rather than sampling error alone. A pooled number under this level of heterogeneity should not be read as the result any classroom can expect. It is better treated as a prompt to examine instructional conditions, tasks, measures, and implementation.

Moderator analyses found significant differences by subject, experimental duration, and instructional mode. Education level and the distinction between declarative and procedural knowledge were not significant moderators in the authors' coding. These results suggest that how ChatGPT is embedded in teaching may matter more than simply providing access. However, moderator categories combine diverse interventions, and observational comparisons between study subgroups do not have the causal strength of random assignment within one experiment.

The authors used a funnel plot, fail-safe analysis, and Begg's test and reported no significant publication bias. That is reassuring but not definitive, especially in a new field with rapidly changing products, many small studies, and heterogeneous outcomes. The search window ended in 2024, so the synthesis describes earlier versions of ChatGPT and early adoption practices rather than the full 2026 product environment.

Outcome classification also deserves caution. The cognitive category combines achievement, problem solving, creativity, critical thinking, and social skills, while the non-cognitive category combines engagement, interest, motivation, and self-efficacy. These constructs are not interchangeable. A strong average for a broad category does not establish durable knowledge, independent performance, or higher-order reasoning in every subject.

For Hong Kong schools and universities, the review supports moving beyond the question, “Does ChatGPT work?” A stronger evaluation specifies the learning goal, comparison practice, teacher role, duration, allowed assistance, and independent post-test. It should record fidelity, examine subgroups, and test whether gains persist when ChatGPT is removed. The meta-analysis is encouraging evidence that well-designed uses can help, but its very high heterogeneity makes context and pedagogy the central finding.`,
    keyTakeaways: [
      "The review synthesized 35 experimental or quasi-experimental studies, 4,193 participants and 134 effect sizes from English- and Chinese-language literature.",
      "The random-effects pooled estimate was Hedges' g = 0.670, with larger pooled effects for cognitive than non-cognitive outcomes.",
      "I-squared exceeded 91 percent, so the average should not be generalized without examining subject, duration, instructional design, measures and independent transfer.",
    ],
    whyItMatters:
      "For AIEDHK, the paper provides a useful quantitative signal that ChatGPT-supported designs can improve outcomes, while making a context-specific evaluation framework essential because effects vary sharply across studies and early product generations.",
    sourceUrl: "https://doi.org/10.1057/s41599-026-07019-z",
    sourceUrls: [
      {
        label: "Open-access journal article and DOI",
        url: "https://doi.org/10.1057/s41599-026-07019-z",
      },
      {
        label: "Nature article page",
        url: "https://www.nature.com/articles/s41599-026-07019-z",
      },
    ],
    createdAt: "2026-07-29",
  },
  {
    id: "aied-045",
    slug: "news-gemini-synthid-media-verification-education",
    title: "Gemini product news: SynthID verification gives schools a media-provenance check, not a truth detector",
    authors: ["Google for Education", "Google DeepMind"],
    venue: "AI Product and Learning Report",
    year: 2026,
    type: "policy-ethics",
    tags: ["product news", "Gemini media verification", "AI literacy"],
    image: "/images/research/covers/aied-045-gemini-media-verification-education-2026.png",
    imageAlt:
      "A Black teacher and East Asian and White secondary students compare image and video frames across a monitor and tablet with restrained cyan provenance markers",
    summaryImage: "/images/research/summary/aied-045-gemini-media-verification-education-summary.png",
    summaryImageAlt:
      "Teacher and student hands compare four media cases with separate cyan provenance, amber context, and gray human-judgment tokens",
    summaryAudio: "/audio/research/aied-045-gemini-media-verification-education-summary.m4a",
    summaryAudioTitle: "Listen to the 500-word product news report",
    shortSummary:
      "Product news: Google Workspace for Education directs learners and educators to upload media to Gemini and ask whether SynthID identifies Google AI generation or editing; the signal can support provenance lessons but cannot establish accuracy, intent or human authorship when absent.",
    fullSummary: `This product-news report examines a concrete media-literacy tool in Google's education ecosystem. Google announced that educators and learners can upload an image or video to the Gemini app and ask whether it was created or edited using Google AI. Gemini checks for SynthID, Google's invisible watermark, and returns context about whether a supported signal is detected. The feature sits alongside new security and administrative controls for Google Workspace for Education.

The product addresses a real classroom problem: visual and audiovisual media can now be generated or edited with little visible evidence of origin. Asking students to judge authenticity from surface appearance alone is increasingly unreliable. A machine-readable provenance signal gives a lesson a better starting point because students can inspect evidence attached to or embedded in the media rather than relying only on intuition.

SynthID is designed as an imperceptible watermark embedded by supported Google generative systems. Google's January education announcement described verification for images and videos in Gemini and said audio and non-Google model support were planned. A broader May update expanded verification across Gemini, Search, Chrome and other Google surfaces and added work on C2PA Content Credentials. These systems are complementary: a watermark can survive some transformations, while signed metadata can carry richer information about origin and editing history.

The limits are as important as the positive result. Detecting SynthID indicates that supported Google AI was involved; it does not prove that the depicted event is false, that the use was deceptive, or that every part of a composite was generated. Conversely, no detected signal does not prove that a human made the media. The file may come from another model, predate watermarking, have a damaged signal, or have undergone transformations that reduce detection.

For assessment, schools should therefore avoid turning one verifier result into a misconduct verdict. A student may legitimately use an approved generative tool, and a misleading image may be made without any generative AI. Provenance is one evidentiary layer. A fair review also examines assignment rules, process records, cited sources, editing history, the student's explanation, and whether the content itself is accurate.

The strongest educational use is a comparison exercise. Learners can inspect a verified Google-generated image, an ordinary photograph with camera metadata, an edited composite, and a file with no supported signal. They can record what the tool actually says, distinguish origin from truth, cross-check claims against primary sources, and explain the residual uncertainty. This teaches a transferable verification habit rather than a single detector shortcut.

Privacy and data handling also matter because verification requires an upload. Institutions should avoid submitting sensitive student media, faces, confidential documents, or safeguarding evidence without an approved process. Teachers need a clear rule for which accounts may use the feature, what the service retains, and what alternative process is available when uploading is inappropriate.

For Hong Kong schools and universities, Gemini verification can become a useful component of digital and AI literacy if it is framed carefully. Build a protocol that separates four questions: Was a supported provenance signal found? What does the signal establish? Is the content factually reliable in context? What human judgment or further evidence is required? The feature makes provenance more inspectable, but it does not automate truth, authorship, or disciplinary decisions.`,
    keyTakeaways: [
      "Product news: Gemini can inspect uploaded images and videos for SynthID signals associated with media created or edited by supported Google AI systems.",
      "A detected watermark is evidence about origin, not proof that content is false or deceptive; a non-detection is not proof of human authorship.",
      "Schools should combine provenance checks with source verification, process evidence, privacy rules and human review, especially before any assessment or disciplinary decision.",
    ],
    whyItMatters:
      "For AIEDHK, the feature offers a teachable, evidence-based media-literacy workflow, provided institutions explicitly separate provenance from truth and never treat a vendor detector as a complete authorship or misconduct judgment.",
    sourceUrl: "https://blog.google/products-and-platforms/products/education/security-ai-features/",
    sourceUrls: [
      {
        label: "Google Workspace for Education media-verification announcement",
        url: "https://blog.google/products-and-platforms/products/education/security-ai-features/",
      },
      {
        label: "Google update on SynthID and Content Credentials verification",
        url: "https://blog.google/innovation-and-ai/products/identifying-ai-generated-media-online/",
      },
    ],
    createdAt: "2026-07-28",
  },
  {
    id: "aied-044",
    slug: "genai-collaborative-project-language-learning-achievement-autonomy",
    title: "GenAI-supported collaborative project-based language learning: effects on EFL undergraduates' achievement and autonomy",
    authors: ["Safaa M. Abdelhalim", "Maram Othman Almaneea"],
    venue: "Asian-Pacific Journal of Second and Foreign Language Education",
    year: 2026,
    type: "journal",
    tags: ["project-based language learning", "EFL achievement", "learner autonomy"],
    image: "/images/research/covers/aied-044-genai-collaborative-efl-projects-2026.png",
    imageAlt:
      "Four adult female students compare text-free geometric project revisions on paper and generic laptops while a female instructor observes",
    summaryImage: "/images/research/summary/aied-044-genai-collaborative-efl-projects-summary.png",
    summaryImageAlt:
      "Three researchers compare two intact-class geometric evidence binders above a cyan timeline of exactly twelve unlabeled stage cards",
    summaryAudio: "/audio/research/aied-044-genai-collaborative-efl-projects-summary.m4a",
    summaryAudioTitle: "Listen to the 500-word paper summary",
    shortSummary:
      "A 12-week quasi-experiment with 53 Saudi female computer-science undergraduates linked GenAI-supported collaborative language projects to larger gains in reading, vocabulary, writing and learner autonomy, with no differential grammar effect and important limits from two intact classes.",
    fullSummary: `Abdelhalim and Almaneea investigate whether generative AI adds educational value when it is embedded in collaborative project-based language learning rather than offered as an individual chatbot. Their 2026 open-access study followed 53 first-year female computer-science students in a required English course at a Saudi university for 12 weeks. The design combined quantitative achievement and autonomy measures with qualitative reflections from the experimental group.

Two intact classes were selected by convenience. One class of 28 students completed sustained collaborative projects supported by generative AI; the other class of 25 received the same syllabus and contact time through conventional individual and pair activities with instructor feedback. Because students were not individually randomized and the experimental condition changed both pedagogy and technology, the study estimates the effect of the combined project-based, collaborative, GenAI-supported design rather than the isolated effect of AI.

English achievement was measured with parallel pre- and post-tests covering reading, vocabulary, grammar, and writing. The researchers reported acceptable reliability and used calibrated independent raters for writing. Learner autonomy was measured through a 16-item questionnaire covering awareness, motivation, intentionality, self-regulation, and critical ability. Its internal consistency was high, although construct validation was exploratory because the sample was small.

Linear mixed-effects models found significant time-by-group interactions for reading, vocabulary, writing, and total achievement. The total-score interaction estimate was 6.387, with p below .001. Grammar improved in both conditions, but the interaction was not significant, suggesting general course progression rather than a distinctive intervention effect. The experimental class's post-test gains were more consistent, while the control class showed little overall change.

All five autonomy dimensions and the total autonomy score also showed significant time-by-group interactions favoring the experimental condition. The largest reported patterns were in motivation, self-regulation, and critical ability. Student reflections described shared planning, role distribution, peer assistance with prompting, iterative revision, confidence, and greater awareness of learning strategies. They also identified technical problems, uncertainty about tool choice, and concern about over-reliance.

The intervention appears stronger than unsupervised tool access. Students worked in teams, received an instructor-led orientation, negotiated project decisions, and had to evaluate and revise generated material. Those features may explain why autonomy increased instead of being displaced. They also mean a school cannot reproduce the reported outcome by merely enabling a chatbot account.

Several limitations narrow the claim. The sample came from one institution, one course, two intact classes, and one gender group. Baseline scores were broadly comparable but not created by individual random assignment. The control group did not receive an equivalent collaborative project without GenAI, so technology and pedagogy remain confounded. The autonomy instrument was locally developed, and the study did not report a delayed AI-free test that would establish durable transfer.

For Hong Kong language programmes, the practical lesson is to pilot a bounded collaborative project, not generic AI access. Define roles, require a shared prompt and revision log, make learners justify which suggestions they accept, and include teacher checkpoints. Compare the intervention with a similarly collaborative non-AI project, assess individual language performance after the project, and revisit outcomes later without AI. The study offers promising evidence for a carefully scaffolded package while leaving the causal contribution of GenAI itself unresolved.`,
    keyTakeaways: [
      "The 12-week mixed-methods study compared two intact classes totaling 53 first-year female EFL learners, with 28 in a GenAI-supported collaborative project condition.",
      "Reading, vocabulary, writing, total achievement and all measured autonomy dimensions improved more in the experimental class, while the grammar interaction was not significant.",
      "Because project pedagogy, collaboration and GenAI changed together in a small convenience sample, the findings do not isolate the effect of the technology or establish delayed independent transfer.",
    ],
    whyItMatters:
      "For AIEDHK, the study supports testing GenAI inside structured, teacher-guided collaborative projects with visible revision and reflection, while requiring a stronger comparison design and individual AI-free assessments before attributing gains to the tool.",
    sourceUrl: "https://doi.org/10.1186/s40862-026-00430-8",
    sourceUrls: [
      {
        label: "Open-access journal article and DOI",
        url: "https://doi.org/10.1186/s40862-026-00430-8",
      },
      {
        label: "Springer Nature article page",
        url: "https://link.springer.com/article/10.1186/s40862-026-00430-8",
      },
    ],
    createdAt: "2026-07-28",
  },
  {
    id: "aied-043",
    slug: "news-anthropic-role-based-claude-certifications",
    title: "Anthropic product news: Four role-based Claude certifications move AI fluency toward verified assessment",
    authors: ["Anthropic"],
    venue: "AI Product and Learning Report",
    year: 2026,
    type: "policy-ethics",
    tags: ["product news", "Claude certifications", "AI workforce assessment"],
    image: "/images/research/covers/aied-043-claude-role-certifications-2026.png",
    imageAlt:
      "Four diverse adult candidates complete separate workflow, hardware, architecture, and governance tasks as a proctor observes",
    summaryImage: "/images/research/summary/aied-043-claude-role-certifications-summary.png",
    summaryImageAlt:
      "Three reviewers examine four distinct workflow, application, architecture, and governance evidence boards while a credential disc sits aside",
    summaryAudio: "/audio/research/aied-043-claude-role-certifications-summary.m4a",
    summaryAudioTitle: "Listen to the 500-word product news report",
    shortSummary:
      "Product news: Anthropic expanded its partner certification programme to four role-specific Claude credentials delivered through supervised, identity-verified exams, a stronger signal than course attendance but still a vendor-defined measure of applied capability.",
    fullSummary: `This product-news report examines Anthropic's July 23 expansion of the Claude Certification Program. The company introduced three new credentials alongside an existing architecture credential, creating four role-based paths for people who use, build with, or govern Claude in enterprise work. Anthropic presents the programme as a move from training participation toward supervised evidence of job-relevant capability.

The four credentials span different levels of work. Claude Certified Associate: Foundations targets practical everyday use for consultants, project leads, and mixed business or technical roles. Claude Certified Developer: Foundations covers building applications with the Claude API, tool use, and agent development. Claude Certified Architect: Foundations addresses the design and construction of Claude-based agent systems. Claude Certified Architect: Professional is the advanced pathway for integration architecture, governance, and evaluation at enterprise scale.

Anthropic says every certification exam is proctored and identity verified. Pearson Professional Assessments delivers the exams, and successful candidates receive a digital badge through Credly by Pearson. Preparation courses are available in the Anthropic Partner Academy, but the credential is awarded for passing the exam rather than simply completing a course. That distinction is educationally important because participation, confidence, and demonstrated performance are different constructs.

The launch is already operating at substantial scale. Anthropic reported that more than 36,000 consultants across more than 1,300 organizations had received certification since March, while more than 400,000 people had completed Claude training through the free partner platform in 2026. Large consulting firms announced targets ranging from thousands to tens of thousands of certified staff. These are company-reported participation and commitment figures, not independent evidence that certification improves job performance.

Role alignment is a useful design choice. A general AI-literacy badge can hide whether a learner can frame a business task, build a safe tool-using application, design an architecture, or evaluate governance controls. Separate credentials make the intended capability more legible to employers and candidates. The progression from foundation to professional levels also suggests a pathway rather than a one-off introductory workshop.

Important validity questions remain. The official announcement explains the roles, proctoring, identity verification, and delivery partners, but it does not publish full blueprints, item-level psychometrics, pass rates, accessibility audits, predictive-validity studies, or independent outcome evaluations. A supervised vendor exam can reduce impersonation and casual badge collection, yet it may still privilege familiarity with one product ecosystem and may not measure transfer to unfamiliar models or institutional constraints.

There is also a governance tension because certification counts contribute to partner-network standing and customer selection. That creates strong incentives for firms to certify large cohorts. Institutions should therefore distinguish the number of badges from the quality, recency, and observed application of skills. Hiring or procurement should combine a credential with work samples, scenario-based interviews, references, and evidence of responsible deployment.

For Hong Kong universities and professional-learning providers, the programme is a useful benchmark for assessment design rather than a curriculum to copy wholesale. Define roles first, map observable tasks and governance decisions to each role, require practical evidence, verify identity, publish accommodations, and review items as products change. Include model-agnostic competencies such as source checking, risk escalation, privacy, evaluation and transfer. Anthropic's release makes AI capability more assessable, but a credible credential must remain transparent, current and broader than product familiarity.`,
    keyTakeaways: [
      "Product news: Anthropic now presents four Claude credentials covering practical use, development, foundation-level architecture and professional architecture with governance and evaluation.",
      "Exams are delivered through Pearson Professional Assessments with proctoring and identity verification, separating certification from course attendance.",
      "The announcement reports large participation figures but does not itself establish predictive validity, accessibility, cross-model transfer or improved workplace outcomes.",
    ],
    whyItMatters:
      "For AIEDHK, the programme is a useful case of role-specific, supervised AI-skills assessment, while reminding universities and employers to demand transparent blueprints, practical evidence, accessibility and model-agnostic transfer before treating a vendor badge as proof of competence.",
    sourceUrl: "https://claude.com/blog/four-role-based-claude-certifications",
    sourceUrls: [
      {
        label: "Anthropic announcement of four role-based Claude certifications",
        url: "https://claude.com/blog/four-role-based-claude-certifications",
      },
      {
        label: "Anthropic Partner Network overview",
        url: "https://claude.com/partners",
      },
    ],
    createdAt: "2026-07-27",
  },
  {
    id: "aied-042",
    slug: "human-centered-genai-feedback-scientific-argumentation",
    title: "Human-centered GenAI feedback design in higher education: a multisite experiment on direct, reflective, and hybrid approaches to scientific argumentation",
    authors: ["Huseyin Ates"],
    venue: "International Journal of Educational Technology in Higher Education",
    year: 2026,
    type: "journal",
    tags: ["GenAI feedback", "scientific argumentation", "AI-free transfer"],
    image: "/images/research/covers/aied-042-human-centered-genai-feedback-2026.png",
    imageAlt:
      "Three diverse university science students compare three diagram drafts beside a text-free laptop feedback view linked by one cyan revision path",
    summaryImage: "/images/research/summary/aied-042-human-centered-genai-feedback-summary.png",
    summaryImageAlt:
      "Researchers inspect four color-coded evidence lanes while an adult student completes a separate diagram task with laptops closed",
    summaryAudio: "/audio/research/aied-042-human-centered-genai-feedback-summary.m4a",
    summaryAudioTitle: "Listen to the 500-word paper summary",
    shortSummary:
      "A cluster-randomized field experiment with 1,176 first-year science students found that direct GenAI feedback improved immediate arguments, while reflective and hybrid designs produced stronger uptake, self-regulation and delayed AI-free transfer.",
    fullSummary: `Ates tests a question that is more useful than whether generative AI can produce feedback: which feedback design helps students revise now and perform later without AI? The 2026 open-access study used a multisite, cluster-randomized, longitudinal field experiment in introductory biology, chemistry, and physics courses. It compared peer feedback, direct GenAI feedback, reflective GenAI feedback, and a hybrid sequence of self-evaluation, peer feedback, and GenAI critique.

The analytic sample included 1,176 first-year undergraduates in 48 course sections across four universities. Sections, rather than individual students, were assigned to conditions. The four groups were broadly comparable at baseline on demographics, prior knowledge, argumentation, achievement, feedback literacy, and previous GenAI experience. Attrition did not differ significantly by condition, and implementation audits indicated that 95.8 percent of applicable instructional steps were delivered as planned.

Students completed three cycles of drafting and revision around scientific arguments. Quality was scored on claims, relevance and sufficiency of evidence, coherence of reasoning, and treatment of limitations or alternative explanations. The study also measured conceptual learning, feedback uptake, self-regulated learning during revision, and a delayed transfer task completed individually under supervision without the GenAI tool or internet-enabled devices.

Direct GenAI feedback outperformed peer feedback on immediate argument-quality gain. Yet both reflective and hybrid feedback produced stronger immediate gains than direct AI feedback, and the hybrid condition had the highest adjusted mean. The hybrid-versus-reflective difference was not statistically significant. Revision-depth analyses followed the same pattern, suggesting that improvements were not limited to surface editing.

The differences became more educationally consequential beyond the revised product. Hybrid feedback significantly outperformed direct GenAI feedback on conceptual learning. The reflective contrast was positive but did not remain statistically significant after adjustment. On delayed AI-free transfer, both reflective and hybrid conditions significantly outperformed direct GenAI feedback, with no significant difference between them.

Process evidence helps explain the pattern. Reflective and hybrid designs produced higher feedback uptake and self-regulated learning than direct GenAI feedback. Multilevel mediation models found significant indirect pathways through uptake, self-regulation, and their sequence for argument gain and delayed transfer. The results support the interpretation that students learned more when the design required them to judge and work with feedback rather than simply receive a polished critique.

The study is unusually strong for educational GenAI research because it spans institutions, randomizes clusters, checks implementation, uses manually scored disciplinary work, and includes a delayed AI-free outcome. It also preserves important boundaries: submitted work had to remain the student's own, students received guidance on ethical use and data-entry limits, and monitoring was restricted to the study platform.

Limits remain. Cluster assignment leaves only 48 randomized units, the author conducted all major study functions, and the intervention focused on first-year science argumentation. The paper cannot establish that the same sequence will transfer to other disciplines, age groups, commercial tools, or longer periods. Self-regulated learning was partly measured through self-report, even though revision traces provided complementary evidence.

For Hong Kong higher education, the strongest design implication is sequencing. Ask students to assess their draft against criteria before seeing AI critique, incorporate peer evidence, require a rationale for accepted and rejected suggestions, and test later on a new task without AI. The study suggests that feedback becomes learning when students retain evaluative judgment and ownership, not when the system merely produces more comments.`,
    keyTakeaways: [
      "The cluster-randomized study followed 1,176 first-year students in 48 sections across four universities and three science disciplines.",
      "Direct GenAI feedback improved immediate argument quality over peer feedback, but reflective and hybrid designs produced stronger uptake and self-regulated learning.",
      "Reflective and hybrid feedback outperformed direct GenAI feedback on delayed supervised AI-free transfer, making learner judgment and revision process central to the result.",
    ],
    whyItMatters:
      "For AIEDHK, this is strong evidence for designing AI feedback around self-evaluation, peer critique, traceable uptake and later AI-free transfer rather than equating faster automated comments with durable learning.",
    sourceUrl: "https://doi.org/10.1186/s41239-026-00614-9",
    sourceUrls: [
      {
        label: "Open-access journal article and DOI",
        url: "https://doi.org/10.1186/s41239-026-00614-9",
      },
      {
        label: "Springer Nature article page",
        url: "https://link.springer.com/article/10.1186/s41239-026-00614-9",
      },
    ],
    createdAt: "2026-07-27",
  },
  {
    id: "aied-039",
    slug: "news-chatgpt-work-claude-cowork-gemini-cross-device-learning",
    title: "Product news: ChatGPT Work, Claude Cowork and Gemini extend guided work across devices and classrooms",
    authors: ["OpenAI", "Anthropic", "Google for Education"],
    venue: "AI Product and Learning Report",
    year: 2026,
    type: "policy-ethics",
    tags: ["product news", "ChatGPT Work", "Claude Cowork", "Gemini for Education"],
    image: "/images/research/covers/aied-039-cross-device-ai-workspaces-learning-2026.png",
    imageAlt:
      "An East Asian educator points to a reviewable project timeline on a desktop while a Black adult learner holds the same supervised workflow on a phone",
    summaryImage: "/images/research/summary/aied-039-cross-device-ai-workspaces-learning-summary.png",
    summaryImageAlt:
      "High-angle view of a Black adult learner reviewing a phone approval between a desktop workstation and an East Asian educator with a South Asian learner checking printed evidence; a closed folder remains off the cyan route.",
    summaryAudio: "/audio/research/aied-039-cross-device-ai-workspaces-learning-summary.m4a",
    summaryAudioTitle: "Listen to the product news report",
    shortSummary:
      "Product news: ChatGPT Work now carries cloud tasks and Projects across devices, Claude Cowork is moving to web and mobile with background work and approval prompts, and Gemini is connecting adaptive study notebooks to teacher-led Classroom activities.",
    fullSummary: `This product-news report follows a shift that is easy to overlook when attention stays on model benchmarks: AI work is becoming portable, persistent, and connected to the places where people learn. OpenAI's current ChatGPT desktop update lets cloud Work conversations and Project context move across web, mobile, and desktop. Anthropic is extending Claude Cowork from the desktop to web and mobile while delegated work continues in the background and consequential decisions return to the user. Google is linking adaptive study notebooks in Gemini with NotebookLM and teacher-led activities in Google Classroom. Together, these products make continuity across devices and institutional contexts a central design question for AI in education.

OpenAI's July 16 release notes describe a clearer desktop separation between Chat for conversational help and Work for longer, end-to-end tasks. Chat and Work conversations now share a unified recent-items view, existing ChatGPT Projects appear in the desktop app, and users can begin a cloud Work conversation on one surface and continue it on web, mobile, or desktop. Local Work conversations remain on the computer. The distinction is important for schools and universities: a project can preserve approved files, prior instructions, and work history across settings, but local and cloud tasks do not have the same data boundary.

For teaching and academic work, that continuity could support a research project that begins in a seminar, continues during independent study, and returns for review without repeatedly rebuilding context. Faculty and staff could also carry a multi-step analysis or drafting workflow between office and campus devices. Yet convenience can obscure what the system retained, which files shaped the result, and whether a mobile review was substantial. Institutions should label cloud and local work clearly, define which project materials may sync, and require process evidence when the task is assessed.

Anthropic's July 7 Claude Cowork announcement presents a similar transition. Cowork can operate across connected files, calendars, email, messaging, the web, and other tools until a delegated task is complete. The new web and mobile rollout, beginning in beta with Max users and expanding to more plans, allows a person to start work at a desk, monitor or redirect it from a phone, and retrieve the result elsewhere. Background and scheduled tasks can continue when the original device is offline. When the system reaches a decision reserved for the user, it sends the question to the phone; Anthropic says the output remains subject to human review and approval.

This design could help a teacher monitor a long-running resource search or let a project team review a draft between meetings. It also makes oversight more demanding. A notification is not proof that a person understood the preceding steps, and approval on a small screen can encourage superficial checking. The desktop retains the fuller Cowork experience, including local files and browser use, so capability and risk differ by surface. Educational pilots should identify which tools and records are available on each device, preserve an auditable plan and action history, and reserve enough time and screen space for meaningful review.

Google's June education release provides the most explicitly pedagogical version of portable continuity. Study notebooks in the Gemini app begin with a learner's goal or uploaded course materials and a diagnostic quiz. Gemini then creates bite-sized lessons and updates the plan as quiz results and new materials arrive. The notebooks can connect with NotebookLM for source-grounded questions, flashcards, and other study artifacts. Google also announced no-cost ACT and GRE practice tests, with performance broken down by topic to guide subsequent study.

The institutional bridge is Google Classroom. Google says students of all ages will be able to use Gemini in Classroom for study guides, quizzes, and Guided Learning grounded in course materials. Teachers will be able to assign a study notebook from Classroom and receive insights about where an individual learner or class may need support. The release is staged: study notebooks launched first for adult personal accounts, were scheduled to reach school-issued accounts later, and were desktop-only at announcement, with mobile support planned for later in the summer. Those limits matter when institutions evaluate access and equity.

None of these announcements establishes that cross-device persistence improves learning. Continuity may reduce setup friction, but it may also weaken stopping points where learners normally recall, reorganize, and explain what they know. Background agents can complete work while the learner is absent; adaptive notebooks can personalize activity while concealing why the pathway changed. Product evaluation should therefore measure independent understanding, not only completion speed, engagement, or the smoothness of handoff.

For Hong Kong schools and universities, the practical response is to design continuity with boundaries. A pilot should map what context follows the user, distinguish local from cloud storage, restrict connectors, show students when an agent continues without them, and require review on an appropriate device before anything consequential is submitted. Teachers should be able to inspect sources, intermediate actions, diagnostic evidence, and changes to an adaptive plan. Portability can make support more available, but educational value depends on whether learners remain able to pause, question, reconstruct, and take responsibility for the work.`,
    keyTakeaways: [
      "Product news: ChatGPT Work now synchronizes cloud work across web, mobile and desktop and brings Projects into the desktop app, while local conversations remain device-bound.",
      "Claude Cowork is expanding to web and mobile so background and scheduled work can continue across devices, but meaningful human approval still requires visible process evidence and adequate review conditions.",
      "Gemini study notebooks adapt lessons and quizzes to learner evidence and connect to teacher-led Classroom activities, with staged availability that schools should evaluate for access, privacy and learning impact.",
    ],
    whyItMatters:
      "Industry news report: as AI projects, agents and adaptive study pathways persist across devices, AIEDHK should evaluate context boundaries, connector permissions, device equity, review quality and independent learning rather than treating seamless continuity as educational value by default.",
    sourceUrl: "https://help.openai.com/en/articles/6825453-chatgpt-release-notes",
    sourceUrls: [
      {
        label: "OpenAI ChatGPT desktop and Work release notes",
        url: "https://help.openai.com/en/articles/6825453-chatgpt-release-notes",
      },
      {
        label: "Anthropic Claude Cowork web and mobile announcement",
        url: "https://claude.com/blog/cowork-web-mobile",
      },
      {
        label: "Google Gemini study notebooks and Classroom announcement",
        url: "https://blog.google/products-and-platforms/products/education/iste-students-2026/",
      },
      {
        label: "Google teacher-led Gemini and Classroom product details",
        url: "https://blog.google/products-and-platforms/products/education/iste-2026-educator-updates/",
      },
    ],
    createdAt: "2026-07-26",
  },
  {
    id: "aied-038",
    slug: "ai-tools-english-learning-motivation-network-meta-analysis",
    title: "Impact of artificial intelligence tools on learning motivation in English instruction: A network meta-analysis",
    authors: ["Liwei Hsu", "Yu-Chun Wang"],
    venue: "Asian-Pacific Journal of Second and Foreign Language Education",
    year: 2026,
    type: "review",
    tags: ["network meta-analysis", "English learning motivation", "AI-assisted language learning"],
    image: "/images/research/covers/aied-038-ai-tools-english-learning-motivation-2026.png",
    imageAlt:
      "A teacher and diverse university learners discuss a cyan three-branch overlay linking mobile, conversation and writing activities",
    summaryImage: "/images/research/summary/aied-038-ai-tools-english-learning-motivation-summary.png",
    summaryImageAlt:
      "Overhead view of diverse educators and adult learners reviewing study papers around a central evidence folder, with three cyan arrows linking the shared comparison to separate activity stations.",
    summaryAudio: "/audio/research/aied-038-ai-tools-english-learning-motivation-summary.m4a",
    summaryAudioTitle: "Listen to the paper summary",
    shortSummary:
      "A 2026 network meta-analysis of 16 studies and 1,923 learners found medium-to-large motivational effects for AI-supported English instruction, but the ranking of language apps, chatbots and writing assistants rests entirely on indirect comparisons.",
    fullSummary: `Hsu and Wang synthesize a fast-growing but fragmented literature on whether artificial-intelligence tools strengthen motivation in English instruction. Their 2026 open-access network meta-analysis compares generative-AI chatbots, AI writing assistants, and AI language-learning applications with traditional instruction. The paper is timely for AIEDHK because it reports encouraging effects while also showing why product rankings must be interpreted cautiously: every AI category was compared directly with conventional teaching, but none of the included studies directly compared one AI category with another.

The authors searched Web of Science Core Collection, Scopus, ERIC, PsycINFO, and Google Scholar for peer-reviewed English-language studies published from January 2015 through December 2025. The initial search returned 2,156 records. After duplicate removal, title and abstract screening, and full-text eligibility checks, 16 studies met the criteria. Together they included 1,923 K-12 and university learners, with individual samples ranging from 50 to 412 and a median of 85. Fourteen studies were conducted in university settings and two in K-12 education.

The evidence base was geographically concentrated. Nine studies came from China, three from Iran, and one each from the United Arab Emirates, Algeria, Nigeria, and the United States. Eleven studies examined chatbot or conversational systems, two examined AI language-learning applications, and three examined AI writing assistants. Interventions lasted from six weeks to one semester, with a median duration of eight weeks. Fourteen studies used traditional instruction as the comparison condition.

The review process used independent screening by two reviewers, with Cohen's kappa values of 0.87 for titles and abstracts and 0.92 for full-text eligibility. A quarter of extracted data was double-coded, producing an intraclass correlation of 0.94. The authors assessed randomized trials with the Cochrane RoB 2 tool and quasi-experiments with ROBINS-I. Because blinding is difficult in educational technology studies, many studies had moderate risk in performance-related domains.

Using a frequentist random-effects network model, the authors calculated standardized mean differences as Hedges' g. All three AI categories showed statistically significant positive effects on learning motivation compared with traditional instruction. AI language-learning applications produced the largest pooled estimate, g equals 0.907 with a 95 percent confidence interval from 0.752 to 1.063. Generative-AI chatbots followed at g equals 0.824, with a confidence interval from 0.690 to 0.959. AI writing assistants produced g equals 0.692, with a wider interval from 0.417 to 0.967.

The ranking analysis placed language-learning applications first, chatbots second, and writing assistants third. Yet that order is preliminary. The evidence network was star-shaped: all direct comparisons connected an AI intervention to traditional instruction, so every AI-to-AI comparison was inferred through the common control. Confidence intervals for the pairwise comparisons among AI categories overlapped, and none of those differences was statistically significant. The two language-app studies and three writing-assistant studies also provide much thinner evidence than the eleven chatbot studies.

Several robustness checks were reassuring within those boundaries. Overall heterogeneity was moderate, with I-squared of 42.3 percent. Node-splitting tests did not identify significant inconsistency, and Egger's regression did not indicate significant funnel-plot asymmetry. Removing three studies with elevated risk of bias changed each category's effect by less than 0.06. These checks support the overall finding that AI-supported approaches can improve motivation relative to the included comparison conditions, but they do not turn indirect category rankings into head-to-head evidence.

The study also identifies mechanisms worth testing rather than assuming. Language-learning applications may support competence and autonomy through adaptive difficulty, progress markers, and self-paced practice. Chatbots may reduce anxiety by offering a low-stakes conversational partner. Writing assistants can provide task-specific feedback but may create a more transactional experience. The authors organize these possibilities into an AI-Scaffolded English-Medium Instruction framework: foundational language practice, task-specific writing support, and interactive conversational engagement, with teacher involvement across the levels.

Important limits remain. Measures of motivation varied across studies. The median intervention lasted only eight weeks, so the influence of novelty and the possibility of longer-term motivational decline remain uncertain. Most studies were recent, and initial enthusiasm could inflate effects. The geographic concentration, particularly the nine Chinese studies, limits generalization to other educational systems. Motivation is also not the same as language proficiency, knowledge retention, or independent performance after support is removed.

For Hong Kong schools and universities, the useful conclusion is not to select a product category from the ranking table. A stronger pilot would begin with a specific motivational barrier, choose a tool whose interaction design addresses that barrier, compare it with a credible existing practice, and measure both motivation and independent learning over time. Teacher scaffolding, proficiency differences, equitable access, and intentional fading of assistance should be part of the intervention. The paper supports thoughtful AI-assisted English learning, but it also makes the next research need clear: direct, multi-arm comparisons that test which tools help which learners, under which teaching conditions, and whether the gains persist.`,
    keyTakeaways: [
      "The open-access network meta-analysis synthesized 16 studies with 1,923 learners, including 11 chatbot studies, two language-app studies and three writing-assistant studies.",
      "Each AI category outperformed traditional instruction on learning motivation, with pooled Hedges' g estimates of 0.907 for language apps, 0.824 for chatbots and 0.692 for writing assistants.",
      "The category ranking is preliminary because all AI-to-AI comparisons were indirect, the smaller categories had few studies, interventions were short and the evidence was geographically concentrated.",
    ],
    whyItMatters:
      "For AIEDHK, the review supports targeted AI-assisted English-learning pilots while warning against product-category league tables without direct comparisons, durable learning measures, teacher scaffolding and evidence that motivation survives after support is faded.",
    sourceUrl: "https://doi.org/10.1186/s40862-026-00421-9",
    sourceUrls: [
      {
        label: "Open-access journal article and DOI",
        url: "https://doi.org/10.1186/s40862-026-00421-9",
      },
      {
        label: "Springer Nature article page",
        url: "https://link.springer.com/article/10.1186/s40862-026-00421-9",
      },
    ],
    createdAt: "2026-07-26",
  },
  {
    id: "aied-037",
    slug: "news-chatgpt-health-claude-reflect-gemini-education-personal-context",
    title: "News report: ChatGPT Health, Claude Reflect and Gemini Education make personal context consequential",
    authors: ["OpenAI", "Anthropic", "Google for Education"],
    venue: "AI Product and Learning Report",
    year: 2026,
    type: "policy-ethics",
    tags: ["news report", "Health in ChatGPT", "Claude Reflect", "Gemini for Education"],
    image: "/images/research/covers/aied-037-personal-context-reflective-ai-products-2026.png",
    imageAlt:
      "Editorial cover of an adult learner and educator reviewing permissioned health context, AI-use reflection, and learning evidence across three supervised digital workspaces",
    summaryImage: "/images/research/summary/aied-037-personal-context-reflective-ai-products-summary.png",
    summaryImageAlt:
      "A learner and educator inspect what personal context an AI may use, how AI delegation patterns are changing, and whether learning evidence supports personalization.",
    summaryAudio: "/audio/research/aied-037-personal-context-reflective-ai-products-summary.m4a",
    summaryAudioTitle: "Listen to the 500-word news report",
    shortSummary:
      "News report: Health in ChatGPT connects permissioned personal records, Claude Reflect visualizes AI-use patterns and boundaries, and Gemini for Education links guided learning and teacher scaffolding to outcome measurement, making context, consent and independent evidence central product questions.",
    fullSummary: `This product-news report follows a common shift across OpenAI, Anthropic, and Google: AI products are becoming more useful by accumulating personal context, but that same context makes permission, interpretation, and evidence more consequential. OpenAI's new Health in ChatGPT can connect health records and activity data to conversations. Anthropic's Claude Reflect summarizes how a person has been using AI and invites them to reconsider what they delegate. Google's current Gemini for Education work combines guided learning, teacher-facing scaffolding, product training, and impact studies. The products serve different domains, yet each asks users and institutions to decide what context an AI may use, what should remain human work, and how benefit should be measured.

OpenAI launched Health in ChatGPT for logged-in adults in the United States on July 23. Users can choose to connect Apple Health and supported medical records, including records from participating hospital systems, One Medical, or Function Health. With permission, ChatGPT can compare a new result with earlier tests, summarize changes since an appointment, relate sleep or activity patterns to a routine, and help a user prepare questions for a clinician. The context can also be used outside the dedicated Health area when it is relevant to another conversation.

The permissions and limits are as important as the capability. OpenAI says connected medical information and conversations that use it are not used to train foundation models or target advertising. By default, ChatGPT asks before using connected health information, and a user can approve one request, allow ongoing access, disconnect a source, or use Temporary Chat. OpenAI also states that the product can make mistakes and does not replace qualified medical judgment. For health-professions education and public health literacy, this suggests a useful teaching pattern: learners can practice translating records into questions and explanations, but must verify the original source, distinguish education from diagnosis, and understand when escalation to a professional is required.

Anthropic's July 9 Claude Reflect beta addresses context from another direction. Instead of using personal information to answer a new question, Reflect summarizes a user's Claude activity over one, three, six, or twelve months. It surfaces recurring topics, usage patterns, and types of tasks, then prompts the user to consider whether that activity matches their goals. The dashboard can ask what the person still wants to do themselves even if Claude could do it faster, and it includes optional quiet hours and break reminders.

Reflect organizes suggestions through Anthropic's four-part AI Fluency Framework: delegation, description, discernment, and diligence. In educational terms, these categories move AI literacy beyond prompt technique. A learner should decide whether to delegate, describe a goal precisely, judge the output, and remain accountable for the result. The beta is available to Free, Pro, and Max users who have memory enabled. Anthropic says it excludes incognito chats and underlying files from connected tools, leaves conversations involving health integrations out of the insights, and keeps the reflection information within the feature. Those boundaries also show why an institution should not infer learning or wellbeing from a usage dashboard without informed consent and a clear assessment purpose.

Google's May education update provides the most direct learning-outcomes comparison. Google describes Gemini for Education as supporting Guided Learning for students, content creation and scaffolding for educators, and product onboarding and AI-fluency training for institutions. It reported an eight-week preregistered randomized trial across 48 classrooms and nearly 1,800 Grade 7 and 8 mathematics learners in Sierra Leone. Google says Guided Learning increased scores on external assessments by 0.26 standard deviations, with larger gains among learners who reached the intended usage threshold. It also reported a separate Italian implementation involving 700 educators, 9,000 students, and more than 560 teaching activities, where teachers used Gemini for Education to personalize materials and reported substantial administrative time savings.

These Google findings describe an important product purpose—guided study and teacher-led personalization—but they should not be treated as universal proof. The Sierra Leone technical report provides a stronger causal design than a product testimonial, while the Italian implementation relies on different measures and reported practice. Both need careful reading, independent replication, subgroup analysis, and long-term tests. They also contrast with other higher-education experiments in which well-grounded chatbots produced no measurable learning gain. Product effectiveness depends on pedagogy, dosage, comparison condition, learner population, outcome measure, and what users do outside the tool.

For Hong Kong schools and universities, the combined signal is to govern context as part of pedagogy. A pilot should show students what information is connected, request the minimum necessary permissions, preserve a route to inspect and correct the source, and define which decisions remain with a teacher, clinician, or learner. Reflection dashboards can support metacognition only when they invite judgment rather than surveillance. Personalized learning claims should be tied to preregistered measures, independent assessments, retention, equity, and transparent limits. More context can make an AI response feel personally relevant; the educational task is to ensure that relevance remains consented, interpretable, and supported by evidence.`,
    keyTakeaways: [
      "News: Health in ChatGPT can use permissioned health records and activity data across conversations, while preserving user controls and explicitly positioning the product as support rather than a replacement for professional care.",
      "Claude Reflect turns AI-use history into a user-controlled reflection dashboard built around delegation, description, discernment, diligence, quiet hours, and decisions about what should remain human work.",
      "Gemini for Education connects Guided Learning, teacher scaffolding, training, and impact measurement, but vendor-reported results still require design-specific interpretation and independent evidence.",
    ],
    whyItMatters:
      "Industry news report: as AI products use more personal and longitudinal context, AIEDHK should evaluate consent, source visibility, professional escalation, metacognitive agency, and learning evidence together rather than treating personalization as benefit by default.",
    sourceUrl: "https://openai.com/index/health-in-chatgpt/",
    sourceUrls: [
      {
        label: "OpenAI Health in ChatGPT launch",
        url: "https://openai.com/index/health-in-chatgpt/",
      },
      {
        label: "Anthropic Claude Reflect announcement",
        url: "https://www.anthropic.com/news/reflect-with-claude",
      },
      {
        label: "Google Gemini Education impact and training report",
        url: "https://blog.google/products-and-platforms/products/education/measuring-the-impact-of-ai-on-teaching-and-learning/",
      },
    ],
    createdAt: "2026-07-25",
  },
  {
    id: "aied-036",
    slug: "rag-chatbots-higher-education-expectations-evidence-rct",
    title: "AI chatbots in higher education: Comparing expectations to evidence",
    authors: ["Andrew Thoeni", "Luke K. Fryer"],
    venue: "Computers in Human Behavior Reports",
    year: 2026,
    type: "journal",
    tags: ["RAG chatbot", "randomized field experiment", "higher education"],
    image: "/images/research/covers/aied-036-rag-chatbot-null-effects-2026.png",
    imageAlt:
      "Editorial cover of undergraduate learners and a lecturer examining a course-grounded RAG chatbot alongside flat learning and motivation outcome traces",
    summaryImage: "/images/research/summary/aied-036-rag-chatbot-null-effects-summary.png",
    summaryImageAlt:
      "A semester-long comparison links a course-grounded chatbot and conventional study support to measures of interest, self-efficacy, engagement, and test performance.",
    summaryAudio: "/audio/research/aied-036-rag-chatbot-null-effects-summary.m4a",
    summaryAudioTitle: "Listen to the 500-word paper summary",
    shortSummary:
      "A semester-long randomized field experiment with 454 undergraduates found that access to a course-grounded RAG chatbot did not significantly improve interest, self-efficacy, engagement, or test performance, despite students reporting that they liked the tool.",
    fullSummary: `Thoeni and Fryer test a claim that universities increasingly encounter in product demonstrations: if a generative-AI chatbot is grounded in trusted course content, available whenever students need it, and capable of answering questions or generating practice, will it improve learning? Their 2026 open-access article in Computers in Human Behavior Reports reports a semester-long randomized field experiment rather than a satisfaction survey. The result is important precisely because it is negative: the retrieval-augmented generation, or RAG, chatbot did not produce a statistically significant improvement in any of the measured learning-related outcomes.

The experiment took place in three sections of an introductory Principles of Marketing course at a state university in the southeastern United States. One section was asynchronous online, one was a small face-to-face class, and one was a large face-to-face class. After excluding students who dropped or were repeating the course, the study included 454 undergraduates: 231 in the control group and 223 in the treatment group. Students were randomly assigned within each class section after the add/drop period, helping balance the conditions across delivery mode and class size.

The design covered a 16-week semester, with the chatbot intervention operating for 12 calendar weeks. Before treatment, all students completed the same course work and first test. The control group then continued receiving participation credit for study sessions using custom Quizlet flash cards. The treatment group received equivalent credit for at least one chatbot session per chapter, while retaining access to Quizlet without additional credit. Students in both groups could use their assigned support as often as they wished. This made the comparison closer to adding a course chatbot to realistic study options than to replacing instruction.

The chatbot was more carefully constructed than a general-purpose chat window. It ran in a secure university Microsoft Azure environment using Copilot with GPT-4o. The RAG content included instructor-provided concepts, glossaries, learning objectives, and lecture transcripts organized by chapter, but not test questions or textbook content. System instructions gave the tutor goals, a conversational role, and functions for discussion, explanation, multilingual interaction, and short quizzes. The researchers tested its consistency and accuracy and reported that it answered 199 of 200 course test questions correctly, even though those questions were not included in its knowledge base.

The outcomes came from several sources. Students completed pre- and post-treatment measures of individual interest and self-efficacy. Engagement included emotional, participation, performance, and skill scales, weekly self-reports, electronic-book usage, and chatbot session counts. Academic achievement was represented by standardized scores from a common first test before treatment and a common fourth test at the end of the term. The analyses used difference-in-differences models and controlled for gender, age, race, weekly job hours, and whether the course was face-to-face or asynchronous online.

Across interest, self-efficacy, engagement, and test scores, the critical treatment-by-time interactions were not statistically significant. Self-efficacy rose slightly over the semester for students as a whole, and several engagement measures fell, but neither pattern was attributable to chatbot access. For achievement, the treatment-by-time interaction was also non-significant. In other words, the study did not find that adding the course-grounded chatbot changed the measured trajectory relative to the control condition.

Students nevertheless viewed the tool positively. Treatment students reported high enjoyment, perceived help with course material, and interest in having a similar chatbot available in other courses. Their own ratings were more cautious about whether the chatbot improved grades or interest in marketing. This gap is one of the paper's most useful findings: liking an AI tutor, finding it convenient, or wanting continued access does not establish that it improves learning. Adoption and educational effectiveness must be evaluated separately.

The null result also has boundaries. The study involved one introductory subject, one instructor, and three sections at one university. The control group had a legitimate study aid, which sets a more demanding comparison than no support. The chatbot did not remember prior sessions, limiting personalization and social continuity. The researchers could not fully capture how students changed their broader study habits, and the final test covered different course material from the baseline test even though scores were standardized. More advanced learners, other subjects, alternative tutoring strategies, or stronger integration with classroom activity could produce different results.

For AIEDHK, the practical lesson is to evaluate a designed intervention before scaling a platform contract. A course-grounded chatbot may be accurate and popular yet still add no measurable benefit to existing study support. Pilots should define the expected mechanism, compare against a credible alternative, measure independent achievement and engagement over time, inspect actual usage and substitution effects, and test whether memory or personalization helps without creating unacceptable privacy costs. The paper does not show that RAG tutors can never work. It shows that grounding and availability alone are insufficient evidence of learning value.`,
    keyTakeaways: [
      "The 16-week randomized field experiment included 454 undergraduates across asynchronous and face-to-face marketing sections, comparing added RAG-chatbot access with established Quizlet study support.",
      "The course-grounded GPT-4o chatbot was accurate on 199 of 200 test questions, yet produced no statistically significant improvement in interest, self-efficacy, engagement, or standardized test performance.",
      "Students liked the chatbot and wanted similar access elsewhere, demonstrating why satisfaction, adoption, and learning impact must be measured as separate outcomes.",
    ],
    whyItMatters:
      "For AIEDHK, this field experiment warns institutions not to equate an accurate, popular, course-grounded chatbot with educational value; procurement and pilots need credible comparisons, independent outcomes, usage evidence, and tests of durable learning.",
    sourceUrl: "https://doi.org/10.1016/j.chbr.2026.101061",
    sourceUrls: [
      {
        label: "Open-access journal article and DOI",
        url: "https://doi.org/10.1016/j.chbr.2026.101061",
      },
      {
        label: "Publisher article page",
        url: "https://www.sciencedirect.com/science/article/pii/S2451958826001351",
      },
      {
        label: "Open full manuscript record",
        url: "https://osf.io/preprints/osf/24tg7_v1",
      },
    ],
    createdAt: "2026-07-25",
  },
  {
    id: "aied-035",
    slug: "news-chatgpt-powerpoint-claude-microsoft-365-gemini-classroom",
    title: "News report: ChatGPT, Claude and Gemini bring AI into presentations, files and classroom context",
    authors: ["OpenAI", "Anthropic", "Google for Education", "FII Institute"],
    venue: "AI Product and Industry Report",
    year: 2026,
    type: "policy-ethics",
    tags: ["news report", "ChatGPT for PowerPoint", "Claude for Microsoft 365", "Gemini for Education"],
    image: "/images/research/covers/aied-035-workspace-native-learning-tools-2026.png",
    imageAlt:
      "Editorial cover of educators reviewing an AI-assisted presentation, a revised document, and a curriculum activity inside a university learning-design studio",
    summaryImage: "/images/research/summary/aied-035-workspace-native-learning-tools-summary.png",
    summaryImageAlt:
      "An educator checks source notes and authorship while a teaching team revises slides, documents, and a classroom activity across connected workspaces.",
    summaryAudio: "/audio/research/aied-035-workspace-native-learning-tools-summary.m4a",
    summaryAudioTitle: "Listen to the 500-word news report",
    shortSummary:
      "News report: ChatGPT now works natively in PowerPoint, Claude spans Microsoft 365 files, and Gemini connects teacher-led learning activities to Classroom context, moving AI assistance closer to the artifacts educators and learners must still verify.",
    fullSummary: `This product-news report tracks a practical change in educational AI: the assistant is moving from a separate chat window into the presentation, document, spreadsheet, inbox, and course environment where work is produced. OpenAI's ChatGPT for PowerPoint, Anthropic's Claude for Microsoft 365, and Google's new Gemini and Classroom connections all reduce the friction of moving source material into an AI system and bringing the result back. That convenience can support preparation and revision, but it also makes authorship, source checking, privacy, and evidence of learning harder to see unless educators design them into the workflow.

OpenAI's current ChatGPT for PowerPoint guidance describes a PowerPoint-native sidebar that preserves editable slide structure. It can draft a presentation from notes, documents, spreadsheets, or other source material; add or revise slides in an existing deck; answer questions about the presentation's story and gaps; and adapt the result for a particular audience. The experience is available through the Microsoft Marketplace for accounts with access. Because the output remains editable, an educator or learner can inspect and change individual elements instead of accepting a flattened image or exported file.

For education, that editability is useful but not sufficient. A generated deck can look coherent while misrepresenting a source, inventing a link between ideas, weakening disciplinary language, or hiding what the learner actually understands. A stronger use would require a source map, an explanation of the intended audience, a record of major revisions, accessibility checks, and a short oral defence of the final structure. Teachers can also compare the generated sequence with their learning objectives and ask whether visuals clarify a concept or merely decorate it.

Anthropic's Claude for Microsoft 365 extends the workspace-native pattern across Excel, PowerPoint, Word, and Outlook. Anthropic says context can carry between open files and applications: Claude can inspect a document, update a spreadsheet model, build slides in an existing template, revise Word content with tracked changes, and prepare an Outlook draft that still waits for the user to send. The Excel, PowerPoint, and Word experiences are generally available on paid Claude plans, while Outlook remains in beta. Organizations can also connect through Microsoft Foundry, Amazon Bedrock, or Google Cloud Vertex AI.

In a university or school office, cross-file context could help a team turn curriculum notes into a briefing, compare programme data, revise a policy, or prepare parent and staff communication. The same continuity raises governance questions. A conversation that carries from inbox to document to deck may combine information with different access rules. Institutions need to define which accounts and files are in scope, minimize personal data, preserve tracked changes, and keep consequential messages behind an explicit human send or approval step. Students should not be asked to place identifiable peer data or confidential assessment material into an assistant simply because it is embedded in familiar software.

Google's June education update provides the most explicitly instructional comparison. It frames Gemini's education purpose around keeping educators in the lead, grounding activities in curriculum, and giving teachers actionable insight into student work. Teacher-led Guided Learning can provide a focused, curriculum-informed study space; study notebooks can create short lessons and adaptive quiz preparation; and NotebookLM can turn approved class materials into flash cards, audio, and other interactive supports. Google also launched a Classroom app in Gemini that can use assignments, grades, and class materials to help an educator examine progress and draft tailored activities. Google states that Workspace for Education data is not used to train its AI models, and notes that the Classroom app is currently available globally in English for Workspace for Education users over 18.

An independent June 2026 industry report from the FII Institute and the Center for Sustainable Development at Columbia University places these products in a broader educational frame. It names ChatGPT, Claude, and Gemini as leading general-purpose systems used by teachers for lesson planning, assessment, and materials, and by students for research, writing, coding, and conceptual understanding. More importantly, the report argues that education must continue cultivating non-negotiable human capacities such as agency, judgment, responsibility, critical thinking, and sustained reflection rather than treating efficiency as the learning goal.

For Hong Kong schools and universities, the combined signal is that AI governance must follow the work into everyday files and course systems. A useful pilot should begin with a bounded task, approved source material, clear data rules, and a rubric that separates artifact quality from learner understanding. It should record what the assistant changed, require people to verify claims and calculations, preserve an independent performance component, and measure whether the workflow saves time without weakening learning or professional judgment. Vendor pages document product capabilities, not independent evidence of educational benefit. The opportunity is a more inspectable drafting and revision process; the risk is making delegation so seamless that no one can later explain who decided what.`,
    keyTakeaways: [
      "News: ChatGPT for PowerPoint can draft, revise, and analyse editable presentations from source material, so assessment should make source mapping, revision history, accessibility, and oral explanation visible.",
      "Claude for Microsoft 365 carries context across Excel, PowerPoint, Word, and Outlook while preserving native edits and human send controls, creating both workflow benefits and cross-file privacy responsibilities.",
      "Gemini for Education connects teacher-led Guided Learning, study notebooks, NotebookLM, and Classroom context to curriculum-based activities, while an industry report stresses that judgment, agency, and critical thinking remain non-delegable.",
    ],
    whyItMatters:
      "Industry news report: AI assistance is becoming native to the files and course contexts where educational work is created, so AIEDHK should evaluate provenance, privacy, revision evidence, independent mastery, and meaningful human approval alongside convenience.",
    sourceUrl: "https://help.openai.com/en/articles/20001242-chatgpt-for-powerpoint",
    sourceUrls: [
      {
        label: "OpenAI ChatGPT for PowerPoint guidance",
        url: "https://help.openai.com/en/articles/20001242-chatgpt-for-powerpoint",
      },
      {
        label: "Anthropic Claude for Microsoft 365",
        url: "https://claude.com/claude-for-microsoft-365",
      },
      {
        label: "Google educator-led Gemini and Classroom update",
        url: "https://blog.google/products-and-platforms/products/education/iste-2026-educator-updates/",
      },
      {
        label: "FII Institute education with AI industry report",
        url: "https://fii-institute.org/wp-content/uploads/2026/06/8131-R6-Education-ReportV2.pdf",
      },
    ],
    createdAt: "2026-07-24",
  },
  {
    id: "aied-034",
    slug: "llm-feedback-low-knowledge-middle-school-math-rct",
    title: "A Large Scale Randomized Control Trial Showing LLM Generated Feedback Helps Low-Knowledge Middle School Math Students with Short-Term Learning",
    authors: [
      "Eamon Worden",
      "Luca Dang",
      "Wen-Chiang Ivan Lim",
      "Sarah Miller",
      "Jiayi Zhang",
      "Aaron Haim",
      "Adam Sales",
      "Ashish Gurung",
      "Neil Heffernan",
    ],
    venue: "ACM Learning @ Scale",
    year: 2026,
    type: "conference",
    tags: ["LLM-generated feedback", "middle school mathematics", "randomized controlled trial"],
    image: "/images/research/covers/aied-034-llm-math-feedback-rct-2026.png",
    imageAlt:
      "Editorial cover of a middle-school learner using targeted mathematical feedback while a teacher reviews the learning process",
    summaryImage: "/images/research/summary/aied-034-llm-math-feedback-rct-summary.png",
    summaryImageAlt:
      "A misconception-targeted feedback pipeline links a student's incorrect mathematics answer to a concise hint, a new attempt, and a later problem.",
    summaryAudio: "/audio/research/aied-034-llm-math-feedback-rct-summary.m4a",
    summaryAudioTitle: "Listen to the 500-word paper summary",
    shortSummary:
      "Two large randomized trials in ASSISTments found that concise, misconception-targeted LLM feedback improved immediate correction and short-term transfer over correctness-only feedback, with the transfer benefit concentrated among lower-knowledge seventh-grade mathematics students.",
    fullSummary: `Worden and colleagues provide unusually large causal evidence about LLM-generated feedback in authentic middle-school mathematics practice. Their 2026 ACM Learning @ Scale paper reports two randomized controlled trials embedded in ASSISTments. The first compared AI-generated feedback with business as usual, where students saw only whether an answer was correct. The second compared the same AI-generated approach with feedback previously written by experienced teachers. Across the studies, the authors report a combined 21,478 students working on hundreds of problems, making this one of the largest field evaluations of LLM-generated instructional feedback to date.

The intervention targeted common wrong answers in seventh-grade Illustrative Mathematics fill-in problems. The team first identified incorrect responses submitted by at least 100 students over the preceding five years. Problems containing images were excluded after preliminary tests exposed hallucination risks. Qwen-235B then generated feedback for 3,862 common wrong answers across 653 problems. The goal was not to reveal the solution. Each message acknowledged meaningful progress where possible, identified or responded to the likely error, and offered a concise next-step hint in no more than three sentences.

Human expertise shaped the pipeline before deployment. Two experienced educators advised on the desired task- and process-level feedback, reviewed examples, and helped refine the prompt over five rounds. The final 20-shot prompt covered multiple mathematical skills and misconception patterns. GPT-4.1-mini then served as an automated quality filter for mathematical correctness, grade-level fit, and pedagogical quality. A manual check found a roughly one-percent hallucination rate in the generated set; the identified message and other feedback flagged by the judge were removed. Students also saw a warning that guidance might be AI-written and could be wrong, with a route to report mistakes.

Both trials ran from August 2025 through January 31, 2026. Randomization occurred when a student loaded an eligible problem. The researchers measured two outcomes with mixed-effects logistic regression: whether the learner corrected the current problem on the next attempt, and whether the learner solved the following problem correctly on the first attempt without hints or explanations. The second measure was treated as evidence of near-term transfer or improved self-regulation, although it cannot distinguish those mechanisms.

Study 1 included 87,270 observations from 20,706 unique students, 556 problems, and 1,577 classes. Compared with correctness-only feedback, AI feedback increased the odds of a correct next attempt by 16 percent (odds ratio 1.16, 95 percent confidence interval 1.12 to 1.19). It also increased the odds of first-attempt success on the following problem by 7 percent (odds ratio 1.07, 95 percent confidence interval 1.02 to 1.13). A post-hoc knowledge-group analysis located that transfer benefit among students who had answered zero or one of the previous five problems correctly. Their odds increased by 7 percent, while the medium- and high-knowledge groups showed no detectable benefit.

Study 2 contained 12,950 observations from 6,055 unique students, 97 problems, and 594 classes. The researchers found no statistically discernible difference between AI-generated and teacher-written feedback. For next-attempt correction, the estimated odds ratio was 1.10 but the confidence interval crossed one (0.98 to 1.25). For next-problem success, the estimate was 0.98 with a confidence interval of 0.87 to 1.09. These results are consistent with similar performance, but the smaller sample and wider intervals do not prove strict equivalence. They do show that carefully designed AI feedback was not detectably worse on the measured short-term outcomes.

The study's practical contribution is a human-AI production model rather than an argument for removing teachers. Educators defined the pedagogical form, examples anchored the generation, an automated judge filtered scale output, and the feedback was cached for repeated delivery. The authors estimate that current frontier services could generate a cached message for about five to ten US cents, with the cost amortized when common wrong answers recur. The most frequent wrong answer in the study appeared more than 3,400 times.

Important limits narrow the claim. Per-problem randomization meant many students encountered both conditions, preventing a clean test of sustained exposure. Outcomes covered immediate correction and the next problem, not delayed retention. The study involved one platform, one seventh-grade curriculum, text-only fill-in items, and no demographic data for subgroup analysis. It also combined conceptual misconceptions, procedural errors, and slips. For AIEDHK, the result supports targeted, verified feedback for struggling learners, alongside longer-term assessment, error-type diagnosis, demographic fairness checks, multimodal evaluation, and different feedback styles for students who may benefit more from productive struggle or metacognitive prompts.`,
    keyTakeaways: [
      "The two ASSISTments trials deployed 3,862 concise Qwen-generated feedback messages for common wrong answers after educator-led prompt design and automated quality filtering.",
      "Against correctness-only feedback, AI feedback raised next-attempt odds by 16 percent and next-problem odds by 7 percent; the transfer benefit appeared only for learners with zero or one correct answer among their previous five problems.",
      "AI-generated and teacher-written feedback showed no statistically discernible difference on the measured short-term outcomes, but the study does not establish long-term retention, broad generalizability, or strict equivalence.",
    ],
    whyItMatters:
      "For AIEDHK, this large field experiment shows that verified, misconception-targeted LLM feedback can extend instructional support for struggling learners, while also showing why human design, quality control, proficiency-sensitive scaffolding, and independent long-term learning measures remain essential.",
    sourceUrl: "https://doi.org/10.1145/3774398.3811594",
    sourceUrls: [
      {
        label: "ACM article and DOI",
        url: "https://doi.org/10.1145/3774398.3811594",
      },
      {
        label: "Author-provided accepted manuscript",
        url: "https://drive.google.com/file/d/1uypyoqpYQ0nt-0BzbRXmohEKZUgVs_Ej/view?usp=sharing",
      },
      {
        label: "Open materials and analysis",
        url: "https://osf.io/q7jmy/overview",
      },
    ],
    createdAt: "2026-07-24",
  },
  {
    id: "aied-033",
    slug: "news-openai-presence-claude-tag-gemini-education-governed-agents",
    title: "News: OpenAI Presence, Claude Tag and Gemini Education move AI into governed institutional workflows",
    authors: ["OpenAI", "Anthropic", "Google for Education"],
    venue: "AI Product",
    year: 2026,
    type: "policy-ethics",
    tags: ["news", "OpenAI Presence and ChatGPT Edu", "Claude Tag", "Gemini for Education"],
    image: "/images/research/covers/aied-033-governed-institutional-ai-agents-2026.png",
    imageAlt: "Editorial cover for educators and institutional teams supervising connected AI agents, permissions, and human escalation",
    summaryImage: "/images/research/summary/aied-033-governed-institutional-ai-agents-summary.png",
    summaryImageAlt:
      "A teacher, administrator, student representative, and technology lead inspect an AI workflow with approval, collaboration, and learning-governance checkpoints.",
    summaryAudio: "/audio/research/aied-033-governed-institutional-ai-agents-summary.m4a",
    summaryAudioTitle: "Listen to the 500-word news summary",
    shortSummary:
      "News roundup: OpenAI Presence adds policy-bound actions and human escalation, Claude Tag brings a shared agent into team channels, and Gemini for Education combines learning purposes with administrator control and visibility.",
    fullSummary: `This product-news roundup tracks a new institutional question: not merely whether an AI can complete a task, but how an organization can decide what the system may access, which actions it may take, and when a person must intervene. OpenAI's July 22 launch of Presence packages policies, permissions, evaluations, guardrails, approved actions, and escalation rules around voice and chat agents. Anthropic's Claude Tag brings a shared, proactive Claude into selected team channels. Google's current Gemini for Education offer pairs teaching, learning, and work purposes with administrator-managed access and visibility. Together, the products make governance part of the interface rather than a policy document that sits elsewhere.

OpenAI describes Presence as an enterprise product for deploying agents into customer and internal workflows. Each deployment begins with a defined job and receives only the knowledge and system access needed for that job. The organization specifies what the agent can do, what requires approval, and when a person should take over. Before launch, simulations and graders test common requests, edge cases, tool use, policy compliance, and escalation. After launch, production sessions and handoffs provide evidence for improvement, while Codex can propose changes that teams test and approve.

That design is relevant to education even though Presence is not marketed as a classroom tutor. Universities and school systems increasingly consider agents for IT support, admissions, student services, library help, and administrative enquiries. In those settings, a fluent answer is not enough. Institutions need to know which record was consulted, whether the user was verified, what action occurred, and why a case was escalated. OpenAI's July 15 release notes add a directly education-specific signal: apps with sync now support ChatGPT Edu workspaces that use Enterprise Key Management. Connected data can therefore sit inside stronger workspace controls, but institutions still need to minimize access, test failure cases, and keep consequential decisions with authorized people.

Anthropic's Claude Tag takes a different route to institutional AI. In its current beta for Claude Enterprise and Team customers, a team can invite Claude into selected Slack channels, connect approved tools, data, and codebases, and delegate multi-step work in a shared thread. Anthropic presents this as an evolution of Claude Code: the agent can break work into stages, operate asynchronously, schedule tasks, retain channel-scoped context, and, when enabled, flag relevant developments proactively. Administrators can separate identities, memories, information, and tools by channel so that one team's Claude does not expose another team's context.

For educational organizations, that shared visibility may be valuable. A curriculum team could see how an agent assembled resources, an IT group could review a troubleshooting trail, or a research lab could coordinate routine checks. The risks are equally concrete. Ambient monitoring can collect more context than participants expect, long-lived memory can preserve mistakes, and a visible thread may create false confidence that someone has reviewed every action. A safe pilot should define the agent's role, restrict connectors, label automated contributions, set retention rules, and name the human owner for approvals and corrections.

Gemini for Education provides an explicitly educational comparison. Google's current product page describes Gemini as supporting three purposes: teaching, learning, and work. Educators can plan lessons and differentiate materials; learners can deepen understanding, practise for assessments, and receive writing feedback; staff can use a managed assistant within an education environment. The institutional layer includes administrator control over access, usage visibility, Vault search and export, and enterprise-grade data protection. Google also distinguishes the standalone Gemini for Education service from Google AI Pro for Education, which expands access to Gemini, NotebookLM, and AI inside Workspace apps.

For Hong Kong schools and universities, the combined product signal is that AI adoption is becoming an identity, permission, memory, and escalation problem as much as a model-selection problem. A responsible evaluation should begin with a specific educational or service purpose, map every data source and tool, test refusal and handoff behaviour, log consequential actions, and measure whether people can understand and challenge the agent's work. Vendor announcements demonstrate product direction, not independent evidence of educational benefit or regulatory compliance in a local setting. The opportunity is to make routine support more responsive while keeping teachers, students, and authorized staff in control. The danger is to mistake configurable guardrails for completed governance.`,
    keyTakeaways: [
      "News: OpenAI Presence wraps voice and chat agents in defined jobs, restricted access, simulations, policy checks, approved actions, and human escalation; ChatGPT Edu also gains synced-app support in EKM workspaces.",
      "Claude Tag brings a shared evolution of Claude Code into selected team channels, with scoped tools and memory, asynchronous work, and optional proactive behaviour that require explicit ownership and retention rules.",
      "Gemini for Education frames AI around teaching, learning, and institutional work while giving administrators access controls and usage visibility, so educational purpose and data governance must be evaluated together.",
    ],
    whyItMatters:
      "Industry news signal: institutional AI is becoming connected, persistent, and action-oriented, so AIEDHK should evaluate permissions, identity, memory, escalation, audit trails, local data rules, and meaningful human control alongside educational usefulness.",
    sourceUrl: "https://openai.com/index/introducing-openai-presence/",
    sourceUrls: [
      {
        label: "OpenAI Presence launch",
        url: "https://openai.com/index/introducing-openai-presence/",
      },
      {
        label: "OpenAI ChatGPT product release notes",
        url: "https://openai.com/products/release-notes/",
      },
      {
        label: "Anthropic Claude Tag launch",
        url: "https://www.anthropic.com/news/introducing-claude-tag",
      },
      {
        label: "Google Gemini for Education",
        url: "https://edu.google.com/intl/ALL_us/ai/gemini-for-education/",
      },
    ],
    createdAt: "2026-07-23",
  },
  {
    id: "aied-032",
    slug: "genai-self-regulated-learning-secondary-school-rct",
    title: "Enhancing School Students' Self-Regulated Learning through Generative AI Support: A Randomized Controlled Trial",
    authors: ["Tim Fütterer", "Lisa Bardach", "Jochen Kuhn", "Stefan Daniel Keller", "Peter Gerjets"],
    venue: "Educational Psychology Review",
    year: 2026,
    type: "journal",
    tags: ["self-regulated learning", "secondary education", "randomized controlled trial"],
    image: "/images/research/covers/aied-032-genai-self-regulated-learning-rct-2026.png",
    imageAlt: "Editorial cover for a secondary-school randomized trial of motivational and cognitive generative-AI learning prompts",
    summaryImage: "/images/research/summary/aied-032-genai-self-regulated-learning-rct-summary.png",
    summaryImageAlt:
      "Three secondary students use different AI-supported learning pathways while a teacher supervises a regular classroom lesson.",
    summaryAudio: "/audio/research/aied-032-genai-self-regulated-learning-rct-summary.m4a",
    summaryAudioTitle: "Listen to the 500-word paper summary",
    shortSummary:
      "A preregistered three-arm trial with 371 German students in Grades 7–9 found limited advantages for theory-informed GPT-4o prompts over standard ChatGPT, highlighting that meaningful engagement and implementation quality matter more than adding prompts alone.",
    fullSummary: `Fütterer, Bardach, Kuhn, Keller, and Gerjets test whether theory-informed generative-AI prompts can strengthen self-regulated learning in authentic secondary-school lessons. Their open-access article in Educational Psychology Review is valuable because it uses a preregistered randomized design, runs inside regular physics and English classes, and compares two pedagogical interventions with a strong control condition that still had access to standard ChatGPT. The study therefore asks whether carefully targeted prompting adds value beyond ordinary chatbot use, not whether any AI access is better than none.

The sample included 371 students in Grades 7 to 9 from secondary schools in Baden-Württemberg, Germany. The students' mean age was 13.92 years, 54 percent were female, and 45 percent reported a migration background. They were randomly assigned at the individual level to one of three conditions: GPT-supported reflection on the personal utility of the learning content, GPT-supported prompting to use an elaboration strategy through learning by explaining, or a standard ChatGPT control without the pedagogical prompts. The systems all used GPT-4o, so the experimental difference came from the instructional design rather than the underlying model.

Students worked through six 45-minute sessions during regular lessons in April and May 2025. The platform presented subject tasks alongside the chatbot. In the utility-value condition, the system connected content to students' everyday lives, interests, and aspirations. In the cognitive-strategy condition, it encouraged students to explain concepts and elaborate their understanding. The control offered a general conversational assistant. Teachers provided technical support and supervised implementation but did not normally give content help. The prompts, preregistration, data, supplementary materials, and reproducible analysis code are publicly available through the study's OSF materials.

The researchers measured perceived utility value, self-reported strategy use, tested performance on learning by explaining, maintained interest, effort, and domain-specific knowledge before and after the intervention. The main result was cautious. Utility value developed more favourably in the utility-reflection condition than in the cognitive-strategy condition. Yet the utility condition did not differ significantly from standard ChatGPT, and the pattern mainly reflected a decline in the cognitive-strategy group rather than a clear increase in utility value. There were no significant advantages of either pedagogical intervention over the control for effort, domain knowledge, or elaboration-based strategy use.

The subject comparison was also null: intervention effects did not differ significantly between physics and English. Exploratory analyses offered a more useful design clue. Students who interacted more meaningfully with the GPT tended to show more sustained interest and higher domain-specific post-test scores. Teacher observations suggested that some students treated the chatbot primarily as an answer source rather than engaging with its motivational or explanatory scaffolds. Requiring a minimal interaction was therefore not equivalent to securing productive learning dialogue.

Several limitations matter. Thirty-five percent of students had no post-test data, although the authors used intention-to-treat analyses, multiple imputation, and complier-effect checks. The convenience sample came from one German state. The intervention was brief, and some measured strategies may need longer practice before change becomes visible. Standard ChatGPT was also a strong control, so the study cannot establish how any of the GPT conditions compare with equivalent lessons without a chatbot. The paper consequently supports restraint rather than a simple claim that pedagogical prompts work or fail.

For AIEDHK, the practical lesson is that an educational system cannot rely on the presence of a theory-informed prompt. Designers must align the prompt, learner expectations, activity, response demands, and outcome measure. A useful school pilot would teach students why the agent asks them to reflect or explain, examine the substance of their interaction rather than message counts, and include independent assessments of knowledge and strategy use. Longer studies should test retention, transfer, subgroup differences, and gradual fading of support. The paper's strongest contribution is showing that meaningful engagement is an implementation condition: a well-written prompt has little educational value if learners continue to use the system only to obtain answers.`,
    keyTakeaways: [
      "The preregistered trial randomly assigned 371 German students in Grades 7–9 to GPT-supported utility reflection, GPT-supported learning-by-explaining prompts, or standard ChatGPT across physics and English lessons.",
      "Theory-informed prompts produced limited advantages: utility value developed more favourably than in the cognitive-strategy condition, but neither intervention outperformed standard ChatGPT on effort, domain knowledge, or strategy use.",
      "Meaningful GPT engagement was associated with more sustained interest and higher post-test knowledge in exploratory analyses, showing why interaction quality, learner expectations, and independent assessment matter.",
    ],
    whyItMatters:
      "For AIEDHK, this authentic school RCT shows that adding pedagogical prompts is not enough; effective GenAI support requires aligned tasks, substantive learner engagement, measurable learning outcomes, and designs that preserve student agency.",
    sourceUrl: "https://doi.org/10.1007/s10648-026-10133-8",
    sourceUrls: [
      {
        label: "Open-access journal article",
        url: "https://link.springer.com/article/10.1007/s10648-026-10133-8",
      },
      {
        label: "Preregistration",
        url: "https://doi.org/10.17605/OSF.IO/VBSQ4",
      },
      {
        label: "Open data and supplementary materials",
        url: "https://doi.org/10.17605/OSF.IO/Y6KFS",
      },
    ],
    createdAt: "2026-07-23",
  },
  {
    id: "aied-041",
    slug: "news-openai-chatgpt-deep-research-source-verification",
    title: "OpenAI product news: ChatGPT Deep Research makes source review part of the learning workflow",
    authors: ["OpenAI"],
    venue: "AI Product and Learning Report",
    year: 2026,
    type: "policy-ethics",
    tags: ["product news", "ChatGPT Deep Research", "source literacy"],
    image: "/images/research/covers/aied-041-chatgpt-deep-research-source-review-2026.png",
    imageAlt:
      "Three adult researchers compare source diagrams at a library archive table as sparse cyan evidence lines converge on an organized folder",
    summaryImage: "/images/research/summary/aied-041-chatgpt-deep-research-source-review-summary.png",
    summaryImageAlt:
      "Three adult reviewers compare geometric claim and source tiles linked by cyan evidence paths while one raises an amber stop disc",
    summaryAudio: "/audio/research/aied-041-chatgpt-deep-research-source-review-summary.m4a",
    summaryAudioTitle: "Listen to the 500-word product news report",
    shortSummary:
      "Product news: OpenAI's current Deep Research guidance distinguishes quick search from a multi-step, cited investigation, offering a useful research scaffold only when learners inspect primary sources, document decisions and produce their own synthesis.",
    fullSummary: `This product-news report examines how OpenAI currently positions search and Deep Research in ChatGPT. An April 2026 OpenAI Academy guide distinguishes quick web search from a slower, multi-step process for complex questions. Search retrieves recent facts and links; Deep Research plans an investigation, searches and refines queries, synthesizes information, and produces a documented report with source links.

The distinction matters for education because a single chat interface can conceal very different levels of work. A quick search may be appropriate for locating a recent press release or a specific data point. An open-ended literature question, policy comparison, or institutional decision requires multiple sources, competing explanations, explicit scope, and traceable evidence. OpenAI's guide says Deep Research is intended for the second class of task and may take several minutes while it explores the question.

The product can provide a useful scaffold when a learner supplies a clear goal, audience, timeframe, and criteria. A visible research plan can turn an ambiguous prompt into subquestions. Citations can make claims inspectable, and follow-up prompts can expose gaps or competing interpretations. These are workflow affordances, however, not guarantees that the sources are authoritative, complete, or correctly represented.

OpenAI explicitly advises users to review linked sources and notes that web search does not replace specialist or subscription databases. That warning is central in academic settings. A cited response can still rely on a secondary summary when a primary paper is available, miss literature outside the public web, or attach a plausible link to a claim it does not support. Citation presence should therefore be treated as an invitation to audit, not as a quality mark.

Assessment design must also account for delegation. If Deep Research chooses the questions, sources, comparisons, and wording, a polished report may reveal little about the learner's understanding. Teachers can preserve evidence of learning by requiring a pre-search question map, a source-selection rationale, an annotated claim-to-source table, notes on excluded evidence, and a final oral or written explanation completed without the tool.

Libraries remain essential. Students should search disciplinary indexes and institutional collections when the public web is incomplete, verify publication and retraction status, follow citations backward, and compare the generated synthesis with the underlying methods and results. Deep Research can reduce navigation cost, but it cannot decide what counts as sufficient evidence for a discipline or assignment.

Privacy and permissions need the same visibility as citations. Learners should not upload identifiable student records, unpublished research, protected assessment items, or confidential partner documents unless the institution has approved the account, data terms, and retention controls. A report should record which uploaded or connected sources the system was allowed to use.

For Hong Kong schools and universities, a strong pilot would compare three conditions on the same inquiry: manual search, standard ChatGPT search, and Deep Research. Evaluate source quality, claim accuracy, coverage, time, correction behavior, and the learner's independent explanation. The goal is not to reward the longest report. It is to determine whether the workflow improves source literacy and judgment.

Deep Research makes documented synthesis easier to produce. Its educational value depends on whether the learner remains responsible for framing the question, checking the evidence, recognizing missing sources, and defending the conclusion. Used that way, the product can support research apprenticeship; used as an invisible report generator, it can bypass it.`,
    keyTakeaways: [
      "Product news: OpenAI distinguishes quick ChatGPT search from Deep Research, which plans and executes a multi-step investigation and returns a cited report.",
      "Citations improve inspectability but do not establish source quality, completeness or correct interpretation, and specialist databases remain necessary.",
      "Educational use should preserve a learner-generated question map, source rationale, claim-to-source audit and independent explanation so delegation does not replace research judgment.",
    ],
    whyItMatters:
      "For AIEDHK, Deep Research can scaffold evidence work only when citations, source permissions, disciplinary databases and independent learner reasoning are made visible parts of the task rather than hidden behind a polished report.",
    sourceUrl: "https://openai.com/academy/search-and-deep-research/",
    sourceUrls: [
      {
        label: "OpenAI Academy guide to ChatGPT search and Deep Research",
        url: "https://openai.com/academy/search-and-deep-research/",
      },
      {
        label: "OpenAI introduction to Deep Research",
        url: "https://openai.com/index/introducing-deep-research/",
      },
    ],
    createdAt: "2026-07-22",
  },
  {
    id: "aied-040",
    slug: "classroom-ai-grade-specific-large-language-model-teachers",
    title: "Classroom AI: large language models as grade-specific teachers",
    authors: ["Jio Oh", "Steven Euijong Whang", "James Evans", "Jindong Wang"],
    venue: "npj Artificial Intelligence",
    year: 2026,
    type: "journal",
    tags: ["grade-specific language models", "readability alignment", "adaptive explanation"],
    image: "/images/research/covers/aied-040-classroom-ai-grade-specific-llms-2026.png",
    imageAlt:
      "Three education researchers compare six molecular and density diagrams around a central ice-and-water experiment",
    summaryImage: "/images/research/summary/aied-040-classroom-ai-grade-specific-llms-summary.png",
    summaryImageAlt:
      "Two researchers sort six explanation cards beside separate reading-flow diagrams and molecular accuracy models in a laboratory",
    summaryAudio: "/audio/research/aied-040-classroom-ai-grade-specific-llms-summary.m4a",
    summaryAudioTitle: "Listen to the 500-word paper summary",
    shortSummary:
      "A 2026 study fine-tuned language models for six educational levels and improved grade-alignment success by 35.64 percentage points over prompting, but its 208 raters were not representative of learners across the target grade bands and the work did not test classroom learning.",
    fullSummary: `Oh and colleagues address a persistent weakness in educational language models: asking a model to “explain this to a third grader” does not reliably produce an explanation matched to that grade. Their 2026 open-access study introduces a framework for building grade-specific models across six levels, from lower elementary through college and adult education, and evaluates alignment, accuracy, and human judgments.

The pipeline begins with open-ended questions across 54 subjects in eight educational fields. Multiple language models help generate questions and candidate answers. The researchers vary word difficulty, sentence length, and target audience, then classify responses with an integrated voting procedure based on seven established readability formulas. The resulting labeled question-answer pairs are used to fine-tune a separate model for each educational level.

The six targets are lower elementary, grades one to two; middle elementary, grades three to four; upper elementary, grades five to six; middle school, grades seven to nine; high school, grades ten to twelve; and college or adult. This is more specific than one generic “simple” setting and recognizes that sentence structure, vocabulary, and explanation depth should change across development.

Across four evaluation datasets, the grade-specific models improved the rate of hitting the intended level by an average of 35.64 percentage points compared with prompt-only baselines. The improvement also appeared on a held-out Automated Readability Index. Accuracy on the study's multiple-choice educational benchmark remained comparable to the base model, suggesting that stronger grade alignment did not require a large loss of correctness in that test.

Human studies included 208 English-speaking participants across two surveys. Participants ranked six answers by perceived grade difficulty and rated question difficulty, answer comprehensibility, and accuracy. Intended and perceived rankings showed a Kendall correlation of 0.76 in one survey. Participants generally viewed outputs as understandable at the intended levels, although difficult concepts could remain unsuitable for younger learners even when the language was simplified.

That caveat points to the study's central limit. The raters had completed high school and most were undergraduate or graduate students; they were not representative samples of learners across the six target bands. Adult judgments about what a young learner can understand are useful but cannot replace studies with the learners themselves. Readability also measures linguistic form more readily than conceptual prerequisites, misconceptions, cultural relevance, curiosity, or learning.

The training data were substantially generated and labeled through model-assisted procedures. Readability formulas can reward short words and sentences without ensuring a sound pedagogical explanation. The paper evaluates output alignment and benchmark accuracy, not whether pupils learn, retain, transfer, or benefit equitably in a real classroom. Separate grade-specific models may also become outdated as base models and curricula change.

For Hong Kong schools, the framework is best treated as an engineering advance that requires educational validation. A pilot should compare prompt-only and adapted explanations on curriculum-linked questions, recruit actual learners and teachers from the target age and language groups, test misconceptions and delayed learning, and inspect Cantonese and Chinese readability separately rather than importing English formulas. Teachers should retain control over topic appropriateness and prerequisite knowledge.

The study shows that systematic adaptation can outperform a simple audience prompt. It does not show that a model is a grade-specific teacher. A credible educational deployment still needs child-centered evaluation, curriculum alignment, multilingual validation, safeguarding, teacher orchestration, and evidence that clearer language produces deeper understanding.`,
    keyTakeaways: [
      "The framework builds six grade-specific models using generated question-answer data classified through seven integrated readability metrics.",
      "Grade-level target success improved by an average of 35.64 percentage points over prompt-only methods while benchmark accuracy was broadly maintained.",
      "The 208 raters were high-school graduates, mostly university students, and the study measured output alignment rather than classroom learning with target learners.",
    ],
    whyItMatters:
      "For AIEDHK, the work demonstrates that age adaptation needs systematic design beyond a simple prompt, while showing why real learners, multilingual curricula, conceptual prerequisites and delayed learning outcomes must validate any claim of a grade-specific teacher.",
    sourceUrl: "https://doi.org/10.1038/s44387-026-00081-7",
    sourceUrls: [
      {
        label: "Open-access journal article and DOI",
        url: "https://doi.org/10.1038/s44387-026-00081-7",
      },
      {
        label: "Nature article page",
        url: "https://www.nature.com/articles/s44387-026-00081-7",
      },
    ],
    createdAt: "2026-07-22",
  },
  {
    id: "aied-031",
    slug: "news-chatgpt-sites-claude-creative-gemini-education-building-2026",
    title: "News: ChatGPT Sites, Claude creative tools and Gemini Education turn learners into builders",
    authors: ["OpenAI", "Anthropic", "Google for Education"],
    venue: "AI Product",
    year: 2026,
    type: "policy-ethics",
    tags: ["news", "ChatGPT Sites", "Claude creative tools", "Gemini for Education"],
    image: "/images/research/covers/aied-031-ai-creation-learning-studios-2026.png",
    imageAlt: "Editorial cover for learners building web, design, and multimedia projects with supervised AI tools",
    summaryImage: "/images/research/summary/aied-031-ai-creation-learning-studios-summary.png",
    summaryImageAlt:
      "Students and an educator inspect an interactive website, a three-dimensional model, and a visual learning project while retaining human review.",
    summaryAudio: "/audio/research/aied-031-ai-creation-learning-studios-summary.m4a",
    summaryAudioTitle: "Listen to the 500-word news summary",
    shortSummary:
      "News roundup: ChatGPT Sites can publish lightweight web apps, Claude now connects to professional creative tools and code, and Gemini for Education combines guided learning with research and multimedia creation.",
    fullSummary: `This product-news roundup follows a distinct shift in educational AI: learners can increasingly move from asking for answers to building usable artifacts. OpenAI's ChatGPT Sites turns a description into an interactive website or lightweight app. Anthropic's Claude for Creative Work connects Claude and Claude Code to professional design, audio, three-dimensional modelling, and production tools. Google's current Gemini for Education offer combines Guided Learning with quizzes, research, visual explainers, notebooks, and course integrations. Together, the products create new possibilities for project-based learning, but they also make it easier to produce a polished artifact without mastering the concepts, tools, or decisions behind it.

OpenAI's current ChatGPT Sites guidance describes a public beta that can create, preview, publish, and share interactive websites and lightweight applications. A user can start in ChatGPT Work on the web or in Work or Codex on the desktop, describe a dashboard, calculator, prototype, portal, or report, review a private preview, request changes, and publish it to a production URL. Paid plans receive access in stages, with Pro, Pro Lite, Enterprise, and Edu among the first groups. Workspace administrators can control creation and publishing, while public sharing must be explicitly enabled in Enterprise environments.

For education, Sites could lower the technical barrier to making a simulation, interactive explanation, research exhibit, class dashboard, or decision tool. The learning value depends on the task design. If a student only describes the desired output and submits the deployed result, the finished site may conceal weak understanding. A stronger assignment would require a written specification, evaluation criteria, version history, accessibility checks, source attribution, tests of calculations, and an explanation of what the learner changed after reviewing the generated site. OpenAI also tells users to review content and audience before publishing, which is especially important when projects contain student data, copyrighted material, or public forms.

Anthropic's April 28 Claude for Creative Work release applies the same artifact-building direction to established creative software. New connectors span Ableton, Adobe Creative Cloud, Affinity by Canva, Autodesk Fusion, Blender, Resolume, SketchUp, and Splice. Anthropic says Claude can act as an on-demand tutor for complex tools, while Claude Code can create scripts, plugins, shaders, procedural animation, and generative systems. The company is also working with art and design programmes at the Rhode Island School of Design, Ringling College of Art and Design, and Goldsmiths, University of London, giving students and faculty access to Claude and the connectors.

These integrations could support creative computation, design iteration, and interdisciplinary maker work. They also blur the boundary between learning a tool and delegating the tool. Educators should therefore ask students to inspect and annotate generated scripts, preserve rejected versions, explain material and aesthetic choices, and demonstrate a technique independently. Licensing, provenance, connector permissions, and the privacy of unpublished creative work also belong in the assessment, not only in institutional policy.

Google's Gemini for Education products add an explicitly educational layer to the same trend. Google's higher-education guidance describes Guided Learning for deeper understanding, personalized quizzes and flashcards, research across browser tabs, video and audio overviews, Gemini LTI assignments in Canvas, improved LaTeX and PDF generation in Gemini Canvas, and presentation drafting. The purpose is broader than content generation: students can study, research, explain, and create within school-issued environments, while institutions can provide Gemini for Education and NotebookLM through managed accounts.

For Hong Kong schools and universities, the combined product signal is a move from prompt literacy toward artifact literacy. A useful pilot should ask whether learners can define the problem, judge the generated design, verify code and sources, improve accessibility, document ownership, and defend the final artifact without the tool. Product access should be paired with teacher exemplars, age-appropriate privacy controls, and rubrics that reward process and subject knowledge. The opportunity is not merely faster production. It is to let more learners build meaningful things while making human judgment, disciplinary understanding, and responsible publication visible throughout the work.`,
    keyTakeaways: [
      "News: ChatGPT Sites can turn a description into a reviewed and published interactive website or lightweight app, including for Edu workspaces as access rolls out.",
      "Claude's creative connectors and Claude Code can tutor learners inside professional tools and generate scripts or plugins, making process evidence and independent technique checks essential.",
      "Gemini for Education combines Guided Learning, quizzes, research, multimedia explainers, notebooks, and course integrations, so artifact quality should be assessed separately from learner understanding.",
    ],
    whyItMatters:
      "Industry news signal: mainstream AI products now help learners publish, design, code, research, and present complete artifacts, so AIEDHK should evaluate authorship, process evidence, accessibility, privacy, and independent mastery together.",
    sourceUrl: "https://help.openai.com/en/articles/20001339-creating-and-managing-chatgpt-sites",
    sourceUrls: [
      {
        label: "OpenAI ChatGPT Sites guidance",
        url: "https://help.openai.com/en/articles/20001339-creating-and-managing-chatgpt-sites",
      },
      {
        label: "OpenAI Academy ChatGPT Sites overview",
        url: "https://openai.com/academy/chatgpt-sites/",
      },
      {
        label: "Anthropic Claude for Creative Work",
        url: "https://www.anthropic.com/news/claude-for-creative-work",
      },
      {
        label: "Google Gemini for Education in higher education",
        url: "https://blog.google/products-and-platforms/products/education/gemini-higher-education-benefits/",
      },
    ],
    createdAt: "2026-07-21",
  },
  {
    id: "aied-030",
    slug: "machine-learning-literacy-senior-primary-hong-kong",
    title: "Fostering machine learning literacy in senior primary education: Evaluating a structured pedagogical course design",
    authors: ["Siu Cheung Kong", "Qiaoyi Wang"],
    venue: "Computers and Education: Artificial Intelligence",
    year: 2026,
    type: "journal",
    tags: ["machine learning literacy", "primary AI education", "Hong Kong"],
    image: "/images/research/covers/aied-030-primary-machine-learning-literacy-2026.png",
    imageAlt: "Editorial cover for a Hong Kong primary-school machine learning literacy course using trainable robots",
    summaryImage: "/images/research/summary/aied-030-primary-machine-learning-literacy-summary.png",
    summaryImageAlt:
      "Primary learners compare robot training runs while a teacher connects their observations to supervised and reinforcement learning concepts.",
    summaryAudio: "/audio/research/aied-030-primary-machine-learning-literacy-summary.m4a",
    summaryAudioTitle: "Listen to the 500-word paper summary",
    shortSummary:
      "A structured six-to-eight-hour course across seven Hong Kong primary schools helped 752 students understand supervised and reinforcement learning through guided worksheets, robot training, and visible model refinement.",
    fullSummary: `Kong and Wang address a basic weakness in much school AI literacy: students may learn to operate an AI tool without understanding how or why a machine-learning system changes its behaviour. Their 2026 article in Computers and Education: Artificial Intelligence evaluates whether fundamental machine-learning concepts can be taught to senior primary learners through a short, deliberately structured course. The study is especially relevant to AIEDHK because it was conducted across seven Hong Kong primary schools and led by researchers at The Education University of Hong Kong.

The course involved 752 students with an average age of 11.36 years. It lasted between six and eight hours, making it closer to a feasible school module than a full computing qualification. Instead of beginning with mathematical notation or open-ended programming, the design combined guided worksheets, hands-on robot activities, competitive circuit tasks, and real-time visualizations of algorithms. Students repeatedly worked with data processing, parameter adjustment, and model training inside the robots' software. This let them observe how changes to data or settings affected behaviour and then refine the system.

The content went beyond a general definition of artificial intelligence. Students encountered supervised learning and reinforcement learning and worked with ideas connected to k-nearest neighbours and artificial neural networks. The robot tasks made those abstract ideas inspectable: learners could train a system, test it on a circuit, observe its performance, and adjust the model. The worksheets and teacher-guided sequence provided conceptual scaffolding around that activity so that trial and error was tied to an explanation of what the machine was learning.

The researchers used pre- and post-course tests to examine changes in machine-learning understanding. Scores improved significantly, with a reported Wilcoxon effect size of 0.55. The public article abstract characterizes this as evidence that students comprehended the targeted forms of machine learning and their associated algorithms. The study also used student interviews and thematic analysis. Students described the combination of structured guidance, practical interaction, and iterative refinement as supporting both engagement and conceptual learning.

One notable qualitative finding was that some learners began to distinguish machine learning from human learning. That reflection matters because AI literacy is not simply technical vocabulary. Understanding that an algorithm learns from data, objectives, feedback, and parameter updates can help children question what a system knows, where errors come from, and why human learning cannot be reduced to the same process. The course therefore connects computational understanding with an early form of critical AI literacy.

The findings should still be interpreted within the study's boundaries. The reported evaluation concerns a short course in seven Hong Kong schools and relies on before-and-after measures plus interviews rather than a randomized comparison with another curriculum. It establishes promising near-term conceptual change, but it does not by itself show long-term retention, transfer to unfamiliar AI systems, effects on later tool use, or equal benefit across learner groups. Robot hardware, software, preparation time, and teacher expertise may also affect whether other schools can reproduce the course.

For AIEDHK, the practical lesson is to teach the mechanism beneath the interface. A school does not need to turn every child into a machine-learning engineer, but learners should have repeated opportunities to collect or inspect data, train a model, observe failure, adjust parameters, and explain the resulting behaviour. Guided worksheets and visual feedback can keep hands-on activity conceptually focused. A careful local rollout would add delayed assessment, compare alternative teaching designs, monitor accessibility and subgroup outcomes, and document teacher development and resource requirements. The study's strongest contribution is showing that primary learners can engage with real machine-learning ideas when pedagogy makes the learning process visible.`,
    keyTakeaways: [
      "The study evaluated a six-to-eight-hour machine-learning literacy course with 752 students, average age 11.36, across seven Hong Kong primary schools.",
      "Guided worksheets, trainable robots, competitive circuit tasks, and real-time visualizations helped students work with supervised learning, reinforcement learning, KNN, and neural-network concepts.",
      "Pre/post understanding improved with a reported Wilcoxon effect size of 0.55, while interviews suggested conceptual engagement and early reflection on differences between machine and human learning.",
    ],
    whyItMatters:
      "For AIEDHK, this local study shows that primary AI literacy can move beyond tool use when learners inspect data, training, feedback, and model behaviour through structured, hands-on pedagogy.",
    sourceUrl: "https://doi.org/10.1016/j.caeai.2026.100631",
    sourceUrls: [
      {
        label: "Open-access journal article",
        url: "https://doi.org/10.1016/j.caeai.2026.100631",
      },
      {
        label: "EdUHK Research Repository record",
        url: "https://repository.eduhk.hk/en/publications/fostering-machine-learning-literacy-in-senior-primary-education-e/",
      },
    ],
    createdAt: "2026-07-21",
  },
  {
    id: "aied-029",
    slug: "news-chatgpt-voice-claude-sonnet-gemini-notebook-2026",
    title: "News: ChatGPT Voice, Claude Sonnet 5 and Gemini Notebook expand AI interaction",
    authors: ["OpenAI", "Anthropic", "Google"],
    venue: "AI Product",
    year: 2026,
    type: "policy-ethics",
    tags: ["news", "GPT-Live voice", "Claude Sonnet 5", "Gemini Notebook education"],
    image: "/images/research/covers/aied-029-live-agent-notebook-2026.png",
    imageAlt: "Editorial cover for live voice, agentic AI, and source-grounded notebook product news",
    summaryImage: "/images/research/summary/aied-029-live-agent-notebook-summary.png",
    summaryImageAlt:
      "Learners and an educator supervise a voice conversation, an agentic workflow, and a source-grounded digital notebook.",
    summaryAudio: "/audio/research/aied-029-live-agent-notebook-summary.m4a",
    summaryAudioTitle: "Listen to the 500-word news summary",
    shortSummary:
      "News roundup: OpenAI makes ChatGPT Voice more conversational with GPT-Live, Anthropic brings lower-cost agentic tool use to Claude Sonnet 5, and Google turns Gemini Notebook into a connected research-and-learning workspace.",
    fullSummary: `This product-news roundup tracks three changes to the way people interact with AI. OpenAI's GPT-Live moves ChatGPT Voice toward continuous conversation. Anthropic's Claude Sonnet 5 makes tool-using, multi-step agents more widely available. Google has renamed NotebookLM as Gemini Notebook and is connecting the source-grounded research product more deeply to the Gemini ecosystem. For AIEDHK, the shared signal is that AI is no longer confined to a turn-by-turn chat box: it can listen continuously, act across tools, and maintain a working collection of sources.

OpenAI launched GPT-Live on July 8 as the new voice-model family powering ChatGPT Voice. Its full-duplex design can listen and speak at the same time, decide whether to pause or respond many times per second, and handle interruptions more naturally than earlier turn-based voice systems. When a request needs web search, deeper reasoning, or agentic work, GPT-Live can delegate it to a frontier model in the background while maintaining the conversation. GPT-Live-1 and GPT-Live-1 mini are rolling out globally in ChatGPT, with API access planned later.

That interaction model could support oral language practice, accessible hands-free learning, think-aloud explanation, and formative questioning. But conversational fluency can also make an answer feel more trustworthy than it is. Educators should therefore design voice activities that require learners to restate evidence, compare an answer with course materials, and demonstrate understanding after the conversation. OpenAI reports preference and capability evaluations, not independent evidence that GPT-Live improves learning, language development, or accessibility outcomes.

Anthropic's June 30 release positions Claude Sonnet 5 as its most agentic Sonnet model yet. Anthropic says it can plan, use browsers and terminals, write and test code, and sustain complex work at a lower price than its larger Opus models. Sonnet 5 is the default for Claude Free and Pro accounts, is available across other plans, and is offered through Claude Code and the Claude API. Users can vary the effort level to balance cost, speed, and performance.

For education, broader access to capable agents changes the assessment problem. A student can delegate research, coding, file changes, and verification steps that once left clearer evidence of personal effort. Agentic tools can still be educational when students must define the plan, constrain permissions, inspect each artifact, explain failures, and defend the final choices. Vendor safety tests and self-checking behavior are useful product signals, but they do not remove the need for sandboxing, data controls, provenance, or teacher review.

Google's July 16 announcement brings an explicitly research-and-learning purpose into the roundup. NotebookLM is now Gemini Notebook: the standalone, source-grounded product remains focused on helping people learn and research, while gaining tighter connections to the Gemini app and, in future, Google Search. Google says more than 30 million people and 600,000 organizations use the product, including students who turn notes into audio and video summaries. A secure cloud computer is also rolling out so Gemini Notebook can write and execute code for analysis grounded in notebook sources.

For Hong Kong schools and universities, these products invite three different pilots: voice for explanation and language interaction, agents for supervised project work, and notebooks for source-grounded inquiry. Each pilot needs its own evidence. Voice should be assessed for reasoning and inclusion, not naturalness alone. Agents should expose plans, actions, and human approvals. Notebooks should preserve citation checking and distinguish uploaded evidence from model-generated interpretation. The most important news is not that interfaces feel smoother or agents finish more tasks. It is that education must make learner agency, source quality, and accountable oversight visible as AI becomes more ambient and more capable.`,
    keyTakeaways: [
      "News: GPT-Live now powers a more continuous ChatGPT Voice experience that can handle interruptions and delegate deeper work while conversation continues.",
      "Claude Sonnet 5 brings lower-cost planning and tool use across Claude, Claude Code, and the API, increasing the need for visible process evidence and human approval in assessed work.",
      "Gemini Notebook keeps a source-grounded research-and-learning purpose while adding ecosystem connections and code execution, so educators should test citation quality and learner understanding separately from polished outputs.",
    ],
    whyItMatters:
      "Industry news signal: voice, agentic action, and source-grounded notebooks are becoming mainstream AI interfaces, so AIEDHK should evaluate learner agency, provenance, permissions, inclusion, and durable understanding together.",
    sourceUrl: "https://openai.com/index/introducing-gpt-live/",
    sourceUrls: [
      {
        label: "OpenAI GPT-Live release",
        url: "https://openai.com/index/introducing-gpt-live/",
      },
      {
        label: "Anthropic Claude Sonnet 5 release",
        url: "https://www.anthropic.com/news/claude-sonnet-5",
      },
      {
        label: "Google Gemini Notebook announcement",
        url: "https://blog.google/innovation-and-ai/products/gemini-notebook/notebooklm-gemini-notebook/",
      },
    ],
    createdAt: "2026-07-20",
  },
  {
    id: "aied-028",
    slug: "structured-ai-tutoring-active-learning-physics-rct",
    title: "AI tutoring outperforms in-class active learning: an RCT introducing a novel research-based design in an authentic educational setting",
    authors: ["Greg Kestin", "Kelly Miller", "Anna Klales", "Timothy Milbourne", "Gregorio Ponti"],
    venue: "Scientific Reports",
    year: 2025,
    type: "journal",
    tags: ["structured AI tutoring", "active learning", "physics education"],
    image: "/images/research/covers/aied-028-structured-ai-physics-tutor-2025.png",
    imageAlt: "Editorial cover for a randomized comparison of structured AI tutoring and active-learning physics classes",
    summaryImage: "/images/research/summary/aied-028-structured-ai-physics-tutor-summary.png",
    summaryImageAlt:
      "University physics learners compare a structured AI tutor with an active-learning classroom while working through fluid mechanics.",
    summaryAudio: "/audio/research/aied-028-structured-ai-physics-tutor-summary.m4a",
    summaryAudioTitle: "Listen to the 500-word paper summary",
    shortSummary:
      "A crossover randomized trial with 194 Harvard undergraduates found that a carefully structured AI physics tutor produced larger immediate learning gains in less time than in-class active learning, while students also reported stronger engagement and motivation.",
    fullSummary: `Kestin, Miller, Klales, Milbourne, and Ponti test whether a deliberately designed generative-AI tutor can match or exceed a strong classroom comparison rather than a passive lecture. Their open-access Scientific Reports article describes a randomized crossover experiment in a large introductory physics course at Harvard University. The central comparison is between an AI tutor built around established learning principles and an in-class active-learning lesson covering the same content.

The study involved 194 undergraduates and two consecutive lessons on surface tension and fluid flow. Students were divided into two groups. In the first week, one group completed an AI-supported lesson at home while the other attended the active-learning class; the conditions were reversed in the second week. Both groups completed a pre-test and post-test for each topic. The researchers also measured time on task and asked students about engagement, enjoyment, motivation, and growth mindset.

The tutor was not a generic chatbot. Physics instructors created question-specific prompts, structured the interaction to manage cognitive load, embedded content-rich explanations and videos, and required the model to scaffold the learner rather than simply provide answers. This design choice is crucial: the experiment evaluates a pedagogically engineered system operating inside a defined lesson, not unrestricted use of a general-purpose AI assistant.

Students in the AI-tutored condition achieved higher post-test scores. The median post-test score was 4.5 for the AI group and 3.5 for the in-class group, against a combined pre-test median of 2.75. The authors report that median learning gains were more than twice as large with the AI tutor and that the difference was statistically significant. Regression analyses controlling for prior physics knowledge, course performance, ChatGPT experience, topic, test version, and time on task produced a large estimated effect. The authors place the effect between 0.73 and 1.3 standard deviations after addressing a ceiling effect.

The AI condition was also faster for many learners. The classroom lesson provided about 60 minutes of learning time after tests, while the median AI-tutor time on task was 49 minutes; 70 percent of AI users spent less than 60 minutes. Students reported higher engagement in the AI condition and also rated enjoyment, motivation, and growth-mindset-related experience positively. The individualized pace and immediate feedback may help explain both the cognitive and affective results.

The findings need careful boundaries. This was a short intervention covering two physics topics at one selective university. The comparison was not a full course, and the post-tests measured immediate mastery rather than long-term retention, transfer, collaboration, or independent problem solving. The result may depend on GPT-4, expert-written prompts, high-quality instructional videos, a tightly structured framework, and content that fits stepwise tutoring. The authors explicitly caution that the tutor may not outperform classroom active learning for complex synthesis or higher-order critical thinking.

For AIEDHK, the paper offers a productive contrast to studies of unrestricted AI. The result does not show that any chatbot improves learning. It shows that pedagogical architecture can matter as much as model capability. Schools and universities considering AI tutors should document the tutor's instructional rules, compare it with a credible teaching practice, and measure retention and transfer after access is removed. A strong pilot would also examine who benefits, which learners disengage, how errors are handled, and how the tutor complements human discussion. The practical lesson is to evaluate a designed learning system—not merely access to a model.`,
    keyTakeaways: [
      "The randomized crossover study compared a structured AI tutor with in-class active learning across two physics lessons for 194 Harvard undergraduates.",
      "AI-tutored students showed more than double the median immediate learning gain, often in less time, and reported stronger engagement and motivation.",
      "The result depends on expert prompts, scaffolding, videos, and a bounded lesson; it does not establish long-term retention or show that unrestricted chatbots outperform good teaching.",
    ],
    whyItMatters:
      "For AIEDHK, the study shows that rigorous AI-tutor evaluation must treat pedagogy as part of the intervention and test retention, transfer, equity, and human complementarity beyond immediate post-test gains.",
    sourceUrl: "https://doi.org/10.1038/s41598-025-97652-6",
    createdAt: "2026-07-20",
  },
  {
    id: "aied-027",
    slug: "news-ai-learning-pathways-chatgpt-claude-code-gemini-education",
    title: "News: OpenAI, Anthropic and Google build more scaffolded AI learning pathways",
    authors: ["OpenAI", "Anthropic", "Google for Education"],
    venue: "AI Product",
    year: 2026,
    type: "policy-ethics",
    tags: ["news", "age-aware AI learning", "Claude Code education", "Gemini Education"],
    image: "/images/research/covers/aied-027-ai-learning-pathways-2026.png",
    imageAlt: "Editorial cover for guided, age-aware AI learning pathways across classroom study and coding",
    summaryImage: "/images/research/summary/aied-027-ai-learning-pathways-summary.png",
    summaryImageAlt:
      "A teacher and learners review guided study, coding, and course-grounded learning activities while retaining human oversight.",
    summaryAudio: "/audio/research/aied-027-ai-learning-pathways-summary.m4a",
    summaryAudioTitle: "Listen to the 500-word news summary",
    shortSummary:
      "News roundup: OpenAI adds age-aware study controls for teens, Anthropic brings Claude Code into an access-focused collegiate curriculum, and Google connects Gemini study notebooks to classroom materials and teacher insight.",
    fullSummary: `This product-news roundup tracks a common direction across OpenAI, Anthropic, and Google: education products are becoming more scaffolded, context-aware, and connected to a learner's stage or course. OpenAI is adding teen-specific learning and safety controls to ChatGPT. Anthropic and CodePath are putting Claude and Claude Code inside a collegiate computer-science pathway. Google is turning Gemini study notebooks and Classroom connections into course-grounded learning environments. The products differ, but each moves beyond generic chatbot access toward a designed learning pathway.

OpenAI's July 16 update combines learning features with age-aware safeguards. Parents with linked teen accounts can turn on Study Mode so that it is enabled by default in new chats. OpenAI has also added education-focused starter prompts for activities such as breaking down a topic, turning notes into a study guide, creating flashcards or practice questions, and checking evidence. These sit beside age prediction, parental controls, quiet-hour settings, break reminders, and stronger content protections. OpenAI says interactive mathematics and science experiences have expanded to more than 300 topics, but the more important product signal for schools is the attempt to connect guided learning with family-level controls and healthy-use boundaries.

Anthropic's February partnership with CodePath addresses a different transition: learning to build with AI in higher education and early-career preparation. CodePath says Claude and Claude Code will be integrated into courses including Foundations of AI Engineering, Applications of AI Engineering, and an open-source capstone, reaching more than 20,000 students across community colleges, state schools, and historically Black colleges and universities. A prior pilot asked more than 100 students to use Claude Code on real open-source projects. The partnership also includes public research into how AI changes coding education and economic opportunity.

That access focus matters because Anthropic reports that more than 40 percent of CodePath students come from families earning under US$50,000 a year. Yet access to an agentic coding tool is not itself a learning outcome. The curriculum must still make planning, debugging, testing, code reading, provenance, and independent explanation visible. This is especially important because current research distinguishes successful task completion from durable understanding: a learner can produce working code with AI support while learning no more than a peer using conventional resources.

Google's June education releases add a third model. Study notebooks in Gemini are designed as adaptive spaces grounded in a learner's goals and materials. In Google Classroom, students can create study guides, quizzes, and Guided Learning activities; teachers will be able to assign course-grounded study notebooks and review signals about where a class or individual learner may need more help. Google also announced a connected Classroom app in Gemini for educators, using assignments, grades, and materials to support progress analysis and tailored activities. Google says Workspace for Education data is not used to train its AI models, while availability depends on account type, age, language, device, and rollout stage.

For Hong Kong schools and universities, the combined product signal is not that one platform has solved AI-supported education. It is that vendors are competing on the surrounding learning architecture: age protections, guided interaction, curriculum integration, authentic projects, teacher context, and institutional controls. Procurement and pilots should therefore examine more than model capability. They should test whether scaffolds preserve productive struggle, whether teachers can inspect and override outputs, whether connected data are minimized and governed, and whether students can demonstrate understanding without the tool.

These announcements remain vendor news, not independent proof of improved attainment, wellbeing, or equity. A responsible pilot should define a learning purpose, map the data flow, document which tasks may be delegated, and compare product activity with independent evidence of knowledge and transfer. The strongest shared opportunity is to make AI fluency concrete: learners should practice describing goals, evaluating evidence, reviewing code or explanations, and deciding when not to delegate. The risk is that polished pathways make assistance feel educational even when cognition has been outsourced.`,
    keyTakeaways: [
      "News: OpenAI is pairing teen learning features with parental Study Mode controls, education-focused starter prompts, break reminders, and age-aware safeguards.",
      "Anthropic and CodePath are integrating Claude and Claude Code into collegiate AI courses and open-source projects, with an explicit focus on access and career pathways.",
      "Gemini Education is connecting adaptive study notebooks and Classroom materials to student practice and teacher insight, making data governance and independent learning measures essential.",
    ],
    whyItMatters:
      "Industry news signal: major AI platforms are shifting from generic chatbot access toward designed learning pathways, so AIEDHK should evaluate scaffolding, age protections, curriculum fit, data governance, and demonstrated understanding together.",
    sourceUrl: "https://openai.com/index/why-teens-deserve-access-safe-ai/",
    sourceUrls: [
      {
        label: "OpenAI teen learning and safety update",
        url: "https://openai.com/index/why-teens-deserve-access-safe-ai/",
      },
      {
        label: "Anthropic and CodePath partnership",
        url: "https://www.anthropic.com/news/anthropic-codepath-partnership",
      },
      {
        label: "Google Gemini Education student updates",
        url: "https://blog.google/products-and-platforms/products/education/iste-students-2026/",
      },
      {
        label: "Google Gemini Education educator updates",
        url: "https://blog.google/products-and-platforms/products/education/iste-2026-educator-updates/",
      },
    ],
    createdAt: "2026-07-19",
  },
  {
    id: "aied-026",
    slug: "ai-supported-programming-performance-learning-dissociation",
    title: "Less stress, better scores, same learning: The dissociation of performance and learning in AI-supported programming education",
    authors: ["Patrick Bassner", "Ben Lenk-Ostendorf", "Ramona Beinstingel", "Tobias Wasner", "Stephan Krusche"],
    venue: "Computers and Education: Artificial Intelligence",
    year: 2026,
    type: "journal",
    tags: ["AI-supported programming", "scaffolded tutoring", "performance-learning gap"],
    image: "/images/research/covers/aied-026-ai-programming-performance-learning-2026.png",
    imageAlt: "Editorial cover for a randomized comparison of AI support in university programming education",
    summaryImage: "/images/research/summary/aied-026-ai-programming-learning-summary.png",
    summaryImageAlt:
      "University programming students work with scaffolded AI, unrestricted AI, and conventional resources while a lecturer observes.",
    summaryAudio: "/audio/research/aied-026-ai-programming-learning-summary.m4a",
    summaryAudioTitle: "Listen to the 500-word paper summary",
    shortSummary:
      "A randomized trial with 275 programming students finds that scaffolded and unrestricted AI support improved exercise performance and reduced frustration, but neither condition produced stronger knowledge gains than conventional web resources.",
    fullSummary: `Bassner, Lenk-Ostendorf, Beinstingel, Wasner, and Krusche examine a central problem in AI-supported education: does better performance while using AI mean that students have learned more? Their open-access study reports a three-arm randomized controlled trial in an introductory programming course at the Technical University of Munich. The design compares two forms of AI assistance with a no-AI control and measures task success, conceptual learning, cognitive load, frustration, and motivation.

The 275 participants completed a 90-minute exercise on concurrency in which they implemented a parallel sum using threading. One group used Iris, a scaffolded tutor designed to provide calibrated hints while withholding complete solutions. A second group used unrestricted ChatGPT, which could return full solutions. The control group used conventional web resources without an AI assistant. This contrast is valuable because it separates the presence of generative AI from the instructional design wrapped around it.

The researchers measured performance through automated test coverage for the programming exercise. Learning was assessed through pre- and post-knowledge tests and a code-comprehension task. Validated scales captured intrinsic, germane, and extraneous cognitive load, frustration, and intrinsic motivation. These separate measures let the study test whether students who complete more of the exercise also show greater conceptual gains, rather than treating a working submission as sufficient evidence of learning.

Both AI-supported groups achieved substantially higher exercise scores than the control group. The score distributions differed: ChatGPT users clustered toward high task scores, control participants clustered lower, and Iris users were spread more widely across the performance range. Students in both AI conditions also reported less frustration and lower extraneous and germane cognitive load than the control group, while intrinsic cognitive load did not differ. Participants rated ChatGPT as easier to use and more helpful.

The learning results tell a more cautious story. Neither AI condition produced larger pre-to-post knowledge gains or a code-comprehension advantage over conventional resources. In this short programming exercise, generative AI therefore functioned mainly as a performance aid. The scaffolded Iris tutor did show one distinctive benefit: it increased intrinsic motivation, while unrestricted ChatGPT did not. The authors describe the attraction of easy, helpful assistance without additional learning as a comfort trap, where learners' preferences and immediate success can diverge from pedagogical effectiveness.

The study should not be generalized beyond its boundaries. It examines one 90-minute concurrency task in one introductory university programming context, and its learning measures focus on knowledge change and code comprehension around that activity. Longer courses, different domains, repeated tutor use, or designs that require explanation and transfer may produce different outcomes. The open dataset and analysis materials strengthen transparency and make replication or secondary analysis possible, but broader evidence is still needed.

For AIEDHK, the practical implication is to separate assistance metrics from learning metrics. A school or university pilot should not infer understanding from completion rate, code quality, reduced frustration, or positive user ratings alone. AI-supported tasks can require students to predict program behavior, explain a generated solution, debug a novel case, compare alternatives, and complete an independent transfer assessment. Scaffolded hints may better preserve motivation and productive activity than unrestricted answer delivery, but their value still needs to be demonstrated through learning evidence. The paper's most important contribution is a clear warning: when AI makes work easier, assessment must work harder to reveal what the learner can actually understand and do.`,
    keyTakeaways: [
      "The randomized trial assigned 275 introductory programming students to scaffolded Iris hints, unrestricted ChatGPT, or conventional web resources during a 90-minute concurrency exercise.",
      "Both AI groups completed more of the task and reported less frustration, but neither showed stronger knowledge gains or code comprehension than the no-AI control.",
      "Only the scaffolded tutor increased intrinsic motivation, supporting hint-first designs and independent assessments that distinguish polished performance from durable understanding.",
    ],
    whyItMatters:
      "For AIEDHK, the study demonstrates why AI-assisted completion, low frustration, and user preference cannot stand in for learning evidence; pilots need scaffolded tasks plus independent measures of explanation, transfer, and retention.",
    sourceUrl: "https://doi.org/10.1016/j.caeai.2025.100537",
    sourceUrls: [
      {
        label: "Open-access journal article",
        url: "https://doi.org/10.1016/j.caeai.2025.100537",
      },
      {
        label: "Open dataset and analysis materials",
        url: "https://doi.org/10.5281/zenodo.16905779",
      },
    ],
    createdAt: "2026-07-19",
  },
  ...researchNewsBackfill20260718,
  {
    id: "aied-025",
    slug: "news-openai-interactive-learning-anthropic-claude-reflection",
    title: "News: OpenAI and Anthropic add tools for active learning and reflective AI use",
    authors: ["OpenAI", "Anthropic"],
    venue: "AI Product",
    year: 2026,
    type: "policy-ethics",
    tags: ["news", "ChatGPT interactive learning", "Claude reflection"],
    image: "/images/research/covers/aied-025-interactive-learning-reflection-2026.png",
    imageAlt: "Editorial cover for interactive learning in ChatGPT and reflective AI use in Claude",
    summaryImage: "/images/research/summary/aied-025-interactive-learning-reflection-summary.png",
    summaryImageAlt:
      "A university learner explores an interactive science model while a teacher reviews a restrained reflection map of AI-use patterns and human study goals.",
    summaryAudio: "/audio/research/aied-025-interactive-learning-reflection-summary.m4a",
    summaryAudioTitle: "Listen to the 500-word news summary",
    shortSummary:
      "News item: OpenAI's interactive math and science explanations and Anthropic's Claude reflection dashboard point toward AI products that support experimentation, metacognition, and deliberate limits on delegation.",
    fullSummary: `This product-news roundup is useful for AIEDHK because OpenAI and Anthropic are adding features that address two different parts of learning with AI: understanding a difficult concept and reflecting on how much of one's work should be delegated. OpenAI's March 2026 update adds interactive visual explanations for more than 70 core mathematics and science concepts in ChatGPT. Anthropic's July 2026 beta adds a reflection dashboard to Claude that summarizes usage patterns, prompts users to examine the role AI plays in their lives, and offers tools such as quiet hours and break reminders. Together, the products suggest a move beyond answer generation toward active exploration and metacognitive oversight.

OpenAI's feature turns selected formulas and relationships into manipulable visual modules. A learner can adjust variables, change a formula, and immediately see how graphs or outcomes respond. The initial list is most relevant to high-school and university learners and includes topics across algebra, geometry, mechanics, electricity, thermodynamics, and statistics. OpenAI says the experience is rolling out globally to logged-in users across all plans. The design builds on Study Mode and quizzes, but it adds a concrete representational layer: students can test a relationship rather than only read an explanation of it.

The educational promise is strongest when interaction is tied to prediction and explanation. Moving a variable can make an abstract relationship visible, but visual motion alone does not guarantee conceptual understanding. A teacher can ask students to predict what will happen before changing a control, explain why the graph changed, compare the result with a symbolic derivation, and transfer the principle to a new problem. OpenAI also acknowledges that research on AI and learning is still developing. The product announcement is therefore a design signal, not evidence that the modules improve durable learning across subjects or learner groups.

Anthropic's reflection feature addresses a different problem: users may become productive with AI without noticing what they repeatedly delegate or what they still want to do themselves. With memory enabled, Claude can summarize themes, usage patterns, and task types across the previous one, three, six, or twelve months. It periodically asks questions such as which activity a person wants to keep doing even if Claude could do it faster. The dashboard also frames recommendations through Anthropic's 4D AI Fluency model: delegation, description, discernment, and diligence. Users can set quiet hours or schedule a nudge to take a break.

Anthropic says the reflection does not use incognito chats, underlying files from connected tools, or conversations linked to health integrations, and that the resulting insights are not used for other purposes. Even so, institutions should examine what conversation metadata is available, how memory settings affect the feature, and whether students understand that the dashboard is a vendor-generated interpretation rather than an objective learning record. Reflection prompts can support agency, but they should not become surveillance or a substitute for teacher-guided self-assessment.

For Hong Kong educators, the combined lesson is to design for active cognition and reflective boundaries. Interactive modules should require prediction, reasoning, and transfer. Usage reflection should help learners decide what to delegate, what to verify, and what to practice independently. Both products remain early vendor releases, so schools should pilot them with explicit learning goals, accessibility checks, privacy review, and independent measures of understanding. The important news is not that AI interfaces have gained more features. It is that mainstream products are beginning to make learning activity and human oversight visible parts of the interface.`,
    keyTakeaways: [
      "News: ChatGPT now offers interactive visual explanations for more than 70 mathematics and science concepts, allowing learners to manipulate variables and observe changing relationships.",
      "Claude's reflection beta summarizes AI-use patterns, applies the 4D AI Fluency framework, and adds user-controlled quiet hours and break reminders.",
      "Educators should pair interactive tools with prediction and transfer tasks, and use reflection features to strengthen agency without turning vendor analytics into surveillance or learning evidence.",
    ],
    whyItMatters:
      "Industry news signal: OpenAI and Anthropic are making experimentation and reflection visible product features, giving AIEDHK a timely test case for designing AI use around active reasoning, metacognition, privacy, and human agency.",
    sourceUrl: "https://openai.com/index/new-ways-to-learn-math-and-science-in-chatgpt/",
    sourceUrls: [
      {
        label: "OpenAI interactive math and science learning",
        url: "https://openai.com/index/new-ways-to-learn-math-and-science-in-chatgpt/",
      },
      {
        label: "Anthropic Claude reflection beta",
        url: "https://www.anthropic.com/news/reflect-with-claude",
      },
    ],
    createdAt: "2026-07-17",
  },
  {
    id: "aied-024",
    slug: "gpt4-feedback-student-activation-learning-outcomes-higher-education",
    title: "GPT-4 feedback increases student activation and learning outcomes in higher education",
    authors: ["Stephan Geschwind", "Johann Graf Lambsdorff", "Deborah Voss", "Veronika Hackl"],
    venue: "International Journal of Artificial Intelligence in Education",
    year: 2026,
    type: "journal",
    tags: ["AI feedback", "student activation", "higher education"],
    image: "/images/research/covers/aied-024-gpt4-feedback-2026.png",
    imageAlt: "Editorial cover for a higher-education experiment with GPT-4 feedback",
    summaryImage: "/images/research/summary/aied-024-gpt4-feedback-summary.png",
    summaryImageAlt:
      "University students revise macroeconomics answers at a tutorial table while lecturer, peer, and AI feedback pathways remain visibly distinct.",
    summaryAudio: "/audio/research/aied-024-gpt4-feedback-summary.m4a",
    summaryAudioTitle: "Listen to the 500-word paper summary",
    shortSummary:
      "A 2026 IJAIED field experiment finds that individualized GPT-4 feedback sustained voluntary participation and improved the content of students' open-ended macroeconomics answers more than lecturer-only or peer-feedback conditions.",
    fullSummary: `Geschwind, Lambsdorff, Voss, and Hackl investigate whether generative AI can make individualized feedback more scalable in large university courses. Their 2026 open-access IJAIED article reports a lab-in-the-field experiment conducted in undergraduate macroeconomics tutorial classes over one semester. Students answered eight open-ended questions and experienced one of three feedback arrangements: classroom-level lecturer feedback, additional individual feedback from peers, or additional individual feedback generated by GPT-4. The study asks whether the feedback changes student activation and the quality of subsequent answers, rather than only whether students say they like AI.

All groups received lecturer discussion of a sample solution and adaptive feedback on two selected student answers. In the peer-feedback condition, students anonymously rated another student's answer for content and style and wrote suggestions for improvement. In the AI-feedback condition, GPT-4 provided individual scores and qualitative suggestions in a comparable structure. Both individual-feedback formats were designed around three familiar feedback functions: looking back at current performance, clarifying the goal through a sample solution, and pointing forward to improvement.

The researchers operationalized activation in two ways. First, they tracked voluntary participation across the eight tasks; tutorial participation did not count toward the final examination, although students who completed at least seven tasks entered a raffle. Second, they used answer length as an indicator of the effort invested in a task. For learning outcomes, GPT-4 rated the content and style of answers on five-point scales. To make treatment comparisons more consistent, the model rated answers from all three conditions after the course in three separate iterations, and the researchers averaged those ratings.

The AI-feedback condition produced the clearest activation pattern. Participation remained higher over time than in the lecturer-only condition, while peer feedback performed only marginally better than lecturer feedback. Students receiving AI feedback also wrote the longest answers. Because attrition was voluntary and not random, the authors did not rely only on simple averages: their task-to-task analysis used 479 repeated comparisons in which the same student participated in the same condition on consecutive relevant tasks.

For learning outcomes, AI feedback was associated with the strongest improvement in content ratings. Peer feedback did not produce the same advantage, which the authors connect to differences in reliability and completeness: peers sometimes failed to provide feedback, while the AI returned it consistently. The study found no comparable treatment effect on writing style. That distinction matters because it suggests that the intervention supported substantive engagement with macroeconomic answers without automatically improving every dimension of academic writing.

The paper is promising but should be interpreted carefully. The setting was one subject area and one university course, participation was voluntary, attrition differed across conditions, and the outcome measure was improvement in open-ended answers rather than a broad examination of long-term retention or transfer. GPT-4 generated feedback in one condition and also served as the common post-course rater, even though the authors used repeated ratings and prior reliability work to strengthen the measure. These choices make the study more informative than a satisfaction survey, but they do not establish that AI feedback will outperform expert human feedback in every context.

For AIEDHK, the practical lesson is to focus on feedback system design. Individual AI feedback may sustain participation when it is timely, structured, connected to a sample solution, and followed by opportunities to revise. Educators should preserve lecturer oversight, test feedback validity, measure learning with independent assessments, and compare the intervention with realistic alternatives. The contribution is not a claim that GPT-4 replaces teachers. It is evidence that carefully structured AI feedback can extend the reach of tutorial support while keeping course goals and human judgment visible.`,
    keyTakeaways: [
      "The semester-long field experiment compared lecturer-level feedback, individual peer feedback, and individual GPT-4 feedback across eight open-ended macroeconomics tasks.",
      "GPT-4 feedback sustained the highest voluntary participation, elicited the longest answers, and produced the strongest improvement in content ratings; no treatment effect appeared for writing style.",
      "The findings are promising but bounded by one course, non-random attrition, and GPT-4-rated outcomes, so replication with independent assessments and diverse contexts is needed.",
    ],
    whyItMatters:
      "For AIEDHK, this study provides field evidence that structured, timely AI feedback can extend individualized support and student activation, while also showing why lecturer oversight and independent outcome measures must remain part of the design.",
    sourceUrl: "https://doi.org/10.1016/j.ijaied.2026.100014",
    createdAt: "2026-07-17",
  },
  ...researchNewsBackfill20260716,
  {
    id: "aied-023",
    slug: "news-anthropic-claude-for-teachers-k12",
    title: "News: Anthropic launches Claude for Teachers for US K-12 educators",
    authors: ["Anthropic"],
    venue: "Anthropic Education",
    year: 2026,
    type: "policy-ethics",
    tags: ["news", "Claude for Teachers", "K-12 education"],
    image: "/images/research/covers/aied-023-claude-for-teachers-2026.png",
    imageAlt: "Editorial cover for Anthropic's Claude for Teachers launch",
    summaryImage: "/images/research/summary/aied-023-claude-for-teachers-summary.png",
    summaryImageAlt:
      "A teacher plans a standards-aligned lesson with differentiated activity materials, privacy safeguards, and scheduled AI support in an empty K-12 classroom.",
    summaryAudio: "/audio/research/aied-023-claude-for-teachers-summary.m4a",
    summaryAudioTitle: "Listen to the 500-word news summary",
    shortSummary:
      "News item: Anthropic's Claude for Teachers gives verified US K-12 educators free access to premium Claude capabilities, standards-linked curricula, teaching skills, and teacher-only agentic workflows.",
    fullSummary: `Anthropic's July 14 launch of Claude for Teachers is significant Industry news for AIEDHK because it packages generative and agentic AI around teachers' work rather than direct student use. Verified K-12 educators in the United States can receive free access to premium Claude capabilities, a library of teaching skills, and evidence-based curricular resources connected to academic standards in all 50 states. Anthropic says the product is intended to narrow the gap between effective instructional practices and the time teachers have to plan, differentiate, assess, and respond to learners.

The product's curricular connection is central to the announcement. Claude for Teachers uses a Learning Commons connector to access state standards, the smaller competencies beneath each standard, and typical learning progressions. It can also draw on resources including OpenSciEd and Illustrative Mathematics. In practice, a teacher can request a lesson based on high-quality instructional materials, review the generated plan, and revise student-facing resources before using them. A differentiation skill can adapt the same material for learners at different readiness levels while preserving appropriate scaffolds and extension.

Claude for Teachers also includes Claude Code and Cowork, bringing agentic workflows into teacher planning. Anthropic gives examples such as analyzing a teacher-provided folder of roster, diagnostic, attendance, and observation data to support instructional decisions, or scheduling a repeated task that reviews daily exit tickets and prepares an adapted plan for the next day. These examples show the product moving beyond one-off content generation toward ongoing work across files, data, tools, and time. That could reduce routine workload, but it also makes teacher review, data minimization, and clear responsibility essential.

Anthropic presents the service as educator-only, consistent with Claude's 18-and-over policy. The announcement says Claude for Teachers data is not used for model training, student information is covered by a K-12 Data Processing Addendum designed for FERPA compliance, and teachers control what they share. It also notes that this launch is for individual educators; a separate offering for schools and districts is still forthcoming. Verified educators who sign up by June 30, 2027 can receive a full year of free access.

The wider launch includes an AI Fluency for K-12 Teachers course, an open-source repository of teaching skills, new connectors, and plans for an evaluation pilot with Detroit Public Schools Community District. These are useful signals because they put curriculum alignment, teacher learning, privacy, and evaluation beside product access. However, this remains a vendor announcement, not independent evidence that the product improves learning or teacher wellbeing. The quality of the outcome will depend on curriculum fidelity, teacher judgment, local policy, data practices, and whether saved time is actually redirected toward students.

For Hong Kong schools, the immediate product is geographically limited, but the design pattern is relevant. Teacher-facing AI is becoming an integrated workspace linked to standards, instructional materials, class evidence, and recurring workflows. Schools evaluating similar systems should ask whether local curricula and languages are represented, whether teachers can inspect and revise every output, what student data can be connected, and how impact will be evaluated. The important news is not simply free access to Claude. It is the emergence of a governed teacher workbench in which instructional expertise must remain visibly in charge.`,
    keyTakeaways: [
      "News: Claude for Teachers gives verified US K-12 educators free premium access, standards-linked curricula, and teaching skills built around lesson planning and differentiation.",
      "The product includes Claude Code and Cowork for teacher-directed class-data analysis and scheduled recurring workflows, extending AI beyond one-off content generation.",
      "The launch foregrounds teacher-only use, FERPA-oriented data protections, AI fluency, open-source skills, and evaluation, but independent learning-impact evidence is still needed.",
    ],
    whyItMatters:
      "Industry news signal: Claude for Teachers shows teacher-facing AI becoming a standards-connected workbench, giving Hong Kong educators a concrete model to assess for curriculum fit, privacy, teacher control, and evidence of impact.",
    sourceUrl: "https://www.anthropic.com/news/claude-for-teachers",
    createdAt: "2026-07-15",
  },
  {
    id: "aied-022",
    slug: "technology-enhanced-clil-systematic-review-empirical-studies",
    title: "Technology-enhanced content and language integrated learning: A systematic review of empirical studies",
    authors: ["Dongpin Hu", "Juanjuan Chen", "Yan Li", "Minhong Wang"],
    venue: "Educational Research Review",
    year: 2025,
    type: "review",
    tags: ["systematic review", "CLIL", "technology-enhanced language learning"],
    image: "/images/research/covers/aied-022-technology-enhanced-clil-review-2025.png",
    imageAlt: "Editorial cover for a systematic review of technology-enhanced CLIL",
    summaryImage: "/images/research/summary/aied-022-technology-enhanced-clil-review-summary.png",
    summaryImageAlt:
      "Education researchers synthesize international evidence on technology-supported content and language learning while a CLIL science lesson takes place nearby.",
    summaryAudio: "/audio/research/aied-022-technology-enhanced-clil-review-summary.m4a",
    summaryAudioTitle: "Listen to the 500-word paper summary",
    shortSummary:
      "A systematic review of 20 SSCI journal articles maps seven technology types in CLIL and finds limited, uncertain evidence for gains in content knowledge and language achievement.",
    fullSummary: `Hu, Chen, Li, and Wang review how technology has been used in content and language integrated learning, or CLIL, where students learn a subject through a non-native language. The paper addresses an important AIED question: does adding digital technology help learners manage the dual demands of understanding subject content and developing language? Rather than assuming that technology is beneficial, the authors map what has been studied, which tools have been used, what outcomes have been measured, and which designs offer useful examples for practice.

The review searched Web of Science for English-language SSCI journal articles published from 2014 to 2023. From 390 records, the authors retained 20 empirical studies after title, abstract, and full-text screening. Two researchers screened and coded the studies independently, resolving disagreements through discussion; coding agreement was high, with a Kappa value of 0.91. The review classified education level, learning mode, subject domain, learners' first language, language of instruction, language skills, technology type, and cognitive or affective outcomes. For comparative evidence, it also synthesized nine experiments from seven controlled studies using a random-effects model.

The evidence base is concentrated. Fourteen of the 20 studies were conducted in Asia, five in Europe, and one in South America. Three quarters involved tertiary education, and 90 percent used English as the language of instruction. Productive language skills such as speaking and writing received more attention than reading and listening, although many papers did not specify a language-skill focus. The authors identify seven technology categories: telecollaboration tools, online learning platforms, multimedia, virtual learning environments, social-network applications, language tools, and intelligent conversation tools. Telecollaboration was most common, while intelligent chatbots appeared in only one included study.

The outcome evidence is more cautious than the technology range might suggest. All 20 studies reported cognitive outcomes, commonly language knowledge or subject-content knowledge, while eight examined affective outcomes. Only one addressed collaboration and communication, and none assessed higher-order thinking as an outcome. Across the controlled studies, the estimated effect on content knowledge was small at 0.29, with a 95 percent confidence interval from -0.07 to 0.66. The estimated effect on language achievement was 0.16, with a confidence interval from -0.03 to 0.35. Because both intervals include zero and the number of experiments is small, neither estimate provides firm evidence of a positive overall effect.

Three exemplary cases make the design implications more concrete: cooperative digital storytelling in a Taiwanese primary school, an educational chatbot in a Greek secondary-school history unit, and a cloud learning environment in a mainland Chinese university course. Across these examples, technology is most useful when it supports rich input, scaffolding, interaction, purposeful learner output, higher-order activity, and balanced development of both content and language. The chatbot case also showed that novelty or student preference did not automatically produce better achievement.

For Hong Kong educators, the review argues for design discipline. Technology should serve explicit content and language goals, with scaffolds that manage the cognitive load of learning subject matter through another language. Evaluation should include motivation, self-efficacy, interaction, and durable language development, not only immediate knowledge tests. The review is limited to English-language SSCI articles in one database, includes only 20 studies, and groups some EMI work with CLIL, so its estimates should not be treated as final. Its strongest contribution is a practical warning: effective TECLIL depends on pedagogy and evidence, not the presence of a digital tool alone.`,
    keyTakeaways: [
      "The review retained 20 empirical SSCI journal articles from 390 Web of Science records and identified seven technology categories used in CLIL.",
      "Estimated effects were small and uncertain: 0.29 for content knowledge and 0.16 for language achievement, with confidence intervals that included zero.",
      "Effective TECLIL should balance content and language goals through rich input, scaffolding, interaction, learner output, and evaluation of cognitive and affective outcomes.",
    ],
    whyItMatters:
      "For AIEDHK, this review shows that technology-enhanced bilingual learning needs explicit pedagogy, cognitive-load support, and stronger outcome evidence; access to digital tools alone does not guarantee content or language gains.",
    sourceUrl: "https://doi.org/10.1016/j.edurev.2025.100677",
    createdAt: "2026-07-15",
  },
  ...researchNewsBackfill20260714,
  {
    id: "aied-021",
    slug: "news-openai-anthropic-ai-workbenches-chatgpt-claude-science",
    title: "News: OpenAI and Anthropic turn AI assistants into governed workbenches",
    authors: ["OpenAI", "Anthropic"],
    venue: "AI Product",
    year: 2026,
    type: "policy-ethics",
    tags: ["news", "ChatGPT Work", "Claude Science", "Claude Code"],
    image: "/images/research/covers/aied-021-ai-workbenches-openai-anthropic-2026.png",
    imageAlt: "Editorial cover for OpenAI and Anthropic AI workbench product news",
    summaryImage: "/images/research/summary/aied-021-ai-workbenches-openai-anthropic-summary.png",
    summaryImageAlt:
      "Editorial scene of educators, researchers, and developers supervising agentic AI workflows across classroom, science, coding, and governance contexts.",
    summaryAudio: "/audio/research/aied-021-ai-workbenches-openai-anthropic-summary.m4a",
    summaryAudioTitle: "Listen to the 500-word summary",
    shortSummary:
      "News item: OpenAI's GPT-5.6 rollout across ChatGPT Work and Codex, alongside Anthropic's Claude Science and Claude Code, shows AI assistants becoming auditable workbench infrastructure.",
    fullSummary: `This product-news roundup is useful for AIEDHK because OpenAI and Anthropic are both moving AI assistants away from simple chat and toward governed workbenches for extended tasks. OpenAI's current GPT-5.6 guidance describes Sol as a model for complex work across coding, knowledge work, research, cybersecurity, science, computer use, and design. It also says GPT-5.6 availability now spans Work in ChatGPT, Codex, and the OpenAI API. Anthropic's June 30 launch of Claude Science uses similar workbench language for scientific research: a coordinated environment that can integrate tools, produce auditable artifacts, manage compute, and preserve enough history for validation and reproduction. Together, these updates mark a practical product shift that education leaders should track closely.

The OpenAI side matters because GPT-5.6 is not only a stronger answer generator. In managed workspaces, Work in ChatGPT can use Sol, Terra, and Luna, while Codex connects the model family to coding and software workflows. That changes how students, teachers, researchers, and administrators may experience AI. A learner may ask for help with a project plan, data analysis, literature search, code review, or presentation, and the system may increasingly coordinate multiple steps rather than return a single response. For education, that makes process evidence more important: what sources were used, which files changed, which commands ran, and what the human user accepted or rejected.

The Anthropic side makes the same direction visible in research and software. Claude Science is presented as an AI workbench for scientists that integrates common research tools, generates figures and manuscripts with code-backed artifacts, accesses local or remote compute, and uses reviewer agents to check citations, calculations, and traceability. Claude Code is positioned for work directly in a codebase through terminal, IDE, Slack, web, and other surfaces. These products are not education tools in the narrow classroom sense, but they are likely to shape research training, programming education, graduate supervision, and project-based learning because they model how expert work can be delegated, checked, and revised with agents.

The caution is that product capability is not the same as learning impact. A workbench that can complete a workflow can also hide the planning, debugging, reading, and judgment that students need to practice. Stronger agentic systems may make final artifacts look more polished while weakening understanding if educators do not require explanation, version history, source review, and oral defense. They also raise governance questions about connected tools, data residency, institutional permissions, code execution, sensitive research files, and accountability when an agent's output is wrong but persuasive.

For Hong Kong schools and universities, the practical response is to teach workbench literacy, not only prompt literacy. Students need to learn how to define tasks, constrain tools, inspect intermediate outputs, verify citations, review code diffs, and document human decisions. Teachers need assessment formats that reward process records and reflective critique. Institutions need policies for managed workspaces, local data, research compute, and acceptable delegation. The important news signal is therefore not simply that OpenAI and Anthropic have new products. It is that mainstream AI products are becoming environments for delegated action, and AIED practice must make human oversight, reproducibility, and learning evidence central from the start.`,
    keyTakeaways: [
      "News: OpenAI is making GPT-5.6 available across Work in ChatGPT, Codex, and the API, while Anthropic has launched Claude Science and continues to position Claude Code as a multi-surface coding agent.",
      "AI assistants are becoming workbenches that can coordinate research, coding, compute, artifacts, and review rather than only produce chat responses.",
      "AIED adoption should teach workbench literacy: task framing, tool constraints, process evidence, source verification, code review, and accountable human judgment.",
    ],
    whyItMatters:
      "News signal: OpenAI and Anthropic product moves show agentic AI becoming educational and research infrastructure, so AIEDHK should evaluate them through evidence, reproducibility, governance, and learner understanding.",
    sourceUrl: "https://help.openai.com/en/articles/20001354-gpt-5-6-in-chatgpt-codex-and-the-api",
    sourceUrls: [
      {
        label: "OpenAI GPT-5.6",
        url: "https://help.openai.com/en/articles/20001354-gpt-5-6-in-chatgpt-codex-and-the-api",
      },
      {
        label: "Anthropic Claude Science",
        url: "https://www.anthropic.com/news/claude-science-ai-workbench",
      },
      {
        label: "Claude Code",
        url: "https://claude.com/product/claude-code",
      },
    ],
    createdAt: "2026-07-13",
  },
  {
    id: "aied-020",
    slug: "generative-ai-higher-education-ethical-behavioral-chatgpt-adoption",
    title: "Generative AI in higher education: ethical and behavioral factors influencing students' intentions to use ChatGPT",
    authors: ["Nina Rizun", "Ovidiu Niculae Bordean", "Anastasija Nikiforova", "Ioana Natalia Beleiu", "Aleksandra Revina"],
    venue: "Computers and Education Open",
    year: 2026,
    type: "journal",
    tags: ["ChatGPT", "AI ethics", "higher education"],
    image: "/images/research/covers/aied-020-chatgpt-ethics-adoption-2026.png",
    imageAlt: "Editorial cover for ethical and behavioral factors in students' ChatGPT adoption",
    summaryImage: "/images/research/summary/aied-020-chatgpt-ethics-adoption-summary.png",
    summaryImageAlt:
      "Editorial classroom scene showing students evaluating generative AI adoption through privacy, explainability, trust, social influence, and academic integrity.",
    summaryAudio: "/audio/research/aied-020-chatgpt-ethics-adoption-summary.m4a",
    summaryAudioTitle: "Listen to the 500-word summary",
    shortSummary:
      "A 2026 open-access study of 344 European students connects ChatGPT adoption in higher education with explainability, privacy, trust, social influence, and perceived control.",
    fullSummary: `Rizun, Bordean, Nikiforova, Beleiu, and Revina study a practical question for universities: what makes students intend to use ChatGPT for academic tasks, and how do ethical concerns fit into that decision? The paper is useful for AIEDHK because it does not treat generative AI adoption as a simple preference or novelty effect. Instead, it connects student intention with ethical trust factors, technology acceptance, planned behavior, and social influence. That gives educators a better vocabulary for discussing why students adopt AI tools and what kinds of support or safeguards may actually change behavior.

The study develops and tests an integrated model using survey data from 344 students in Estonia, Germany, Poland, and Romania. Its framework combines Fairness, Accountability, Transparency and Ethics in AI, the Technology Acceptance Model, the Theory of Planned Behavior, and the Unified Theory of Acceptance and Use of Technology. This combination matters because higher education use of ChatGPT is both technical and social. Students judge whether the tool is useful, whether they feel capable of using it, whether teachers and peers normalize its use, and whether they trust the system's privacy, explainability, and fairness.

One important finding is that ethical concerns shape trust, but trust itself does not directly drive students' intention to use ChatGPT. Explainability and privacy are reported as the strongest predictors of trust, while trust significantly affects perceived performance. In plain terms, students may care about whether ChatGPT feels understandable and privacy-respecting, but their decision to use it is more strongly shaped by whether they believe it will help them perform and whether they feel able and socially permitted to use it. That is a useful warning for institutions that rely only on abstract ethics statements.

The paper also emphasizes social influence and perceived behavioral control as key adoption drivers. University professors matter because their guidance helps define whether ChatGPT use is legitimate, expected, risky, or academically inappropriate. Perceived control matters because students who feel capable of using ChatGPT are more likely to adopt it. For AIEDHK, this suggests that responsible AI adoption cannot be handled only through bans or general policy notices. Students need concrete examples, boundaries, guided practice, and assessment rules that explain what good use looks like in a course.

The practical implication for Hong Kong higher education is that AI ethics and AI literacy should be designed together. Privacy, explainability, academic integrity, and fairness need to be taught through actual learning tasks, not isolated compliance messages. Teachers need course-level guidance so students know when AI use is permitted, when it must be disclosed, and how it should support learning rather than replace it. Product teams should also notice the model's message: trust is built through explainability and privacy, but adoption depends on performance, social norms, and student confidence. AIED systems should therefore make responsible use easy to understand, easy to practice, and visible enough for teachers to support.`,
    keyTakeaways: [
      "The study links ChatGPT adoption with ethics, technology acceptance, planned behavior, and social influence rather than treating usage as novelty alone.",
      "Explainability and privacy strengthen trust, but social influence and perceived behavioral control are stronger practical drivers of student adoption.",
      "Universities should combine AI ethics, AI literacy, course-level guidance, and transparent assessment rules if they want responsible ChatGPT use.",
    ],
    whyItMatters:
      "AIEDHK can use this paper to design AI adoption guidance that connects student confidence, teacher norms, privacy, explainability, and academic integrity instead of treating ethics as a separate policy layer.",
    sourceUrl: "https://doi.org/10.1016/j.caeo.2026.100336",
    createdAt: "2026-07-13",
  },
  ...researchNewsBackfill20260711To0712,
  {
    id: "aied-019",
    slug: "news-openai-gpt-5-6-codex-in-chatgpt-agentic-learning",
    title: "News: OpenAI launches GPT-5.6 and brings Codex into ChatGPT",
    authors: ["OpenAI"],
    venue: "OpenAI Product",
    year: 2026,
    type: "policy-ethics",
    tags: ["news", "GPT-5.6", "Codex in ChatGPT"],
    image: "/images/research/covers/aied-019-openai-gpt-5-6-codex-2026.png",
    imageAlt: "Editorial cover for the public GPT-5.6 launch and Codex inside ChatGPT",
    summaryImage: "/images/research/summary/aied-019-openai-gpt-5-6-codex-summary.png",
    summaryImageAlt:
      "Science-editorial scene of learners and educators directing agentic AI workflows with planning, research, review, and human oversight.",
    summaryAudio: "/audio/research/aied-019-openai-gpt-5-6-codex-summary.m4a",
    summaryAudioTitle: "Listen to the 500-word summary",
    shortSummary:
      "News item: OpenAI has made GPT-5.6 generally available across ChatGPT, Codex, and the API while bringing the Codex agent directly into ChatGPT.",
    fullSummary: `OpenAI's July 9 release of GPT-5.6 is significant for artificial intelligence in education because it combines a more capable model family with a broader shift in how people use AI. OpenAI says GPT-5.6 is now generally available across ChatGPT, Codex, and the OpenAI API. The family includes Sol as the flagship model, Terra as a balanced option for everyday work, and Luna as the fastest and most affordable tier. The release emphasizes stronger performance per token, improved computer use, better design judgment, and more reliable end-to-end knowledge work. For education, the important change is not only a higher benchmark score. It is the growing ability of one model family to research, create, inspect, revise, and coordinate tools across a complete task.

The second part of the news is the placement of Codex inside ChatGPT. OpenAI describes Codex as the same coding agent now available in ChatGPT, while remaining connected across the editor and terminal through a ChatGPT account. Codex can run multi-step engineering work, use isolated worktrees, apply reusable Skills, schedule background tasks, and coordinate multiple agents. This moves the familiar ChatGPT interface closer to an agentic workspace. A learner or educator is no longer limited to asking for an explanation or a draft. They can potentially delegate a longer workflow that gathers context, produces an artifact, checks the result, and returns evidence of what changed.

For AIED, this creates real opportunities. GPT-5.6 is presented as stronger at coding, browsing, computer use, scientific work, documents, spreadsheets, presentations, and interactive visual explanations. Those capabilities could support project-based learning, programming education, research apprenticeships, data analysis, multilingual content development, and teacher preparation. Codex-style workflows can also make process visible through plans, terminal output, diffs, tests, and review checkpoints. Used well, that evidence can help students examine how an AI system approached a task instead of treating the final answer as magic. It may also help educators design authentic tasks in which students direct, critique, and improve an agent's work.

The same capabilities increase the need for careful educational design. An agent that completes an entire workflow can hide the thinking that learners are meant to practice. Fast production may weaken planning, debugging, source evaluation, writing, or reflection if students accept finished artifacts without understanding them. Access also differs by plan and model tier, raising equity questions. Institutions must consider privacy, connected-tool permissions, assessment validity, provenance, and the possibility that multi-agent systems produce polished but poorly understood work. OpenAI's product claims and benchmarks are useful evidence about capability, but they are not independent proof of improved learning outcomes.

For Hong Kong schools and universities, the practical response should be staged and evidence-informed. AI literacy now needs to include agent literacy: how to define a task, constrain tools, inspect intermediate work, verify sources, review changes, and decide what must remain human judgment. Assessment can require process records, oral explanation, version history, and reflection on rejected AI suggestions. Teachers need supported time to test workflows before adopting them at scale, while institutions need clear rules for student data and connected services. The broader lesson is that GPT-5.6 and Codex in ChatGPT move educational AI from answer generation toward delegated action. AIEDHK should track that transition through learning evidence, human oversight, and local governance rather than capability excitement alone.`,
    keyTakeaways: [
      "News: GPT-5.6 is generally available across ChatGPT, Codex, and the OpenAI API.",
      "Codex in ChatGPT shifts familiar chat interaction toward multi-step agentic work with tools, review, and background execution.",
      "AIED adoption should teach agent literacy and preserve process evidence, teacher oversight, equity, privacy, and assessment validity.",
    ],
    whyItMatters:
      "News signal: GPT-5.6 and Codex in ChatGPT make agentic AI a mainstream education issue, requiring learning designs that combine delegated work with verification, reflection, and accountable human judgment.",
    sourceUrl: "https://openai.com/index/gpt-5-6/",
    createdAt: "2026-07-10",
  },
  ...researchNewsBackfill20260707To0709,
  {
    id: "aied-018",
    slug: "news-openai-learning-outcomes-measurement-suite-chatgpt-education",
    title: "News: OpenAI adds a Learning Outcomes Measurement Suite to the ChatGPT Education evidence agenda",
    authors: ["OpenAI"],
    venue: "OpenAI Education",
    year: 2026,
    type: "policy-ethics",
    tags: ["news", "ChatGPT Education", "learning outcomes"],
    image: "/images/research/covers/aied-018-openai-learning-outcomes-2026.png",
    imageAlt: "Editorial cover for OpenAI ChatGPT Education and learning outcomes measurement news",
    summaryImage: "/images/research/summary/aied-018-openai-learning-outcomes-summary.png",
    summaryImageAlt:
      "Premium editorial illustration of ChatGPT Education, learning outcomes measurement, classroom evidence, teacher oversight, and responsible AI adoption.",
    summaryAudio: "/audio/research/aied-018-openai-learning-outcomes-summary.m4a",
    summaryAudioTitle: "Listen to the 500-word summary",
    shortSummary:
      "News item: OpenAI's Learning Outcomes Measurement Suite pushes ChatGPT Education toward evidence gathering, not only access, by studying how AI use relates to measurable learning.",
    fullSummary: `OpenAI's Learning Outcomes Measurement Suite is a useful Research News item because it makes the ChatGPT Education story more evidence-oriented. Earlier education announcements have focused on access, managed workspaces, teacher support, and national deployment. This update asks a harder question: how should schools, universities, researchers, and AI providers understand whether tools such as ChatGPT are helping students learn? For AIEDHK, that shift matters because education leaders need more than adoption numbers. They need evidence about learning processes, durable skill development, teacher workload, assessment integrity, and equity.

The announcement presents the suite as a set of tools for studying AI and learning outcomes rather than as a finished proof that ChatGPT improves education. That distinction is important. OpenAI is positioning ChatGPT Education inside an evidence agenda: design measurement methods, work with education partners, examine student and teacher use, and connect product decisions to learning impact. This is a different kind of vendor news from a feature launch. It signals that AI providers know education systems will increasingly ask for outcome evidence before scaling managed AI workspaces or classroom tools.

The practical value for AIEDHK is the measurement framing. ChatGPT Education will not be judged only by whether students like it or whether teachers can save time. It will also be judged by whether students retain knowledge, improve reasoning, revise work more thoughtfully, build AI literacy, and learn when to question a model. Learning-outcomes work also has to handle difficult attribution. A student may use ChatGPT alongside teachers, peers, textbooks, school platforms, and prior knowledge. A serious measurement suite therefore needs careful study design, transparent limits, and attention to context rather than simple before-and-after claims.

The news should be read with caution because it is still an OpenAI perspective. A measurement suite designed by a vendor can support useful research, but independent validation remains essential. Schools and universities should ask who defines the outcomes, what data is collected, how student privacy is protected, how comparison groups are handled, and whether negative or mixed results will be visible. For Hong Kong, those questions are especially practical because multilingual classrooms, high-stakes assessment, parental trust, and school procurement rules all shape what counts as responsible evidence.

The broader signal is that ChatGPT Education is moving into a new phase: from access and experimentation toward evidence, governance, and accountable implementation. AIEDHK can use this news to track whether AI education products are building credible learning measurement into the deployment model. The practical takeaway is not that every school should wait for perfect proof. It is that pilots should be designed from the start with measurable learning questions, teacher review, privacy safeguards, and public clarity about what the AI system is expected to improve.`,
    keyTakeaways: [
      "News: OpenAI is connecting ChatGPT Education to learning-outcomes measurement rather than access alone.",
      "The measurement agenda should include durable learning, AI literacy, teacher workload, and responsible classroom use.",
      "AIEDHK should treat vendor measurement tools as useful signals while still asking for independent validation and local evidence.",
    ],
    whyItMatters:
      "News signal: AIEDHK can use this ChatGPT Education update to frame AI adoption around measurable learning, privacy-aware evidence, and independent evaluation.",
    sourceUrl: "https://openai.com/index/understanding-ai-and-learning-outcomes/",
    createdAt: "2026-07-06",
  },
  {
    id: "aied-017",
    slug: "metacognitive-engagement-student-genai-interaction-motivation-roles",
    title: "How motivation and roles influence metacognitive engagement in student-GenAI interaction",
    authors: ["Yiran Cui", "Wanxin Yan", "Thomas K. F. Chiu", "Taira Nakajima"],
    venue: "International Journal of Educational Technology in Higher Education",
    year: 2026,
    type: "journal",
    tags: ["metacognition", "GenAI", "student engagement"],
    image: "/images/research/covers/aied-017-metacognitive-genai-engagement-2026.png",
    imageAlt: "Editorial cover for metacognitive engagement in student-GenAI interaction",
    summaryImage: "/images/research/summary/aied-017-metacognitive-genai-engagement-summary.png",
    summaryImageAlt:
      "Premium editorial illustration of students interacting with generative AI through motivation, roles, metacognitive monitoring, reflection, and strategy revision.",
    summaryAudio: "/audio/research/aied-017-metacognitive-genai-engagement-summary.m4a",
    summaryAudioTitle: "Listen to the 500-word summary",
    shortSummary:
      "A 2026 open-access IJETHE study examines how students' motivation and assumed roles during GenAI dialogue shape metacognitive engagement, monitoring, and learning strategy.",
    fullSummary: `Cui, Yan, Chiu, and Nakajima study an issue that sits at the center of generative AI in education: students do not learn from AI interaction simply because the tool can answer questions. They learn when the interaction pushes them to plan, monitor, evaluate, and revise their own thinking. The paper is useful for AIEDHK because it treats student-GenAI dialogue as a metacognitive activity shaped by motivation and roles. That is more precise than the common question of whether students use ChatGPT often. It asks what kind of learner stance the interaction encourages.

The study focuses on how motivation and role-taking influence metacognitive engagement during student interaction with generative AI. This matters because GenAI tools can place students in very different positions. A student may behave as a passive recipient of answers, a task manager asking for quick completion, a critic checking the model's claims, a collaborator refining ideas, or a learner using the dialogue to understand gaps in knowledge. The educational difference between those roles is large. The same AI response can support learning in one role and weaken learning in another if the student stops evaluating, explaining, or planning.

For AIEDHK, the strongest contribution is the shift from tool access to interaction quality. The paper points toward design and teaching routines that make metacognition visible. Students need prompts and tasks that ask them to state goals, compare alternatives, justify why they accept or reject AI suggestions, and reflect on what changed in their understanding. Teachers need ways to see not only the final product, but also the student's questioning, monitoring, and revision process. Product teams can translate this into interface patterns such as reflection checkpoints, role prompts, evidence requests, and revision histories.

The motivation dimension is equally important. If students are motivated mainly by speed or performance pressure, GenAI may become a shortcut for producing acceptable work. If they are motivated by mastery, curiosity, or self-improvement, the same tool can become a partner for testing understanding and improving strategy. The paper therefore supports a balanced adoption message: GenAI can be educationally valuable, but only when learning tasks and classroom norms reward thinking with the model rather than outsourcing thinking to the model.

The study also has practical implications for Hong Kong classrooms and universities. High assessment pressure, multilingual learning, and unequal AI confidence can all shape the roles students adopt when using GenAI. AIEDHK can use this paper to evaluate whether AI learning tools build metacognitive habits: planning, monitoring, critique, revision, and self-explanation. The takeaway is that responsible GenAI education should not only teach students how to prompt. It should teach them how to position themselves as reflective learners who can question the model, manage their motivation, and make their own reasoning stronger.`,
    keyTakeaways: [
      "Student-GenAI learning depends on metacognitive engagement, not only access to a capable model.",
      "Motivation and learner roles shape whether GenAI supports reflection or becomes a shortcut.",
      "AIED tools should expose planning, monitoring, critique, and revision rather than only final answers.",
    ],
    whyItMatters:
      "AIEDHK can use this paper to connect GenAI classroom adoption with metacognition, learner agency, and assessment designs that value process evidence.",
    sourceUrl: "https://doi.org/10.1186/s41239-026-00610-z",
    createdAt: "2026-07-06",
  },
  {
    id: "aied-016",
    slug: "news-openai-chatgpt-education-opportunity-ai-capability-gap",
    title: "News: OpenAI frames ChatGPT Education as an AI opportunity and capability-gap strategy",
    authors: ["OpenAI"],
    venue: "OpenAI Education",
    year: 2026,
    type: "policy-ethics",
    tags: ["news", "ChatGPT Education", "AI capability"],
    image: "/images/research/covers/aied-016-openai-education-opportunity-2026.png",
    imageAlt: "Editorial cover for OpenAI ChatGPT Education and AI capability gap news",
    summaryImage: "/images/research/summary/aied-016-openai-education-opportunity-summary.png",
    summaryImageAlt:
      "Premium editorial illustration of ChatGPT Education, student AI capability building, institutional access, teacher support, and responsible opportunity.",
    summaryAudio: "/audio/research/aied-016-openai-education-opportunity-summary.m4a",
    summaryAudioTitle: "Listen to the 500-word summary",
    shortSummary:
      "News item: OpenAI's March 2026 education update positions ChatGPT Edu and related education tools as part of a strategy to close AI capability gaps for students and institutions.",
    fullSummary: `OpenAI's March 2026 update on AI and education is a useful Research News item because it shifts the ChatGPT Education story from product access to capability building. The article argues that AI access is becoming unevenly distributed across learners, institutions, and labor markets. In that framing, ChatGPT Edu is not only a managed university workspace. It is part of a broader attempt to help students, educators, and institutions develop practical AI fluency before the gap between confident AI users and everyone else becomes harder to close.

The update matters because it links education adoption to opportunity rather than novelty. OpenAI describes a world in which AI can help people learn faster, create more, and participate in new forms of work, but only if education systems deliberately teach students how to use the tools well. That is a different message from early ChatGPT school debates, which often focused on cheating, bans, or one-off classroom experiments. This news item instead presents ChatGPT Education as an institutional readiness problem: access, training, examples, professional support, responsible use, and measurement all have to move together.

For AIEDHK, the most important signal is the capability-gap language. If students with strong AI literacy can draft, code, research, revise, and analyze more effectively, then schools and universities cannot treat AI as an optional add-on for a few motivated users. They need structured learning pathways, teacher-facing guidance, and governance that lets students practice safely. OpenAI's update also places ChatGPT Edu beside a wider set of education initiatives, including student support, educator resources, AI literacy efforts, learning-outcomes work, and institutional partnerships. The bundle is important because AI education infrastructure is increasingly sold as an ecosystem rather than a single chatbot subscription.

The same update should be read carefully. It is a vendor perspective, not independent evidence that ChatGPT Education improves learning outcomes or reduces inequality. OpenAI's opportunity framing is useful, but it also raises questions for local education leaders. Which students benefit first? How are teachers trained? What data are protected? How do schools avoid replacing deep learning with fast production? What counts as measurable AI literacy? These questions are especially relevant in Hong Kong, where multilingual learning, high-stakes assessment, school procurement, and parent trust all shape adoption.

The broader lesson is that ChatGPT Education is becoming part of a policy conversation about readiness for an AI-shaped economy. AIEDHK can use this news to track how global providers are defining AI fluency, how institutions are being encouraged to deploy managed workspaces, and where independent research still needs to test the claims. The practical takeaway is not simply to give every learner an account. It is to build an evidence-informed pathway where students learn to question outputs, improve prompts, cite sources, protect data, and use AI as a thinking tool under teacher and institutional guidance.`,
    keyTakeaways: [
      "News: OpenAI is framing ChatGPT Education around AI fluency, access, and opportunity gaps.",
      "ChatGPT Edu is presented as part of a wider institutional package that includes training, responsible use, and learning-outcomes work.",
      "AIEDHK should separate the opportunity narrative from evidence of learning impact and local governance readiness.",
    ],
    whyItMatters:
      "News signal: AIEDHK can use this ChatGPT Education update to ask how Hong Kong institutions should teach AI fluency while protecting equity, assessment integrity, and student data.",
    sourceUrl: "https://openai.com/index/ai-education-opportunity/",
    createdAt: "2026-06-29",
  },
  {
    id: "aied-015",
    slug: "chatgpt-supported-efl-writing-ai-literacy-learner-autonomy",
    title: "AI literacy and mediated learner autonomy in ChatGPT-supported EFL writing: a qualitative study at a Palestinian university",
    authors: ["Bilal Hamamra", "Asma Abdullah", "Sanadil Alawi"],
    venue: "International Journal of Educational Technology in Higher Education",
    year: 2026,
    type: "journal",
    tags: ["AI literacy", "ChatGPT", "EFL writing"],
    image: "/images/research/covers/aied-015-efl-chatgpt-ai-literacy-2026.png",
    imageAlt: "Editorial cover for ChatGPT-supported EFL writing and AI literacy",
    summaryImage: "/images/research/summary/aied-015-efl-chatgpt-ai-literacy-summary.png",
    summaryImageAlt:
      "Premium editorial illustration of EFL writing with ChatGPT support, AI literacy, learner autonomy, revision, teacher mediation, and critical prompting.",
    summaryAudio: "/audio/research/aied-015-efl-chatgpt-ai-literacy-summary.m4a",
    summaryAudioTitle: "Listen to the 500-word summary",
    shortSummary:
      "A 2026 qualitative study follows Palestinian undergraduates using ChatGPT in EFL writing, showing how AI literacy, teacher mediation, and learner autonomy develop together.",
    fullSummary: `Hamamra, Abdullah, and Alawi study a question that is becoming central to AI-supported language learning: how do students move from simply using ChatGPT to becoming more autonomous, critical, and literate users of AI in writing? The paper is useful for AIEDHK because it treats ChatGPT-supported writing as a mediated learning process rather than a simple productivity tool. The study follows 37 third-year English majors at a Palestinian university in a blended English-as-a-foreign-language writing course, using student journals, writing samples, semi-structured interviews, and thematic analysis to understand what changed during the intervention.

The paper's strongest contribution is its connection between AI literacy and learner autonomy. Students did not automatically become independent because ChatGPT was available. Instead, autonomy developed through guided practice, reflection, and teacher mediation. The authors show students learning how to ask better prompts, compare suggestions with their own intentions, revise rather than copy, and judge when AI feedback was useful or insufficient. That distinction matters because many education discussions treat AI use as either cheating or assistance. This article offers a more productive middle position: ChatGPT can support writing development when students learn to use it as a scaffold for thinking and revision.

The qualitative design is also important. Student journals and interviews make visible the learning process behind final texts. Early use can involve dependence on AI output, especially when learners are uncertain about grammar, vocabulary, organization, or academic style. Over time, with structured classroom mediation, some students begin to treat ChatGPT as a dialogic partner: they ask for alternatives, evaluate explanations, refine drafts, and make final choices themselves. For AIEDHK, that process is directly relevant to product design. A writing tool should not only produce fluent English. It should help learners notice patterns, compare revisions, explain choices, and gradually take more responsibility for the text.

The article also gives a useful warning. AI literacy is not just a technical skill such as writing prompts. It includes awareness of reliability, overreliance, authorship, critical evaluation, and the student's own learning goals. In multilingual and EFL settings, the temptation to accept polished AI text can be strong because the output may look more academically confident than the learner's draft. That means teachers need visible routines for attribution, reflection, oral defense, draft history, and metacognitive explanation. Without those routines, AI-supported writing may improve surface quality while weakening durable language development.

For Hong Kong, the paper is especially relevant because English writing, multilingual identity, assessment pressure, and AI access intersect in everyday classrooms. AIEDHK can use this study to evaluate student-facing writing assistants through a clear lens: does the system make learners more capable writers over time, or does it merely make better-looking text easier to submit? The practical direction is a mediated model of AI writing support, where students learn prompt strategy, evidence checking, self-revision, and responsible authorship under teacher guidance.`,
    keyTakeaways: [
      "ChatGPT-supported writing needs teacher mediation if it is to build autonomy rather than dependence.",
      "AI literacy includes critical evaluation, authorship judgment, prompt strategy, and awareness of overreliance.",
      "Writing tools should help learners revise and explain choices, not only produce fluent final text.",
    ],
    whyItMatters:
      "AIEDHK can use this paper to evaluate AI writing support in multilingual classrooms through autonomy, critical AI literacy, and teacher-guided revision routines.",
    sourceUrl: "https://doi.org/10.1186/s41239-026-00597-7",
    createdAt: "2026-06-29",
  },
  {
    id: "aied-014",
    slug: "news-openai-education-for-countries-chatgpt-edu-deployments",
    title: "News: OpenAI expands ChatGPT Education through national ChatGPT Edu deployments",
    authors: ["OpenAI"],
    venue: "OpenAI Global Affairs",
    year: 2026,
    type: "policy-ethics",
    tags: ["news", "ChatGPT Education", "national deployment"],
    image: "/images/research/covers/aied-014-openai-countries-2026-v2.png",
    imageAlt:
      "Education leaders planning national ChatGPT Edu deployments across connected campuses on a physical map",
    summaryImage: "/images/research/summary/aied-014-openai-countries-summary.png",
    summaryImageAlt:
      "Premium editorial illustration of national ChatGPT Education deployment through institutions, teacher training, localization, evidence measurement, and governance.",
    summaryAudio: "/audio/research/aied-014-openai-countries-summary.m4a",
    summaryAudioTitle: "Listen to the 500-word summary",
    shortSummary:
      "News item: OpenAI's Education for Countries update reframes ChatGPT Education as government-led deployment, teacher training, localized tools, and learning-outcomes research rather than simple account access.",
    fullSummary: `OpenAI's May 2026 Education for Countries update is a useful Research News item because it shows ChatGPT Education moving from single-school adoption toward national and system-level deployment. The announcement describes OpenAI's first country cohort and Singapore's entry into the program, with a model built around research-driven deployment, localized AI tools, and teacher training. That makes the item different from the existing ChatGPT for Teachers entry. The earlier news was about a teacher workspace product. This one is about public-sector implementation architecture: ministries, universities, local partners, educator enablement, and evidence gathering.

The most important shift is that OpenAI presents ChatGPT Edu as part of a national education strategy rather than a standalone subscription. Estonia is described as running a nationwide, research-driven ChatGPT Edu deployment through the AI Leap Foundation and its Ministry of Education, reaching more than 20,000 students and 4,600 teachers. OpenAI also says the work includes localization, educator upskilling, and collaboration with AI Leap, the University of Tartu, and Stanford to study real classroom impact. In Kazakhstan, the update reports a national ChatGPT Edu deployment across all 20 regions, large-scale educator readiness training, and high early educator use. These details matter because they turn product adoption into an implementation and evaluation problem.

For AIEDHK, the news is most valuable as a governance signal. OpenAI's framing combines secure access to ChatGPT, Codex, and API tools with learning measurement, teacher professional development, and local adaptation. That bundle is increasingly what education leaders will expect from AI vendors: not only model capability, but evidence, training, privacy posture, localization, and a credible account of how teachers stay central. The Singapore section reinforces the same point by emphasizing Ministry of Education and GovTech use cases, mother tongue language learning, practical workshops, and teacher-driven responsible adoption.

This news should also be read cautiously. OpenAI is reporting early program progress, not independent proof that national ChatGPT Edu deployments improve learning outcomes. The stated research partnerships and Learning Outcomes Measurement Suite are important because they create a path to evidence, but AIEDHK should still separate deployment scale from educational effectiveness. For Hong Kong, the relevant questions are local: what data would be collected, which languages and curricula would be supported, how teachers would be trained, what student safeguards would apply, and how schools would review impact before expanding use.

The broader lesson is that ChatGPT Education is becoming a policy, procurement, and research-infrastructure topic. If education systems adopt AI at country scale, they need pilots, measurement plans, teacher communities, localization standards, and transparent boundaries around student data. AIEDHK can use this news to track how global AI providers are packaging education offerings and to ask what evidence Hong Kong should require before similar system-level deployment.`,
    keyTakeaways: [
      "News: ChatGPT Education is being positioned as national infrastructure, not only individual access.",
      "OpenAI links ChatGPT Edu deployment with localization, teacher training, and learning-outcomes research.",
      "AIEDHK should treat deployment scale as a prompt for evidence and governance questions, not as proof of impact.",
    ],
    whyItMatters:
      "News signal: AIEDHK can use this OpenAI ChatGPT Education update to frame national AI adoption around teacher enablement, local evidence, and accountable deployment.",
    sourceUrl: "https://openai.com/index/the-next-phase-of-education-for-countries/",
    createdAt: "2026-06-26",
  },
  {
    id: "aied-013",
    slug: "generative-ai-programming-education-literature-review",
    title: "Literature Review on the Integration of Generative AI in Programming Education",
    authors: ["Jemimah Nathaniel", "Solomon Sunday Oyelere", "Jarkko Suhonen", "Matti Tedre"],
    venue: "International Journal of Artificial Intelligence in Education",
    year: 2025,
    type: "review",
    tags: ["programming education", "generative AI", "assessment"],
    image: "/images/research/covers/aied-013-genai-programming-2025.png",
    imageAlt: "Editorial cover for a review of generative AI in programming education",
    summaryImage: "/images/research/summary/aied-013-genai-programming-summary.png",
    summaryImageAlt:
      "Premium tabletop illustration of generative AI programming education with coding practice, assessment integrity, debugging, accessibility, and curriculum safeguards.",
    summaryAudio: "/audio/research/aied-013-genai-programming-summary.m4a",
    summaryAudioTitle: "Listen to the 500-word summary",
    shortSummary:
      "An open-access IJAIED review of 40 empirical studies on GenAI in programming education, focusing on curriculum alignment, assessment, higher-order thinking, and the risk of overreliance.",
    fullSummary: `Nathaniel, Oyelere, Suhonen, and Tedre review a question that is now central to computer science education: how can generative AI tools be integrated into programming education without weakening students' foundational logic, problem solving, and higher-order thinking skills? The paper is useful for AIEDHK because it moves beyond generic enthusiasm for ChatGPT or Copilot. It asks whether the tools are embedded in teaching methods, assessment routines, and learning processes that still require students to understand code rather than only generate it.

The review synthesizes 40 empirical studies using PRISMA 2020 and Kitchenham-style review methods. Its focus is not simply whether GenAI can solve programming tasks. Instead, it examines how studies connect GenAI tools with programming curricula, teaching methods, assessment designs, integration processes, and student skill development. That framing is important because programming education has a long history of intelligent tutoring systems, automated feedback, Parsons problems, code explanation tools, and step-based support. GenAI adds flexibility and natural-language interaction, but it also increases the risk that learners accept generated code without understanding algorithms, syntax, data structures, or debugging logic.

The paper's findings are deliberately implementation-focused. The authors argue that successful integration depends on intentional teaching strategies, thoughtfully designed assessments, and structured integration processes. They also identify barriers: limited accessibility support, insufficient bias mitigation, weak curriculum alignment, and tool selection driven by availability rather than educational fit. These are practical concerns for any school or university considering AI-assisted coding. A tool that improves productivity for experienced developers can still be harmful for novice learners if it bypasses the struggle needed to build mental models.

The review also proposes a GenAI-Ped framework that combines self-regulated learning, universal design principles, prompt-engineering support, and iterative feedback. For AIEDHK, this is the most actionable contribution. It suggests that GenAI in coding courses should be framed as a guided learning partner, not an answer machine. Students need orientation on when to ask for help, how to inspect generated code, how to explain a solution, and how to reflect on what they have learned. Teachers need assessment formats that reveal reasoning, not only final code output. Product teams need interfaces that encourage explanation, comparison, revision, and metacognitive checks.

The paper is especially relevant for Hong Kong because programming education is multilingual, high-stakes, and often linked to future workforce claims. GenAI coding support can make programming more accessible, but only if it is aligned with local curricula, language needs, teacher capacity, and assessment expectations. AIEDHK can use this review to evaluate AI coding tutors, coding assistants, and student copilots through a clear test: does the system help learners develop durable programming understanding, or does it mainly make correct-looking code easier to obtain?`,
    keyTakeaways: [
      "GenAI coding tools need curriculum alignment, not only strong code-generation performance.",
      "Assessment should check reasoning, debugging, and programming logic rather than final code alone.",
      "The GenAI-Ped framework points toward guided, inclusive, self-regulated AI use in coding courses.",
    ],
    whyItMatters:
      "AIEDHK can use this review as a practical lens for AI coding tutors and copilots: preserve programming logic, higher-order thinking, teacher oversight, and inclusive access.",
    sourceUrl: "https://doi.org/10.1007/s40593-025-00524-3",
    createdAt: "2026-06-25",
  },
  {
    id: "aied-012",
    slug: "openai-chatgpt-for-teachers-education-workspace",
    title: "OpenAI introduces ChatGPT for Teachers as a secure education workspace",
    authors: ["OpenAI"],
    venue: "OpenAI News",
    year: 2025,
    type: "policy-ethics",
    tags: ["ChatGPT Education", "teacher support", "responsible AI"],
    image: "/images/research/covers/aied-012-openai-teachers-2025.png",
    imageAlt: "Editorial cover for a teacher-led ChatGPT education workspace",
    summaryImage: "/images/research/summary/aied-012-openai-teachers-summary.png",
    summaryImageAlt:
      "Premium tabletop illustration of a secure teacher AI workspace with lesson planning, collaboration, privacy controls, multilingual materials, and professional learning.",
    summaryAudio: "/audio/research/aied-012-openai-teachers-summary.m4a",
    summaryAudioTitle: "Listen to the 500-word summary",
    shortSummary:
      "OpenAI's ChatGPT for Teachers signals a shift from general AI access toward school-managed workspaces with privacy controls, teacher collaboration, and AI literacy support.",
    fullSummary: `OpenAI's ChatGPT for Teachers is a useful Research News item because it shows how consumer generative AI is being repackaged for education as institutional infrastructure. The announcement describes a secure ChatGPT workspace for verified U.S. K-12 educators, with school and district leaders able to bring staff into a managed account. That matters because many early uses of ChatGPT in schools happened through individual accounts, informal sharing, and unclear governance. A workspace model moves the question from "Can teachers use ChatGPT?" toward "How should schools manage AI access, privacy, collaboration, and professional learning?"

The education significance is in the product framing. OpenAI presents the service as support for everyday teacher work: adapting classroom materials, using files and connected tools, preparing lessons, collaborating with colleagues, and learning from teacher examples. These are not exotic AI tasks. They are routine planning, adaptation, explanation, and production workflows that already consume teacher time. For AIEDHK, this helps connect generative AI adoption to teacher workload and professional agency rather than only student-facing tutoring. The product is positioned as a tool teachers use to prepare, reflect, and coordinate, not as a replacement for classroom judgment.

The governance layer is equally important. The announcement emphasizes education-grade privacy, school or district administration, role-based controls, SSO, and default non-use of shared workspace content for model training. It also links the release to an AI Literacy Blueprint for school leaders and policymakers. These details are worth tracking because they show how vendor education offerings increasingly combine model access, compliance posture, teacher enablement, and institutional messaging. The value proposition is no longer just model capability. It is the bundle of security, administration, professional development, and examples that makes adoption plausible at scale.

For Hong Kong and multilingual school contexts, the item should be read as a signal rather than a direct deployment template. The product is currently framed for verified U.S. K-12 educators, and local schools would still need to consider data protection law, procurement expectations, language policy, curriculum alignment, assessment norms, and teacher training. AIEDHK can use the news to ask what an education-grade AI workspace should include for Hong Kong: admin controls, teacher-owned prompts and templates, multilingual material adaptation, school-approved content boundaries, parent communication, and clear policies for student data.

The broader lesson is that AI in education is moving from experiment to managed workflow. Tools such as ChatGPT for Teachers will succeed or fail not only on output quality, but on whether teachers trust the workspace, whether leaders provide time and guidance, and whether institutions can define appropriate uses. Research News should therefore track these launches beside journal papers. They shape the practical conditions under which AIED research becomes classroom practice, and they create new evidence questions about teacher adoption, workload, assessment, and student safeguards.`,
    keyTakeaways: [
      "Education AI products are moving from individual experimentation toward managed school workspaces.",
      "Teacher support, privacy controls, collaboration, and AI literacy are becoming part of the same adoption package.",
      "Hong Kong schools still need local governance, language, curriculum, and data-protection checks before similar deployment.",
    ],
    whyItMatters:
      "AIEDHK can use this news to frame ChatGPT Education as a governance and teacher-workflow question, not only a model-access question.",
    sourceUrl: "https://openai.com/index/chatgpt-for-teachers/",
    createdAt: "2026-06-24",
  },
  {
    id: "aied-011",
    slug: "generating-in-context-personalized-feedback-intelligent-tutors-llms",
    title: "Generating In-Context, Personalized Feedback for Intelligent Tutors with Large Language Models",
    authors: ["Jennifer M. Reddig", "Arav Arora", "Christopher J. MacLellan"],
    venue: "International Journal of Artificial Intelligence in Education",
    year: 2025,
    type: "journal",
    tags: ["intelligent tutoring", "LLM feedback", "quality assurance"],
    image: "/images/research/covers/aied-011-reddig-2025.png",
    imageAlt: "Editorial cover for LLM feedback inside an intelligent tutoring system",
    summaryImage: "/images/research/summary/aied-011-reddig-llm-feedback-summary.png",
    summaryImageAlt:
      "Premium tabletop illustration of LLM-generated tutoring feedback passing through error diagnosis, helpfulness review, confidence gates, and teacher oversight.",
    summaryAudio: "/audio/research/aied-011-reddig-llm-feedback-summary.m4a",
    summaryAudioTitle: "Listen to the 500-word summary",
    shortSummary:
      "An open-access IJAIED study testing whether GPT-4 can diagnose student algebra errors, generate targeted tutor feedback, and evaluate feedback helpfulness inside an ITS workflow.",
    fullSummary: `Reddig, Arora, and MacLellan study a question that sits directly at the current boundary between classic intelligent tutoring systems and generative AI: can a large language model generate useful, in-context feedback for learners inside an ITS? The paper focuses on GPT-4 and the Apprentice Tutor College Algebra ITS. Instead of asking whether a chatbot can generally answer math questions, the authors ground the model in tutor context and student error data. That makes the article especially valuable for AIEDHK because it treats generative AI as a component inside a structured tutoring system rather than as a stand-alone teacher.

The paper examines three linked tasks. First, the LLM needs to diagnose student errors. Second, it needs to generate corrective feedback that responds to the specific error. Third, the system needs a way to assess whether the diagnosis and feedback are accurate and helpful. This workflow matters because feedback generation is one of the most tempting applications of LLMs in education. Teachers and tutor authors spend substantial time crafting hints, explanations, and bug-specific messages. If an LLM could reliably produce such feedback, it might reduce authoring burden and make tutoring systems more responsive to unusual learner responses.

The results are deliberately mixed. The study reports that GPT-4 can diagnose a range of student errors, but performance drops when responses are more complex or contain multiple problems. It also finds that generated feedback is often relevant and specific, yet a substantial share of hints are too general, incorrect, or reveal the answer. The authors also test whether an LLM can help evaluate generated feedback. That automated quality-control path is promising, but the reported helpfulness pass rate is low enough to show that autonomous feedback pipelines are not ready to be trusted without stronger review.

This makes the paper useful precisely because it resists a simple pro-AI or anti-AI conclusion. It shows that LLMs can add flexibility to ITS feedback, especially when they are given structured context from the tutor. At the same time, it documents the risk of misleading hints, overhelping, and weak automated evaluation. For research translation, the key point is that feedback quality is a safety issue. A fluent hint can still harm learning if it points to the wrong rule, masks a misconception, or gives away the solution before the learner has done the reasoning.

For AIEDHK, the article can become a practical checklist for LLM tutor design. A trustworthy system should specify the tutor context supplied to the model, the student error categories it can diagnose, the threshold for showing feedback, the human or automated review process, and the policy for withholding low-confidence hints. The paper also supports a hybrid design direction for Hong Kong products: combine the curriculum structure and learner modeling of ITS with the language flexibility of LLMs, while keeping teacher oversight and evidence-based quality checks visible. The strongest message is not that LLMs replace tutor authoring, but that they may extend it when embedded in a disciplined tutoring architecture.`,
    keyTakeaways: [
      "LLM feedback is most credible when grounded inside a structured intelligent tutoring workflow.",
      "Generated hints still need quality control because some are too general, incorrect, or overhelpful.",
      "AIED products should expose feedback review thresholds, tutor context, and teacher oversight routines.",
    ],
    whyItMatters:
      "AIEDHK can use this paper to evaluate LLM tutor features through feedback quality, student-error diagnosis, and review safeguards.",
    sourceUrl: "https://doi.org/10.1007/s40593-025-00505-6",
    createdAt: "2026-06-23",
  },
  {
    id: "aied-001",
    slug: "systematic-review-ai-applications-higher-education-where-are-the-educators",
    title: "Systematic review of research on artificial intelligence applications in higher education: where are the educators?",
    authors: ["Olaf Zawacki-Richter", "Victoria I. Marin", "Melissa Bond", "Franziska Gouverneur"],
    venue: "International Journal of Educational Technology in Higher Education",
    year: 2019,
    type: "review",
    tags: ["higher education", "AI applications", "educator role"],
    image: "/images/research/covers/aied-001-zawacki-richter-2019.png",
    imageAlt: "Academic cover for a systematic review of AI applications in higher education",
    summaryImage: "/images/research/summary/aied-001-zawacki-richter-review-summary.png",
    summaryImageAlt:
      "Premium tabletop illustration of AI in higher education organized around educator agency, pedagogy, prediction, assessment, personalization, tutoring, and ethics.",
    summaryAudio: "/audio/research/aied-001-zawacki-richter-review-summary.m4a",
    summaryAudioTitle: "Listen to the 500-word summary",
    shortSummary:
      "A highly cited systematic review mapping AI applications in higher education and asking why educators, pedagogy, and ethical reflection remain underrepresented in the field.",
    fullSummary: `This systematic review is one of the most cited entry points for understanding AI in higher education because it asks a deceptively simple question: if artificial intelligence is becoming important to teaching and learning, where are the educators in the research conversation? The authors searched peer-reviewed literature from 2007 to 2018 and screened 2656 initial records down to 146 studies for synthesis. Their review shows that AI in higher education had already become a substantial research area before the recent generative AI wave, but that the area was shaped heavily by computer science, STEM authorship, quantitative methods, and technical performance concerns.

The paper organizes AI applications into four major areas: profiling and prediction, assessment and evaluation, adaptive systems and personalization, and intelligent tutoring systems. This taxonomy is useful for AIEDHK because it maps research outputs to concrete product and institutional functions. Profiling and prediction include systems that estimate dropout risk, performance likelihood, or learning needs. Assessment and evaluation include automated grading, feedback, and evaluation support. Adaptive systems and personalization include tools that change learning paths or resources based on student data. Intelligent tutoring systems simulate forms of one-to-one guidance, often using learner models and domain models to select tasks or feedback.

The most important contribution, however, is not just the taxonomy. The review argues that the AIED literature in higher education often lacks strong pedagogical framing and critical attention to risk. The authors observe limited engagement with educational theory, limited educator authorship, and insufficient discussion of ethics, privacy, transparency, and institutional consequences. This is still highly relevant because many readers are tempted to evaluate AI education tools by technical novelty alone. Zawacki-Richter and colleagues instead make the case that research-to-practice translation needs educators, learning theory, and ethical analysis at the center.

An editorial reading should also notice the paper's methodological discipline. The authors do not simply collect examples of AI tools; they define inclusion criteria, code application areas, and examine authorship patterns. That makes the review useful as a model for future Research News work: every paper summary should distinguish what the technology does, what evidence supports it, and what educational assumptions are visible or missing. The paper also helps identify enduring gaps. If educator participation, ethical reasoning, and student voice are thin in a literature base, then a product team should treat that as a design warning rather than a side note. AIEDHK can use this paper to keep the research feed from becoming a technology catalogue.

For AIEDHK, this paper can anchor a why-review-matters narrative. It supports the idea that a knowledge hub should not simply report AI tools or model capabilities. It should ask who the system is for, what educational purpose it serves, what assumptions it makes about teaching and learning, and what risks it introduces. The paper is especially useful for higher education partnerships, university teaching innovation, and policy-oriented research briefings.`,
    keyTakeaways: [
      "AI in higher education needs stronger educator participation and pedagogical theory.",
      "The review organizes AIED applications into prediction, assessment, personalization, and tutoring.",
      "Ethics, privacy, and educational purpose should be part of every research-to-product review.",
    ],
    whyItMatters:
      "AIEDHK can use this paper as a critical anchor for reviewing AI education tools through educator agency, pedagogy, and responsible deployment.",
    sourceUrl: "https://doi.org/10.1186/s41239-019-0171-0",
    createdAt: "2026-06-15",
  },
  {
    id: "aied-002",
    slug: "chatgpt-for-good-opportunities-challenges-large-language-models-education",
    title: "ChatGPT for good? On opportunities and challenges of large language models for education",
    authors: [
      "Enkelejda Kasneci",
      "Kathrin Sessler",
      "Stefan Kuechemann",
      "Maria Bannert",
      "Daryna Dementieva",
      "Frank Fischer",
      "Urs Gasser",
      "Georg Groh",
      "Stephan Guennemann",
      "Eyke Huellermeier",
      "Stephan Krusche",
      "Gitta Kutyniok",
      "Tilman Michaeli",
      "Claudia Nerdel",
      "Juergen Pfeffer",
      "Oleksandra Poquet",
      "Michael Sailer",
      "Albrecht Schmidt",
      "Tina Seidel",
      "Matthias Stadler",
      "Jochen Weller",
      "Jochen Kuehn",
      "Gjergji Kasneci",
    ],
    venue: "Learning and Individual Differences",
    year: 2023,
    type: "review",
    tags: ["large language models", "ChatGPT", "teacher support"],
    image: "/images/research/covers/aied-002-kasneci-2023-v2.png",
    imageAlt:
      "Student and teacher balancing learning support with privacy risks while reviewing large-language-model output",
    summaryImage: "/images/research/summary/aied-002-kasneci-llm-education-summary.png",
    summaryImageAlt:
      "Premium tabletop illustration of large language models in education balancing personalized support, teacher workflows, assessment, accessibility, privacy, bias, and transparency.",
    summaryAudio: "/audio/research/aied-002-kasneci-llm-education-summary.m4a",
    summaryAudioTitle: "Listen to the 500-word summary",
    shortSummary:
      "A widely cited position paper that balances the educational opportunities of large language models with risks around bias, privacy, assessment, and teacher guidance.",
    fullSummary: `This position paper became highly cited almost immediately because it gave education researchers and practitioners an early, structured way to discuss large language models after the public arrival of ChatGPT. Rather than treating ChatGPT only as a novelty or threat, the authors frame large language models as a durable class of AI systems that will affect student learning, teacher work, assessment, professional training, accessibility, and institutional governance. The paper is valuable because it balances opportunity and caution without collapsing into either hype or prohibition.

The opportunity side of the paper focuses on language-intensive educational work. Large language models can generate explanations, examples, summaries, questions, prompts, feedback, and drafts. They can support reading, writing, mathematics, science, language learning, programming, and professional communication. From the student perspective, the paper highlights personalized practice, adaptive explanations, accessible reformulations, and support for learners with diverse needs. From the teacher perspective, it points to lesson preparation, assessment item generation, feedback drafting, and professional development resources. For AIEDHK, these categories map neatly onto product opportunities in multilingual feedback, teacher workflow support, and learner-facing explanation tools.

The challenge side is equally important. The paper warns that LLM outputs may be biased, inaccurate, non-transparent, privacy-sensitive, or difficult to distinguish from student work. It also notes that educational use cannot be judged only by whether the model produces fluent text. Good deployment requires educator guidance, user interface design, fairness measures, bias correction, transparency mechanisms, training resources, data privacy routines, and regular review. In other words, the model is not the educational intervention by itself; the intervention includes pedagogy, policy, interfaces, review processes, and institutional norms.

For review purposes, the paper is especially helpful because it treats LLM adoption as a systems problem. It asks how teachers, learners, institutions, model developers, and policymakers interact when a general-purpose language model enters educational practice. This matters for AIEDHK because many product ideas sound persuasive at the feature level: generate feedback, rewrite text, create exercises, answer questions. Kasneci and colleagues push the analysis one level deeper. What data are being used? What kind of task is appropriate? Who reviews the output? How are students taught to use the tool critically? What happens to assessment when assistance becomes easy to access? These questions turn a broad LLM discussion into an implementation checklist.

This paper connects generative AI to AIED without pretending that generative AI replaces earlier AIED research. It extends classic concerns about personalization, feedback, assessment, and teacher support into the LLM era. It also gives AIEDHK a bridge from foundational intelligent tutoring research to current public debates about ChatGPT in schools and universities. The central takeaway is that LLMs should be understood as configurable infrastructure for educational tasks, not as autonomous teachers. That framing is useful for school leaders because it makes adoption a question of workflow, policy, and evidence, not just access to a powerful model.`,
    keyTakeaways: [
      "Large language models can support explanation, practice, feedback, assessment, and teacher preparation.",
      "Educational deployment needs safeguards for bias, privacy, transparency, and student authorship.",
      "LLM tools are strongest when wrapped in pedagogy, governance, and teacher judgment.",
    ],
    whyItMatters:
      "AIEDHK can use this paper to frame generative AI as educational infrastructure that needs curricular grounding and responsible classroom workflow design.",
    sourceUrl: "https://doi.org/10.1016/j.lindif.2023.102274",
    createdAt: "2026-06-14",
  },
  {
    id: "aied-003",
    slug: "artificial-intelligence-in-education-a-review-chen-chen-lin",
    title: "Artificial Intelligence in Education: A Review",
    authors: ["Lijia Chen", "Pingping Chen", "Zhijian Lin"],
    venue: "IEEE Access",
    year: 2020,
    type: "review",
    tags: ["AIED overview", "administration", "personalized learning"],
    image: "/images/research/covers/aied-003-chen-2020.png",
    imageAlt: "Academic cover for a broad review of artificial intelligence in education",
    summaryImage: "/images/research/summary/aied-003-chen-ai-education-review-summary.png",
    summaryImageAlt:
      "Premium tabletop illustration of AI in education spanning administration, teacher instruction, student learning, feedback, scheduling, and adaptive pathways.",
    summaryAudio: "/audio/research/aied-003-chen-ai-education-review-summary.m4a",
    summaryAudioTitle: "Listen to the 500-word summary",
    shortSummary:
      "A broad review that introduces AI in education across administration, instruction, and learning, useful as a landscape map for non-specialist readers.",
    fullSummary: `Chen, Chen, and Lin provide a broad review of artificial intelligence in education with a practical focus on how AI affects administration, instruction, and learning. The paper is widely cited because it offers a general map for readers who need an accessible overview rather than a narrow technical treatment. It defines AI broadly as systems with human-like cognitive capacities such as learning, adaptation, and decision-making, then follows how these capacities appear in educational institutions through computer-based systems, online platforms, embedded technologies, humanoid robots, chatbots, and adaptive learning tools.

The review argues that AI has been adopted across multiple educational functions. In administration, AI can help institutions handle grading, assignment review, scheduling, student support, and management tasks more efficiently. In instruction, AI can support teachers through content delivery, tutoring, automated feedback, and learning analytics. In learning, AI can personalize materials and pathways based on learner needs, performance, or progress. The paper therefore treats AIED as a set of institutional and pedagogical transformations rather than a single technology.

One reason this paper works well for Research News is that it introduces non-specialist readers to the breadth of the field. It shows that AI in education is not limited to chatbots or intelligent tutors. It includes data mining, adaptive instruction, online intelligent systems, decision support, automation, and feedback. At the same time, the review has limitations that should be visible in editorial framing. It is a broad narrative review, not a deeply critical systematic review. Its categories are useful for orientation, but readers should not treat it as the final evidence base for effectiveness or safety.

The review is also useful because it shows how quickly the meaning of AI in education shifts across audiences. For administrators, AI may mean efficiency, prediction, or student support workflows. For teachers, it may mean instructional assistance, feedback, or analytics. For learners, it may mean personalized content, dialogue, or assessment. AIEDHK can use this distinction to avoid one-size-fits-all claims. The same algorithmic technique can have different value and risk depending on whether it is used for low-stakes practice, high-stakes grading, institutional decision-making, or learner self-study. That framing is particularly important for Hong Kong's multilingual education context, where translation, feedback, and access functions may look attractive but still require validation against curriculum, language level, and equity.

For AIEDHK, the paper can function as a landscape piece. It supports the Research News page's need to explain why AI education matters across teaching, learning, and administration. It also gives a vocabulary for classifying future entries: AI for institutional management, AI for teacher support, AI for student learning, and AI for personalization. The practical implication is that AIED products should be evaluated by the educational function they serve, because a chatbot used for administration should be assessed differently from a tutor used for formative feedback. That functional lens keeps discussion practical for readers who are comparing research, products, and school needs.`,
    keyTakeaways: [
      "AI in education spans administration, instruction, and student learning.",
      "AIED should be evaluated by its educational function, not by the label AI alone.",
      "The paper provides a useful landscape map, but should be paired with critical evidence reviews.",
    ],
    whyItMatters:
      "AIEDHK can use this paper as a broad orientation article that helps readers distinguish different AI roles across schools and universities.",
    sourceUrl: "https://doi.org/10.1109/ACCESS.2020.2988510",
    createdAt: "2026-06-13",
  },
  {
    id: "aied-004",
    slug: "intelligent-tutoring-systems-anderson-boyle-reiser",
    title: "Intelligent Tutoring Systems",
    authors: ["John R. Anderson", "C. Franklin Boyle", "Brian J. Reiser"],
    venue: "Science",
    year: 1985,
    type: "journal",
    tags: ["intelligent tutoring", "cognitive models", "ACT theory"],
    image: "/images/research/covers/aied-004-anderson-1985.png",
    imageAlt: "Academic cover for the foundational Science paper on intelligent tutoring systems",
    summaryImage: "/images/research/summary/aied-004-anderson-its-summary.png",
    summaryImageAlt:
      "Premium tabletop illustration of classic intelligent tutoring architecture with domain models, learner models, pedagogical rules, feedback, and mastery progression.",
    summaryAudio: "/audio/research/aied-004-anderson-its-summary.m4a",
    summaryAudioTitle: "Listen to the 500-word summary",
    shortSummary:
      "A foundational paper arguing that cognitive psychology, AI, and computing can support computer tutors grounded in explicit models of expert problem solving.",
    fullSummary: `Anderson, Boyle, and Reiser's 1985 paper is one of the foundational works behind intelligent tutoring systems. Its central claim is striking even today: advances in cognitive psychology, artificial intelligence, and computer technology made it feasible to build computer tutors that approach the effectiveness of intelligent human tutoring in constrained domains. The paper describes computer tutors grounded in ACT theory, a cognitive architecture that models how learners acquire procedural knowledge. The authors discuss tutor systems for geometry proof and LISP programming, showing how AI could be built around explicit models of expert problem solving and student learning.

The importance of the paper lies in how it defines the architecture of tutoring as more than content delivery. A tutor needs a model of the domain, a model of the learner, and pedagogical rules for intervention. In geometry or programming, the system can compare a learner's actions against a model of correct strategies, infer what production rules the learner has or has not mastered, and provide feedback at moments when the learner is likely to benefit. This approach became central to later cognitive tutors, knowledge tracing, step-based feedback, and mastery learning systems.

For a modern Research News audience, this paper is useful because it reminds us that AIED did not begin with generative AI. Many of today's questions about AI tutors were already visible here: What knowledge should the system model? How should it diagnose learner understanding? When should it intervene? How can feedback be individualized without replacing the teacher? The paper's technical language is older, but the design questions remain current.

The historical contribution is also methodological. Anderson and colleagues show that tutoring systems can be designed by starting from a theory of cognition, decomposing expert performance, and building software that responds to learner actions in relation to that theory. This is different from adding generic automation to a lesson. It asks the designer to specify what counts as knowledge, what errors reveal, and what kind of feedback advances learning. That discipline is valuable when reviewing newer AI tutor proposals. If a modern system cannot say what learner state it is modelling, what misconception it is diagnosing, or why a hint is pedagogically appropriate, then its intelligence may be more conversational than instructional.

The paper also offers a useful contrast with today's large language models. LLMs generate flexible language but often lack explicit student models, domain models, or durable estimates of mastery. Classic intelligent tutoring systems had narrower domains but clearer pedagogical structure. AIEDHK can use this contrast to ask how current AI systems might combine the flexibility of language models with the instructional discipline of cognitive tutors. For multilingual classrooms, the legacy matters because it points toward curriculum-aligned AI that knows subject structure, misconceptions, and practice sequences. It also cautions against treating conversational fluency as proof of tutoring competence. The enduring lesson is architectural: effective tutoring requires explicit commitments about knowledge, evidence, timing, and instructional purpose.`,
    keyTakeaways: [
      "Intelligent tutoring systems need domain, learner, and pedagogical models.",
      "The classic ITS vision remains relevant to current AI tutor design.",
      "LLM tutors need explicit learning models if they are to support durable mastery.",
    ],
    whyItMatters:
      "AIEDHK can use this paper to show that credible AI tutoring depends on cognitive modelling and curriculum alignment, not fluent responses alone.",
    sourceUrl: "https://doi.org/10.1126/science.228.4698.456",
    createdAt: "2026-06-12",
  },
  {
    id: "aied-005",
    slug: "educational-data-mining-review-state-of-the-art-romero-ventura",
    title: "Educational Data Mining: A Review of the State of the Art",
    authors: ["Cristobal Romero", "Sebastian Ventura"],
    venue: "IEEE Transactions on Systems, Man, and Cybernetics, Part C",
    year: 2010,
    type: "review",
    tags: ["educational data mining", "learning analytics", "student data"],
    image: "/images/research/covers/aied-005-romero-2010.png",
    imageAlt: "Academic cover for a review of educational data mining",
    summaryImage: "/images/research/summary/aied-005-romero-edm-summary.png",
    summaryImageAlt:
      "Premium tabletop illustration of educational data mining turning learning traces from platforms, tutors, classrooms, assessments, and forums into interpretable evidence.",
    summaryAudio: "/audio/research/aied-005-romero-edm-summary.m4a",
    summaryAudioTitle: "Listen to the 500-word summary",
    shortSummary:
      "A foundational review defining educational data mining as the use of computational methods to study and improve learning from educational data traces.",
    fullSummary: `Romero and Ventura's review helped establish educational data mining as a recognizable research area. The paper defines educational data mining as an interdisciplinary field that develops computational methods for exploring data generated in educational settings. The key idea is that learning environments produce traces: student answers, time on task, navigation paths, forum posts, grades, resource use, attempts, hints, and interaction histories. EDM applies data mining methods to these traces in order to study educational questions and improve learning systems.

The review is useful because it does not reduce EDM to prediction alone. It discusses different educational environments, user groups, data types, tasks, and methods. Educational data can come from traditional classrooms, learning management systems, intelligent tutoring systems, adaptive hypermedia, tests, collaborative platforms, and online courses. Users include students, teachers, researchers, administrators, and system designers. Tasks include prediction, clustering, relationship mining, discovery with models, distillation of data for human judgment, and decision support. This structure remains influential because it maps computational techniques to educational stakeholders.

The paper is especially strong as a reminder that data mining only becomes educational when the analysis is tied to a learning question. A clickstream, gradebook, forum post, or hint request is not automatically evidence of understanding. It must be connected to a construct, interpreted with context, and translated into an action that is fair and useful. Romero and Ventura therefore help reviewers ask whether a system is merely detecting patterns or whether it can explain why a pattern matters for students or teachers. This distinction matters for dashboards, early warning systems, adaptive platforms, and institutional analytics. It also matters for privacy: the richer the data trail, the stronger the obligation to justify collection, retention, and use.

For AIEDHK, the paper is important because it connects the AI side of the field to evidence infrastructure. If a platform wants to summarize research, guide product decisions, or evaluate tools, it needs to understand what educational data can and cannot reveal. EDM can help identify struggling students, personalize resources, detect patterns of help-seeking, improve course design, and evaluate interventions. But it also raises questions about construct validity, privacy, bias, and whether the measured trace truly represents learning.

The paper's future research directions remain relevant. It points toward more sophisticated models, better integration with educational theory, richer educational environments, and practical use by teachers and institutions. This positions data mining as a bridge between raw digital traces and educational action. The goal is not to collect data for its own sake, but to transform educational data into interpretable insight. In modern AIED, the data are educational, the targets are educational, and the consequences affect learners and teachers. Accuracy is therefore never enough; models must support meaningful feedback, fair decisions, pedagogical interpretation, and accountable action. For research translation, the review helps separate useful analytics from impressive but opaque pattern detection.`,
    keyTakeaways: [
      "Educational data mining turns digital learning traces into evidence for action.",
      "EDM includes prediction, clustering, relationship mining, model discovery, and decision support.",
      "The educational meaning of data traces must be interpreted carefully before intervention.",
    ],
    whyItMatters:
      "AIEDHK can use this paper as a foundation for evaluating learning analytics, student modelling, dashboards, and evidence quality.",
    sourceUrl: "https://doi.org/10.1109/TSMCC.2010.2053532",
    createdAt: "2026-06-11",
  },
  {
    id: "aied-006",
    slug: "knowledge-tracing-modeling-acquisition-procedural-knowledge",
    title: "Knowledge tracing: Modeling the acquisition of procedural knowledge",
    authors: ["Albert T. Corbett", "John R. Anderson"],
    venue: "User Modeling and User-Adapted Interaction",
    year: 1995,
    type: "journal",
    tags: ["knowledge tracing", "student modelling", "procedural knowledge"],
    image: "/images/research/covers/aied-006-corbett-1995.png",
    imageAlt: "Academic cover for the foundational knowledge tracing paper",
    summaryImage: "/images/research/summary/aied-006-corbett-knowledge-tracing-summary.png",
    summaryImageAlt:
      "Premium tabletop illustration of knowledge tracing with hidden skill components, practice attempts, uncertainty, mastery updates, and adaptive next steps.",
    summaryAudio: "/audio/research/aied-006-corbett-knowledge-tracing-summary.m4a",
    summaryAudioTitle: "Listen to the 500-word summary",
    shortSummary:
      "The classic student-modelling paper behind Bayesian knowledge tracing and mastery estimation in intelligent tutoring systems.",
    fullSummary: `Corbett and Anderson's knowledge tracing paper is one of the central technical foundations for student modelling in intelligent tutoring systems. The problem it addresses is simple to state and hard to solve: as a learner works through a sequence of tasks, how can a tutoring system estimate what the learner currently knows? Knowledge tracing models the acquisition of procedural knowledge over time. Instead of treating a test score as a static measure, it updates estimates of learner mastery after each opportunity to apply a skill.

The classic approach associated with this work is Bayesian Knowledge Tracing. A learner's mastery of a skill is treated as a hidden state. The system observes whether the learner succeeds or fails on tasks linked to that skill, while accounting for possibilities such as guessing correctly or slipping despite knowing the skill. After each response, the model updates the probability that the learner has mastered the underlying knowledge component. This makes tutoring adaptive: the system can decide whether to give more practice, advance to a new skill, or provide targeted feedback.

The influence of this paper is enormous because knowledge tracing gave AIED a practical way to connect student interaction data with pedagogical decisions. Many later systems in mathematics, programming, and science learning rely on some version of mastery estimation. Even newer deep learning approaches to knowledge tracing often define themselves in relation to the Bayesian formulation. For readers, this paper explains why personalization requires more than choosing content based on preferences. It requires a model of learning progress.

The paper also makes visible the assumptions hidden inside adaptive learning. A knowledge tracing model depends on how a domain is broken into knowledge components, how tasks are linked to those components, and how errors are interpreted. A student may answer incorrectly because of a misconception, a careless slip, language confusion, or interface trouble. A student may answer correctly because of mastery, guessing, copying, or pattern recognition. Bayesian Knowledge Tracing handles some of this uncertainty explicitly through guess and slip parameters, but it still relies on good domain modelling and careful interpretation. This is a useful lesson for today's AI systems, which often present personalized recommendations without showing what learner model sits underneath the decision.

For AIEDHK, this paper can anchor the student-modelling theme. It is directly relevant to any product that wants to recommend practice, adapt difficulty, diagnose misconceptions, or track mastery over time. The paper also raises a design caution: models are only as good as their knowledge components, task mappings, and assumptions about learning. If a curriculum is poorly decomposed, mastery estimates can become misleading. If student responses are noisy or linguistically confounded, a model may interpret language difficulty as conceptual difficulty. Knowledge tracing therefore bridges assessment and instruction, but it also demands careful curriculum design. It gives reviewers a concrete standard for asking whether personalization is evidence-based or merely adaptive in appearance.`,
    keyTakeaways: [
      "Knowledge tracing estimates learner mastery over time rather than relying on static scores.",
      "Adaptive practice depends on skill maps, task mappings, and assumptions about learning.",
      "Modern AI tutors still need durable learner models to support mastery.",
    ],
    whyItMatters:
      "AIEDHK can use this paper to evaluate whether personalized learning tools actually model student progress in a pedagogically meaningful way.",
    sourceUrl: "https://doi.org/10.1007/BF01099821",
    createdAt: "2026-06-10",
  },
  {
    id: "aied-007",
    slug: "relative-effectiveness-human-tutoring-intelligent-tutoring-systems",
    title: "The Relative Effectiveness of Human Tutoring, Intelligent Tutoring Systems, and Other Tutoring Systems",
    authors: ["Kurt VanLehn"],
    venue: "Educational Psychologist",
    year: 2011,
    type: "review",
    tags: ["tutoring effectiveness", "meta-analysis", "learning outcomes"],
    image: "/images/research/covers/aied-007-vanlehn-2011.png",
    imageAlt: "Academic cover for a review comparing human tutoring and intelligent tutoring systems",
    summaryImage: "/images/research/summary/aied-007-vanlehn-tutoring-effectiveness-summary.png",
    summaryImageAlt:
      "Premium tabletop illustration comparing human tutoring, intelligent tutoring systems, noninteractive instruction, feedback granularity, and learning outcome evidence.",
    summaryAudio: "/audio/research/aied-007-vanlehn-tutoring-effectiveness-summary.m4a",
    summaryAudioTitle: "Listen to the 500-word summary",
    shortSummary:
      "A major review challenging simple claims about human tutoring superiority and showing that well-designed intelligent tutoring systems can be highly effective.",
    fullSummary: `VanLehn's review is widely cited because it challenges a common assumption in the tutoring literature: that adult human tutoring is dramatically more effective than computer tutoring, and that finer-grained interaction always produces much larger learning gains. The paper reviews experiments comparing human tutoring, computer tutoring, and no tutoring. No tutoring refers to instruction covering the same content without an interactive tutor. Computer tutoring systems are grouped by the granularity of interaction: answer-based systems, step-based systems, and substep-based systems. Most intelligent tutoring systems fall into the step-based or substep-based categories because they can respond during problem solving rather than only after a final answer.

The review found that common beliefs about effect sizes were not well supported by the available evidence. Earlier narratives often suggested that human tutoring had a very large effect, intelligent tutoring systems had a smaller but still large effect, and simpler computer tutoring had a modest effect. VanLehn's synthesis reported lower human tutoring effects than expected and found that intelligent tutoring systems were nearly as effective as human tutoring in the reviewed comparisons. This result made the paper central to debates about the practical value of ITS.

For reviewers, the paper's strength is that it separates evidence from slogans. Human tutoring, intelligent tutoring, and computer-based support are not single interventions; they vary in interaction quality, curriculum fit, feedback timing, domain structure, and implementation. VanLehn's granularity framework gives readers a way to compare systems more carefully. Answer-based systems may only react after a final response, while step-based and substep-based systems can intervene during the reasoning process. That distinction still matters for AI product design. A chatbot that answers questions, a tutor that monitors problem-solving steps, and a dashboard that recommends practice may all be called AI tutoring, but they offer different forms of learning support and should be evaluated differently.

The key implication is not that machines should replace tutors. Rather, the paper reframes what makes tutoring effective. It suggests that well-designed interaction around problem-solving steps can produce substantial learning gains. It also complicates simplistic claims about more granular interaction always being better. The design of feedback, tasks, domain modelling, and student engagement matters. A tutoring system's effectiveness cannot be inferred from whether it uses AI alone.

For AIEDHK, this paper is valuable because it links AI tutoring to evidence of learning impact. It can help the Research News page avoid product-style claims such as AI tutor equals human tutor while still acknowledging that intelligent tutoring systems have a serious empirical basis. The practical message is that AI tutoring should be evaluated through controlled comparisons, effect sizes, and learning outcomes, not demo impressions. In classroom deployment, the best question is where AI can provide scalable practice and feedback, and where human teachers should focus attention. That makes the paper a useful bridge between academic evaluation and procurement-level judgment.`,
    keyTakeaways: [
      "Well-designed intelligent tutoring systems can approach human tutoring effects in constrained domains.",
      "Tutoring effectiveness depends on interaction design, feedback, tasks, and domain modelling.",
      "AI tutor claims should be judged through learning outcomes, not demo fluency.",
    ],
    whyItMatters:
      "AIEDHK can use this paper to keep AI tutoring claims evidence-facing and teacher-centered.",
    sourceUrl: "https://doi.org/10.1080/00461520.2011.611369",
    createdAt: "2026-06-09",
  },
  {
    id: "aied-008",
    slug: "cognitive-tutors-lessons-learned",
    title: "Cognitive Tutors: Lessons Learned",
    authors: ["John R. Anderson", "Albert T. Corbett", "Kenneth R. Koedinger", "Ray Pelletier"],
    venue: "Journal of the Learning Sciences",
    year: 1995,
    type: "journal",
    tags: ["cognitive tutors", "learning sciences", "model tracing"],
    image: "/images/research/covers/aied-008-anderson-1995.png",
    imageAlt: "Academic cover for Cognitive Tutors: Lessons Learned",
    summaryImage: "/images/research/summary/aied-008-cognitive-tutors-summary.png",
    summaryImageAlt:
      "Premium tabletop illustration of cognitive tutor development through cognitive models, model tracing, interface design, classroom use, and evidence cycles.",
    summaryAudio: "/audio/research/aied-008-cognitive-tutors-summary.m4a",
    summaryAudioTitle: "Listen to the 500-word summary",
    shortSummary:
      "A classic reflection on a decade of cognitive tutor development, showing how cognitive theory can become working tutor architecture.",
    fullSummary: `"Cognitive Tutors: Lessons Learned" reviews a decade of tutor development based on ACT theory and is one of the classic papers connecting cognitive science, AI modelling, and classroom-ready learning technology. The authors describe how they built production-system models of student problem solving in LISP, geometry, and algebra, then used those models to create computer tutors. The paper is valuable because it is not just a technical report. It reflects on what the research group learned while moving from theory to working educational systems.

The core idea is that a tutor should be built around a cognitive model of how students solve problems in a domain. The model represents the steps and rules involved in expert performance. As students work, the tutor can compare their actions with the model, infer what knowledge is being applied or missing, and deliver feedback. This approach made it possible to support students during problem solving rather than only grade final answers. It also made the tutor's decisions more interpretable than a black-box recommendation system.

The paper reports that early evaluations often, though not always, showed significant achievement gains. That nuance is important. The authors do not present technology as magic. They show that effectiveness depends on domain modelling, interface design, problem selection, classroom context, and implementation quality. The paper also describes design principles derived from ACT theory, showing how learning theory can become concrete product guidance.

Another lesson is that successful tutor design is cumulative. The research group did not treat each tutor as an isolated artifact; it refined cognitive models, interface decisions, evaluation methods, and classroom practices over time. That makes the paper a useful counterweight to one-off AI demonstrations. A credible tutor should improve through cycles of design, deployment, evidence, and revision. It should also make its instructional logic visible enough for researchers, teachers, and curriculum experts to critique. For AIEDHK, this is a product principle as much as a historical note: classroom AI should be evaluated as part of a learning system, not as a stand-alone model wrapped in a polished interface.

For AIEDHK, this paper is a strong historical and design reference. It can help explain why teacher-in-the-loop personalization should be more than a dashboard or chatbot. Cognitive Tutors used detailed models of learning processes to decide when and how to help. That is directly relevant to modern AI products that claim to personalize learning but lack transparent skill maps, misconception models, or evidence of learning progress. Generative AI can produce explanations across many topics, but it may not maintain a structured model of procedural knowledge. Cognitive Tutor research shows the value of combining domain knowledge, learner modelling, feedback policies, and evaluation. It also helps readers see why educational AI should be judged by learning design, not only by interface polish. The paper's practical legacy is a demand for evidence-rich iteration across curriculum, model, interface, and classroom use.`,
    keyTakeaways: [
      "Cognitive Tutors show how learning theory becomes tutor architecture.",
      "Effective tutor design depends on domain models, interfaces, problem sequencing, and context.",
      "Modern generative tutors can learn from the transparency and discipline of cognitive tutor design.",
    ],
    whyItMatters:
      "AIEDHK can use this paper as a historical design reference for curriculum-aligned, interpretable AI tutoring.",
    sourceUrl: "https://doi.org/10.1207/s15327809jls0402_2",
    createdAt: "2026-06-08",
  },
  {
    id: "aied-009",
    slug: "artificial-intelligence-in-higher-education-state-of-the-field",
    title: "Artificial intelligence in higher education: the state of the field",
    authors: ["Helen Crompton", "Diane Burke"],
    venue: "International Journal of Educational Technology in Higher Education",
    year: 2023,
    type: "review",
    tags: ["higher education", "state of field", "AI assistant"],
    image: "/images/research/covers/aied-009-crompton-2023.png",
    imageAlt: "Academic cover for a state of the field review on AI in higher education",
    summaryImage: "/images/research/summary/aied-009-crompton-higher-ed-summary.png",
    summaryImageAlt:
      "Premium tabletop illustration of the higher education AI research landscape with publication growth, assessment, prediction, AI assistants, tutoring, and learning management.",
    summaryAudio: "/audio/research/aied-009-crompton-higher-ed-summary.m4a",
    summaryAudioTitle: "Listen to the 500-word summary",
    shortSummary:
      "A current systematic review mapping AI in higher education from 2016 to 2022 across assessment, prediction, assistants, tutoring, and learning management.",
    fullSummary: `Crompton and Burke update the AI-in-higher-education evidence landscape by reviewing research from 2016 to 2022. The paper is important because it captures the period immediately before and at the edge of the generative AI explosion, showing that higher education AI research was already accelerating before ChatGPT became a public reference point. Using PRISMA principles, the authors identified 138 articles for detailed coding and analysis. The result is a field map that helps readers understand where AI was being studied, who was studying it, and what functions it served.

The review reports rapid growth, especially in 2021 and 2022, with publication numbers rising sharply compared with previous years. It also notes geographical and disciplinary shifts. Earlier reviews had found limited involvement from education departments, but this review reports education as the dominant departmental affiliation among researchers. That makes it a useful companion to Zawacki-Richter et al. 2019, which asked where educators were in AIED research. Crompton and Burke suggest that educator involvement has become more visible, although the field still has gaps.

The paper identifies five major usage categories for AI in higher education: assessment and evaluation, predicting, AI assistant, intelligent tutoring system, and managing student learning. These categories are practical for Research News because they can become tags or filters. They also help AIEDHK separate very different use cases. A predictive model for academic success, a chatbot assistant, an automated assessment tool, and an ITS all require different evidence standards and governance routines.

The review also gives readers a way to see what the field may be over-studying or under-studying. A rapid rise in publications does not automatically mean a mature evidence base. The coding categories reveal where research attention is concentrated and where implementation knowledge may still be thin. For example, if many studies focus on student-facing systems but fewer study instructor workflows, then institutions may lack evidence about teacher workload, professional judgment, and adoption barriers. If language learning is prominent, that may indicate a promising domain, but it should not be generalized to every subject. AIEDHK can use these patterns to plan research coverage that includes gaps, not only popular topics.

The review also highlights who AIED systems are intended to support. Most studies focused on students, with fewer focused on instructors or managers. Language learning was the most common subject domain. Undergraduate students were the most studied group. These findings matter for product strategy: the evidence base may be strongest around student-facing tools and language learning, while teacher-facing and management-facing AI may need more careful development and evaluation. The paper is a current state-of-field entry and should be paired with generative AI work because its search window ends before many ChatGPT-era studies appeared. For AIEDHK, that pairing can show both continuity and rupture in higher education AI research. It also helps readers avoid assuming that today's LLM debate is disconnected from earlier work on assessment, prediction, and tutoring.`,
    keyTakeaways: [
      "Higher education AI research accelerated sharply in 2021 and 2022.",
      "Core use cases include assessment, prediction, AI assistants, tutoring, and learning management.",
      "Student-facing and language-learning tools dominate the evidence base.",
    ],
    whyItMatters:
      "AIEDHK can use this paper to classify higher education AI research and identify gaps for teacher-facing and governance-focused tools.",
    sourceUrl: "https://doi.org/10.1186/s41239-023-00392-8",
    createdAt: "2026-06-07",
  },
  {
    id: "aied-010",
    slug: "vision-challenges-roles-research-issues-artificial-intelligence-in-education",
    title: "Vision, challenges, roles and research issues of Artificial Intelligence in Education",
    authors: ["Gwo-Jen Hwang", "Haoran Xie", "Benjamin W. Wah", "Dragan Gasevic"],
    venue: "Computers and Education: Artificial Intelligence",
    year: 2020,
    type: "journal",
    tags: ["AIED agenda", "teacher roles", "research issues"],
    image: "/images/research/covers/aied-010-hwang-2020.png",
    imageAlt: "Academic cover for an agenda-setting article on AIED roles and research issues",
    summaryImage: "/images/research/summary/aied-010-hwang-aied-agenda-summary.png",
    summaryImageAlt:
      "Premium tabletop illustration of an AIED field agenda connecting student support, teacher support, decision making, assessment, analytics, ethics, and interdisciplinary design.",
    summaryAudio: "/audio/research/aied-010-hwang-aied-agenda-summary.m4a",
    summaryAudioTitle: "Listen to the 500-word summary",
    shortSummary:
      "An agenda-setting paper defining AIED by educational roles, implementation settings, and research issues rather than technology alone.",
    fullSummary: `Hwang, Xie, Wah, and Gasevic's paper is a concise agenda-setting article for AIED as a field. It begins from the rapid advancement of computing technologies and defines AIED as the use of AI technologies or applications in educational settings to facilitate teaching, learning, and decision making. The paper is valuable because it does not treat AIED as simply adding AI to education. It frames AIED as an interdisciplinary research area where educational needs should guide technology design.

The authors emphasize several roles for AI in education. AI can provide personalized guidance, support, and feedback to students. It can assist teachers by making learning processes more visible, supporting assessment, and reducing some routine workloads. It can also help policymakers or administrators make decisions, although those uses require careful attention to fairness, validity, and consequences. This multi-role framing is useful for AIEDHK because it fits the platform's research-to-product mission: student-facing, teacher-facing, and system-facing AI should be analyzed differently.

A major contribution of the paper is its implementation framework. Rather than presenting AI as a universal solution, the authors argue that researchers need to consider learning and teaching settings, educational needs, AI roles, and disciplinary perspectives. This matters because AIED sits at the intersection of computer science and education. A technically strong model may fail if it does not address a real learning need; an educationally desirable idea may fail if the AI method is not valid, scalable, or interpretable.

The paper is useful for editorial work because it gives AIEDHK a set of classification questions. What setting is being addressed: formal classroom, online learning, assessment, tutoring, or institutional management? Whose role is being supported: student, teacher, researcher, administrator, or policymaker? What kind of AI function is being proposed: prediction, recommendation, diagnosis, feedback, content generation, or decision support? What evidence would make that function trustworthy? These questions make the article more than a field overview. They turn it into a review protocol for future Research News entries, especially when comparing student-facing AI assistants with teacher-facing analytics or policy-facing decision tools.

The paper also outlines research issues for the field. These include personalization, feedback, adaptive learning, teacher support, learning analytics, assessment, ethics, data use, and interdisciplinary collaboration. For a Research News page, it can serve as a framing piece that tells readers what kinds of questions the field should ask. For Hong Kong, the paper supports a practical agenda: does a paper support student learning directly, support teacher decision-making, improve assessment, help administrators, or clarify governance? The article's central value is that it keeps education in front of AI and argues for systems designed around learning goals, teaching contexts, and decision needs. It is therefore a useful closing paper in this collection because it turns individual studies into a field-level agenda. It also gives AIEDHK language for judging whether a new paper contributes a tool, an evidence claim, a design principle, or a governance warning.`,
    keyTakeaways: [
      "AIED should start from educational roles and needs, not from technology alone.",
      "Student-facing, teacher-facing, and system-facing AI require different evidence standards.",
      "Key research issues include personalization, feedback, assessment, ethics, and interdisciplinary design.",
    ],
    whyItMatters:
      "AIEDHK can use this paper as a field agenda for classifying research summaries and turning papers into product review questions.",
    sourceUrl: "https://doi.org/10.1016/j.caeai.2020.100001",
    createdAt: "2026-06-06",
  },
];

export const reviewedResearchPapers: ResearchPaper[] = reviewedResearchPaperSource.sort(
  (a, b) =>
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime() ||
    Number.parseInt(b.id.replace("aied-", ""), 10) - Number.parseInt(a.id.replace("aied-", ""), 10)
);
