import type { ResearchPaper } from "@/lib/types";

export const researchNewsRelease20261129To1202: ResearchPaper[] = [
  {
    "id": "aied-309",
    "slug": "research-ai-scoring-of-handwritten-physics-improves-most-on-diagrams",
    "title": "Preprint: AI scoring of handwritten physics improves most on diagrams",
    "authors": [
      "Gerd Kortemeyer"
    ],
    "shortSummary": "A comparison on the same handwritten thermodynamics exams found closer alignment with teaching assistant scores in 2026, especially on a diagram question. The older workflows converted diagrams to prose before grading.",
    "fullSummary": "A hand-drawn diagram can show reasoning that never appears in a student's final answer. It can also be difficult to grade automatically, especially when the grader sees a written description in place of the drawing. A preprint by Gerd Kortemeyer follows three generations of AI scoring workflows using responses from the same thermodynamics exam at ETH Zurich. The most pronounced change appeared on a question in which students had to draw a diagram of an aircraft engine process.\n\nThe exam took place in January 2024. Of 434 examinees, 252 consented to participate in the original study, yielding 3,041 handwritten pages. Kortemeyer compared grades from each workflow with the teaching assistants' recorded point awards. The comparison followed the same student responses across workflows within each of three selected problem parts: a symbolic derivation, a graphical representation, and a calculation. The analysis of the calculation used 251 students because one historical score was unavailable.\n\nIn the 2024 workflow, a transcription system handled handwriting and a vision model described images before a separate language model assigned scores. The 2025 scorer also received diagrams as descriptions. The 2026 workflow used GPT-6 Astra to review the full student exam PDF alongside a reference PDF containing questions, worked solutions, and scoring guidance. Giving the scorer the original diagram directly may help it connect paths and labels that a description can omit. The model, context, and rubric also changed during the period, so the study cannot put a number on the contribution of any one change.\n\nOn the diagram question, the regression of AI scores on teaching assistant scores had an R-squared of about 0.003 in 2024, 0.081 in 2025, and 0.803 in 2026. That describes how tightly the scores followed the fitted relationship, and the distance from the line where both graders give the same score is a separate question. The 2026 fitted slope on the diagram was about 0.89, with a positive intercept. These comparisons used all available matched scores, including responses that the newer system would have flagged for review.\n\nFor instructors, consider a diagram that connects the correct states in the wrong order, then depicts the rest of the cycle consistently. One marker may award points for the correctly placed states. Another may reserve those points for a coherent account of the entire cycle. Before trying a scoring assistant, a teaching team could collect such edge cases from past assessments, agree on what earns credit, and document how an earlier mistake should affect later steps. This is an AIEDHK example of a local review, separate from the preprint's comparison.\n\nThe findings concern one exam and a consenting group from one institution. The teaching assistant awards are a practical comparison standard, and the present study did not independently resolve every disputed mark. If a course considers adopting a similar workflow, a sample should include crossed-out attempts, off-page continuations, and unconventional diagrams. Examining disagreements on those cases would give instructors a clearer account of which decisions still require their judgment.",
    "keyTakeaways": [
      "On the diagram question, the fitted association between AI and teaching assistant scores rose markedly across workflows, before any review filtering.",
      "The 2026 workflow took the full exam and reference PDFs as inputs, whereas earlier graders received prose descriptions of the figures.",
      "The study compared complete workflows on one exam. It does not isolate an individual model effect or validate every point award."
    ],
    "whyItMatters": "A physics department can assess scoring tools against the evidence its own rubrics require, including handwritten diagrams, incomplete work and alternative reasoning.",
    "tags": [
      "preprint",
      "physics education",
      "handwritten exams",
      "assessment"
    ],
    "imageAlt": "An instructor reviews handwritten thermodynamics diagrams and partial-credit annotations at a desk.",
    "venue": "arXiv preprint",
    "year": 2026,
    "type": "tool-dataset",
    "sourceUrl": "https://arxiv.org/abs/2611.35894v1",
    "sourceUrls": [
      {
        "label": "What a difference two years make: AI-assisted scoring of a handwritten physics exam",
        "url": "https://arxiv.org/abs/2611.35894v1"
      },
      {
        "label": "Read the version 1 preprint",
        "url": "https://arxiv.org/pdf/2611.35894v1"
      }
    ],
    "image": "/images/research/covers/aied-309-winter.webp",
    "summaryImage": "/images/research/summary/aied-309-winter-summary.webp",
    "summaryImageAlt": "An instructor reviews handwritten thermodynamics diagrams and partial-credit annotations at a desk.",
    "summaryAudio": "/audio/research/aied-309-winter-summary.m4a",
    "summaryAudioTitle": "Listen to the summary",
    "createdAt": "2026-11-29"
  },
  {
    "id": "aied-310",
    "slug": "news-meta-muse-launches-in-the-uk-with-approval-for-sensitive-actions",
    "title": "Industry news: Meta launches Muse in the UK with approval steps for sensitive actions",
    "authors": [
      "Meta"
    ],
    "venue": "AI Product and Learning Report",
    "year": 2026,
    "type": "policy-ethics",
    "tags": [
      "industry news",
      "personal AI agents",
      "human approval",
      "digital literacy"
    ],
    "shortSummary": "Meta launched its personal AI agent for adults in the UK on November 23. A university digital-literacy exercise could use its approval model to teach the difference between drafting a plan and authorizing an action.",
    "fullSummary": "Meta announced on November 23 that Muse, its personal AI agent, was available to adults in the United Kingdom. The company lists web, iOS, Android and WhatsApp access for people aged 18 and over. It offers a free tier and optional subscriptions for more use. Meta describes an assistant that can plan and carry out tasks across connected apps and websites. It also describes asking for permission before sensitive actions such as sending an email or making a purchase, and providing a way for users to review what it has done.\n\nThose features illustrate a change in the decisions people make when they use an AI assistant. A student who receives three possible appointment times can judge whether they fit a course schedule. Authorizing a message to an adviser adds a recipient, a communication channel and a record that leaves the student's device. The assistant can help find a time without being given authority over every subsequent step. Both stages may look similar in a conversational interface, especially when the agent writes a confident explanation of its next move.\n\nAn adult digital-literacy class could work through a simulated appointment with fictional names and accounts. Give students a timetable, a list of adviser office hours and a request for a meeting about module choices. Ask them to mark which parts of the task could be prepared automatically and which require a decision. Before approving a proposed send, each learner can check the address, time zone and meeting purpose. They can also decide whether the message needs details about the student's circumstances at all. The exercise can be run on paper or in a mock application.\n\nThe second part of the exercise can show a plausible record of what the assistant did. A learner could compare it with the plan and notice that the proposed recipient differed from the final one, or that a draft was created but remained unsent. Ask what evidence would resolve the question. A sent-mail record or a calendar acknowledgement may answer it more reliably than another message from the assistant. This makes the course objective observable through an explanation and a verification step.\n\nMeta says users can choose and disconnect connectors, review what Muse does and control whether their interactions are used to improve its AI. These are vendor descriptions for a personal product. They provide questions for a lesson about consumer services, while an institution considering its own use still needs to decide what accounts and data are eligible. The announcement describes how the service works. Educators can measure whether structured practice teaches students to supervise it. A useful assessment would give learners a different scenario, such as rescheduling a workshop or requesting a library book, and ask them to identify the approval and verification steps without prompting. Success depends on understanding the action and its consequences well enough to decide whether to proceed. The reasoning can carry over to other services.",
    "keyTakeaways": [
      "The UK launch is for adults aged 18 and over, with free use and optional subscriptions.",
      "Meta says Muse seeks approval before sensitive actions such as sending email or making purchases.",
      "An advising exercise can assess whether a learner understands the destination, data and consequences of an action before approving it."
    ],
    "whyItMatters": "Adult learners will encounter assistants that can act across services. They need practice telling what has been proposed, what they have approved and what has actually happened.",
    "sourceUrl": "https://about.fb.com/news/2026/11/introducing-muse-in-the-uk-a-personal-ai-agent-you-control/",
    "sourceUrls": [
      {
        "label": "Meta UK launch announcement, November 23, 2026",
        "url": "https://about.fb.com/news/2026/11/introducing-muse-in-the-uk-a-personal-ai-agent-you-control/"
      }
    ],
    "image": "/images/research/covers/aied-310-winter.webp",
    "imageAlt": "An adult student and an academic adviser review two appointment options in a university student services room.",
    "summaryImage": "/images/research/summary/aied-310-winter-summary.webp",
    "summaryImageAlt": "An adult student and an academic adviser review two appointment options in a university student services room.",
    "summaryAudio": "/audio/research/aied-310-winter-summary.m4a",
    "summaryAudioTitle": "Listen to the summary",
    "createdAt": "2026-11-29"
  },
  {
    "id": "aied-311",
    "slug": "research-a-programming-game-makes-the-resource-costs-of-ai-feedback-visible",
    "title": "Preprint: A programming game makes the resource costs of AI feedback visible",
    "authors": [
      "Abdur R. Shahid",
      "Ahmed Imteaj"
    ],
    "shortSummary": "Scout presents energy, token and water estimates during Python practice. Its designers built a ten-mission prototype to teach students how to judge whether two AI-assisted workflows can be compared.",
    "fullSummary": "Suppose two beginning programmers finish the same exercise. One asks a coding assistant for two detailed explanations. The other asks for five short hints and runs their code after each change. Counting prompts tells a teacher how often each student asked for help. To compare resource use, the class would need to know what the requests involved, which operations were recorded, and which equipment the readings cover. A preprint by Abdur R. Shahid and Ahmed Imteaj turns that question into a lesson for introductory programming.\n\nTheir prototype, Scout, has ten Python missions. Each introduces a programming idea through an action in a game world. Short opening activities teach resource concepts and give learners a chance to apply them. Later missions offer choices about the help a student can request and include comparisons of different ways to complete a task. The authors want learners to explain their decisions without being ranked by resource use, so a student can reasonably request another hint when it helps them take the next step.\n\nThe bookkeeping is part of what students are meant to learn. A value can come from a hardware measurement, a calibrated estimate, a teaching scenario, or an operation for which information is missing. Scout's local implementation samples graphics-board power for requests to its coding model and records input and output token counts from the serving software. The readings cover the GPU boards. Water figures use coefficients linked to assumptions about electricity production or cooling. Attach the location, period and boundary to those coefficients, and two energy readings that look identical can still lead to different estimates of water use.\n\nA classroom extension could give students two invented logs for the opening comparison. In one, all recorded activity stays on the same classroom computer. In the other, a remote request appears in the log but has no corresponding power data. A student who adds the figures can report the subtotal of known operations. A complete comparison still needs a value or defensible range for the remote request and a common definition of what the two logs cover. That discussion puts uncertainty into a concrete decision. A second comparison can add a different kind of wrinkle by asking whether both learners reached the same level of independent understanding.\n\nThe article presents an instructional design, worked analytical scenarios and an instrumented prototype. Its examples demonstrate what follows under stated accounting assumptions. The researchers report no learner outcome data. The prototype's board-power measurements are also limited by sampling and would require additional checks before interpreting energy estimates for individual requests. Educators who adapt the activity can keep the first version simple by using made-up data with explicit labels and saving any claims about a platform's real footprint for a separate measurement exercise.\n\nOne way to assess the resulting lesson is to present a new workflow and ask learners to write the conclusion they can support from its records. A strong answer would identify which numbers are comparable, show where information is missing, and explain whether an additional request helped the student solve a problem independently. That gives instructors evidence about the student's reasoning and preserves access to help.",
    "keyTakeaways": [
      "Scout combines short resource lessons, graduated coding assistance and comparisons of complete workflows.",
      "Sampled graphics-board power and the calculated water figure have different evidence and boundaries.",
      "The prototype and analytical cases provide a basis for teaching activities. Learner outcomes remain to be tested."
    ],
    "whyItMatters": "Programming students can learn to interpret claims about AI resource use while retaining the freedom to seek help when they need it.",
    "tags": [
      "preprint",
      "programming education",
      "resource literacy",
      "AI assistance"
    ],
    "imageAlt": "An instructor and learner examine a sheet comparing language-model requests, energy and water indicators.",
    "venue": "arXiv preprint",
    "year": 2026,
    "type": "tool-dataset",
    "sourceUrl": "https://arxiv.org/abs/2611.36822v1",
    "sourceUrls": [
      {
        "label": "Scout: A Game-Based Framework for Teaching Token, Energy, and Water Awareness in AI-Assisted Programming",
        "url": "https://arxiv.org/abs/2611.36822v1"
      },
      {
        "label": "Read the version 1 preprint",
        "url": "https://arxiv.org/pdf/2611.36822v1"
      }
    ],
    "image": "/images/research/covers/aied-311-winter.webp",
    "summaryImage": "/images/research/summary/aied-311-winter-summary.webp",
    "summaryImageAlt": "An instructor and learner examine a sheet comparing language-model requests, energy and water indicators.",
    "summaryAudio": "/audio/research/aied-311-winter-summary.m4a",
    "summaryAudioTitle": "Listen to the summary",
    "createdAt": "2026-11-30"
  },
  {
    "id": "aied-312",
    "slug": "news-claude-projects-beta-brings-parallel-work-to-team-and-enterprise",
    "title": "Industry news: Claude projects beta brings parallel work to Team and Enterprise",
    "authors": [
      "Anthropic"
    ],
    "venue": "AI Product and Learning Report",
    "year": 2026,
    "type": "policy-ethics",
    "tags": [
      "industry news",
      "Claude projects",
      "parallel workflows",
      "academic staff development"
    ],
    "shortSummary": "Anthropic announced redesigned Claude projects for eligible Team and Enterprise organizations. An academic staff-development exercise could use the coordinator and its separate threads to teach review of work produced in parallel.",
    "fullSummary": "Anthropic announced on November 30 that its redesigned Claude projects were entering beta for eligible Team and Enterprise customers. A project starts with a main conversation, called a coordinator, that can assign work to separate threads. Project instructions carry into those threads. Anthropic says cloud threads can also use project memory and continue running while the user is away. The original project format remains available as classic projects. New projects are personal to the member using them, according to the announcement, so the teaching team needs a separate place to share its decisions.\n\nFor a university teaching team, one teaching example is the preparation of materials for a new lab course. Begin with an approved one-page brief. A course designer could request a student introduction, a tutor preparation guide and an FAQ from separate threads. In the time it takes to make those drafts, the coordinator can show which tasks are finished and which need a decision. The department still needs a person to reconcile dates, equipment requirements and accommodations across the outputs before they are circulated.\n\nThe review can be made concrete with one small source change. Imagine that the approved lab brief now puts the safety briefing in the second week. An editor checks whether each output reflects that revision, including the section where tutors answer late arrivals. If the FAQ contains the old date, the editor traces the statement to the brief and records a correction in a place other people can see. The exercise tests coordination and source use even if every draft reads smoothly. It can be run with a fictional course and ordinary versioned documents.\n\nThe beta has approval and eligibility conditions. Anthropic says owners of eligible Team organizations will see the option start turning on by default from December 9 unless they keep it disabled. On Enterprise plans an owner must turn it on. Some organization configurations are excluded, including certain data-retention arrangements and access through a third-party provider. Anthropic also says project use can exhaust plan limits faster than a single chat. That matters when an exercise compares one coordinated batch of drafts with a series of individual tasks. The difference in elapsed time tells only part of the story.\n\nAn institution considering a pilot can ask two people to edit the same small pack. Record the number of unsupported claims, discrepancies between documents, changes an editor had to make and the time spent checking. Compare what happens under the ordinary process for that department. Keep the external review record outside the personal workspace so a colleague can verify the approved source and the final text. This is a proposed use of the product for staff development. Anthropic's announcement describes the workflow and access rules, and leaves its effect on textbook quality, workload and learning open to local evaluation. The pilot can show whether this way of dividing work actually makes the pack easier to review.",
    "keyTakeaways": [
      "One coordinating conversation can create separate project threads that work in parallel and inherit project instructions.",
      "For eligible Team organizations the default rollout starts December 9 unless an owner opts out, while Enterprise owners must enable it.",
      "An academic team can check separately produced drafts against the same approved source before publishing them."
    ],
    "whyItMatters": "Parallel production can make a course team faster while multiplying inconsistencies. Editors need a way to trace policy claims across drafts that were produced at the same time.",
    "sourceUrl": "https://claude.com/resources/articles/claude-projects-beta-on-team-and-enterprise",
    "sourceUrls": [
      {
        "label": "Anthropic product update, November 30, 2026",
        "url": "https://claude.com/resources/articles/claude-projects-beta-on-team-and-enterprise"
      }
    ],
    "image": "/images/research/covers/aied-312-winter.webp",
    "imageAlt": "A university course designer compares several drafts on a monitor with a printed course brief beside her.",
    "summaryImage": "/images/research/summary/aied-312-winter-summary.webp",
    "summaryImageAlt": "A university course designer compares several drafts on a monitor with a printed course brief beside her.",
    "summaryAudio": "/audio/research/aied-312-winter-summary.m4a",
    "summaryAudioTitle": "Listen to the summary",
    "createdAt": "2026-11-30"
  },
  {
    "id": "aied-313",
    "slug": "research-edugraph-ties-tutor-decisions-to-curriculum-and-evidence",
    "title": "Preprint: EduGraph ties tutor decisions to curriculum and evidence",
    "authors": [
      "Hexuan Jin",
      "Xinglong Xu",
      "Yuxia Zhu",
      "Caijun Jia",
      "Bihui Yu",
      "Asher Qin",
      "Cheng Tan"
    ],
    "shortSummary": "EduGraph maps textbook chapters and standards to shared concepts. In a held-out set of primary mathematics decisions, adding graph information to raw learner history improved agreement with a reference more for compact models than for large models.",
    "fullSummary": "A student can miss a fraction problem without misunderstanding the idea the question was written to assess. A copied denominator, a mistaken rule, or an incomplete response can lead to the same final answer. A tutoring agent that stores only a score or a topic can lose the evidence needed to tell those situations apart. Hexuan Jin and colleagues propose EduGraph to help tutoring software identify what a question was intended to assess and record what the student's response can support.\n\nThe authors use curriculum standards to anchor a shared catalog. Their evaluation snapshot maps 527 textbook volumes to a structure of 5,269 teachable concepts across ten subjects and three school stages. It includes 4,882 prerequisite links. A chapter can be attached to a stable concept while retaining where it appears in that edition. As a result, two publishers can teach the same concept in different orders and both sequences remain visible. The prerequisite links express dependencies from the catalog, which an instructor should examine before using one to assign extra practice.\n\nWhen the system receives a response, it can look up the concept a question was designed to assess and separately search for a difficulty indicated by the work. The second lookup allows uncertainty or the absence of usable evidence. The observations are added to a record that can be replayed against a particular version of the graph. That gives a tutor designer a way to trace which earlier records contributed to the summary of a student's progress.\n\nThe authors compared multiple ways to show an agent what the learner had been doing. Their held-out teaching-decision set covered 500 distinct primary mathematics learners. Adding EduGraph information to the raw learner history improved average agreement with the evaluation reference by 8.8 percentage points for compact models and 2.7 points for large models. The larger models' improvement was less conclusive across backbones. Teachers confirmed the consolidated model-panel decisions, although some backbones were scored against separate model-specific references that could disagree with those final labels. These are comparisons of proposed decisions on recorded cases. The study did not estimate effects on student learning during interactive use.\n\nFor a classroom example, consider a question asking a pupil to compare two fractions. Their notes show that they first gave both fractions a common denominator, then copied one numerator incorrectly. A teacher could preserve both observations and ask for one more comparison before directing the pupil to a remedial set. If the notes are missing, the teacher can keep the target concept in the record and collect another response before drawing a conclusion. A tutor interface could show both options and let the teacher inspect the student's work before approving a recommendation.\n\nA curriculum team can test that interface with a short set of familiar student responses, including an unexplained answer, a repeated error, and an error with a visible cause. For each, the team can examine whether the tutor records the evidence accurately and whether its recommended activity meets the course's expectations. This check also helps identify when a missing textbook mapping would change the advice.",
    "keyTakeaways": [
      "The graph links standards and textbook editions through stable concept identifiers while preserving their local ordering.",
      "The design records the question target and any supported learner issue as separate judgments.",
      "The held-out decision benchmark found larger gains for compact models. Interactive learner outcomes still require study."
    ],
    "whyItMatters": "Evidence-linked recommendations let teachers inspect why a tutor proposes review and decide whether the response justifies that action.",
    "tags": [
      "preprint",
      "curriculum mapping",
      "learner evidence",
      "AI tutoring"
    ],
    "imageAlt": "A teacher and trainee review a student's fraction comparisons beside a tablet that traces two paths.",
    "venue": "arXiv preprint",
    "year": 2026,
    "type": "tool-dataset",
    "sourceUrl": "https://arxiv.org/abs/2611.37200v1",
    "sourceUrls": [
      {
        "label": "EduGraph: A Data Infrastructure Connecting Curriculum Knowledge and Learner Evidence for Teaching Agents",
        "url": "https://arxiv.org/abs/2611.37200v1"
      },
      {
        "label": "Read the version 1 preprint",
        "url": "https://arxiv.org/pdf/2611.37200v1"
      }
    ],
    "image": "/images/research/covers/aied-313-winter.webp",
    "summaryImage": "/images/research/summary/aied-313-winter-summary.webp",
    "summaryImageAlt": "A teacher and trainee review a student's fraction comparisons beside a tablet that traces two paths.",
    "summaryAudio": "/audio/research/aied-313-winter-summary.m4a",
    "summaryAudioTitle": "Listen to the summary",
    "createdAt": "2026-12-01"
  },
  {
    "id": "aied-314",
    "slug": "news-china-issues-an-ai-literacy-framework-for-primary-and-secondary-schools",
    "title": "Industry news: China issues an AI literacy framework for primary and secondary schools",
    "authors": [
      "Ministry of Education of China"
    ],
    "venue": "AI Product and Learning Report",
    "year": 2026,
    "type": "policy-ethics",
    "tags": [
      "industry news",
      "AI literacy",
      "education policy",
      "performance assessment"
    ],
    "shortSummary": "China's Ministry of Education announced a 2026 AI literacy framework for schools on November 30. Its stage-based expectations span what students understand, how they use tools and what they can explain about their choices.",
    "fullSummary": "China's Ministry of Education announced on November 30 that it had issued its 2026 AI literacy framework for primary and secondary students. The framework sets out twelve indicators across values, knowledge, skills and thinking. It emphasizes that people should retain a leading role when they work with AI. The ministry's release and implementation notice give regional education authorities a common reference for planning teaching, developing resources, preparing teachers and evaluating student work.\n\nThe framework describes a progression across three stages. In primary school, it stresses guided exposure to what AI can do and firsthand experience using it in suitable tasks. In lower secondary school, the emphasis moves toward understanding and application. In upper secondary school, students are expected to apply what they have learned in more integrated and creative ways. The ministry's explanation includes skills such as dividing responsibility between people and a system, assessing generated material and making corrections. It also calls for reflection on the social consequences of use, including issues of fairness, access and safety.\n\nA school could make the progression visible through a recurring object-classification task. Primary pupils might give a simple classroom tool pictures of leaves and compare which examples it groups together, with the teacher guiding the discussion. Ask each pupil to explain a result using a detail they can see. In lower secondary school, a group could vary the set of example pictures and explain why cases taken in different light may be harder to classify. In upper secondary school, a team could propose a community observation project, decide how to handle uncertain cases and justify when a human should review the result. These are classroom illustrations of the framework's progression.\n\nAssessment can look at each student's decisions and reasoning. For the leaf exercise, a teacher might ask learners to retain their initial prediction, mark one case that challenged it, and revise their explanation after testing. Shared criteria could distinguish evidence about how the tool behaved, interpretation of the result and judgment about where to use it. A photograph of a successful final output would give a teacher less information about those decisions than a short explanation supported by the student's own record.\n\nThe ministry asks regional authorities to include AI literacy in quality evaluation and to develop monitoring by stage and level. It encourages performance-based approaches using practical tasks and calls for resources and teacher preparation suited to different stages. A local team can therefore start with one lesson sequence and discuss the work samples it would need to judge progression. Teams can compare scoring decisions before expanding the sequence or making claims about how well it works for a wider group.\n\nThe notice presents the competencies and directions for implementation. Evidence about which lessons and assessments work in particular schools will come from how they are designed, delivered and reviewed. Teachers reading the framework can ask what learners should be able to explain, choose and verify at each stage, then check how that evidence appears in actual assignments.",
    "keyTakeaways": [
      "The framework sets out twelve indicators across values, knowledge, skills and thinking.",
      "The emphasis progresses from guided experience in primary school to understanding and application in lower secondary, then integrated and creative work in upper secondary.",
      "The accompanying notice encourages practical performance assessment and stage-appropriate tools and teacher preparation."
    ],
    "whyItMatters": "A stage-based framework gives curriculum teams a basis for asking how the quality of learners' decisions and explanations should develop over time.",
    "sourceUrl": "https://hudong.moe.gov.cn/jyb_xwfb/gzdt_gzdt/s5987/202611/t20261130_1460032.html",
    "sourceUrls": [
      {
        "label": "Ministry announcement, November 30, 2026",
        "url": "https://hudong.moe.gov.cn/jyb_xwfb/gzdt_gzdt/s5987/202611/t20261130_1460032.html"
      },
      {
        "label": "Implementation notice and framework",
        "url": "https://hudong.moe.gov.cn/srcsite/A06/jcys_jyzb/202611/t20261126_1459657.html"
      },
      {
        "label": "Ministry questions and answers",
        "url": "https://www.moe.gov.cn/jyb_xwfb/s271/202611/t20261130_1460034.html"
      }
    ],
    "image": "/images/research/covers/aied-314-winter.webp",
    "imageAlt": "A teacher watches two pupils compare leaf photographs and record their observations during a classroom activity.",
    "summaryImage": "/images/research/summary/aied-314-winter-summary.webp",
    "summaryImageAlt": "A teacher watches two pupils compare leaf photographs and record their observations during a classroom activity.",
    "summaryAudio": "/audio/research/aied-314-winter-summary.m4a",
    "summaryAudioTitle": "Listen to the summary",
    "createdAt": "2026-12-01"
  },
  {
    "id": "aied-315",
    "slug": "research-a-framework-for-adapting-ai-lessons-while-keeping-shared-requirements",
    "title": "Preprint: A framework for adapting AI lessons while keeping shared requirements",
    "authors": [
      "Juan B. Gutiérrez"
    ],
    "shortSummary": "A curriculum-design framework proposes rules for checking whether AI-generated assistance fits a course's objectives and preserves the work learners are expected to perform.",
    "fullSummary": "A calculus course may allow instructors to choose their examples while expecting everyone to use the same assessment criteria. An AI tutor adds another layer of variation because it can generate a different prompt, explanation or practice task for each learner. In a conceptual preprint, Juan B. Gutiérrez examines how courses can manage this variation. He proposes writing down what all pathways must cover and which parts of an activity the learner must perform for the work to count as evidence.\n\nThe AI-Enhanced Dynamic Curriculum Integration Framework describes two requirements. The first concerns coherence. Learners may follow different sequences or receive different materials, but the sequence must respect prerequisites and reach the common outcomes on schedule. Within a unit, even a correct example has to fit the task and stage. The second requirement concerns instructional integrity. Generated content should satisfy the course's factual, logical, institutional, and formatting constraints. The two checks look at different properties of a response and can yield different judgments on the same sentence.\n\nIn the paper's worked example, a learner identifies which of two tables represents an exponential relationship without showing their calculations. The learning outcome also requires justifying that identification. A tutor can ask the learner to show their work and leave the attempt open for assessment. If it performs the justification itself, its mathematics may be accurate, while the learner still needs a fresh opportunity to provide unaided evidence. The author uses this distinction to show why specifying the expected action and conditions matters when instructors compare evidence across sections.\n\nThe framework splits course specification between coordinators and instructors. Coordinators describe common outcomes, tasks and grading criteria, prerequisite relationships, and the schedule. Instructors add local decisions such as which examples they will use, which mistakes tend to occur, and how much help is appropriate within a lesson. That division gives both groups a way to express decisions that a teacher might otherwise carry in day-to-day practice. The preprint sets out five testable propositions, along with observations that would count against the design. It reports no classroom experiment.\n\nConsider a local application in an introductory statistics course. A shared outcome could ask students to interpret a confidence interval in the context of its data. One instructor might use an example about plants and another could use a travel survey. A tutor could remind students what the classroom notation means, then ask them to write their own interpretation. A course team could collect a small set of generated replies and record when a reply gives away the reasoning the task is supposed to elicit. That example is an editorial illustration of the framework, separate from the paper's worked mathematics task.\n\nThe strength of a review would depend on how consistently instructors apply those written criteria, what they can inspect in the deployed system, and how much learners actually use it. A future evaluation could compare sections using a course-bound tutor with sections using their usual assistance, and check what students can do independently under common conditions. Measuring delivery and use alongside those outcomes would help interpret a finding of improvement, little difference, or lower performance.",
    "keyTakeaways": [
      "The framework calls for AI-generated pathways to respect prerequisites, common coverage and the conditions of assessment.",
      "A mathematically correct explanation can take over the reasoning a task requires the learner to provide.",
      "The author proposes five testable propositions and a worked example. The framework awaits empirical validation."
    ],
    "whyItMatters": "Course teams can document which elements of an AI-supported lesson may vary and what still counts as independent evidence of learning.",
    "tags": [
      "preprint",
      "curriculum design",
      "instructional integrity",
      "generative AI tutoring"
    ],
    "imageAlt": "Two instructors compare different introductory mathematics activities against the same course objective.",
    "venue": "arXiv preprint",
    "year": 2026,
    "type": "tool-dataset",
    "sourceUrl": "https://arxiv.org/abs/2612.00952v1",
    "sourceUrls": [
      {
        "label": "AID-CIF: An AI-Enhanced Dynamic Curriculum Integration Framework for Agent-Mediated Education",
        "url": "https://arxiv.org/abs/2612.00952v1"
      },
      {
        "label": "Read the version 1 preprint",
        "url": "https://arxiv.org/pdf/2612.00952v1"
      }
    ],
    "image": "/images/research/covers/aied-315-winter.webp",
    "summaryImage": "/images/research/summary/aied-315-winter-summary.webp",
    "summaryImageAlt": "Two instructors compare different introductory mathematics activities against the same course objective.",
    "summaryAudio": "/audio/research/aied-315-winter-summary.m4a",
    "summaryAudioTitle": "Listen to the summary",
    "createdAt": "2026-12-02"
  },
  {
    "id": "aied-316",
    "slug": "news-aws-previews-a-model-gateway-with-access-controls-and-smart-routing",
    "title": "Industry news: AWS previews a model gateway with access controls and smart routing",
    "authors": [
      "Amazon Web Services"
    ],
    "venue": "AI Product and Learning Report",
    "year": 2026,
    "type": "policy-ethics",
    "tags": [
      "industry news",
      "model routing",
      "institutional AI",
      "cost governance"
    ],
    "shortSummary": "AWS announced a gated preview of Bedrock Gateway and smart routing on December 1. Universities can use the design to ask how model access, response quality and spending should be evaluated together.",
    "fullSummary": "On December 1, Amazon Web Services announced a gated preview of Amazon Bedrock Gateway and its smart-routing capability. AWS describes the gateway as a managed entry point for Bedrock and supported external model providers. An organization can connect identity controls, restrict which models users or groups can access and set spending limits. AWS says the gateway records caller, model and cost information in the customer's storage. The announcement describes preview access for selected customers.\n\nSmart routing addresses a different question from access control. Instead of sending every eligible request to the same model, AWS proposes using the request to choose among models. It gives the example of sending simpler requests to lower-cost models and saving more capable ones for complex work. AWS also describes shadow mode, in which an organization can observe the routing choices and projected savings before changing how requests are served. The company reports early cost comparisons. A university would need its own comparison to estimate savings and gauge performance on its courses.\n\nTake a fictional university study-support service that answers timetable questions and provides hints on introductory statistics. A short administrative question may need one verified fact. A short conceptual question, such as whether a strong correlation proves anything about an intervention, can require careful explanation. The number of words in the incoming request will not always signal the difficulty of giving a good answer. If a team evaluates a routing system, it can give reviewers a packet of anonymized test questions covering both kinds of work. Ask what the answer should demonstrate, which sources are appropriate and which errors would matter enough to trigger escalation.\n\nThe comparison can include the cost per useful response and the quality of feedback by topic, language and task difficulty. Checking the difficult cases separately can reveal which learners would notice a change hidden by an average. Shadow-mode estimates are informative about intended model assignments. To learn how those assignments would affect the service, the team also needs reviewed responses from the alternatives on the same questions. Teams can conduct that assessment with synthetic examples before considering any student records.\n\nThe announcement distinguishes prompts sent to Bedrock models from calls to supported external providers. A campus technology team would need to establish what information is logged, who can see the logs and what rules apply to a chosen provider before changing live routing. The educational decision is which tasks to support under a given access and cost policy. A staff workshop could ask participants to design a review sheet with three columns for model assignment, evidence of acceptable feedback and cost. The campus can then discuss what happens when those criteria point in different directions, and who can decide to revise the policy. AWS is describing a preview and its own early results. There is room for a university to gather independent evidence on the tasks it actually cares about.",
    "keyTakeaways": [
      "AWS presents the gateway as a managed way to control access, attach usage to callers and set spending limits.",
      "The routing preview is meant to select among models based on the request, with a shadow mode for comparison.",
      "A university testing this pattern needs representative educational tasks and quality checks alongside cost estimates."
    ],
    "whyItMatters": "A model-routing policy can affect both what an education service costs and how well it responds to unusually difficult learner requests.",
    "sourceUrl": "https://aws.amazon.com/about-aws/whats-new/2026/12/amazon-bedrock-gateway-smart-routing-gated-preview/",
    "sourceUrls": [
      {
        "label": "AWS What’s New announcement, December 1, 2026",
        "url": "https://aws.amazon.com/about-aws/whats-new/2026/12/amazon-bedrock-gateway-smart-routing-gated-preview/"
      }
    ],
    "image": "/images/research/covers/aied-316-winter.webp",
    "imageAlt": "A university technology administrator traces a split model-routing diagram with a colleague in a campus computer lab.",
    "summaryImage": "/images/research/summary/aied-316-winter-summary.webp",
    "summaryImageAlt": "A university technology administrator traces a split model-routing diagram with a colleague in a campus computer lab.",
    "summaryAudio": "/audio/research/aied-316-winter-summary.m4a",
    "summaryAudioTitle": "Listen to the summary",
    "createdAt": "2026-12-02"
  }
];
