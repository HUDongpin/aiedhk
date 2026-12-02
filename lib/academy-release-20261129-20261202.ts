import type { AcademyLesson } from "@/lib/types";

export const academyRelease20261129To20261202: AcademyLesson[] = [
  {
    "id": "academy-269",
    "listingIdentifier": "AI Knowledge 135",
    "slug": "forecast-prediction-intervals",
    "title": "Prediction Intervals for Forecasts",
    "track": "ai-knowledge",
    "level": "core",
    "tags": [
      "forecast uncertainty",
      "prediction intervals",
      "empirical coverage"
    ],
    "image": "/images/academy/covers/academy-269-forecast-prediction-intervals.png",
    "imageAlt": "At a library counter, an instructor uses a pencil to point to the start of a widening shaded band around a line on a chart held by a learner.",
    "summaryAudio": "/audio/academy/academy-269-forecast-prediction-intervals-summary.m4a",
    "summaryAudioTitle": "Listen to Prediction Intervals for Forecasts",
    "shortSummary": "A forecast interval gives a range for a future observation. Check how often it contains the outcome and how wide it is, using predictions issued before the outcomes were known.",
    "fullSummary": "A college library expects 120 visitors next Tuesday. The staffing question is whether it should prepare for 95 visitors, nearly 150, or both. A point forecast gives the library one estimate. A prediction interval expresses uncertainty about the eventual count. An 80 percent interval from 95 to 147 gives the director a range to use when planning for a quiet or busy day. Its limits can also be asymmetric if a rush is more plausible than an equally large shortfall.\n\nThe percentage labels the method's target. If the forecasting distribution describes the process well, about eight out of ten comparable outcomes should fall within 80 percent intervals across repeated forecasts. Any specific Tuesday still has only one outcome. A change in opening hours, an unfamiliar holiday schedule or an incomplete visitor record can make that day unlike the data used to estimate its uncertainty. Record such changes so the person reading the chart can interpret a miss in context.\n\nStart an evaluation by saving a forecast date, horizon, lower and upper limit, and eventual count for every case. A case counts as covered if the outcome lies between the limits, including the endpoints. If 17 of 20 comparable forecasts cover their outcomes, the observed coverage is 85 percent. Twenty cases give a coarse check, so repeat the exercise over more periods before trusting a small difference. Assess one-day and seven-day horizons separately because uncertainty and staffing decisions differ across them. Protect the time order so the outcomes remain unknown when their ranges are issued.\n\nWidth matters alongside coverage. If one procedure always issues a range from zero to a thousand visitors, it may cover every outcome and still leave the director with almost no guidance. A tight range that often misses can be equally hard to use. Compare coverage and typical width on the same cases. Check which side misses occur on. If most misses exceed the upper limit, ask whether the model underestimates busy days or relies on information that is missing at forecast time.\n\nIn class, hand pairs ten sealed outcome cards and a worksheet with the predictions that were available before those counts. Have them mark the hits, measure the widths and calculate the coverage for two methods. Then ask which method they would use if exceeding available capacity carried a larger cost than preparing one extra place. They may choose a different planning threshold even when they agree on which intervals better describe uncertainty. Their worksheet should say how many cases fell short of each lower limit or exceeded each upper limit.\n\nA useful forecast report keeps the point prediction, lower and upper limits, target coverage and evaluation period together. The reader can see how much uncertainty the procedure allowed, whether its past ranges covered as often as intended, and what useful information was available when each estimate was made.",
    "coreIdeas": [
      "A prediction interval describes a range for a future outcome at a stated forecast horizon.",
      "Compare observed coverage and interval width using the same unseen cases.",
      "Inspect misses on each side of the interval before deciding whether a planning threshold is suitable."
    ],
    "educationConnection": "Pairs compare two sets of pre-issued ranges for library visitor counts, count covered outcomes and explain a staffing choice from both coverage and width.",
    "relatedConcepts": [
      "Forecast horizon",
      "Quantile forecasts",
      "Walk-forward validation"
    ],
    "sourceUrls": [
      {
        "label": "Hyndman and Athanasopoulos — Forecasting: Principles and Practice, the forecaster’s toolbox",
        "url": "https://otexts.com/fpp3/toolbox.html"
      },
      {
        "label": "Gneiting and Raftery — Strictly Proper Scoring Rules, Prediction, and Estimation",
        "url": "https://sites.stat.washington.edu/raftery/Research/PDF/Gneiting2007jasa.pdf"
      }
    ],
    "createdAt": "2026-11-29T08:00:00.000Z"
  },
  {
    "id": "academy-270",
    "listingIdentifier": "Educational Theory 135",
    "slug": "interpreting-historical-maps",
    "title": "Interpreting Historical Maps",
    "track": "educational-theory",
    "level": "core",
    "tags": [
      "historical maps",
      "cartographic evidence",
      "source interpretation"
    ],
    "image": "/images/academy/covers/academy-270-interpreting-historical-maps.png",
    "imageAlt": "An educator and a student compare two paper maps of a river town, and the student points to a feature on the map to the right.",
    "summaryAudio": "/audio/academy/academy-270-interpreting-historical-maps-summary.m4a",
    "summaryAudioTitle": "Listen to Interpreting Historical Maps",
    "shortSummary": "Use a historical map to ask what a maker wanted readers to see, what the symbols actually show and which other records could clarify omissions.",
    "fullSummary": "A class finds two maps of the same riverside town. A commercial map given to visitors highlights hotels and ferry stops. A sanitation map for town officials marks drains and wells, including places that are empty on the visitor map. Both makers made decisions about what to draw. Reading each map as a historical source means asking who made it, for whom and for what work. The two maps can make different parts of the town visible without disagreeing about every feature.\n\nStart with what is physically on the page. Circle the title, date, legend and scale when they are present. Identify the area in view and any boundaries or symbols that stand out. Observe before interpreting. A thick blue mark might be a boundary printed in one of the copies, so check the key before calling it a river. When a label is hard to read, mark it as uncertain. A partially legible word can suggest a question that a different view or catalog entry might resolve.\n\nNext consider how the map was made or preserved. A survey date and a printing date can differ. A later reprint can contain earlier information, revisions or annotations. If no scale is marked, comparing distances from map to map is risky. A route with an exaggerated width may have been made easy to see for readers. Contrast the path it traces with claims about its actual width or importance. Follow the legend and map purpose when deciding which claims the map can support.\n\nBlank spaces require particular care. The visitor map's omission of a well provides evidence about what appeared on that map. It leaves several questions about the town open. The well could have been outside its intended coverage, too small to mark, in operation at another date, or of little interest to visitors. A dated survey, a maintenance register or a contemporary photograph might help distinguish these possibilities. Look for records for the same location and period, and note which questions they answer independently.\n\nGive student pairs two fictional map extracts and one period description. Ask them to put one observed detail on a transparent overlay, then write a sentence about why a maker might have selected it. One pair might circle the same ferry landing on both maps. Another might mark a well and ask whether the spelling in the description matches a label in the sanitation map. Each pair should name one extra source that would test its explanation and explain why. Because the source headings and dates stay attached to the extracts, the class can check whether evidence has been used for the right time and place.\n\nA historical map is both a record of selected features and evidence of how someone chose to represent a place. Students build a stronger account when they mark observations directly and identify which questions need another source.",
    "coreIdeas": [
      "Read the map's title, scale, legend, date and intended use before treating a mark as evidence.",
      "Treat omissions as questions about mapmaking and coverage that other records may help answer.",
      "Label observations and interpretations separately, retaining the date and provenance of each source."
    ],
    "educationConnection": "Student pairs annotate two map extracts and propose a separate period source that could test one explanation for a difference between them.",
    "relatedConcepts": [
      "Map legends",
      "Source provenance",
      "Corroboration"
    ],
    "sourceUrls": [
      {
        "label": "Library of Congress — Teacher’s Guide to Analyzing Maps",
        "url": "https://memory.loc.gov/static/programs/teachers/getting-started-with-primary-sources/documents/Analyzing_Maps.pdf"
      },
      {
        "label": "Library of Congress — Maps From the World Digital Library",
        "url": "https://www.loc.gov/classroom-materials/maps-from-the-world-digital-library/"
      }
    ],
    "createdAt": "2026-11-29T08:00:00.000Z"
  },
  {
    "id": "academy-271",
    "listingIdentifier": "AI Knowledge 136",
    "slug": "mean-reciprocal-rank",
    "title": "Finding the First Relevant Result With Reciprocal Rank",
    "track": "ai-knowledge",
    "level": "core",
    "tags": [
      "search evaluation",
      "reciprocal rank",
      "relevance judgments"
    ],
    "image": "/images/academy/covers/academy-271-mean-reciprocal-rank.png",
    "imageAlt": "At a table, a learner places a brass clip on the first card in a row, matching its flask symbol to a sample card while a librarian points nearby.",
    "summaryAudio": "/audio/academy/academy-271-mean-reciprocal-rank-summary.m4a",
    "summaryAudioTitle": "Listen to Finding the First Relevant Result With Reciprocal Rank",
    "shortSummary": "Mean reciprocal rank rewards systems that place the first useful result early. Use it when a single appropriate result is enough to complete a search task.",
    "fullSummary": "A student wants the registration form for a laboratory class. A campus search engine returns five links. If the first appropriate form appears in position one, the student can stop immediately. If it appears in position three, the student has two earlier items to check. Reciprocal rank makes that difference visible. For each query, find the position of the first result judged relevant and divide one by that position. First place earns one, second place earns one half, and third place earns one third.\n\nSuppose a librarian checks three searches through rank five. The current search tool puts the first appropriate result at ranks one and three for the first two queries. It finds none within five results on the third. The scores are one, one third and zero. Their arithmetic mean is four ninths, about 0.44. A replacement puts a relevant result in second place for all three queries and earns 0.50. That higher average rewards the replacement's consistent early hits, while the first query still favors the original tool. The individual results help the librarian decide what to investigate.\n\nRelevance must be defined before scoring. A current registration form for the right lab is usually a better target than a general course page. A query asking for course requirements may legitimately have several relevant answers. Decide whether a page with a link to the form qualifies, and apply that decision to both systems. A result that was never judged is different from one a reviewer has checked and found irrelevant. If judgments are incomplete, record the missing assessments and explain how they were handled. This matters when one system finds pages that another never surfaced.\n\nThe metric looks only as far as the first hit. Imagine two result lists with the same relevant first result. All other results in one list may be useful and all others in the second may be noise. Reciprocal rank gives them the same score. For a literature search that aims to find many relevant articles, compare a coverage measure as well. The cutoff is part of the evaluation. Reporting mean reciprocal rank at five tells colleagues that hits outside the first five positions counted as zero for the task.\n\nGive learners three fictional campus queries and two short ranked lists for each. Ask them to agree on what counts as a hit, circle the first hit in each list and calculate both means. Then ask them to inspect the query that surprised them and explain how a different relevance rule could change its score. Let another pair apply the rules independently, so disagreement reveals where the definitions need work.\n\nA short search report can include the query set, cutoff, per-query ranks and mean. These details show where students can find a usable first answer quickly and which classroom or service questions still need targeted review.",
    "coreIdeas": [
      "Score each query as one divided by the rank of its first relevant result, or zero if none is found by the reported cutoff.",
      "Decide what counts as relevant before comparing systems and document any unjudged results.",
      "Inspect per-query results alongside the mean and use an additional coverage measure for tasks that require multiple relevant results."
    ],
    "educationConnection": "Learners define a relevant answer for three campus search tasks, mark the first hit in each list and explain why they would choose different metrics for a literature search.",
    "relatedConcepts": [
      "Precision at k",
      "Discounted cumulative gain",
      "Relevance judgments"
    ],
    "sourceUrls": [
      {
        "label": "NIST TREC — The TREC-8 Question Answering Track Report",
        "url": "https://trec.nist.gov/pubs/trec8/papers/qa_report.pdf"
      },
      {
        "label": "Manning, Raghavan and Schütze — Evaluation of Ranked Retrieval Results",
        "url": "https://nlp.stanford.edu/IR-book/html/htmledition/evaluation-of-ranked-retrieval-results-1.html"
      }
    ],
    "createdAt": "2026-11-30T08:00:00.000Z"
  },
  {
    "id": "academy-272",
    "listingIdentifier": "Educational Theory 136",
    "slug": "civic-inquiry-and-informed-action",
    "title": "Civic Inquiry and Informed Action",
    "track": "educational-theory",
    "level": "core",
    "tags": [
      "civic inquiry",
      "public evidence",
      "informed action"
    ],
    "image": "/images/academy/covers/academy-272-civic-inquiry-and-informed-action.png",
    "imageAlt": "One learner points to a bus-stop map while a classmate holds up a shelter sketch and their teacher listens.",
    "summaryAudio": "/audio/academy/academy-272-civic-inquiry-and-informed-action-summary.m4a",
    "summaryAudioTitle": "Listen to Civic Inquiry and Informed Action",
    "shortSummary": "Students investigate a public question, compare ways to respond and choose an action that is justified by the evidence and proportionate to what they know.",
    "fullSummary": "A class notices that students waiting for the bus outside school have little shade. One group wants new trees and another wants a shelter. Civic inquiry turns those first proposals into questions students can investigate. Where and when do students wait? Who oversees the stop? Which changes are possible on the site? The class collects information to understand the problem and to identify a response it can reasonably take.\n\nThe College, Career, and Civic Life Framework gives students a route from asking questions through disciplinary investigation, source evaluation and communication. It also describes a sequence for informed action. Students understand the problem, assess possible responses and take action. A teacher can make the three steps visible without assigning a single position everyone has to support. Review two proposals and their supporting evidence before deciding what to communicate.\n\nFirst identify what the evidence covers. In the bus example, a few counts after school may show that the stop is busy then. They say little about morning riders. Ask students to mark the dates, times and locations of observations, and to use a public map to identify which organization manages the site. A short conversation with the school office might clarify who can authorize a change. If the class asks people about their experiences, it can collect broad themes without putting personal information in a public report. Students can record uncertainty about who was missed and seek a wider view with appropriate school support.\n\nNext compare responses. A temporary shade structure might be quick to request and require inspection, while trees could take years to cast useful shade and would need maintenance. One group might choose to ask the responsible office to evaluate both options. Another might use a poster to communicate safer places to wait while the site is reviewed. Students should name the intended audience, the practical constraint and the evidence that supports their suggestion. They can make a specific request even if the answer remains uncertain.\n\nThe action can be modest. A class might send a shared map with anonymized observations, present it to a school committee or ask an official a focused question about procedures. Check consent and school policies before taking research outside the classroom. Allow students to document alternative conclusions or contribute through data analysis and drafting. Once the class has communicated, it can log the reply, note what remains unresolved and plan a reasonable way to learn more.\n\nAssess the judgment students demonstrate. A good response gives an audience a clear request, shows how the evidence warrants it and marks the limits of the investigation. Students can write an individual exit note explaining how another observation could change the class's action. Informed civic participation grows through that connection between careful inquiry, a proportionate response and reflection on what happened next.",
    "coreIdeas": [
      "Connect action to a public question that students have investigated and a specific body of evidence.",
      "Compare responses according to feasibility, audience and who is affected.",
      "Give students room to document different conclusions and assess the reasoning they can show."
    ],
    "educationConnection": "Groups map an imagined bus-stop problem, compare two responses and draft a short evidence-based request for the office responsible for the site.",
    "relatedConcepts": [
      "Inquiry Arc",
      "Civic participation",
      "Public deliberation"
    ],
    "sourceUrls": [
      {
        "label": "National Council for the Social Studies — C3 Framework",
        "url": "https://www.socialstudies.org/sites/default/files/c3/C3-Framework-for-Social-Studies.pdf"
      },
      {
        "label": "National Council for the Social Studies — Teaching With Primary Sources and the Inquiry Arc",
        "url": "https://www.socialstudies.org/tps/teaching-primary-sources-vol1/introduction"
      }
    ],
    "createdAt": "2026-11-30T08:00:00.000Z"
  },
  {
    "id": "academy-273",
    "listingIdentifier": "AI Knowledge 137",
    "slug": "topic-modeling-with-latent-dirichlet-allocation",
    "title": "Topic Modeling With Latent Dirichlet Allocation",
    "track": "ai-knowledge",
    "level": "core",
    "tags": [
      "topic modeling",
      "document mixtures",
      "word distributions"
    ],
    "image": "/images/academy/covers/academy-273-topic-modeling-with-latent-dirichlet-allocation.png",
    "imageAlt": "An instructor points to one of two bar charts above story sketches on a whiteboard while adult learners look on.",
    "summaryAudio": "/audio/academy/academy-273-topic-modeling-with-latent-dirichlet-allocation-summary.m4a",
    "summaryAudioTitle": "Listen to Topic Modeling With Latent Dirichlet Allocation",
    "shortSummary": "Latent Dirichlet allocation estimates patterns of words across a text collection. It can suggest several topics within one document, with useful interpretations requiring a reading of the original texts.",
    "fullSummary": "A school library receives hundreds of fictional student descriptions of illustrated stories. Some describe forests, trails and cabins. Others mention harbours, sails and ropes, and a few include both. Latent Dirichlet allocation, often called LDA, estimates recurring groups of terms and how strongly each document draws on them. A single description can have a mixture of topics. This makes it possible to explore overlap that a system assigning exactly one category to each text would obscure.\n\nThink of the model as telling an imaginary story about how each document came to contain its words. A document has a mixture of topics. For each word position, one topic is selected from that mixture, then the word is selected from the probabilities associated with that topic. A topic might give higher probabilities to trail and cabin, another to harbour and sail. The topic choices are unobserved. The fitted model works backward from observed word counts to estimate topic-term patterns and the mixture in each document. An inferred topic is a mathematical pattern whose name comes from a reader.\n\nSuppose one story description has topic proportions of 0.70 for a pattern called woodland, 0.25 for a sailing pattern and 0.05 for a third pattern. Those proportions are estimates from the model. Understanding the writer's priorities or a librarian's classification would require their own evidence. If two descriptions contain the same words in a different order, a simple bag-of-words version treats their counts the same. It could easily miss a reversal, irony or the difference between leaving the harbour and returning to it.\n\nSet the number of topics before fitting an ordinary LDA model. Two topics can merge distinct themes, and twenty may create several variations of the same one. Explore what changes with the vocabulary, the number of topics and the randomness of fitting. Look at complete documents that score highly for a topic, including documents that seem surprising. If a topic is mostly publishing terms or repeated boilerplate, that finding may lead the class to revisit its preprocessing before assigning a substantive name. Likelihood on held-out texts and readability of topics answer different questions.\n\nGive students a dozen short invented story descriptions. Show two anonymous topic-word lists and two bar charts with estimated topic mixtures. Ask pairs to assign tentative names, point to phrases in the raw texts that support them, and flag one case for which the charts leave too much out. Compare how pairs explain the ambiguous case. They can then suggest a change in preprocessing or topic count and say what they expect it to improve.\n\nTopic modeling can direct a reader to unexpected connections. It works best as one step in examining a collection, with the original writing and the uncertainty of interpretation still available for review.",
    "coreIdeas": [
      "LDA models texts as mixtures of topics and topics as probability distributions over words.",
      "Ordinary bag-of-words LDA uses word counts and discards word order.",
      "Read examples from the source collection, test sensitivity to settings, and treat a human topic name as an interpretation."
    ],
    "educationConnection": "Learners interpret two estimated topic mixtures from fictional story descriptions and cite words and context from the texts that support or complicate the interpretation.",
    "relatedConcepts": [
      "Bag-of-words",
      "Unsupervised learning",
      "Nonnegative matrix factorization"
    ],
    "sourceUrls": [
      {
        "label": "Blei, Ng and Jordan — Latent Dirichlet Allocation",
        "url": "https://www.jmlr.org/papers/v3/blei03a.html"
      },
      {
        "label": "scikit-learn — LatentDirichletAllocation",
        "url": "https://scikit-learn.org/stable/modules/generated/sklearn.decomposition.LatentDirichletAllocation.html"
      }
    ],
    "createdAt": "2026-12-01T08:00:00.000Z"
  },
  {
    "id": "academy-274",
    "listingIdentifier": "Educational Theory 137",
    "slug": "historical-empathy-and-perspective-taking",
    "title": "Historical Empathy and Perspective Taking",
    "track": "educational-theory",
    "level": "core",
    "tags": [
      "historical empathy",
      "perspective taking",
      "historical evidence"
    ],
    "image": "/images/academy/covers/academy-274-historical-empathy-and-perspective-taking.png",
    "imageAlt": "In a museum, a learner points a pencil at a handwritten letter beside a photograph of a railway platform while an educator listens.",
    "summaryAudio": "/audio/academy/academy-274-historical-empathy-and-perspective-taking-summary.m4a",
    "summaryAudioTitle": "Listen to Historical Empathy and Perspective Taking",
    "shortSummary": "Trace what a person in the past could know, believe and feel using evidence about their circumstances, while making room for uncertainty and other perspectives.",
    "fullSummary": "A museum class reads a fictional letter from a rail worker who is considering leaving an isolated station for a job in town. The letter refers to steady hours, a relative's illness and the high cost of lodgings. A learner today might immediately call the choice obvious. Historical empathy slows that judgment. It asks how that decision could look to a person at the time, which experiences and emotions might matter, and where the surviving evidence sets limits on our account.\n\nJason Endacott and Sarah Brooks describe historical empathy through three related elements. Their model brings together historical context, perspective taking and an affective connection. Context includes prevailing arrangements and events, such as wages, medical access and who could travel freely. Perspective taking asks what this individual could plausibly understand or believe within those conditions. An affective connection considers feelings as part of the experience. A student can reflect on how uncertainty about a relative might affect a work decision while acknowledging how a different period and position shape that concern.\n\nWork outward from particular details. The letter's mention of lodging prices may support the inference that rent mattered to the worker. A dated advertisement for railway work can clarify advertised wages, but the worker may never have seen it. A photograph of the station can help students ask how isolated it seemed. The worker's reason for leaving remains open. Students can write separate notes for what each source explicitly says or shows, what they infer and what would warrant stronger language.\n\nInvite a second perspective. A station manager and a relative might interpret the choice differently, and the same constraints may have had unequal effects on them. A later account could also remember the choice through knowledge unavailable when it was made. Have students attach dates and speakers to quotations, then explain why an interpretation changes with a shift in viewpoint. They can explore how the worker's decision made sense under the circumstances while retaining room to criticize unfair conditions or harm.\n\nFor an activity, give students the fictional letter, a period-style wage notice and a photograph without a caption. Ask each student to choose one decision the worker was facing and draft a short third-person explanation. Require one concrete constraint, one supported inference about concern or hope, and one genuine uncertainty. Invite a partner to check which source supports each phrase. After discussion, students can revise an overconfident sentence and say which evidence would help distinguish between two plausible readings.\n\nWhen students reflect, ask which assumption from today they were most tempted to bring into the case. A final explanation can be both humane and careful. It can show the texture of a past person's choices, recognize more than one perspective and make the line between evidence and imagination visible.",
    "coreIdeas": [
      "Use period evidence to establish the circumstances and choices a historical person plausibly faced.",
      "Connect possible feelings to evidence and distinguish plausible inferences from documented statements.",
      "Consider how interpretation shifts across people and dates, and leave unresolved questions open."
    ],
    "educationConnection": "Students draft and peer-check a third-person explanation of a fictional rail worker's choice against a letter, wage notice and photograph.",
    "relatedConcepts": [
      "Historical contextualization",
      "Primary source analysis",
      "Presentism"
    ],
    "sourceUrls": [
      {
        "label": "Endacott and Brooks — An Updated Theoretical and Practical Model for Promoting Historical Empathy",
        "url": "https://doi.org/10.1108/SSRP-01-2013-B0003"
      },
      {
        "label": "National Council for the Social Studies — C3 Framework, Historical Perspectives",
        "url": "https://www.socialstudies.org/sites/default/files/c3/C3-Framework-for-Social-Studies.pdf"
      }
    ],
    "createdAt": "2026-12-01T08:00:00.000Z"
  },
  {
    "id": "academy-275",
    "listingIdentifier": "AI Knowledge 138",
    "slug": "feature-hashing-for-streaming-text",
    "title": "Feature Hashing for Streaming Text",
    "track": "ai-knowledge",
    "level": "core",
    "tags": [
      "feature hashing",
      "text vectorization",
      "hash collisions"
    ],
    "image": "/images/academy/covers/academy-275-feature-hashing-for-streaming-text.png",
    "imageAlt": "A learner lowers an arrow token toward a colored compartment that already holds a star token while an instructor points to the tray.",
    "summaryAudio": "/audio/academy/academy-275-feature-hashing-for-streaming-text-summary.m4a",
    "summaryAudioTitle": "Listen to Feature Hashing for Streaming Text",
    "shortSummary": "Feature hashing gives each token a repeatable destination in a fixed-width vector. It reduces the need to store a vocabulary and makes collisions a trade-off to measure.",
    "fullSummary": "A campus service desk receives a stream of fictional messages about course registration, room changes and equipment loans. A classifier can use word counts to help staff route each message. A dictionary-based vectorizer assigns a feature column to each word in an explicit vocabulary. If documents arrive in a stream, building, storing or extending that vocabulary can be expensive. Feature hashing supplies a different representation. It calculates the destination column directly from each token using a deterministic hash and a fixed number of columns.\n\nImagine four columns. The word locker always goes to column two, and the word timetable goes to column four. If the word projector also maps to column two, a message containing both locker and projector adds both contributions to that column. This is a collision. The mapping depends on how tokens are written and on the hashing settings, so the tokenizer and those settings must agree between training and later use. New tokens can enter the fixed-width representation immediately. A trained classifier may still need more examples to learn their association with a category.\n\nA common implementation uses signed contributions. One token may contribute plus one to its destination and another may contribute minus one. Signs help reduce systematic accumulation from collisions. Two contributions can still obscure each other in a particular document. Estimators that require nonnegative arguments need an appropriate setting and a separate evaluation of the collision trade-off. The mapping compresses distinct tokens into shared columns, so a large value generally cannot be traced back to one original word by inspecting a fitted model alone.\n\nChoose the width with the application in view. A wider vector gives distinct tokens more opportunities to land in different columns but can increase model memory and computation. Evaluate candidate widths on the same held-out messages and record the memory, classification performance and categories that change. Save clear settings for normalization, tokenization, hash width and signs so that the next run means the same thing. Feature hashing is a representation technique. Use your existing data protection rules for the underlying messages and for any outputs that could reveal their contents.\n\nIn class, give pairs six illustrated token cards and four colored paper boxes. Hand each pair a fixed lookup table that stands in for the hash. Ask them to place their cards, write the four counts and then try a version with signed values. Two cards should share a destination. Have students explain what one can infer from the resulting count and what the count leaves ambiguous. Then repeat with more columns and compare the examples in which collisions changed the vector.\n\nFeature hashing is useful when the size of a representation needs to stay fixed while documents keep arriving. The small classroom exercise makes its cost visible. A reliable pipeline compares that cost with the storage and processing savings on cases that reflect real use.",
    "coreIdeas": [
      "A deterministic hash maps tokens to columns in a fixed-width vector without a learned vocabulary.",
      "A collision combines contributions for distinct tokens, and signed contributions can offset some collision effects.",
      "Compare several widths on held-out data and keep tokenizer and hashing settings consistent at training and prediction time."
    ],
    "educationConnection": "Learners route token cards into colored boxes using a fixed mapping, compare signed and unsigned counts, and explain which token information the resulting columns can preserve.",
    "relatedConcepts": [
      "Sparse text vectors",
      "Online learning",
      "Tokenization"
    ],
    "sourceUrls": [
      {
        "label": "Weinberger and colleagues — Feature Hashing for Large Scale Multitask Learning",
        "url": "https://arxiv.org/abs/0902.2206"
      },
      {
        "label": "scikit-learn — HashingVectorizer",
        "url": "https://scikit-learn.org/stable/modules/generated/sklearn.feature_extraction.text.HashingVectorizer.html"
      }
    ],
    "createdAt": "2026-12-02T08:00:00.000Z"
  },
  {
    "id": "academy-276",
    "listingIdentifier": "Educational Theory 138",
    "slug": "fraction-equivalence-with-area-models",
    "title": "Fraction Equivalence With Area Models",
    "track": "educational-theory",
    "level": "core",
    "tags": [
      "fraction equivalence",
      "area models",
      "mathematical representations"
    ],
    "image": "/images/academy/covers/academy-276-fraction-equivalence-with-area-models.png",
    "imageAlt": "An instructor and two adult learners compare shaded circles and rectangles on cards and diagram sheets at a table.",
    "summaryAudio": "/audio/academy/academy-276-fraction-equivalence-with-area-models-summary.m4a",
    "summaryAudioTitle": "Listen to Fraction Equivalence With Area Models",
    "shortSummary": "Compare differently partitioned copies of the same whole. An area model makes fraction equivalence visible by preserving the shaded amount as the number of equal parts changes.",
    "fullSummary": "Two learners shade the left half of identically sized rectangles. One divides the rectangle into two equal parts and labels the shaded part one half. The other divides it into four equal parts and labels two of them two fourths. Their labels differ, but laying one rectangle over the other shows that the shaded region has the same area. An area model gives a teacher a concrete way to ask why both descriptions fit and what changed when the extra lines were drawn.\n\nFirst make the whole explicit. Have students trace the outside boundary with a finger and say which shape counts as one whole. For a direct visual comparison of shaded areas, use identical copies of that whole. Half of a small rectangle and half of a large rectangle represent the same fraction of their respective wholes, although the two shaded areas differ. A good prompt asks which question is being asked. Are students comparing fractions of each whole, or the actual amounts shaded? Keeping the two questions visible prevents a misleading comparison by eye.\n\nThen check that the parts have equal area. They can have different shapes. A piece counts as one third of the whole when its area equals one third of the total. Show two rectangles divided into the same number of pieces, one with equal areas and one without them. Ask students to explain which partitions can be used to name a fraction just from counting pieces. If a picture makes their reasoning hard to inspect, have them redraw it on a square grid, where counting the small units can establish the area of each piece.\n\nUse the same idea to connect the picture to the expression. On a rectangle split into three equal bands, shade two. Divide each band in two without changing the shaded area. Six equal pieces now cover the whole and four are shaded, so two thirds and four sixths describe the same amount. Both the number of shaded pieces and the number in the whole doubled. This shared change explains why multiplying the numerator and denominator by the same positive whole number preserves the fraction.\n\nIn class, give pairs two prepared diagrams and a blank grid. One partner creates a new partition over a shaded rectangle and explains what stayed fixed. The other draws a counterexample in which only the number of shaded pieces changes. Exchange drawings and have a new pair reconstruct the expressions from the partitions. A quick exit task can ask students to show three fourths and six eighths in a new rectangle and explain the equal areas in words. Follow this later with a number line so students can connect the picture to a shared point on a scale.\n\nThe area model gives the teacher something to inspect beyond an answer. Students can point to the whole, identify equal parts, describe the transformation and explain why the shaded amount stayed the same.",
    "coreIdeas": [
      "Identify the whole first, and use copies of the same whole to compare the shaded areas directly.",
      "Check that a partition divides the whole into equal-area parts before using the count as a denominator.",
      "Explain why splitting every part in the same way changes both counts while preserving the shaded amount."
    ],
    "educationConnection": "Pairs redraw partitions over a shaded grid, match expressions to each picture and use a counterexample to explain why a change to only one count generally changes the amount.",
    "relatedConcepts": [
      "Equal partitioning",
      "Fraction magnitude",
      "Number lines"
    ],
    "sourceUrls": [
      {
        "label": "What Works Clearinghouse — Developing Effective Fractions Instruction",
        "url": "https://ies.ed.gov/ncee/wwc/PracticeGuide/15"
      },
      {
        "label": "Illustrative Mathematics — Explaining Fraction Equivalence With Pictures",
        "url": "https://tasks.illustrativemathematics.org/content-standards/tasks/743"
      }
    ],
    "createdAt": "2026-12-02T08:00:00.000Z"
  }
];
