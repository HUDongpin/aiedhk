import type { AcademyLesson } from "@/lib/types";

export const academyAutumn2026: AcademyLesson[] = [
  {
    "id": "academy-211",
    "listingIdentifier": "AI Knowledge 106",
    "slug": "nearest-neighbors-and-the-choice-of-distance",
    "title": "Nearest Neighbors and the Choice of Distance",
    "track": "ai-knowledge",
    "level": "core",
    "tags": [
      "Nearest neighbors",
      "Distance metrics",
      "Feature scaling"
    ],
    "image": "/images/academy/covers/academy-211-nearest-neighbors-and-the-choice-of-distance.png",
    "imageAlt": "An instructor and a learner kneel beside a floor grid and measure the distance between two colored markers with a ruler.",
    "summaryAudio": "/audio/academy/academy-211-nearest-neighbors-and-the-choice-of-distance-summary.m4a",
    "summaryAudioTitle": "Listen to Nearest Neighbors and the Choice of Distance",
    "shortSummary": "A neighbor votes only after someone defines distance. Compare two rules on a floor grid, then see how units, neighborhood size and unfamiliar cases change the meaning of a prediction.",
    "fullSummary": "Lay three sample cards on a floor grid. Each card describes a piece of fruit by its mass and its widest diameter, and carries a label from someone who has identified it. A fourth fruit has measurements but no label. A nearest-neighbor classifier looks for examples with measurements like these and lets their labels inform a prediction. The person designing the classifier decides what counts as near. That decision can change which examples get a vote.\n\nImagine two differences measured from the unknown fruit. One neighbor differs by two units horizontally and two vertically. Another differs by three horizontally and zero vertically. If moving in any direction costs the straight-line distance, the first neighbor is closer: the diagonal is about 2.83 units long. If the rule adds horizontal and vertical travel, as on a grid of city streets, the distances become four and three. The second neighbor is now closer. Both calculations are correct. They answer different questions about how differences should accumulate.\n\nUnits matter even before choosing a distance rule. A change from kilograms to grams multiplies numerical differences on the mass axis by a thousand. The fruit stays the same, yet its nearest neighbor can change. One approach is to express each measurement relative to the spread of that feature in the training data. This puts the scales on a more comparable footing. It still leaves a substantive question: should mass and diameter contribute equally to this particular identification task?\n\nThe letter k tells the classifier how many neighbors to consult. With k equal to one, a single mislabeled training card can determine the answer for nearby fruit. With three neighbors, two pear labels and one apple label give a pear prediction under an ordinary majority vote. If the dataset has very few examples of one variety, a larger neighborhood might drown them out. One can also give nearer examples more weight. The fraction of nearby cards carrying a label describes this neighborhood; it needs additional evaluation before being interpreted as a reliable probability.\n\nFor a classroom investigation, prepare a small labeled collection and set aside several cards before the class designs its rule. Let pairs plot the remaining examples, pick scales and a distance rule, and record the neighbors used in each decision. Invite them to disagree about an awkward case near the boundary. If they change the rule, let them try it on fresh cases. Repeatedly adjusting the rule to answer the same test cards makes those cards poor evidence about future performance.\n\nFinish by placing an unfamiliar object well outside the plotted collection. It still has a nearest example; even an extremely long distance has a minimum. Ask students what information they would need before assigning the label. Their answers reveal whether they understand both parts of the method: retrieving the closest available examples and deciding whether the comparison is informative.",
    "coreIdeas": [
      "Choose a distance rule that fits the meaning of the features.",
      "Units, feature scales and neighborhood size can change the predicted class.",
      "Inspect the distances as well as the labels when judging whether nearby examples are informative."
    ],
    "educationConnection": "Use labeled fruit measurement cards to compare a straight-line rule and a city-block rule on held-out examples.",
    "relatedConcepts": [
      "Euclidean distance",
      "Manhattan distance",
      "Distance-weighted voting"
    ],
    "sourceUrls": [
      {
        "label": "scikit-learn user guide — Nearest Neighbors",
        "url": "https://scikit-learn.org/stable/modules/neighbors.html"
      },
      {
        "label": "scikit-learn example — Importance of Feature Scaling",
        "url": "https://scikit-learn.org/stable/auto_examples/preprocessing/plot_scaling_importance.html"
      }
    ],
    "createdAt": "2026-10-31T08:00:00.000Z"
  },
  {
    "id": "academy-212",
    "listingIdentifier": "Educational Theory 106",
    "slug": "reciprocal-teaching-for-reading-comprehension",
    "title": "Reciprocal Teaching for Reading Comprehension",
    "track": "educational-theory",
    "level": "core",
    "tags": [
      "Reciprocal teaching",
      "Reading comprehension",
      "Group dialogue"
    ],
    "image": "/images/academy/covers/academy-212-reciprocal-teaching-for-reading-comprehension.png",
    "imageAlt": "A teacher and three learners gather around a bookmarked nonfiction book as one learner points to a passage beside a landscape photograph.",
    "summaryAudio": "/audio/academy/academy-212-reciprocal-teaching-for-reading-comprehension-summary.m4a",
    "summaryAudioTitle": "Listen to Reciprocal Teaching for Reading Comprehension",
    "shortSummary": "Readers take turns leading a discussion that uses prediction, questioning, clarification and summary. A shared passage about a changing river shows how the group can repair a specific misunderstanding.",
    "fullSummary": "A group reads that a town moved its market after a river changed course. One reader remembers the move, another thinks the town itself moved, and a third wants to know why the river mattered. Reciprocal teaching turns these differences into material for a conversation. Teacher and students take turns leading a dialogue about a shared text, drawing on predicting, questioning, clarifying and summarizing. The aim is to help readers notice how their understanding develops and repair it when necessary.\n\nAt first the teacher makes a few normally silent decisions audible. Before the next paragraph she predicts that the writer will explain why the old market site became inconvenient. She identifies the sentence that prompted the prediction. After reading on, she shows how to revise it when the explanation concerns boat access rather than flooding. A prediction earns its place because it gives the reader something meaningful to check. Guessing an ending and then forgetting the guess contributes little.\n\nNow a student leads. He asks whether the market moved before or after the river changed. Another reader locates the word “after” and traces the pronoun “it” to the market. The group clarifies two different problems, sequence and reference, then writes a one-sentence account that preserves the causal link. If several explanations fit, the teacher can ask what additional passage would settle the question. An honest unresolved question is preferable to agreement built on a detail the author never supplied.\n\nA small group can start with prompt cards, but assigning four permanent jobs can make the conversation mechanical. The student holding the summary card may stop asking questions; the predictor may feel obliged to guess even when a paragraph closes the argument. Rotate leadership and allow readers to use whichever move the passage calls for. A leader can invite a quiet partner to point out the sentence that changed her mind, or let someone draw the river and market before explaining the relationship aloud.\n\nSelect a passage that students can decode with available support and that contains an idea worth discussing. A short, dense passage can offer more to investigate than a long page of disconnected facts. A teacher observing the discussion can note who asks about meaning, who uses a clue to resolve confusion, and whose question remains open. These observations help determine whether the next group needs a demonstration of questioning, time to reread, or help with a particular word.\n\nFinally, give each reader a fresh paragraph to read independently. Ask for its main point and one place where understanding changed, supported by words from the passage. This separates fluent participation in a familiar group routine from a reader's ability to use the strategies alone. Judge the response by the quality of the interpretation and the evidence the reader uses. A checklist showing all four strategy names gives only a thin picture of what the reader understood.",
    "coreIdeas": [
      "Model the choices a reader makes while predicting, questioning, clarifying and summarizing.",
      "Rotate discussion leadership and choose strategies that address the passage at hand.",
      "Use a fresh individual reading task to see which strategies transfer beyond the group."
    ],
    "educationConnection": "Ask one learner to lead a discussion of a short local-history passage and invite each reader to explain which sentence revised their interpretation.",
    "relatedConcepts": [
      "Comprehension monitoring",
      "Teacher modeling",
      "Collaborative reading"
    ],
    "sourceUrls": [
      {
        "label": "Palincsar and Brown — Reciprocal Teaching of Comprehension-Monitoring Activities",
        "url": "https://files.eric.ed.gov/fulltext/ED225135.pdf"
      },
      {
        "label": "What Works Clearinghouse — Reciprocal Teaching intervention report",
        "url": "https://ies.ed.gov/ncee/wwc/Docs/InterventionReports/wwc_rec_teach_091410.pdf"
      }
    ],
    "createdAt": "2026-10-31T08:00:00.000Z"
  },
  {
    "id": "academy-213",
    "listingIdentifier": "AI Knowledge 107",
    "slug": "feature-scaling-before-modeling",
    "title": "Feature Scaling Before Modeling",
    "track": "ai-knowledge",
    "level": "core",
    "tags": [
      "feature scaling",
      "standardization",
      "data preprocessing"
    ],
    "image": "/images/academy/covers/academy-213-feature-scaling-before-modeling.png",
    "imageAlt": "An instructor points to one of two plots on a laptop while a student compares them with sketches in his notebook.",
    "summaryAudio": "/audio/academy/academy-213-feature-scaling-before-modeling-summary.m4a",
    "summaryAudioTitle": "Listen to Feature Scaling Before Modeling",
    "shortSummary": "Feature scaling changes the units a model sees, not the underlying observations. This lesson contrasts standardization with range scaling and shows why a scaler must be fitted on training data alone.",
    "fullSummary": "Start with five soil samples whose moisture is recorded in grams of water per kilogram of dry soil. The five readings are 180, 220, 260, 300, and 340. The training mean is 260, and the training standard deviation is the square root of 3200, which is 56.57, or 56.6. Standardization subtracts the mean and divides by that standard deviation, yielding z-scores of -1.41, -0.71, 0, 0.71, and 1.41. The observations have not changed. Only the units and the center have. A model now reads each sample as a distance from typical moisture measured in units of spread.\n\nNow record the same five samples in percent moisture instead. The numbers become 18, 22, 26, 30, and 34. Standardization again yields -1.41, -0.71, 0, 0.71, and 1.41. The lesson is plain. Standardization makes the result independent of the original unit, so a feature in grams and a feature in percent can be compared on a common footing. This matters for estimators whose objective functions weigh features together, such as distance-based methods or regularized linear models.\n\nMin–max scaling uses the lowest and highest training observations as anchors. Before adding a sample, the moisture reading of 260 sits halfway between 180 and 340. Add a very wet sample with a reading of 900 and refit. Now 260 is only 80 units above the minimum in a range of 720, so its scaled value is about 0.11. The extreme reading also changes the mean and standard deviation used in standardization. Either transformation can respond strongly to outliers. Inspect what happens to the measurements that actually distinguish your examples.\n\nNot every estimator needs scaling. Tree-based models split on thresholds within a single feature, so monotone rescaling leaves their splits intact. Scaling is a choice tied to the model, not a universal ritual. A teacher might say, \"We scale because this model compares features by size, not because scaling is always good.\"\n\nThen there is the test set. A scaler learns a training mean and standard deviation. Those are fitted parameters. If you compute the mean from test cases and use it to transform them, information from the test set has shaped the model, and your evaluation no longer reflects unseen data. Fit the scaler on training data, then apply that same fitted transformation to test data. In code this is a pipeline that fits on training rows and scores on test rows.\n\nGive pairs a short column of hypothetical reaction times and ask them to standardize by hand, then add one extreme value and repeat. Have each pair write the before and after values on the board and explain which summary moved more. Visible arithmetic makes their reasoning inspectable, and the discussion naturally separates changing units from changing evidence. When a student asks why the test set cannot have its own mean, point out that a test mean would be a peek at the future, and the model must face the future with only the past in hand.",
    "coreIdeas": [
      "Standardization subtracts the training mean and divides by the training standard deviation, leaving the same observations expressed in units of spread.",
      "Both min–max scaling and standardization depend on the observed training distribution and can change substantially when it contains an extreme value.",
      "A scaler is fitted on training data and then applied unchanged to test data, because test values must not inform the fitted transformation."
    ],
    "educationConnection": "Students hand-standardize a short hypothetical data column, add one extreme value, recompute, and compare how much the range-based and mean-based summaries shift, writing their arithmetic on the board for classmates to inspect.",
    "relatedConcepts": [
      "z-score normalization",
      "train-test leakage",
      "outlier sensitivity"
    ],
    "sourceUrls": [
      {
        "label": "scikit-learn — Standardization, or mean removal and variance scaling",
        "url": "https://scikit-learn.org/stable/modules/preprocessing.html#standardization-or-mean-removal-and-variance-scaling"
      },
      {
        "label": "scikit-learn — Importance of Feature Scaling",
        "url": "https://scikit-learn.org/stable/auto_examples/preprocessing/plot_scaling_importance.html"
      }
    ],
    "createdAt": "2026-11-01T08:00:00.000Z"
  },
  {
    "id": "academy-214",
    "listingIdentifier": "Educational Theory 107",
    "slug": "hearing-and-manipulating-phonemes",
    "title": "Hearing and Manipulating Phonemes",
    "track": "educational-theory",
    "level": "core",
    "tags": [
      "phonemic awareness",
      "segmenting and blending",
      "early reading instruction"
    ],
    "image": "/images/academy/covers/academy-214-hearing-and-manipulating-phonemes.png",
    "imageAlt": "A teacher points to a picture of a fish as a child moves a red counter into one of three boxes beneath it.",
    "summaryAudio": "/audio/academy/academy-214-hearing-and-manipulating-phonemes-summary.m4a",
    "summaryAudioTitle": "Listen to Hearing and Manipulating Phonemes",
    "shortSummary": "Segment fish into /f/ /ɪ/ /ʃ/, then swap /f/ for /d/ to make dish. This sound-only activity builds phonemic awareness without printed letters.",
    "fullSummary": "Say the word fish slowly and you hear three sounds in sequence, /f/ /ɪ/ /ʃ/. The first is a breathy puff made with the top teeth against the lower lip, the second is a short vowel, and the third is a quiet hush. None of these sounds has an extra vowel attached, so the /f/ is not pronounced \"fuh\" and the /ʃ/ is not \"shuh.\" The air can keep flowing through /f/ and /ʃ/. The stop /d/ needs a brief release. Now keep the middle and final sounds and swap only the first. Replace /f/ with /d/ and the word becomes dish. One sound changed and the meaning changed with it. That small experiment is the heart of phonemic awareness, which is the ability to notice and work with the sounds of spoken words. It is auditory and does not depend on printed letters.\n\nA phoneme is a contrastive speech sound, meaning that changing one phoneme in a word can change the word's meaning. In fish, three phonemes sit behind four printed letters, since the letters s and h together spell the single sound /ʃ/. A child who counts letters and assumes one sound per letter will stumble. A child who hears the three sounds first has a sturdier map for reading and spelling. Try listening, segmenting the spoken word and then connecting the sounds to print. When adults model sounds, it is easy to slip a schwa vowel onto a consonant, turning /d/ into \"duh.\" That extra vowel muddies the comparison between fish and dish and can make blending harder later. Say the sounds as they actually occur in words, briefly and cleanly. A useful check is to say the target word aloud afterward and ask whether the sounds still fit.\n\nLanguage and dialect bring honest variation here. Speakers of different English varieties may pronounce vowels differently, and some communities vary in how they say particular consonants. The goal is not one accent but a shared ear for the sounds of the words children actually use. If a student's pronunciation differs from the teacher's, treat both as real and work from the child's own speech.\n\nTo make the sound swap concrete, use a picture of a fish and three counters. Show the picture, say the word fish, and have students say it slowly while pushing one counter forward for each sound. Then say, \"Change the first sound to /d/. What word do you have now?\" Students say dish, move the first counter, and explain what stayed the same and what changed. Ask one pair to narrate their thinking while others listen, then record a simple chart of sounds versus letters. A quick follow-up with a word like ship, where the same two letters make one sound in a different position, invites students to test their rule.\n\nOffer the spoken word shop and ask for a change at the other end of the word. Replacing its final /p/ with /t/ gives shot. A child who changes the first counter again has remembered the previous move. Ask which sound changed this time and let the child move the counter that represents it.",
    "coreIdeas": [
      "A phoneme is a contrastive speech sound, and changing one phoneme can change a word's meaning.",
      "Model phonemes without an added vowel so students hear clean consonant sounds in words.",
      "Use a picture and counters to segment spoken words and substitute one sound, such as fish to dish."
    ],
    "educationConnection": "In a small-group lesson, students use a picture of a fish and three counters to segment the spoken word into phonemes, then substitute the first sound to make dish and explain what changed.",
    "relatedConcepts": [
      "phonemic awareness",
      "phoneme segmentation",
      "letter-sound correspondence"
    ],
    "sourceUrls": [
      {
        "label": "Institute of Education Sciences — Foundational Skills to Support Reading for Understanding in Kindergarten Through 3rd Grade",
        "url": "https://ies.ed.gov/ncee/wwc/Docs/PracticeGuide/wwc_foundationalreading_040717.pdf"
      },
      {
        "label": "NICHD — National Reading Panel — Teaching Children to Read",
        "url": "https://www.nichd.nih.gov/publications/pubs/nrp/smallbook"
      }
    ],
    "createdAt": "2026-11-01T08:00:00.000Z"
  },
  {
    "id": "academy-215",
    "listingIdentifier": "AI Knowledge 108",
    "slug": "encoding-categories-for-machine-learning",
    "title": "Encoding Categories for Machine Learning",
    "track": "ai-knowledge",
    "level": "core",
    "tags": [
      "categorical encoding",
      "one-hot encoding",
      "data literacy"
    ],
    "image": "/images/academy/covers/academy-215-encoding-categories-for-machine-learning.png",
    "imageAlt": "An instructor and a learner use pictures of vehicles to complete a column chart on paper.",
    "summaryAudio": "/audio/academy/academy-215-encoding-categories-for-machine-learning-summary.m4a",
    "summaryAudioTitle": "Listen to Encoding Categories for Machine Learning",
    "shortSummary": "A ferry trip appears in a survey that only offered bus, walk and train. Ordinal codes imply false distances, while one-hot columns treat all categories equally but need a plan for unknown labels.",
    "fullSummary": "A ferry pulls into a new terminal and a passenger taps a card that records the trip as ferry. The survey that later asks how people travel to school has always offered bus, walk and train. A model trained on those three words cannot compare ferry to anything it has seen, because words must become numbers before a model can do arithmetic. Ordinal encoding assigns an integer to each label, perhaps bus = 0, walk = 1 and train = 2. The numbers are compact, but they imply a distance. A model reading 0, 1 and 2 may infer that train is twice as far from bus as walk is, even though the labels were never ranked. Nothing about walking places it numerically between bus and train.\n\nOne-hot encoding avoids that false geometry. It creates one indicator column per known category, marks the observed category with 1 and leaves the others at 0. A bus trip becomes [1, 0, 0], a walk [0, 1, 0] and a train ride [0, 0, 1]. Every pair of categories now sits at the same distance, and no arithmetic accident suggests an ordering. With the full indicator set, three categories take three columns and forty categories take forty. In any single row, most of those columns hold zeros.\n\nSuppose a ferry answer appears in the test data. If the encoder was fitted only on the training categories of bus, walk and train, ferry has no column. A common setting maps unknown values to all zeros, [0, 0, 0]. That row means no known category was observed. It is not a fourth mode of transport and not a missing value. A model may read it as unlike every training example, which is honest but unhelpful. Fitting the mapping on training data alone keeps evaluation fair, because the test set should represent new observations the model has not seen.\n\nA survey asking for agreement, from strongly disagree to strongly agree, is different. Here the labels genuinely are ordered, so integer codes 0 to 4 preserve real structure and one column suffices. Applying one-hot encoding would discard that order and add four extra columns. Even an ordered scale need not have equal intervals, but the direction is meaningful. The question to ask is whether the labels have a meaningful sequence. Names of browsers or regions do not. Ratings on a five-point scale do.\n\nIn a classroom, give each student a card with one commute label and three empty boxes labelled bus, walk and train. Students mark their row, then tape rows to the board. Add a ferry card and ask where its row goes. Record predictions before revealing the all-zero row. Ask pairs to explain in one sentence what that row claims. Collect the sentences and sort them into unknown category and missing answer piles. The visible rows make students' reasoning inspectable.\n\nEncoding is a design choice with consequences for distance, width and new labels. Ordinal codes suit genuinely ordered answers. One-hot columns suit unordered names. Fitting categories on training data and documenting unknown handling keeps the numbers faithful to the survey. Ask students to name one question where each method would be the better fit, and to defend the choice using the label list in front of them.",
    "coreIdeas": [
      "Fit the category-to-column mapping on training data only, then apply that fixed mapping to test data so evaluation remains honest.",
      "Use one-hot indicator columns for unordered labels because integer codes can imply distances and rankings that do not exist.",
      "Document how unseen categories are handled, since an all-zero row signals an unknown label rather than a real category."
    ],
    "educationConnection": "Students place commute-label cards into three indicator boxes on a board, then predict and discuss the all-zero row for a ferry answer.",
    "relatedConcepts": [
      "Ordinal encoding",
      "Unknown category handling",
      "Feature scaling"
    ],
    "sourceUrls": [
      {
        "label": "scikit-learn — Encoding categorical features",
        "url": "https://scikit-learn.org/stable/modules/preprocessing.html#encoding-categorical-features"
      },
      {
        "label": "scikit-learn — OneHotEncoder",
        "url": "https://scikit-learn.org/stable/modules/generated/sklearn.preprocessing.OneHotEncoder.html"
      }
    ],
    "createdAt": "2026-11-02T08:00:00.000Z"
  },
  {
    "id": "academy-216",
    "listingIdentifier": "Educational Theory 108",
    "slug": "the-alphabetic-principle-in-early-reading",
    "title": "The Alphabetic Principle in Early Reading",
    "track": "educational-theory",
    "level": "core",
    "tags": [
      "alphabetic principle",
      "phonics decoding",
      "early reading"
    ],
    "image": "/images/academy/covers/academy-216-the-alphabetic-principle-in-early-reading.png",
    "imageAlt": "A teacher and a child arrange letter tiles beside a drawing of the sun.",
    "summaryAudio": "/audio/academy/academy-216-the-alphabetic-principle-in-early-reading-summary.m4a",
    "summaryAudioTitle": "Listen to The Alphabetic Principle in Early Reading",
    "shortSummary": "The alphabetic principle links printed letters to speech sounds. Children blend sun and ship, then try fish, and teachers watch whether they point to letters rather than guess from memory.",
    "fullSummary": "A child who can hear that sun starts like sock has a useful ear for language, but that awareness alone does not tell her which letters to look at. The alphabetic principle begins when she uses the printed letters themselves, attaching speech sounds to them and blending those sounds into a spoken word. This is a working knowledge, not a memorized list of shapes. It means that when she sees the three letters in sun, she can say a sound for each one, roughly /s/, the short vowel heard in cup, and /n/, then run them together smoothly and recognize the word she already says. The blend is the check. If the sounds do not glide into a familiar word, she tries again, and the print, not a picture or a guess, drives the attempt.\n\nNow take ship. The first two letters work as a team, spelling one sound, the one at the start of shop. A reader who treats sh as a single unit can add the short vowel and then /p/, and the blend lands on the word. A reader who sounds /s/ then /h/ then the vowel will not get there. Noticing that sh is one sound shows she is tracking letter groups, not just single letters. A fresh word such as fish or chat then tests whether that reasoning travels. If she can read fish by blending /f/, the short vowel, and the same sh team, she is using the principle rather than recognizing a familiar word by its outline.\n\nEnglish mappings have alternatives, and honesty helps. The same sound can be spelled different ways. The /s/ at the start of sun is spelled with the letter s, but the same sound is spelled with c at the start of city. The same letter can carry different sounds, as the initial letter in cat and city illustrates. Some words, such as said, resist the common patterns. The principle does not promise that every word decodes neatly. In said, a teacher can point out the familiar consonant spellings and draw attention to the unexpected vowel spelling.\n\nA child can finish a sound game with tiles and still not use letters in a book. She may recognize a familiar word by its shape yet stumble on the same pattern in a new word. Teachers can watch whether she looks at the letters and points to them while blending, since that behavior shows print is doing the work rather than memory. A child who says the sounds while touching the letters, then repeats the blend, is demonstrating the principle in action. Rapid recognition can itself reflect knowledge of spelling. A new, decodable word provides more informative evidence here.\n\nIn a classroom, pairs get letter cards and a short word list. One child builds sun, says each sound while touching the cards, then blends. The partner builds ship and explains why two cards sit together, and the pair writes that explanation on a sheet. The teacher reads the notes to see which children treat sh as one unit. A second round with fish shows whether the reasoning holds. Move the sh cards together from the start of ship to the end of fish and listen for the same sound in both positions.",
    "coreIdeas": [
      "A child uses the alphabetic principle when she attaches sounds to printed letters and blends them into a spoken word, checking the result against a word she knows.",
      "Letter teams such as sh must be treated as single sound units, and transfer to a new word like fish shows the reasoning is general.",
      "Ask a reader to decode a fresh word and explain which letters spell each sound."
    ],
    "educationConnection": "In pairs, children build sun and ship with letter cards, say each sound while touching the cards, blend, and write a one-line explanation of why sh stays together, giving the teacher visible evidence of their reasoning.",
    "relatedConcepts": [
      "Phonemic awareness",
      "Letter-sound correspondence",
      "Decodable text"
    ],
    "sourceUrls": [
      {
        "label": "Institute of Education Sciences — Foundational Skills to Support Reading for Understanding in Kindergarten Through 3rd Grade",
        "url": "https://ies.ed.gov/ncee/wwc/Docs/PracticeGuide/wwc_foundationalreading_040717.pdf"
      },
      {
        "label": "NICHD — National Reading Panel — Teaching Children to Read",
        "url": "https://www.nichd.nih.gov/publications/pubs/nrp/smallbook"
      }
    ],
    "createdAt": "2026-11-02T08:00:00.000Z"
  },
  {
    "id": "academy-217",
    "listingIdentifier": "AI Knowledge 109",
    "slug": "missing-values-and-imputation",
    "title": "Missing Values and Imputation",
    "track": "ai-knowledge",
    "level": "core",
    "tags": [
      "missing values",
      "median imputation",
      "data reasoning"
    ],
    "image": "/images/academy/covers/academy-217-missing-values-and-imputation.png",
    "imageAlt": "A teacher points out a missing reading in a weather table next to a plotted line as a learner follows along.",
    "summaryAudio": "/audio/academy/academy-217-missing-values-and-imputation-summary.m4a",
    "summaryAudioTitle": "Listen to Missing Values and Imputation",
    "shortSummary": "A missing rainfall reading might conceal a dry day or a broken gauge. A four-day weather record shows how a median fill changes the total and why the reason for a gap matters.",
    "fullSummary": "A rain gauge that breaks during a storm and a gauge that faithfully records a dry day can both leave a blank in a spreadsheet. The blank looks identical, yet the two situations mean different things. Before filling any gap, ask why it is there, because the answer shapes what a sensible replacement could be.\n\nSuppose a school weather station logs daily rainfall in millimetres. Three complete days read 4 mm, 6 mm and 8 mm. A fourth day is missing because the gauge was knocked over. Median imputation replaces the gap with the middle value of the known readings. Sorted, the three values are 4, 6 and 8, so the median is 6 mm. The filled row now reads 6 mm, and the record is complete enough for a simple calculation such as a four-day total of 24 mm. The interpretation matters. We have not recovered the rain that fell. We have inserted a plausible stand-in drawn from nearby days, and any later average quietly treats that stand-in as measured fact.\n\nNow imagine the same three values but a missing fourth day in midsummer, when the gauge was working and no rain fell. Here the honest entry may be 0 mm, not 6 mm. Filling 6 mm would invent rainfall that never occurred. The median is a reasonable guess only when the gap resembles the days around it. If gaps cluster in storms, or if a sensor fails precisely when readings are extreme, imputing the middle value pulls the record toward ordinary weather. This is a bias in the filled data, and no simple fill removes it. The method makes a dataset usable, not correct.\n\nThree responses deserve comparison. Deletion removes the incomplete row, which is simple but sacrifices the other values in it, such as a valid temperature reading recorded the same day. An indicator adds a separate yes-or-no column marking which entries were filled, so later analysis can see where guesses sit and can test whether filled days behave differently. Reasoning about cause asks whether missingness itself carries information, such as a gauge that fails only in heavy rain. These can be combined, and an indicator does not repair bias, but it keeps the guess visible.\n\nIn class, give pairs a small table of daily rainfall with one note documenting a broken gauge and another recording that a second observer verified dry weather. Ask each pair to write the number they would enter and one sentence of justification, then compare justifications across pairs. Record the reasons on the board, sorted into measurement faults, true zeros and unknown causes. The disagreement itself is the lesson, because it makes visible that filling a gap is a judgement about measurement, not a neutral arithmetic step.\n\nFor a prediction exercise, first separate earlier training days from later test days. Estimate the replacement median using the earlier observations and store that number. Apply the stored median to missing values on later days. If students recalculate the median with the later readings included, information from the evaluation period has helped design the very model being tested.",
    "coreIdeas": [
      "Ask why a value is missing before choosing a fill, because a broken instrument and a true zero require different treatment.",
      "Compute a median from the known values and state plainly that the filled number is a stand-in, not a recovered measurement.",
      "Pair any imputation with an indicator column or a written reason so later readers can see which entries were guessed."
    ],
    "educationConnection": "Give student pairs a short rainfall table with two blanks and notes explaining each gap, then have them write the value they would enter plus one justifying sentence and sort the reasons on the board into measurement faults, true zeros and unknown causes.",
    "relatedConcepts": [
      "mean and median",
      "data deletion",
      "missingness indicators"
    ],
    "sourceUrls": [
      {
        "label": "scikit-learn — Imputation of missing values",
        "url": "https://scikit-learn.org/stable/modules/impute.html"
      },
      {
        "label": "scikit-learn — SimpleImputer",
        "url": "https://scikit-learn.org/stable/modules/generated/sklearn.impute.SimpleImputer.html"
      }
    ],
    "createdAt": "2026-11-03T08:00:00.000Z"
  },
  {
    "id": "academy-218",
    "listingIdentifier": "Educational Theory 109",
    "slug": "morphological-awareness-in-word-reading",
    "title": "Morphological Awareness in Word Reading",
    "track": "educational-theory",
    "level": "core",
    "tags": [
      "morphology",
      "vocabulary",
      "reading instruction"
    ],
    "image": "/images/academy/covers/academy-218-morphological-awareness-in-word-reading.png",
    "imageAlt": "A teacher and a learner arrange colored word-part cards on a worksheet.",
    "summaryAudio": "/audio/academy/academy-218-morphological-awareness-in-word-reading-summary.m4a",
    "summaryAudioTitle": "Listen to Morphological Awareness in Word Reading",
    "shortSummary": "Readers can use a prefix, base or suffix to propose a meaning for an unfamiliar word. Comparing reusable, teacher and corner shows how context helps discriminate a productive word part from a look-alike.",
    "fullSummary": "A water bottle labeled reusable sits on a teacher's desk. A student who has never seen the word can still work out a likely meaning by noticing three familiar pieces. Re- often signals again, use carries the core action, and -able often signals that something can be done. Put together, the guess is something that can be used again. The sentence on the label, or in a passage, then confirms whether that guess fits. The camp provided reusable water bottles so hikers could refill them each morning. The bottles are used again after refilling, so the inferred meaning holds. If the sentence had described a reusable crate sitting empty in a corner, the same guess would still hold, because the crate can be used again. When the guess does not fit, the reader revises it. That revision is the skill, not a failure.\n\nMorphological awareness is the habit of noticing meaningful parts in words. A prefix such as re- adds a layer of meaning at the front, a suffix such as -able or -er adds one at the end, and a root carries the core meaning. Unpacking an unfamiliar word into these parts gives a reader a first hypothesis. The surrounding sentence decides whether to keep it. This two-step routine works across content areas and requires no special materials. It treats word parts as a tool for generating a hypothesis and treats context as the test.\n\nLook-alike endings can mislead. The -er in teacher is a productive suffix that builds a person who teaches. The -er in corner does not do that work. A corner is not someone who corns. Students who apply the suffix rule everywhere will produce confident nonsense, so the sentence check matters. A second boundary involves sound and spelling changes. Consider stop and stopping. The root meaning stays the same, but the spelling doubles the final p before adding -ing. Or take hope and hoping. The silent e is dropped before the suffix. The parts are related in meaning even when the spelling shifts, so readers should lean on meaning and spelling patterns rather than assuming every letter is spoken.\n\nA classroom routine can give this reasoning a concrete form. Give pairs a short sentence with one underlined long word, such as The scientist recorded her observations in a notebook. Ask students to record the word parts, their tentative meaning and a clue that confirms or challenges that meaning on a small whiteboard. For observations, a pair might write observe plus -ation plus -s, meaning records of watching and noting. The sentence clue is recorded in a notebook, which supports the guess. Pairs then swap boards and mark one place where the sentence check changed their thinking. The teacher circulates and asks, What in the sentence made you keep or drop that meaning? The boards show reasoning that a correct answer alone would hide.\n\nThis routine is quick and works across content areas. Over time, students build the habit of pausing, unpacking, and checking before they decide what a word means. The water bottle on the desk is no longer just an object. It is a small lesson in how readers use word parts and context together to make sense of new vocabulary.",
    "coreIdeas": [
      "Students can split an unfamiliar word into a prefix, root, and suffix to form a tentative meaning, then confirm or revise that meaning using the surrounding sentence.",
      "Look-alike endings such as the -er in corner show that not every familiar letter pattern carries the same meaning, so the sentence check is essential.",
      "Sound and spelling changes, as in hope and hoping, still preserve the root meaning, so readers should use meaning and spelling patterns rather than expecting every letter to be spoken."
    ],
    "educationConnection": "Give pairs a sentence with one underlined long word and a small whiteboard. Students list the word parts, write the meaning those parts suggest, and note the sentence clue that confirms or challenges it, then swap boards to compare reasoning.",
    "relatedConcepts": [
      "prefixes and suffixes",
      "root words and word families",
      "context clues"
    ],
    "sourceUrls": [
      {
        "label": "Institute of Education Sciences — Providing Reading Interventions for Students in Grades 4–9",
        "url": "https://ies.ed.gov/ncee/wwc/Docs/PracticeGuide/WWC-practice-guide-reading-intervention-full-text.pdf"
      },
      {
        "label": "Institute of Education Sciences — Foundational Skills to Support Reading for Understanding in Kindergarten Through 3rd Grade",
        "url": "https://ies.ed.gov/ncee/wwc/Docs/PracticeGuide/wwc_foundationalreading_040717.pdf"
      }
    ],
    "createdAt": "2026-11-03T08:00:00.000Z"
  },
  {
    "id": "academy-219",
    "listingIdentifier": "AI Knowledge 110",
    "slug": "pipelines-for-consistent-preprocessing",
    "title": "Pipelines for Consistent Preprocessing",
    "track": "ai-knowledge",
    "level": "core",
    "tags": [
      "preprocessing pipelines",
      "data leakage",
      "cross-validation"
    ],
    "image": "/images/academy/covers/academy-219-pipelines-for-consistent-preprocessing.png",
    "imageAlt": "An instructor points to the middle stage in a three-stage diagram while two learners examine the sequence.",
    "summaryAudio": "/audio/academy/academy-219-pipelines-for-consistent-preprocessing-summary.m4a",
    "summaryAudioTitle": "Listen to Pipelines for Consistent Preprocessing",
    "shortSummary": "A pipeline chains imputer, scaler and classifier so each held-out example is transformed exactly as training data was. Fitting transformers inside each fold and reusing them at inference prevents inconsistent preprocessing and source-level leakage.",
    "fullSummary": "A pipeline chains preprocessing steps and a model into one object, so a single fit call prepares the whole sequence and a single predict call applies it to new data. Picture a table of apartment listings with two columns, floor area in square metres and distance to the nearest station in kilometres. One row is held out. The training rows contain a missing area value, so an imputer fills gaps with the training median, say 62 square metres. A scaler then subtracts each column's training mean and divides by its training standard deviation. Finally a classifier learns from the scaled rows.\n\nWhen the held-out row arrives, the pipeline fills its gap with that same 62, scales it with those same stored means and deviations, and then asks the classifier for a label. A second held-out listing has a recorded area of 70 square metres and a distance of 1.2 kilometres. If the training mean area was 66 with a standard deviation of 12, its scaled area is about 0.33. That z-score is defined relative to training statistics, so it stays comparable across examples rather than drifting with each new batch of listings.\n\nWhere fitting happens matters. In five-fold cross-validation, fitting the imputer and scaler once on all rows before splitting lets each validation fold influence the median and means it is scored against. The pipeline alone does not stop this if you call fit on the full table first. The safer habit is to fit the entire pipeline separately inside each fold, so fold one's imputer sees only fold one's training rows. After choosing settings, refit on all training data and store the result.\n\nAt prediction time, pass a new listing to the fitted pipeline. Its prediction step applies each stored preprocessing transformation in sequence. A common error is passing raw test rows straight to the classifier, which then compares unscaled areas against scaled training features. Predictions look plausible but errors can be large, because a value of 80 sits far outside the range the classifier learned. Reusing the stored scaler keeps every number on the same footing. Caching fitted transformers can save time during a parameter search, provided the cached fit used identical rows.\n\nA pipeline cannot repair leakage that lives in the source data. If the median area was computed from a table that already included the held-out rows, or if a feature such as a future inspection score was recorded after the outcome, wrapping steps in a pipeline changes nothing. Pipelines organise the order of operations and the reuse of fitted statistics. They do not audit how the raw table was assembled, so that check stays with the people who built it.\n\nTeachers can give pairs a table of ten listings with one missing value and one held-out row. Ask them to write the median and mean they would use on a sticky note, then swap notes with another pair and compare. Pairs whose numbers differ explain which rows they counted. Trace the held-out row through each step on paper, recording the value after imputation and after scaling. End by asking each pair to name one leakage a pipeline cannot fix.",
    "coreIdeas": [
      "Fit imputers, scalers and classifiers as one pipeline inside each cross-validation fold so validation rows never shape the statistics used to score them.",
      "At inference, reuse the stored fitted transformers with transform rather than fit, so held-out examples receive exactly the training-time treatment.",
      "Recognise that a pipeline orders operations but cannot correct leakage baked into the source table, such as features recorded after the outcome."
    ],
    "educationConnection": "Pairs trace a held-out listing through imputation and scaling on paper, then compare sticky notes showing the median and means they used to reveal whether statistics were computed before or after the data split.",
    "relatedConcepts": [
      "Cross-validation folds",
      "Data leakage",
      "Feature scaling"
    ],
    "sourceUrls": [
      {
        "label": "scikit-learn — Pipeline: chaining estimators",
        "url": "https://scikit-learn.org/stable/modules/compose.html#pipeline-chaining-estimators"
      },
      {
        "label": "scikit-learn — Inconsistent preprocessing",
        "url": "https://scikit-learn.org/stable/common_pitfalls.html#inconsistent-preprocessing"
      }
    ],
    "createdAt": "2026-11-04T08:00:00.000Z"
  },
  {
    "id": "academy-220",
    "listingIdentifier": "Educational Theory 110",
    "slug": "oral-reading-fluency-and-phrasing",
    "title": "Oral Reading Fluency and Phrasing",
    "track": "educational-theory",
    "level": "core",
    "tags": [
      "reading fluency",
      "prosody and phrasing",
      "repeated reading"
    ],
    "image": "/images/academy/covers/academy-220-oral-reading-fluency-and-phrasing.png",
    "imageAlt": "A child marks a phrase in a passage with a red pencil as a teacher follows the text beside him.",
    "summaryAudio": "/audio/academy/academy-220-oral-reading-fluency-and-phrasing-summary.m4a",
    "summaryAudioTitle": "Listen to Oral Reading Fluency and Phrasing",
    "shortSummary": "Oral reading fluency includes accuracy, pace and expression. Phrasing carries meaning, so teachers model phrased reading and support repeated reading with a clear purpose rather than chasing speed.",
    "fullSummary": "A child reads aloud, and the words come out one by one, each separate, like beads on a string. The listener can understand each word but not the sentence. Fluent reading sounds like speech that carries meaning. It combines accuracy, a comfortable pace and expression, often called prosody, which includes intonation, pausing and phrasing. Phrasing means grouping words into meaningful chunks rather than reading word by word. A reader who pauses in the wrong place can change what a sentence seems to say.\n\nA pupil reads, “Before the gates opened, the crowd stood quietly.” On the first reading she pauses between “the” and “gates.” Her partner has to hold an unfinished phrase in mind while waiting for its noun. The teacher reads the opening clause in a single group and pauses where the comma closes it. Now the listener can tell when the crowd stood quietly. Have the pupil try it again and ask her partner to explain how the two events fit together. The check gives the pause a purpose beyond imitating the teacher’s voice.\n\nA teacher model makes this visible. Read a short paragraph aloud twice. First read it word by word with flat tone. Then read it with phrasing that matches meaning, pausing at commas and grouping subjects with their verbs. Ask students what changed. They often notice that the second reading was easier to follow. That observation opens a discussion about how punctuation and grammar signal where phrases belong.\n\nSupported repeated reading builds fluency when each rereading has a purpose. A student might read a passage once to mark phrase boundaries with pencil slashes. A second reading might focus on matching voice to the punctuation. A third might aim for smooth phrasing at a steady pace. The teacher listens, offers specific feedback about a phrase, and lets the student try again. The purpose changes, so the repetition does not become a dull loop.\n\nSpeed alone is a poor target. A fast reader who ignores commas and clause structure can be harder to understand than a slower reader who phrases well. Grading pace or accent as the main measure can also mislead, because regional and multilingual speech patterns are not reading errors. The useful question is whether the reading shows accurate word recognition and sensible grouping that supports meaning.\n\nGeneralization matters. A student who phrases one practiced passage well may still stumble on a new text. Try a different passage in a different genre, perhaps a short science paragraph, and ask the student to mark phrase boundaries before reading aloud. If the phrasing carries over, the skill is growing.\n\nUse a phrasing sort. Give pairs two versions of a sentence read aloud, one with misplaced pauses and one with sensible pauses. Students decide which version matches the intended meaning and explain their choice using punctuation and word order. The teacher records their explanations on a chart. This activity turns a private reading habit into shared evidence that teachers and families can discuss.",
    "coreIdeas": [
      "Model two readings of the same short paragraph, one flat and one phrased, then ask students to describe how meaning changed.",
      "Give each repeated reading a specific purpose such as marking phrase boundaries, matching punctuation or smoothing phrasing rather than increasing speed.",
      "Assess phrasing and meaning-making with a new passage instead of grading accent or pace alone."
    ],
    "educationConnection": "In a small group, students mark phrase slashes on an unfamiliar paragraph, read it aloud, and explain one pause choice using punctuation or grammar before a second phrased reading.",
    "relatedConcepts": [
      "Prosody",
      "Repeated reading",
      "Automatic word recognition"
    ],
    "sourceUrls": [
      {
        "label": "Institute of Education Sciences — Providing Reading Interventions for Students in Grades 4–9",
        "url": "https://ies.ed.gov/ncee/wwc/Docs/PracticeGuide/WWC-practice-guide-reading-intervention-full-text.pdf"
      },
      {
        "label": "Institute of Education Sciences — Foundational Skills to Support Reading for Understanding in Kindergarten Through 3rd Grade",
        "url": "https://ies.ed.gov/ncee/wwc/Docs/PracticeGuide/wwc_foundationalreading_040717.pdf"
      }
    ],
    "createdAt": "2026-11-04T08:00:00.000Z"
  },
  {
    "id": "academy-221",
    "listingIdentifier": "AI Knowledge 111",
    "slug": "polynomial-features-and-interactions",
    "title": "Polynomial Features and Interactions",
    "track": "ai-knowledge",
    "level": "core",
    "tags": [
      "polynomial features",
      "interaction terms",
      "linear models"
    ],
    "image": "/images/academy/covers/academy-221-polynomial-features-and-interactions.png",
    "imageAlt": "A student aligns two rulers along adjacent sides of a rust-coloured fabric rectangle while an instructor holds it steady on a cutting table.",
    "summaryAudio": "/audio/academy/academy-221-polynomial-features-and-interactions-summary.m4a",
    "summaryAudioTitle": "Listen to Polynomial Features and Interactions",
    "shortSummary": "Polynomial features let a linear estimator model curves and products of inputs. A worked rectangle example shows how an interaction term captures area, while squared terms capture curvature, with cautions about complexity and extrapolation.",
    "fullSummary": "A linear estimator adds up weighted inputs. That sounds too rigid to describe a rectangle, whose area is length times width. Suppose a class measures rectangles and records length L and width W in metres. Area is A = L × W square metres. Hand the estimator the inputs L, W and a new column L·W, and it can write A = 0·L + 0·W + 1·(L·W). The weights on length and width are zero and the weight on the product is one. The model stays linear in its weights, but the transformed input carries the multiplication. That new column is an interaction term, and it says the effect of length on area depends on width.\n\nA squared term is different. Give the estimator L and L² and it can fit a curve such as area against the side of a square, A = L². Here one input meets itself. There is no second variable, so the term describes curvature, not a partnership between two measurements. In a model with L and W, the columns L², L·W and W² answer three separate questions. Does area bend as length grows at fixed width? Does the pair matter jointly? Does area bend as width grows at fixed length? Mixing them up produces confident but wrong stories about which measurement drives the outcome.\n\nComplexity grows quickly. With two inputs at degree two, the transformed set is 1, L, W, L², L·W and W², six columns including the constant. Three inputs give ten columns. Ten inputs give sixty-six. Each added column is another weight to estimate, so small datasets support only modest expansions. A useful check is to count rows against columns before fitting. If a class has twenty rectangles and sixty-six columns, the fit has more freedom than evidence, and agreement with the training table tells you little about new rectangles.\n\nExtrapolation deserves equal care. A fitted curve can pass neatly through the observed lengths and widths, then swing wildly outside their range. Area remains L × W everywhere, but a flexible model has no reason to stay sensible beyond the data it saw. Ask what the model predicts for a rectangle 20 m long when the widest observed length is 8 m. A strange answer is a warning about the model, not a discovery about rectangles.\n\nIncluding a feature does not force its coefficient to help. If L·W adds nothing beyond L and W in a particular dataset, a fitted weight near zero is a reasonable outcome. A large weight is not a promise of better predictions. Regularisation can shrink weights, and correlated columns can split credit unpredictably. The honest question is whether the extra column improves performance on data the model has not seen.\n\nTry this activity. Give pairs a table of hypothetical rectangles with lengths from 2 m to 8 m and widths from 1 m to 5 m, plus computed areas. Ask them to predict area for an unseen rectangle using only L and W, then with L·W added. Students write their reasoning on a shared sheet and compare coefficients. Ask one pair to explain why the product column earned most of the weight. The written explanations make their thinking visible, and the comparison shows how a transformed input can carry a relationship that plain addition cannot.",
    "coreIdeas": [
      "An interaction term such as L·W lets a linear estimator represent a product, because the multiplication happens in the input transformation rather than in the weights.",
      "A squared term such as L² captures curvature from one variable, while an interaction captures joint dependence between two variables, and the two answer different questions.",
      "Adding polynomial or interaction columns raises model complexity and can harm extrapolation, so usefulness must be judged on unseen data rather than on the presence of a feature."
    ],
    "educationConnection": "In a maths or data lesson, students tabulate hypothetical rectangle lengths, widths and areas, fit simple rules with and without an L·W column, then write short explanations of the coefficients and test predictions on held-out rectangles.",
    "relatedConcepts": [
      "Interaction term",
      "Polynomial regression",
      "Overfitting and extrapolation"
    ],
    "sourceUrls": [
      {
        "label": "scikit-learn — Generating polynomial features",
        "url": "https://scikit-learn.org/stable/modules/preprocessing.html#generating-polynomial-features"
      },
      {
        "label": "scikit-learn — PolynomialFeatures",
        "url": "https://scikit-learn.org/stable/modules/generated/sklearn.preprocessing.PolynomialFeatures.html"
      }
    ],
    "createdAt": "2026-11-05T08:00:00.000Z"
  },
  {
    "id": "academy-222",
    "listingIdentifier": "Educational Theory 111",
    "slug": "recognizing-informational-text-structures",
    "title": "Recognizing Informational Text Structures",
    "track": "educational-theory",
    "level": "core",
    "tags": [
      "text structure",
      "reading comprehension",
      "evidence"
    ],
    "image": "/images/academy/covers/academy-222-recognizing-informational-text-structures.png",
    "imageAlt": "A teacher and pupil arrange three drawings of a river, a current and a sandbar on a sloped board beside a library window.",
    "summaryAudio": "/audio/academy/academy-222-recognizing-informational-text-structures-summary.m4a",
    "summaryAudioTitle": "Listen to Recognizing Informational Text Structures",
    "shortSummary": "Use one river stretch to teach chronological sequence versus cause and effect, showing that causal claims need evidence beyond signal words.",
    "fullSummary": "A single stretch of river can teach the difference between two informational text structures. Picture the fictional Larkspur, a modest waterway with a weir, a gravel bar and a bend where sand collects. A pupil reads a short passage about changes along this stretch. In March, engineers lowered the weir. In April, the gravel bar downstream grew by roughly two metres. In May, the water cleared. This is chronological sequence. The writer orders events in time and answers the question, what happened next? The months mark the order, but the passage does not claim that one event produced another.\n\nNow the same stretch appears in a second passage. A writer offers an explanation for the deposit. Where the water moved more slowly near the inside bend, more sand settled out. The gravel bar downstream therefore grew by roughly two metres. The word therefore signals a causal explanation, and the preceding sentence proposes a process that might account for the change. But signal words are only hints. A careful reader asks what evidence connects the slowed current to the growing bar. A causal claim needs support such as measurements taken before and after the weir change, or observations at a second bend where the weir did not change. Without that support, the writer has offered a sequence dressed as an explanation. Order in time does not prove that one event caused another, even when the two sit side by side.\n\nOne passage can hold both structures. In March, engineers lowered the weir. Sand settled along the inside bend. In April, the gravel bar grew by roughly two metres. Because the bar narrowed the channel, boats began to scrape the shallows in May. The first sentences sequence events. The final sentence makes a causal claim, and a reader should ask what evidence links the narrower channel to the scraping boats. Pupils can reconstruct structure from clues beyond signal words. They can look at verb tense, repeated nouns, the order of events, and whether the passage answers what happened next or what happened as a result. A passage that lists steps in a process but also offers a reason for one step has a mixed structure. Naming both parts is more accurate than forcing one label.\n\nIn class, give pairs a short river passage and two coloured sticky notes, one for sequence and one for cause. Pupils underline every sentence they think is causal, then write the evidence they would need to believe it. Post the notes on a board under two columns, what happened and why we think so. The visible gap between the columns shows pupils where a writer has asserted a link without showing evidence. Discuss one example aloud and let pupils revise their notes. The board becomes a record of their reasoning, and the reasoning, not the label, is the lesson. A pupil might notice that the word because appears in a sentence but the evidence is still missing. Another might ask whether the gravel bar could have grown from a spring flood rather than the weir change. These questions are the point. The river stretch stays the same, but the reader's job changes with the structure.",
    "coreIdeas": [
      "Pupils distinguish time order from causal explanation by asking whether a passage answers what happened next or what happened as a result.",
      "A causal claim requires evidence such as before and after measurements or a comparison site, since signal words alone do not establish causation.",
      "Mixed passages allow pupils to name two structures in one text rather than forcing a single label."
    ],
    "educationConnection": "Pairs read a short river passage, mark causal sentences with sticky notes, and post them in two board columns, what happened and why we think so, so the class can see where evidence is missing.",
    "relatedConcepts": [
      "Chronological sequence",
      "Causal evidence",
      "Signal words"
    ],
    "sourceUrls": [
      {
        "label": "Institute of Education Sciences — Improving Reading Comprehension in Kindergarten Through 3rd Grade",
        "url": "https://ies.ed.gov/ncee/wwc/PracticeGuide/14"
      },
      {
        "label": "Institute of Education Sciences — Providing Reading Interventions for Students in Grades 4–9",
        "url": "https://ies.ed.gov/ncee/wwc/Docs/PracticeGuide/WWC-practice-guide-reading-intervention-full-text.pdf"
      }
    ],
    "createdAt": "2026-11-05T08:00:00.000Z"
  },
  {
    "id": "academy-223",
    "listingIdentifier": "AI Knowledge 112",
    "slug": "logistic-regression-for-binary-outcomes",
    "title": "Logistic Regression for Binary Outcomes",
    "track": "ai-knowledge",
    "level": "core",
    "tags": [
      "logistic regression",
      "probability and odds",
      "binary classification"
    ],
    "image": "/images/academy/covers/academy-223-logistic-regression-for-binary-outcomes.png",
    "imageAlt": "In a greenhouse, a learner points to an S-shaped curve and a sketch of a sprouting seed while an instructor listens beside two seed trays.",
    "summaryAudio": "/audio/academy/academy-223-logistic-regression-for-binary-outcomes-summary.m4a",
    "summaryAudioTitle": "Listen to Logistic Regression for Binary Outcomes",
    "shortSummary": "Logistic regression models the probability of a yes-or-no outcome by keeping predictions between 0 and 1, and reads each coefficient as a change in log odds when other predictors are held fixed.",
    "fullSummary": "A seed either germinates or it does not, and logistic regression is built for exactly this kind of binary outcome. Instead of predicting a label directly, it predicts a probability between 0 and 1. A linear combination of predictors can take any value from very negative to very positive, so it cannot serve as a probability. The logistic function, also called the inverse logit link, squashes that unbounded score into the 0-to-1 range. A score of 0 maps to probability 0.5, large positive scores approach 1, and large negative scores approach 0 without ever crossing either boundary.\n\nSuppose we record, for a hypothetical set of 200 seeds, whether each germinated (1) or not (0), along with a soil moisture reading in consistent units. A fitted model might report an intercept of -1.2 and a moisture coefficient of 0.8 per unit. The intercept is the log odds of germination when moisture is zero, and the coefficient means that each additional unit of moisture raises the log odds by 0.8, holding other included predictors fixed. A positive coefficient therefore points toward higher probability, though the size of that push depends on where on the curve you sit.\n\nBecause log odds are hard to read, convert to probabilities. At moisture 2, the linear score is -1.2 + 0.8 times 2 = 0.4, giving odds of about 1.49 and a predicted probability near 0.60. At moisture 3, the score is 1.2, odds about 3.32, and probability near 0.77. At moisture 0, the score is -1.2, odds about 0.30, and probability near 0.23. Students can check each conversion with the formula probability equals odds divided by one plus odds.\n\nThe coefficient describes an association within the fitted model, not a causal effect of watering. Change the set of included predictors and the coefficient can shift. A constant change in log odds is also not a constant change in probability. The same 0.8 step moves probability a lot near the middle and very little near the extremes, because the logistic curve flattens at its ends.\n\nTurning a probability into a yes-or-no decision needs a threshold. A common default is 0.5, but that is a choice, not a law. If failing to germinate is costly, a lower threshold may be sensible. The threshold should follow the purpose of the decision, and it should be reported alongside the model so readers know how labels were produced.\n\nIn class, give pairs a small table of hypothetical seeds with moisture values and labels. Ask them to compute predicted probabilities, mark them on a number line from 0 to 1, then draw a threshold and sort seeds into predicted germinators and non-germinators. Have each pair tape its number line to the wall and explain one misclassified seed. The visible lines and spoken reasoning show whether students grasp that the model outputs probability and that the cutoff is their own decision.",
    "coreIdeas": [
      "Explain that logistic regression predicts a probability between 0 and 1 by applying the logistic function to a linear score, so predictions never leave the valid range.",
      "Interpret each coefficient as the change in log odds for a one-unit increase in that predictor while other included predictors stay fixed, and convert examples to probabilities for clarity.",
      "Treat the classification threshold as a deliberate choice tied to consequences, and state clearly that coefficients describe association within the model rather than proven causes."
    ],
    "educationConnection": "Students compute hypothetical seed-germination probabilities, plot them on a 0-to-1 number line, choose a threshold, classify each seed, and justify one misclassification to the class.",
    "relatedConcepts": [
      "odds and log odds",
      "logistic (sigmoid) function",
      "classification threshold"
    ],
    "sourceUrls": [
      {
        "label": "scikit-learn — Logistic regression",
        "url": "https://scikit-learn.org/stable/modules/linear_model.html#logistic-regression"
      },
      {
        "label": "scikit-learn — LogisticRegression",
        "url": "https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.LogisticRegression.html"
      }
    ],
    "createdAt": "2026-11-06T08:00:00.000Z"
  },
  {
    "id": "academy-224",
    "listingIdentifier": "Educational Theory 112",
    "slug": "monitoring-comprehension-while-reading",
    "title": "Monitoring Comprehension While Reading",
    "track": "educational-theory",
    "level": "core",
    "tags": [
      "reading comprehension",
      "metacognition",
      "classroom assessment"
    ],
    "image": "/images/academy/covers/academy-224-monitoring-comprehension-while-reading.png",
    "imageAlt": "In a woodland cabin, a student points between a trail map and a bird illustration on facing pages as a teacher follows his explanation.",
    "summaryAudio": "/audio/academy/academy-224-monitoring-comprehension-while-reading-summary.m4a",
    "summaryAudioTitle": "Listen to Monitoring Comprehension While Reading",
    "shortSummary": "Students learn to pinpoint exactly where reading comprehension breaks down, diagnose whether the trouble is an unclear reference or an unfamiliar term, then choose and test a repair. A worked passage and teacher exercise build this skill.",
    "fullSummary": "Comprehension monitoring is the act of noticing, moment by moment, whether what you are reading still makes sense. It is not the same as finishing a page. A reader can pronounce every word and still lose the thread. The useful skill is to catch the exact point where meaning breaks, name what went wrong, choose a repair, and check whether the repair worked. This is a teachable routine, and it can be practiced with short texts and honest confusion.\n\nConsider a short passage. “Maya packed a map and a stove. Her brother refilled the stove and put it in a side pocket. At the trailhead, Maya unfolded the other item and traced a longer route across it.” A student may know every word but hesitate over “the other item.” The reader can work backwards. The brother filled the stove. Which object in the first sentence is left, and which one can be unfolded to trace a route? Substituting “the map” into the last sentence fits both clues. The reader now has a reason for the interpretation and a quick way to test it.\n\nA different failure looks similar but needs a different repair. Suppose the text says, \"The hikers used a cairn to mark the junction.\" A student stops at \"cairn.\" Here the problem is an unfamiliar term, not a broken reference. The repair is to use context (a marker at a junction on a trail) and then check a field guide to discover that a cairn is a pile of stones. Rereading the sentence tests whether that more precise meaning fits. If the student instead rereads the previous paragraph looking for a person or object called a cairn, the repair will fail, and the confusion will persist. Matching the diagnosis to the repair is the heart of the skill.\n\nNot every pause signals a comprehension failure. A reader may slow down because a sentence is dense or because a character's motive is deliberately withheld. The test is whether the surrounding text supplies enough to resolve the question. If it does, the reader should keep going. If it does not, the reader should mark the spot and return. Monitoring is not constant doubt. It is targeted checking.\n\nTeachers can turn this into a short exercise. Give pairs a passage with one planted problem, either a vague pronoun or an unfamiliar word. Ask each pair to underline the exact sentence where meaning broke, write one of two labels (reference or vocabulary), write the repair they chose, and then write one sentence showing the result after rereading. Collect the sheets and read several aloud. The labels and repair notes show how students diagnosed the problem, not just whether they reached an answer.\n\nOver time, this routine gives readers a small set of moves they can use alone. They learn to stop at the snag, name it, fix it, and confirm the fix.",
    "coreIdeas": [
      "Readers should locate the precise sentence where meaning breaks rather than treating confusion as a vague, whole-page problem.",
      "Diagnosing whether the trouble is an unclear reference or an unfamiliar term determines which repair strategy will actually work.",
      "After applying a repair, readers should reread the surrounding text to confirm that the confusion has resolved."
    ],
    "educationConnection": "In a paired reading exercise, students underline the exact sentence where comprehension broke, label the problem as reference or vocabulary, record the repair they chose, and write one sentence showing the result after rereading so the teacher can see their diagnostic reasoning.",
    "relatedConcepts": [
      "metacognition",
      "reading comprehension strategies",
      "self-monitoring"
    ],
    "sourceUrls": [
      {
        "label": "Institute of Education Sciences — Improving Reading Comprehension in Kindergarten Through 3rd Grade",
        "url": "https://ies.ed.gov/ncee/wwc/PracticeGuide/14"
      },
      {
        "label": "Institute of Education Sciences — Improving Adolescent Literacy",
        "url": "https://ies.ed.gov/ncee/wwc/Docs/PracticeGuide/adlit_pg_082608.pdf"
      }
    ],
    "createdAt": "2026-11-06T08:00:00.000Z"
  },
  {
    "id": "academy-225",
    "listingIdentifier": "AI Knowledge 113",
    "slug": "multiclass-and-multilabel-predictions",
    "title": "Multiclass and Multilabel Predictions",
    "track": "ai-knowledge",
    "level": "core",
    "tags": [
      "multiclass vs multilabel",
      "exact-match accuracy",
      "library classification activity"
    ],
    "image": "/images/academy/covers/academy-225-multiclass-and-multilabel-predictions.png",
    "imageAlt": "A librarian holds sailboat and compass subject cards as a student places a blue ocean-themed book in one shelf slot.",
    "summaryAudio": "/audio/academy/academy-225-multiclass-and-multilabel-predictions-summary.m4a",
    "summaryAudioTitle": "Listen to Multiclass and Multilabel Predictions",
    "shortSummary": "Multiclass prediction assigns one label per record while multilabel prediction allows several, and this lesson uses library shelving and subject tags to show why exact-match accuracy can hide partial correctness.",
    "fullSummary": "A school library stamps one shelf code on the spine of each book, but the same book can carry any number of subject tags. A novel might sit at J-FIC while the catalog lists it under adventure, friendship and sailing. The shelf code is a single choice from a fixed list. The tags are a set that can be empty or hold several entries. This small arrangement gives teachers, families and students a concrete way into two prediction tasks that are easy to confuse.\n\nIn multiclass prediction, each record receives exactly one label from a list of three or more. Our book has one shelf location, and the model must choose among, say, J-FIC, J-SCI and J-HIS. In multilabel prediction, each record can receive any number of binary labels at once. The model decides separately for adventure, friendship and sailing, so it may say yes to two and no to the third. A practical tool called MultiLabelBinarizer turns a list such as {adventure, sailing} into a row of ones and zeros, one column per subject. The source material describes this as multiple targets with two possible values each, zero or one.\n\nA single record looks different in each setting. In multiclass, a prediction is one shelf, such as J-SCI. In multilabel, a prediction is a set of tags, such as {adventure, sailing}. An error differs too. A wrong shelf is a single mistake, but a tag set can be partly right. Suppose the true tags are {adventure, friendship, sailing} and the model returns {adventure, sailing}. The record is not fully correct, yet two of three tags match. Missing labels are allowed, and an empty tag set is a legitimate answer for a book with no listed subjects.\n\nExact-match accuracy can mislead when it scores a tag set as correct only if it matches the true set perfectly. The book above counts as wrong. A model that predicts {adventure, sailing} for many books may look weak on exact match even though it captures useful subjects. Partial measures such as how many predicted tags are correct, or how many true tags were found, tell a fuller story. Neither measure is inherently better. Each answers a different question about the same predictions.\n\nA book could carry exactly one subject tag, making the task look like multiclass. It is still multilabel, because the format permits several tags and permits none. Treating it as multiclass would force a choice the data does not require. An unannotated tag is not the same as a confirmed negative. If the catalog simply omits a subject, we cannot assume the book is not about that subject.\n\nFor a classroom task, give pairs a set of eight invented book cards with shelf codes and subject tags. Ask each pair to write predictions for four cards, then swap with another pair. The receiving pair marks every tag as found, missed or extra, and writes one sentence explaining whether exact match is a fair score here. Post the sentences on a board so the reasoning behind each judgment is visible. A short dialogue helps. \"You called it wrong.\" \"It missed friendship but found adventure and sailing. Let us show both scores and decide which one matters for our shelf.\"",
    "coreIdeas": [
      "Distinguish one-label multiclass prediction from multilabel prediction, where each record can carry several binary tags or none.",
      "Score multilabel predictions with both exact-match accuracy and partial measures so that partly correct tag sets are visible.",
      "Convert intuitive lists of tags into binary indicator rows so students can inspect each label decision separately."
    ],
    "educationConnection": "Pairs of students predict shelf codes and subject tags for eight invented book cards, then swap and mark each tag as found, missed or extra before writing a sentence on whether exact match is a fair score.",
    "relatedConcepts": [
      "Binary relevance",
      "Classifier chains",
      "Precision and recall"
    ],
    "sourceUrls": [
      {
        "label": "scikit-learn — Multiclass and multioutput algorithms",
        "url": "https://scikit-learn.org/stable/modules/multiclass.html"
      },
      {
        "label": "scikit-learn — MultiLabelBinarizer",
        "url": "https://scikit-learn.org/stable/modules/generated/sklearn.preprocessing.MultiLabelBinarizer.html"
      }
    ],
    "createdAt": "2026-11-07T08:00:00.000Z"
  },
  {
    "id": "academy-226",
    "listingIdentifier": "Educational Theory 113",
    "slug": "building-word-knowledge-through-repeated-encounters",
    "title": "Building Word Knowledge Through Repeated Encounters",
    "track": "educational-theory",
    "level": "core",
    "tags": [
      "vocabulary depth",
      "repeated encounters",
      "classroom talk"
    ],
    "image": "/images/academy/covers/academy-226-building-word-knowledge-through-repeated-encounters.png",
    "imageAlt": "A pupil points to arrows in a river drawing and in a lightbulb circuit diagram on facing pages while a teacher looks on.",
    "summaryAudio": "/audio/academy/academy-226-building-word-knowledge-through-repeated-encounters-summary.m4a",
    "summaryAudioTitle": "Listen to Building Word Knowledge Through Repeated Encounters",
    "shortSummary": "This lesson explains how repeated encounters across varied contexts build word knowledge, distinguishing recognition from interpretation and active use, and offers a classroom routine that surfaces students' reasoning about words.",
    "fullSummary": "The sentence on the classroom noticeboard reads, “Our current timetable ends on Friday.” A reader knows the word current from a story about a swimmer swept downstream. That knowledge offers a starting point, but water makes little sense in a notice about school buses. How can a teacher help the reader discover another meaning and keep both available for the next encounter?\n\nConsider a hypothetical student, Maya, who reads the word current in a science passage about electricity. She recognizes the letters and says it means something like water moving. That is recognition, a first foothold. In a later history paragraph about currents of trade, she pauses. Now she must interpret, weighing the sentence to decide whether the word means flow, a trend, or electricity. Interpretation asks her to fit the word to context. Active use comes later, when she writes, the current of opinion shifted after the vote, and can explain why flow fits here.\n\nOn the timetable, a pupil suggests substituting the words “in effect now.” The notice still makes sense, and its reference to Friday explains why the date matters. A classmate suggests “a flow of water.” The resulting phrase is awkward, and nothing on the notice gives a river a role. That substitution test reveals more than reciting two definitions, because the pupil must say which details allow a particular sense and which details rule another one out.\n\nGive each pair a short paragraph and ask them to complete a sentence about it. The word current here means blank because the sentence says blank. In one classroom, a student might say, it means flow because the paragraph describes water moving through a channel. A partner might reply, in the next sentence it means a trend because people are changing their minds. The teacher listens for evidence and notes which senses students connect. The frame is short, but it reveals whether a student is guessing or checking the sentence.\n\nReturn to the word several days later. One pupil receives a map with an arrow showing the direction of a coastal current. Another receives a diagram of a circuit and a sentence describing electric current. A third receives a notice about the current train schedule. Have the three pupils exchange cards. Each explains which part of the previous pupil’s description can be carried over and which part needs a different explanation.\n\nAsk a pupil to write two sentences that use different senses of the word while referring to the same river. “The current moved the branch downstream” and “The current map shows a new crossing” both work. If a classmate can identify each sense from the sentences alone, the author has supplied enough context for someone else to use the word with confidence.",
    "coreIdeas": [
      "Plan several spaced encounters with a target word across reading, discussion and writing rather than a single definition lesson.",
      "Ask students to state which sense of a word fits a sentence and cite the words that support their choice.",
      "Treat a familiar word used in an unfamiliar sense as a teaching opportunity rather than a student error."
    ],
    "educationConnection": "During a unit on water systems, students meet the word current in a science article, then in a news headline about public opinion, and finally write one sentence using each sense with a partner who checks the evidence.",
    "relatedConcepts": [
      "Polysemy",
      "Spaced retrieval practice",
      "Academic vocabulary"
    ],
    "sourceUrls": [
      {
        "label": "Institute of Education Sciences — Improving Adolescent Literacy",
        "url": "https://ies.ed.gov/ncee/wwc/Docs/PracticeGuide/adlit_pg_082608.pdf"
      },
      {
        "label": "Institute of Education Sciences — Providing Reading Interventions for Students in Grades 4–9",
        "url": "https://ies.ed.gov/ncee/wwc/Docs/PracticeGuide/WWC-practice-guide-reading-intervention-full-text.pdf"
      }
    ],
    "createdAt": "2026-11-07T08:00:00.000Z"
  },
  {
    "id": "academy-227",
    "listingIdentifier": "AI Knowledge 114",
    "slug": "support-vector-machines-and-margins",
    "title": "Support Vector Machines and Margins",
    "track": "ai-knowledge",
    "level": "core",
    "tags": [
      "support-vector-machines",
      "margin-and-regularization",
      "classroom-reasoning"
    ],
    "image": "/images/academy/covers/academy-227-support-vector-machines-and-margins.png",
    "imageAlt": "A learner shifts a cord between red and blue floor cards while an instructor gestures toward a matching diagram of a separating line and margins.",
    "summaryAudio": "/audio/academy/academy-227-support-vector-machines-and-margins-summary.m4a",
    "summaryAudioTitle": "Listen to Support Vector Machines and Margins",
    "shortSummary": "A gentle tour of margins, support vectors and the soft-margin cost C in a two-feature SVM, with a worked example, a counterexample about outliers and scaling, and a classroom activity that makes student reasoning visible.",
    "fullSummary": "Two sets of coloured points lie on opposite sides of a ruler. Slide the ruler slightly and the colours may still remain separate. To choose a line when several would classify the training points correctly, a hard-margin linear support vector machine looks for the widest clear strip between the two classes. The decision line runs along the middle of the strip. Points touching its edges constrain where it can sit. They are support vectors. A distant point can move a little without affecting the fitted line. Moving one of the constraining points can change the solution, though the effect depends on which other points still constrain it.\n\nReal data rarely separates cleanly. The soft-margin version allows some points to sit inside the margin or on the wrong side, paying a penalty. The parameter C sets the price. A large C makes the model work hard to classify every training point correctly, so it may accept a narrower margin or tilt the boundary toward an odd observation. A small C tolerates more violations and puts more emphasis on a wide margin. Neither setting is correct in general. C is a tuning choice, examined with held-out data.\n\nOutlying observations deserve attention. One mislabelled point far across the boundary can pull a high-C line toward it, and the classifier may then misplace ordinary new points. Scaling matters too. If study minutes run to 300 and practice score to 10, the distance calculation is dominated by the larger feature. Using scales fitted to the training data can reduce the influence of arbitrary units. The choice still needs a reason connected to what each measurement means.\n\nNow consider a new point close to the decision boundary. Its predicted label is decided by a small distance, so a modest measurement error or a slightly different fitted line could flip the answer. Inspecting such points, perhaps by checking the raw data or collecting a second measurement, is sensible. The distance to the boundary is a useful signal of uncertainty, though it is not a probability.\n\nTry drawing a line through a second diagram. If the two groups form concentric rings, no straight line separates them, and a linear SVM will fail. Support vector machines are not all linear. Kernel functions let the method learn curved boundaries, so the margin picture above describes the linear case only.\n\nGive pairs a printed grid with about twelve labelled points and a ruler. Ask them to draw the separating line they believe leaves the widest equal gap, then mark which points touch the gap edges. Pairs swap sheets and challenge each other. One partner notes, \"we moved the line up because this point was closer.\" The teacher then adds one far outlier and asks pairs to redraw. Comparing sheets makes the effect of margin and outliers visible.",
    "coreIdeas": [
      "For linearly separable data, the hard-margin solution maximizes the gap to the closest training observations.",
      "In a soft-margin model, increasing C gives violations a greater cost relative to the width of the margin.",
      "The units of the input features affect the distances used to determine the separating line."
    ],
    "educationConnection": "Pairs draw a maximum-margin line on a printed labelled grid with a ruler, mark the support vectors, then redraw after the teacher adds one far outlier and compare sheets to discuss how C and outliers shift the boundary.",
    "relatedConcepts": [
      "decision boundary",
      "regularization parameter C",
      "feature scaling"
    ],
    "sourceUrls": [
      {
        "label": "scikit-learn — Support vector classification",
        "url": "https://scikit-learn.org/stable/modules/svm.html#classification"
      },
      {
        "label": "scikit-learn — SVM: Maximum margin separating hyperplane",
        "url": "https://scikit-learn.org/stable/auto_examples/svm/plot_separating_hyperplane.html"
      }
    ],
    "createdAt": "2026-11-08T08:00:00.000Z"
  },
  {
    "id": "academy-228",
    "listingIdentifier": "Educational Theory 114",
    "slug": "sentence-combining-for-young-writers",
    "title": "Sentence Combining for Young Writers",
    "track": "educational-theory",
    "level": "core",
    "tags": [
      "sentence-combining",
      "writing-instruction",
      "grammar-meaning"
    ],
    "image": "/images/academy/covers/academy-228-sentence-combining-for-young-writers.png",
    "imageAlt": "A writer slides two handwritten strips together beneath a drawing of a desk lamp while her instructor points a pencil at their join.",
    "summaryAudio": "/audio/academy/academy-228-sentence-combining-for-young-writers-summary.m4a",
    "summaryAudioTitle": "Listen to Sentence Combining for Young Writers",
    "shortSummary": "Sentence combining asks young writers to join short statements and then check whether the new sentence keeps every intended relationship, since longer is not automatically better.",
    "fullSummary": "The lamp buzzed. The lamp sat on the desk. A young writer can join these two statements in more than one way, and each version says something slightly different. The exercise is not about making sentences longer. It is about deciding which detail deserves the reader's attention and then checking that the choice survived the join.\n\nOne version is \"The lamp that sat on the desk buzzed.\" Here the desk detail becomes a relative clause, a describing phrase attached to the noun. The buzz is the main event, and the desk is background. Another version is \"The lamp sat on the desk and buzzed.\" Both actions carry equal weight, as if the lamp did two things in sequence. Neither is wrong. The first foregrounds the noise. The second foregrounds a small scene with two events. The writer chooses based on what the reader most needs to notice first.\n\nPunctuation and referents matter too. A pronoun such as \"it\" must point clearly to one noun. In \"The lamp sat on the desk, and it buzzed,\" the \"it\" could, in principle, refer to the desk. Readers usually resolve this from context, but the writer should not rely on luck. Swapping \"it\" for \"the lamp\" removes the ambiguity at the cost of repetition. That is a real trade-off, not a failure, and naming it helps students see why revision takes more than one pass.\n\nA sentence can grow without gaining meaning. \"The lamp, which was on the desk, which was near the window, which faced the street, buzzed\" is grammatical but exhausting. Each added clause pushes the buzz further from the reader. Combining is a tool for showing relationships, not for reducing sentence count. Two clear sentences can beat one tangled one, and students should hear that stated plainly.\n\nGive pairs three short statements about one object, such as a kettle that whistled, stood on a stove, and belonged to a neighbor. Ask each pair to write two combined versions and label what each emphasizes. Pairs then swap with another pair, who answer three questions. Does the new sentence keep every fact? Does any pronoun have more than one possible referent? Which detail feels most important, and does that match the writer's label? Disagreement is the point, because it shows that combining involves choices a reader can inspect.\n\nTeachers can model the reflection step aloud, thinking through a join and then revising it after noticing a fuzzy referent. Families can play the same game at dinner with three facts about the day. The habit to build is simple. Combine, then reread as a stranger would. Ask whether every intended relationship survived and whether the emphasis landed where you meant it. Short statements are the raw material. Clear relationships are the goal.",
    "coreIdeas": [
      "Ask students to combine the same short statements two ways and state what each version emphasizes.",
      "Have readers check every combined sentence for lost facts and ambiguous pronouns before praising its length.",
      "Model aloud how you revise a join after noticing that a detail has become unclear."
    ],
    "educationConnection": "Pairs write two combined versions of three short statements, label the emphasis in each, then exchange papers so another pair checks for preserved facts and clear referents.",
    "relatedConcepts": [
      "Relative clauses",
      "Pronoun reference",
      "Sentence fluency"
    ],
    "sourceUrls": [
      {
        "label": "Institute of Education Sciences — Teaching Elementary School Students to Be Effective Writers",
        "url": "https://ies.ed.gov/ncee/wwc/PracticeGuide/17"
      },
      {
        "label": "Institute of Education Sciences — Teaching Secondary Students to Write Effectively",
        "url": "https://ies.ed.gov/ncee/wwc/PracticeGuide/22"
      }
    ],
    "createdAt": "2026-11-08T08:00:00.000Z"
  },
  {
    "id": "academy-229",
    "listingIdentifier": "AI Knowledge 115",
    "slug": "kernel-methods-and-nonlinear-boundaries",
    "title": "Kernel Methods and Nonlinear Boundaries",
    "track": "ai-knowledge",
    "level": "core",
    "tags": [
      "kernel methods",
      "RBF gamma",
      "SVM C parameter"
    ],
    "image": "/images/academy/covers/academy-229-kernel-methods-and-nonlinear-boundaries.png",
    "imageAlt": "At a glass board, a student draws a circle around a triangle while an instructor gestures toward a second diagram with a straight boundary.",
    "summaryAudio": "/audio/academy/academy-229-kernel-methods-and-nonlinear-boundaries-summary.m4a",
    "summaryAudioTitle": "Listen to Kernel Methods and Nonlinear Boundaries",
    "shortSummary": "A ring of points surrounds a cluster, and no straight line separates them. Kernel methods measure similarity instead of plotting giant coordinates, while gamma and C set the reach of each example and the tolerance for mistakes.",
    "fullSummary": "Place a small cluster of points at the center of a blank pair of axes. Around that cluster, arrange another set of points in a ring, the way a bracelet might lie around a coin. No straight line drawn on those original axes can separate the two groups. A line that keeps the center cluster on one side will slice through the ring, leaving some ring points stranded with the center. Tilting the ruler does not help. The two sets are not linearly separable.\n\nKernel methods change the question. Instead of asking where to draw a line, they ask how similar each point is to every other point. The radial basis function kernel takes two points and returns a number between zero and one that measures their closeness. It uses the formula exp(-gamma times the squared distance between the points). With gamma set to 0.5, two points one unit apart have a similarity of exp(-0.5), roughly 0.61. Two points two units apart have a similarity of exp(-2), roughly 0.14. Similarity fades smoothly as distance grows, but it never reaches zero. The classifier builds a score from these similarity values, weighted by the training examples, and compares that score with a threshold.\n\nGamma controls how far one example's influence reaches. A small gamma makes similarity fade slowly, so each point's influence stretches far and the boundary stays smooth. A large gamma makes similarity drop sharply, so each point matters mainly to its close neighbors and the boundary can bend tightly around local clusters. In the center-and-ring example, a moderate gamma lets the ring's examples collectively outvote the center's examples at outer locations, while the center cluster wins near the middle.\n\nC is a separate dial. It trades tolerance for training mistakes against simplicity of the boundary. A low C accepts some misclassified training points in exchange for a smoother, more regular surface. A high C pushes toward classifying every training point correctly, which can produce a wiggly boundary that follows individual points. Gamma and C interact, so tuning one while ignoring the other gives a misleading picture. A smooth setting can be made more complex by raising C, and a very large C may stop changing the solution once the influential examples, called support vectors, settle.\n\nSuppose one stray center point sits just inside the ring's band. A high C may bend the boundary to capture that point, while a low C may leave it misclassified. Neither choice is automatically right. The decision depends on whether the stray point reflects the pattern or is noise.\n\nIn class, give pairs a printed grid with a center cluster and a ring, plus two colored pencils labeled small gamma and large gamma. Ask them to sketch where each setting would place the boundary and to write one sentence explaining the difference. Collect the sketches and read several aloud. The visible reasoning shows whether students connect gamma to reach and C to tolerance, and where their intuitions need another example.",
    "coreIdeas": [
      "A center cluster surrounded by a ring cannot be separated by any straight line on the original axes, which motivates similarity-based methods.",
      "The RBF kernel computes exp(-gamma times squared distance), so gamma sets how quickly one example's similarity influence fades with distance.",
      "C trades tolerance for training mistakes against boundary simplicity, and it must be reasoned about alongside gamma rather than in isolation."
    ],
    "educationConnection": "Students sketch boundaries for small and large gamma on a printed center-and-ring grid, then write one sentence per sketch explaining the reach of influence, making their reasoning visible for discussion.",
    "relatedConcepts": [
      "support vector machine",
      "radial basis function kernel",
      "decision boundary"
    ],
    "sourceUrls": [
      {
        "label": "scikit-learn — Kernel functions",
        "url": "https://scikit-learn.org/stable/modules/svm.html#kernel-functions"
      },
      {
        "label": "scikit-learn — RBF SVM parameters",
        "url": "https://scikit-learn.org/stable/auto_examples/svm/plot_rbf_parameters.html"
      }
    ],
    "createdAt": "2026-11-09T08:00:00.000Z"
  },
  {
    "id": "academy-230",
    "listingIdentifier": "Educational Theory 115",
    "slug": "planning-and-revising-a-first-draft",
    "title": "Planning and Revising a First Draft",
    "track": "educational-theory",
    "level": "core",
    "tags": [
      "writing process",
      "revision",
      "museum labels"
    ],
    "image": "/images/academy/covers/academy-230-planning-and-revising-a-first-draft.png",
    "imageAlt": "A museum educator points to a terracotta oil lamp while a student compares its raised leaf design with two exhibit-label sketches.",
    "summaryAudio": "/audio/academy/academy-230-planning-and-revising-a-first-draft-summary.m4a",
    "summaryAudioTitle": "Listen to Planning and Revising a First Draft",
    "shortSummary": "This lesson shows teachers and families how to plan, draft, and revise a museum label for younger visitors, with a before-and-after example that separates revision of order and explanation from proofreading.",
    "fullSummary": "A museum label for younger visitors has one purpose. It should help a child notice one specific thing and understand why it matters within seconds of reading. Planning begins with that purpose and an imagined reader. A useful sketch has four moves. Name the object plainly. Point to one detail a child can actually see. Explain that detail in everyday words. Close with a comparison or question that ties the object to something familiar. Only then does drafting start.\n\nImagine a small Roman oil lamp in a case. A figure of a fighter is visible on top, and the curator’s notes describe its date and use. A first draft might read, \"Terracotta oil lamp, 1st century CE. The discus is decorated with a gladiator motif. Fuel was poured through the infundibulum.\" The facts are accurate, yet a young reader meets three unfamiliar terms and finds no reason to care. The order also buries the liveliest idea, that this small bowl of light traveled with people across an empire.\n\nOne pupil tries a different opening. \"This clay lamp burned olive oil. Look for the tiny fighter carved on top. Look at its raised outline. Where does it leave room for the opening for oil? Imagine carrying this lamp into a dark room and lighting it.\" The revision changes order, vocabulary, and explanation. Technical terms give way to descriptions a child can picture, and the closing sentence invites the reader to act out the scene. The dates and units stay accurate.\n\nRevision is not proofreading. Revision asks whether the order of ideas serves the reader and whether each explanation is clear enough. Proofreading fixes surface errors such as spelling, punctuation, and a mistyped date. A label can be perfectly proofread and still fail a child, because the problem sits in structure rather than mechanics. Teach the two as separate passes, with the structural pass first. If a draft already opens with a concrete detail and uses plain words, revision may be small, yet proofreading still protects accuracy.\n\nPairs can make the structural pass concrete by writing one label draft, then reading it aloud to a partner role-playing a seven-year-old. The listener names the sentence they pictured most clearly and the point where they got lost. Writers record those responses in two columns, then rewrite only the order and explanations, leaving spelling for a later pass. Comparing drafts side by side shows students that revision is a decision about readers, not a hunt for mistakes.\n\nFamilies can run the same routine at home with a favorite object and a curious younger sibling. Ask the child to retell the label in their own words, and treat any gap in that retelling as a clue about what to reorder or explain. The goal is a label a child can understand and enjoy, built through planning, drafting, and deliberate revision.",
    "coreIdeas": [
      "Plan a label around one visible detail and one plain explanation before drafting any sentences.",
      "Revise order and explanation first, then proofread spelling, punctuation, and dates as a separate pass.",
      "Use a younger listener's retelling or confusion as evidence for what to change in the next draft."
    ],
    "educationConnection": "Pairs draft a museum label, read it aloud to a partner role-playing a younger visitor, record which sentence was clearest and where confusion began, then rewrite only the order and explanations before a final proofreading pass.",
    "relatedConcepts": [
      "audience awareness",
      "writing process",
      "explanatory writing"
    ],
    "sourceUrls": [
      {
        "label": "Institute of Education Sciences — Teaching Elementary School Students to Be Effective Writers",
        "url": "https://ies.ed.gov/ncee/wwc/PracticeGuide/17"
      },
      {
        "label": "Institute of Education Sciences — Teaching Secondary Students to Write Effectively",
        "url": "https://ies.ed.gov/ncee/wwc/PracticeGuide/22"
      }
    ],
    "createdAt": "2026-11-09T08:00:00.000Z"
  },
  {
    "id": "academy-231",
    "listingIdentifier": "AI Knowledge 116",
    "slug": "naive-bayes-for-document-classification",
    "title": "Naive Bayes for Document Classification",
    "track": "ai-knowledge",
    "level": "core",
    "tags": [
      "naive-bayes",
      "text-classification",
      "probability-smoothing"
    ],
    "image": "/images/academy/covers/academy-231-naive-bayes-for-document-classification.png",
    "imageAlt": "At a radio desk, two adults consider a photo of a football on a frosty pitch beside trays marked with a ball and a cloud.",
    "summaryAudio": "/audio/academy/academy-231-naive-bayes-for-document-classification-summary.m4a",
    "summaryAudioTitle": "Listen to Naive Bayes for Document Classification",
    "shortSummary": "Naive Bayes classifies short notes by multiplying a topic's prior probability by each word's conditional probability. Smoothing keeps unseen vocabulary words from zeroing the score, while the independence assumption remains a deliberate simplification worth examining.",
    "fullSummary": "A school noticeboard carries two kinds of short notes. Sports notes say things like \"match moved to field two, bring boots.\" Weather notes say \"frost expected, cover the seedlings.\" A Naive Bayes classifier learns to sort new notes into such categories by counting words. It begins with a prior, the share of training notes in each category. If 60 of 100 notes were sports notes, the prior for sports is 0.6. That prior is then multiplied by conditional word evidence, the probability of each word given the category.\n\nSuppose \"field\" appears 30 times among the 600 total word tokens in sports notes, but only 6 times among the 400 tokens in weather notes. Its conditional probabilities are 30/600 = 0.05 and 6/400 = 0.015. The bag-of-words representation ignores order and grammar, keeping only counts. For a new note, the classifier multiplies the prior by the conditional probability of every word, often using logarithms to avoid tiny numbers. A note reading \"field frost\" scores 0.6 × 0.05 × P(frost | sports) for sports and 0.4 × 0.015 × P(frost | weather) for weather. The higher product wins.\n\nThe interpretation is comparative. The score is not a calibrated certainty but a ranking device built from relative frequencies. The naive part is the conditional independence approximation. The model treats each word as if drawn independently once the category is known. Real notes cluster words, so \"field\" and \"boots\" travel together. Independence is an approximation, not a claim that words are uncorrelated overall. Two words can be strongly associated across the whole corpus and still be treated as separate evidence within each category.\n\nSmoothing handles words absent from a category's training notes. Without it, one unseen vocabulary word gives a conditional probability of zero and erases the whole product. Additive smoothing adds a small count α to every word, then divides by the category's total word count plus α times the vocabulary size. With α = 1, called Laplace smoothing, a word seen zero times in sports notes with 600 total tokens and a 500-word vocabulary gets 1/(600+500) = 1/1100 ≈ 0.00091. Smoothing softens ignorance but does not create knowledge.\n\nA mixed-topic sentence makes the limits visible. \"Frost delayed the match, so bring boots\" contains weather words and sports words. The classifier adds evidence from both and returns whichever category accumulates more. It cannot express \"weather caused a sports cancellation\" because the bag of words discards that structure. Nor can it weigh the word \"delayed\" differently from \"frost.\" Each token contributes its own factor, so a repeated word also counts twice.\n\nIn a language or computing lesson, pairs tally word counts from eight composed sports and weather notes, compute smoothed probabilities with α = 1, and score a mixed note on a poster for class comparison. Have each pair write the multiplication on a poster and mark which word contributed most. Comparing posters lets students see how different smoothing choices or counting errors change the ranking, and disagreement about the mixed note opens a precise discussion of what the independence assumption ignores.",
    "coreIdeas": [
      "Teach students to compute a prior from category frequencies and multiply it by smoothed conditional word probabilities to rank categories.",
      "Use a mixed-topic note to show that bag-of-words scoring adds evidence without representing cause or sentence structure.",
      "Have students apply Laplace smoothing by hand so they see how an unseen vocabulary word avoids a zero probability."
    ],
    "educationConnection": "In a language or computing lesson, pairs tally word counts from eight composed sports and weather notes, compute smoothed probabilities with α = 1, and score a mixed note on a poster for class comparison.",
    "relatedConcepts": [
      "Prior and conditional probability",
      "Bag-of-words representation",
      "Additive (Laplace) smoothing"
    ],
    "sourceUrls": [
      {
        "label": "scikit-learn — Multinomial Naive Bayes",
        "url": "https://scikit-learn.org/stable/modules/naive_bayes.html#multinomial-naive-bayes"
      },
      {
        "label": "scikit-learn — MultinomialNB",
        "url": "https://scikit-learn.org/stable/modules/generated/sklearn.naive_bayes.MultinomialNB.html"
      }
    ],
    "createdAt": "2026-11-10T08:00:00.000Z"
  },
  {
    "id": "academy-232",
    "listingIdentifier": "Educational Theory 116",
    "slug": "teacher-think-alouds-during-reading",
    "title": "Teacher Think-Alouds During Reading",
    "track": "educational-theory",
    "level": "core",
    "tags": [
      "reading comprehension",
      "teacher modeling",
      "metacognition"
    ],
    "image": "/images/academy/covers/academy-232-teacher-think-alouds-during-reading.png",
    "imageAlt": "A teacher points to icicles on a fountain in an open picture book as a child holding the page looks up to respond.",
    "summaryAudio": "/audio/academy/academy-232-teacher-think-alouds-during-reading-summary.m4a",
    "summaryAudioTitle": "Listen to Teacher Think-Alouds During Reading",
    "shortSummary": "A teacher think-aloud narrates one specific reading decision so pupils hear how an inference is made. The lesson shows a worked example, a boundary case, and a gradual handover of one decision to a pupil on fresh text.",
    "fullSummary": "A teacher think-aloud is a brief pause during reading in which the adult narrates one specific decision about meaning. The reader names the question, weighs the evidence, and states a conclusion. This differs from continuous commentary, which reports every passing thought and can bury the reasoning it hopes to reveal. A think-aloud is selective and tied to a single checkable claim.\n\nThe teacher reads a sentence about a cold afternoon. \"Mira pulled her coat tight and hurried past the fountain, where the water had stopped and the pigeons stood in a huddle.\" She pauses. \"I want to know what season this is. The coat suggests cold. The stopped water and the huddled pigeons also suggest cold. I think it is winter, and the coat is my strongest clue.\" The adult names the question, lists two clues, ranks them, and states a conclusion. That is one decision, not a tour of every image.\n\nImagine a different stream of talk. \"Mira, interesting name, coat, I once lost a coat, fountains are pretty, pigeons are everywhere.\" That is commentary. It models distraction rather than inference. A useful test is whether the narration ends with a checkable claim about the text that another reader could confirm or dispute. If nothing can be checked, the think-aloud has drifted.\n\nNext, hand over one decision. Give pupils a fresh passage and ask them to narrate only the step of linking two sentences. Try this passage. \"The path was muddy. Tomas walked home the long way, along the paved road.\" A pupil explains, \"I asked why he took the long way. The mud explains it, because the paved road avoids the mud.\" The teacher listens, then asks a second pupil to say whether that link holds. The reasoning becomes visible in speech, which lets you notice a wrong turn early.\n\nLet a second pair of pupils listen for the clue that supports the explanation. Read a short text aloud, then write three columns on the board for the question, the clue and the conclusion. Model one filled row from your own reading. Then give pairs a fresh paragraph and one narrow question, such as what a pronoun refers to or why a character acted. Pairs fill one row and read it aloud. Collect two or three rows and discuss which clues were strongest. Keep the question narrow so the row stays honest.\n\nGradual release works best in small steps. Model the decision once, guide a shared attempt, then let pupils attempt it alone on new text. Expect uneven results. Some pupils will narrate confidently but point to weak clues, and that is useful information for the next lesson. The aim is a habit of asking what the words support, not a performance of fluent reading. Over time, pupils can carry the question, the clues and the conclusion silently, and their spoken rows become shorter.",
    "coreIdeas": [
      "Model one narrow reading decision at a time, naming the question, the clues and the conclusion so pupils can copy the shape.",
      "Keep think-alouds selective and checkable, since continuous commentary models distraction rather than inference.",
      "Hand over a single decision on fresh text, then let pupils narrate their reasoning aloud so you can see where it goes wrong."
    ],
    "educationConnection": "In a guided reading group, read a short paragraph aloud, fill one board row labelled question, clue and conclusion, then ask pairs to complete one row for a fresh paragraph and read it aloud for discussion.",
    "relatedConcepts": [
      "Metacognition",
      "Inference",
      "Gradual release of responsibility"
    ],
    "sourceUrls": [
      {
        "label": "Institute of Education Sciences — Improving Reading Comprehension in Kindergarten Through 3rd Grade",
        "url": "https://ies.ed.gov/ncee/wwc/PracticeGuide/14"
      },
      {
        "label": "Institute of Education Sciences — Improving Adolescent Literacy",
        "url": "https://ies.ed.gov/ncee/wwc/Docs/PracticeGuide/adlit_pg_082608.pdf"
      }
    ],
    "createdAt": "2026-11-10T08:00:00.000Z"
  },
  {
    "id": "academy-233",
    "listingIdentifier": "AI Knowledge 117",
    "slug": "bag-of-words-and-term-weighting",
    "title": "Bag-of-Words and Term Weighting",
    "track": "ai-knowledge",
    "level": "core",
    "tags": [
      "bag-of-words",
      "term-weighting",
      "text-features"
    ],
    "image": "/images/academy/covers/academy-233-bag-of-words-and-term-weighting.png",
    "imageAlt": "A museum educator and a learner compare two catalogue photos as the learner highlights a note beneath a carved flower.",
    "summaryAudio": "/audio/academy/academy-233-bag-of-words-and-term-weighting-summary.m4a",
    "summaryAudioTitle": "Listen to Bag-of-Words and Term Weighting",
    "shortSummary": "Count vectors turn documents into number lists, and document frequency shows which terms recur across a collection. A tiny gallery corpus reveals how weighting works and what word order we quietly discard.",
    "fullSummary": "A count vector is a simple ledger. Choose a vocabulary, then record how often each word appears in each document. Suppose an academy builds a tiny corpus of three exhibit descriptions. D1 reads \"Gallery shows mosaics, gallery shows tiles.\" D2 reads \"Gallery shows mosaics.\" D3 reads \"Gallery shows engines.\" The vocabulary is gallery, shows, mosaics, tiles, engines, so D1 becomes (2, 2, 1, 1, 0), D2 becomes (1, 1, 1, 0, 0), and D3 becomes (1, 1, 0, 0, 1). Each row is a document and each column a term. Machines can compare these rows even though they cannot read.\n\nDocument frequency counts documents, not occurrences. Gallery and shows appear in all three documents, so their document frequency is 3. Mosaics appears in two, and tiles and engines in one each. Inverse document frequency rewards terms that appear in fewer documents. A common smoothed form is idf = ln((1 + N) / (1 + df)) + 1, with N = 3. Gallery and shows get ln(4/4) + 1 = 1. Mosaics gets ln(4/3) + 1, about 1.29. Tiles and engines get ln(4/2) + 1, about 1.69. Multiplying counts by these weights gives the tf-idf table. Gallery still contributes because it is frequent within documents, yet its weight per occurrence is modest.\n\nInterpretation needs care. A rare term is not thereby a true or important term. Engines is weighted highly here only because the corpus is tiny and skewed. If future descriptions mention lanterns, a vectorizer fitted on this vocabulary will encode lanterns as absent, since unseen words fall outside the columns. Rarity measures distribution, not significance.\n\nThe deeper loss is order. D1 and a reordered description \"shows gallery tiles, shows gallery mosaics\" produce identical vectors. Negation and phrasing vanish too. \"Mosaics in gallery\" and \"gallery in mosaics\" share one vector. Bag-of-words earns its name because the bag holds words without arrangement.\n\nA classroom task makes this visible. Give pairs of students the three descriptions on cards and ask them to build the count table by hand, then compute document frequencies with the smoothed formula on a calculator. Next, hand each pair a reordered version of D1 and ask whether their vector changes. Ask them to write one sentence explaining what the vector cannot capture. Collect the sentences and read several aloud. The room usually notices that counting preserves vocabulary but discards grammar.\n\nTeachers can extend the task by adding a fourth description containing a new word and asking students to predict its column. Families can try the same exercise with grocery lists. The habit worth building is asking what a number represents before trusting it. Count vectors and term weights are useful summaries of word presence, and they are summaries with edges we can name.",
    "coreIdeas": [
      "Build a vocabulary first, then represent each document as a row of counts so documents become comparable numeric vectors.",
      "Compute document frequency across documents and apply a smoothed inverse document frequency formula to down-weight ubiquitous terms while keeping the arithmetic checkable.",
      "Test the representation by reordering a sentence and confirming the vector is unchanged, which demonstrates the loss of word order."
    ],
    "educationConnection": "Students hand-build a count table and smoothed idf weights for three short exhibit descriptions, then reorder one description and explain in writing what the identical vector fails to capture.",
    "relatedConcepts": [
      "Tokenization",
      "TF-IDF weighting",
      "Sparse feature matrices"
    ],
    "sourceUrls": [
      {
        "label": "scikit-learn — Text feature extraction",
        "url": "https://scikit-learn.org/stable/modules/feature_extraction.html#text-feature-extraction"
      },
      {
        "label": "scikit-learn — TfidfVectorizer",
        "url": "https://scikit-learn.org/stable/modules/generated/sklearn.feature_extraction.text.TfidfVectorizer.html"
      }
    ],
    "createdAt": "2026-11-11T08:00:00.000Z"
  },
  {
    "id": "academy-234",
    "listingIdentifier": "Educational Theory 117",
    "slug": "fraction-magnitude-on-the-number-line",
    "title": "Fraction Magnitude on the Number Line",
    "track": "educational-theory",
    "level": "core",
    "tags": [
      "fractions",
      "number-line",
      "magnitude"
    ],
    "image": "/images/academy/covers/academy-234-fraction-magnitude-on-the-number-line.png",
    "imageAlt": "A pupil positions a folded strip on a number line while her teacher and a classmate follow the fold marks.",
    "summaryAudio": "/audio/academy/academy-234-fraction-magnitude-on-the-number-line-summary.m4a",
    "summaryAudioTitle": "Listen to Fraction Magnitude on the Number Line",
    "shortSummary": "A number line places three quarters, one half and five quarters by equal intervals and shared endpoints. Counting intervals, not tick marks, keeps whole size consistent and helps students reason on unfamiliar lines.",
    "fullSummary": "A number line turns fractions into positions, not just shaded pieces. Suppose a line runs from 0 to 2, with the whole from 0 to 1 divided into four equal intervals. Each interval is one quarter. Starting at 0, one half sits after two intervals, three quarters after three, and five quarters after five, which lands past 1 at 1¼. The shared endpoint of 2 lets students see five quarters as slightly more than one whole and well short of two.\n\nThe most common slip is counting tick marks instead of intervals. On this line, the marks are 0, ¼, ½, ¾, 1, and so on. To reach three quarters you pass three intervals but land on the fourth mark. A student who calls the starting mark one and stops at the third mark reaches one half, a full interval short of three quarters. Teachers can ask, \"How many jumps of one quarter did you make?\" rather than \"Which mark did you stop on?\" The interval is the unit of counting, and the mark is where a jump ends.\n\nWhole size matters too. The same fraction looks different when the whole changes. If the line runs from 0 to 1 and the whole is divided into four intervals, three quarters sits close to the right end. If the line runs from 0 to 4 and each whole is four intervals, three quarters sits near the left, just before the first whole. The coordinate is still three quarters. Extending the displayed range changes how far across the diagram that coordinate appears. A useful counterexample is a line where the first labeled whole spans two intervals instead of four. Then each interval is one half, and three quarters cannot land on a tick mark at all. It falls halfway between the first and second marks after 0. The labels at zero and one establish the whole. Counting the equal spaces between them tells the reader what each interval represents.\n\nPlacing a fraction on an unfamiliar line calls for three steps. First, identify two labeled whole numbers and count the intervals between them to find the size of one interval. Second, decide how many of those intervals the fraction needs. Third, count intervals from a whole number, not marks. For five quarters on a line from 0 to 2 with four intervals per whole, a student might say, \"Five quarters is four quarters plus one quarter, so I go to 1 and then one more interval.\" That decomposition uses the whole as an anchor.\n\nGive pairs a blank line from 0 to 2 and ask them to mark one half, three quarters and five quarters, then write a sentence explaining where each goes. Pairs trade lines and check the interval count. A sample exchange might run, \"I put five quarters at the fifth mark.\" \"Count the spaces, not the marks. From 0, four spaces reach 1, and one more space reaches five quarters.\" The written sentences and the trade give the teacher a window into whether students are counting intervals and anchoring to wholes. The goal is fluent reasoning about magnitude, and the line is the tool that keeps that reasoning honest.",
    "coreIdeas": [
      "Count equal intervals rather than tick marks when locating a fraction, since a fraction's position is reached by jumps of a fixed size.",
      "Anchor fractions to labeled whole numbers by decomposing them, such as treating five quarters as one whole plus one quarter.",
      "Inspect the distance between labeled whole numbers and count its equal subdivisions to determine how much each interval represents."
    ],
    "educationConnection": "Pairs mark one half, three quarters and five quarters on a blank line from 0 to 2, write a sentence explaining each placement, then trade papers and verify by counting intervals from whole numbers.",
    "relatedConcepts": [
      "Equivalent fractions",
      "Mixed numbers",
      "Benchmark fractions"
    ],
    "sourceUrls": [
      {
        "label": "Institute of Education Sciences — Developing Effective Fractions Instruction for Kindergarten Through 8th Grade",
        "url": "https://ies.ed.gov/ncee/wwc/Docs/PracticeGuide/fractions_pg_093010.pdf"
      },
      {
        "label": "Institute of Education Sciences — Teaching Fractions Toolkit",
        "url": "https://ies.ed.gov/ncee/rel/fractions-grade-6"
      }
    ],
    "createdAt": "2026-11-11T08:00:00.000Z"
  },
  {
    "id": "academy-235",
    "listingIdentifier": "AI Knowledge 118",
    "slug": "permutation-importance",
    "title": "Permutation Importance",
    "track": "ai-knowledge",
    "level": "core",
    "tags": [
      "model interpretation",
      "permutation importance",
      "statistics education"
    ],
    "image": "/images/academy/covers/academy-235-permutation-importance.png",
    "imageAlt": "A learner moves a sunlight card among rows of plant, temperature and water symbols while a horticulture instructor follows the swap.",
    "summaryAudio": "/audio/academy/academy-235-permutation-importance-summary.m4a",
    "summaryAudioTitle": "Listen to Permutation Importance",
    "shortSummary": "Permutation importance shuffles one held-out column for a fixed model and measures the score drop, with repeated shuffles and baseline scores guiding interpretation, especially under correlated predictors.",
    "fullSummary": "Permutation importance begins with a fitted model and a held-out dataset. Take one column, shuffle its values so the rows no longer match their original partners, and score the model again. The drop in score from the baseline measures how much the model leaned on that column for those rows. If a classroom model predicts plant height from sunlight, water, and soil nitrogen, shuffling the water column while leaving sunlight and nitrogen intact might drop the R-squared from 0.81 to 0.74. That seven-point drop is the permutation importance of water for this model and this dataset. It says nothing about whether water causes height in the world, only that this fitted model used the water column to make these predictions.\n\nA single shuffle is noisy. Repeating the shuffle twenty or thirty times gives a mean drop and a sense of spread. Always report the baseline score first. A drop from 0.81 to 0.74 is a seven-point change, but the same seven points from a baseline of 0.55 would be a larger relative loss, and from a baseline near chance the model has little reliable signal to lose. The score matters too. Accuracy, mean squared error, or a probability score respond differently to the same shuffle, so state which score you used and its units.\n\nCorrelated predictors complicate the reading. If water and humidity move together, shuffling water alone leaves humidity as a stand-in. The model may still recover much of the lost information, so the drop for water is small even though moisture information matters. Both water and humidity can show small drops, and neither number reflects their joint role. A useful extension is to shuffle the group of correlated columns together and watch the score fall further. Random shuffles can also create unrealistic combinations, such as a cactus row with rainforest water and desert sunlight, which may push the model outside the data it was trained on. The drop then measures sensitivity to impossible inputs, not just loss of a feature.\n\nPermutation importance is not refitting. Refitting removes or scrambles a column and trains a new model, which can learn new weights and compensate. Permutation holds the fitted model fixed and probes its behaviour on held-out rows. A feature the model ignores will show a drop near zero, but that does not mean the feature is useless in a different model or population. The numbers are descriptions of this model on this data, not causal claims or a universal ranking.\n\nIn a classroom, students can predict the drop before computing it. Give them a shuffled table and ask which column will cause the largest drop. One student may say water, another sunlight. Run twenty shuffles for each column, record the mean drops, and compare predictions with results. Ask why did the model rely on sunlight more than water? Was water redundant with humidity? Did the baseline score leave room to fall? A short written reflection, naming the baseline, the number of shuffles, the drop, and one reason the drop could understate a column's role, keeps the interpretation honest and the reasoning visible.",
    "coreIdeas": [
      "Permutation importance measures the drop in a fixed model's held-out score when one column is shuffled, with repeated shuffles and a reported baseline score.",
      "Correlated predictors can shrink importance scores because shuffling one column leaves the model a usable stand-in in another column, and random shuffles may create unrealistic data combinations.",
      "Permutation importance is distinct from refitting because it keeps the model fixed and probes behaviour on held-out rows, yielding a description of model reliance rather than a causal ranking."
    ],
    "educationConnection": "Students predict which column will cause the largest score drop, run twenty shuffles per column, then compare predictions with results and write a reflection explaining any gap using baseline scores and column correlations.",
    "relatedConcepts": [
      "Feature importance",
      "Multicollinearity",
      "Model evaluation with held-out data"
    ],
    "sourceUrls": [
      {
        "label": "scikit-learn — Permutation feature importance",
        "url": "https://scikit-learn.org/stable/modules/permutation_importance.html"
      },
      {
        "label": "scikit-learn — Permutation Importance with Multicollinear or Correlated Features",
        "url": "https://scikit-learn.org/stable/auto_examples/inspection/plot_permutation_importance_multicollinear.html"
      }
    ],
    "createdAt": "2026-11-12T08:00:00.000Z"
  },
  {
    "id": "academy-236",
    "listingIdentifier": "Educational Theory 118",
    "slug": "unitizing-and-place-value",
    "title": "Unitizing and Place Value",
    "track": "educational-theory",
    "level": "core",
    "tags": [
      "place value",
      "unitizing",
      "base-ten reasoning"
    ],
    "image": "/images/academy/covers/academy-236-unitizing-and-place-value.png",
    "imageAlt": "A teacher watches one child hold a bundle of craft sticks with a red band while another child arranges individual sticks beside it.",
    "summaryAudio": "/audio/academy/academy-236-unitizing-and-place-value-summary.m4a",
    "summaryAudioTitle": "Listen to Unitizing and Place Value",
    "shortSummary": "Unitizing means bundling ten ones into one new unit without changing the total count. This lesson shows how 34 can appear as three tens and four ones or two tens and fourteen ones, and how teachers can listen for unit language.",
    "fullSummary": "Take thirty-four counters and a handful of rubber bands. A child can put ten counters in a band and call it a bundle. The bundle is one thing, but it still holds ten counters. That is unitizing, treating a group as a new unit while keeping the total count. Ten ones become one ten, and nothing is lost. The same thirty-four counters can sit as three bundles and four loose counters, or as two bundles and fourteen loose counters. Both are thirty-four. The bundles moved between columns, but the quantity did not change.\n\nA tens rod makes this visible. A tens rod is ten unit cubes joined end to end, so its length is ten times the length of a unit cube, but its width and height are the same as one cube. It is not ten times bigger in every direction. The rod is one object, yet it contains ten cubes. A child may pick up a rod and say \"one.\" The teacher asks, \"One what?\" If the child says \"one rod,\" the unit is named. If the child says \"one,\" the meaning is unclear, because the rod is also ten cubes. The question is not a trick. It is a way to hear whether the child holds both ideas at once.\n\nThirty-four can be regrouped. Three tens and four ones is the usual form. Two tens and fourteen ones is another form. Two tens make twenty, and fourteen more make thirty-four. A child who can move ten ones into a new ten, or break a ten into ten ones, is using unitizing flexibly. The written number 34 does not show the regrouping, but the objects do. A teacher can ask a child to show thirty-four with three tens and four ones, then with two tens and fourteen ones, and to say what each bundle is. The child's words reveal whether the unit is explicit.\n\nA classroom task can make this concrete. Give pairs two spinners or ten-sided dice showing 0 to 9, plus linking cubes or popsicle sticks and rubber bands. One student spins two digits, say 5 and 2, and the partner builds the number as five tens and two ones, or as four tens and twelve ones. Students record each arrangement as an equation, such as 40 + 12 = 52, and explain which unit they bundled. The teacher listens for who says \"five tens\" and who says \"five.\" A fresh number, perhaps 61, can then be offered for independent regrouping, with students asked to show two valid arrangements and name the units aloud. The written equations and the spoken unit names give the teacher evidence of whether unitizing is secure.\n\nThis is not a guarantee of mastery. It is a window into how a child holds two ideas at once, the bundle as one object and the ten counters inside it. That double vision is the foundation for larger place-value work. When a child can say \"one ten\" and mean both the one and the ten, the next step is ready.",
    "coreIdeas": [
      "Bundling ten ones into one ten preserves the total count while creating a new unit that can be counted and recorded.",
      "The same number can be represented by different groupings, such as three tens and four ones or two tens and fourteen ones, without changing its value.",
      "Listening for whether a child names the unit when saying \"one\" reveals whether unitizing is explicit or still ambiguous."
    ],
    "educationConnection": "Pairs spin two digits, build the number with bundled sticks or linking cubes, and record two valid groupings as equations, while the teacher notes who names units such as \"five tens\" rather than \"five.\"",
    "relatedConcepts": [
      "Regrouping",
      "Base-ten blocks",
      "Counting units"
    ],
    "sourceUrls": [
      {
        "label": "Institute of Education Sciences — Assisting Students Struggling with Mathematics in the Elementary Grades",
        "url": "https://ies.ed.gov/ncee/wwc/Docs/PracticeGuide/WWC2021006-Math-PG.pdf"
      },
      {
        "label": "Illustrative Mathematics — Roll & Build",
        "url": "https://tasks.illustrativemathematics.org/content-standards/NBT/1/B/2/tasks/987"
      }
    ],
    "createdAt": "2026-11-12T08:00:00.000Z"
  },
  {
    "id": "academy-237",
    "listingIdentifier": "AI Knowledge 119",
    "slug": "partial-dependence-plots",
    "title": "Partial Dependence Plots",
    "track": "ai-knowledge",
    "level": "core",
    "tags": [
      "partial dependence",
      "model interpretation",
      "conditional expectation"
    ],
    "image": "/images/academy/covers/academy-237-partial-dependence-plots.png",
    "imageAlt": "In a bicycle workshop, a learner holds two plots to the window while a tutor compares a single curve with two individual traces.",
    "summaryAudio": "/audio/academy/academy-237-partial-dependence-plots-summary.m4a",
    "summaryAudioTitle": "Listen to Partial Dependence Plots",
    "shortSummary": "Partial dependence plots average model predictions when one feature is set to chosen values across reference records, revealing average trends but not individual behaviour or causal effects.",
    "fullSummary": "A partial dependence plot answers a narrow but useful question. If we set one feature to a chosen value for every record in a reference dataset, keep each record's other features unchanged, and average the model's predictions, what value do we get? Repeating this across a grid of values for that feature produces a curve. The curve shows how the model's average prediction shifts as the feature moves, holding the rest of each record in its original state.\n\nConsider a model predicting daily bicycle rentals from temperature, humidity, wind and day of week. To build a partial dependence curve for temperature, we pick a value such as 15 degrees Celsius. For each of 2,000 reference days, we replace its temperature with 15 while leaving humidity, wind and weekday as recorded, then ask the model for a prediction. Averaging those 2,000 predictions gives one point on the curve. Repeating at 5, 10, 20 and 25 degrees traces the full plot. If the average prediction rises from 180 rentals at 5 degrees to 420 at 20 degrees, we can say the model associates warmer temperatures with more rentals on average across these records. The grid of evaluation values usually comes directly from the reference data, so the curve is anchored to temperatures the model has actually seen.\n\nThis differs from tracing a single profile. An individual conditional expectation curve follows one record as the feature changes, so a particular wet Monday may show falling rentals as temperature rises. Plotting many such individual curves alongside the average reveals where they agree and where they diverge. Opposing individual slopes can cancel, leaving a flat average that hides real structure. A teacher might show one student's curve climbing steeply while another falls, and the averaged line sitting nearly level between them.\n\nThe averaging calculation works even when inputs are correlated, but dependence can make the result difficult to interpret. When temperature and humidity are correlated, replacing temperature while keeping humidity fixed can create combinations that never occur in real weather, such as 30 degrees with 95 percent humidity. Predictions at those points may be implausible, and the curve can bend for reasons that reflect artificial records rather than genuine patterns. The plot is also descriptive only. It reports what the model does with these inputs and says nothing about what would happen if we changed the weather itself.\n\nGive pairs of students a small table of six fictional days with temperature and a weekday indicator. Their rule can, for example, add twice as many rentals per degree on weekends as on weekdays. Ask each pair to compute the partial dependence value at two settings, then draw one individual profile. In discussion, ask which number answers which question and where the averaging could mislead. Record their explanations on the board so the class can compare interpretations and notice where their own assumptions crept in.\n\nPartial dependence is best treated as one lens among several. It rewards careful reading of what was averaged, which records were used and whether the feature combinations are realistic. Students who can explain the averaging step, name the independence assumption and distinguish an average trend from a single record's path hold a durable habit of mind for interpreting any model summary they meet.",
    "coreIdeas": [
      "Compute partial dependence by fixing one feature at a chosen value for every reference record, holding other features fixed, and averaging the model's predictions.",
      "Compare the averaged curve with individual conditional expectation curves to detect opposing slopes that cancel in the average.",
      "Treat partial dependence as a description of model behaviour under an independence assumption, not as evidence of causal effects."
    ],
    "educationConnection": "In a data literacy class, students use a six-row fictional dataset and a simple prediction rule to hand-calculate partial dependence at two feature values, then sketch one individual profile and debate why the average and the individual curve can tell different stories.",
    "relatedConcepts": [
      "Individual conditional expectation plots",
      "Feature correlation",
      "Marginalization over complement features"
    ],
    "sourceUrls": [
      {
        "label": "scikit-learn — Partial Dependence and Individual Conditional Expectation plots",
        "url": "https://scikit-learn.org/stable/modules/partial_dependence.html"
      },
      {
        "label": "scikit-learn worked example — Partial dependence and individual response curves",
        "url": "https://scikit-learn.org/stable/auto_examples/inspection/plot_partial_dependence.html"
      }
    ],
    "createdAt": "2026-11-13T08:00:00.000Z"
  },
  {
    "id": "academy-238",
    "listingIdentifier": "Educational Theory 119",
    "slug": "relational-understanding-of-the-equals-sign",
    "title": "Relational Understanding of the Equals Sign",
    "track": "educational-theory",
    "level": "core",
    "tags": [
      "equals sign meaning",
      "relational equality",
      "balance reasoning"
    ],
    "image": "/images/academy/covers/academy-238-relational-understanding-of-the-equals-sign.png",
    "imageAlt": "A child points out the pivot of a level balance to her teacher, with one red cube and one blue cube on opposite pans.",
    "summaryAudio": "/audio/academy/academy-238-relational-understanding-of-the-equals-sign-summary.m4a",
    "summaryAudioTitle": "Listen to Relational Understanding of the Equals Sign",
    "shortSummary": "The equals sign means both sides have the same value, not 'the answer comes next.' Balance and compensation reasoning solve 8 + 4 = __ + 5 and judge true or false equations.",
    "fullSummary": "A child sees 8 + 4 = __ + 5 and writes 12 in the blank. This is the operational reading of the equals sign, where the sign means 'the answer comes next.' It works for 4 + 3 = 7 but fails when the right side is not a single number. The relational reading says the equals sign means the two sides have the same value. For 8 + 4 = __ + 5, the left side is 12, so the right side must also be 12. Since 5 is already there, the blank must be 7. Checking by substitution gives 8 + 4 = 12 and 7 + 5 = 12, so the equation is true.\n\nA physical balance can model this, but it has limits. A pan balance holds objects, not numbers or operations. You cannot put '8 + 4' on one pan and '__ + 5' on the other unless you use counters for each addend, and then you need 12 counters on the left and 12 on the right, with 5 already on the right. That works for this equation, but equations with subtraction, large numbers, or expressions like 3 + 4 + 2 = 4 + 5 become awkward. A drawn bar or a number line can carry the same balance idea without the physical constraints.\n\nCompensation gives children another way to make the equation true. Set eight blue counters and four yellow counters on one side. On the other side, first copy that arrangement so both sides match. Now exchange one blue counter on the right for a yellow one of the same mass. The right side still has twelve counters, but its colours show seven plus five. Increasing the second addend by one required decreasing the first by one to preserve the total. A pupil who sees the exchange can explain why seven belongs in the blank without having to count all twenty-four counters again.\n\nTrue or false tasks reveal the relational reading. Ask whether 5 + 3 = 8 + 1 is true. The left side is 8 and the right side is 9, so it is false. Reversed equations matter too. The statement 12 = 10 + 2 is true, and 6 = 6 is true, even though no calculation sits on the left. Children who expect an answer next often mark 3 + 4 = 2 + 5 as false because the right side is not a single number, but both sides total 7, so it is true.\n\nGive pairs a set of equation cards and a supply of equal-mass counters in two colours. Students place counters on a simple balance mat or write the total under each side before deciding true or false. Pairs then explain their choice in one sentence, such as 'Both sides make 7, so it is true.' Record several explanations on the board and compare them. The goal is for students to justify equality by matching values on both sides, a habit that supports later work with algebraic equations.",
    "coreIdeas": [
      "Present equations with expressions on both sides, such as 8 + 4 = __ + 5, so students must match totals rather than compute a single answer.",
      "Ask students to check a completed equation by substituting the value and comparing both sides, making the balance meaning concrete.",
      "Include reversed and true or false equations so students judge statements like 12 = 10 + 2 and 5 + 3 = 8 + 1 by comparing values."
    ],
    "educationConnection": "In a Grade 1 or 2 lesson, pairs sort equation cards into true and false piles, writing the total beneath each side before deciding, then explain one card to the class using the sentence frame 'Both sides make __, so it is __.'",
    "relatedConcepts": [
      "Operational versus relational understanding of the equals sign",
      "Compensation strategy in addition",
      "True or false equation tasks"
    ],
    "sourceUrls": [
      {
        "label": "Illustrative Mathematics — Valid Equalities?",
        "url": "https://tasks.illustrativemathematics.org/content-standards/1/OA/D/7/tasks/466"
      },
      {
        "label": "Institute of Education Sciences — Teaching Strategies for Improving Algebra Knowledge",
        "url": "https://ies.ed.gov/ncee/wwc/practiceguide/20"
      }
    ],
    "createdAt": "2026-11-13T08:00:00.000Z"
  },
  {
    "id": "academy-239",
    "listingIdentifier": "AI Knowledge 120",
    "slug": "cost-complexity-pruning-for-decision-trees",
    "title": "Cost-Complexity Pruning for Decision Trees",
    "track": "ai-knowledge",
    "level": "core",
    "tags": [
      "cost-complexity pruning",
      "decision trees",
      "validation"
    ],
    "image": "/images/academy/covers/academy-239-cost-complexity-pruning-for-decision-trees.png",
    "imageAlt": "An instructor steadies a branching wooden model as a learner removes a joined pair of discs from its lower branch.",
    "summaryAudio": "/audio/academy/academy-239-cost-complexity-pruning-for-decision-trees-summary.m4a",
    "summaryAudioTitle": "Listen to Cost-Complexity Pruning for Decision Trees",
    "shortSummary": "Cost-complexity pruning grows a full decision tree, then compares nested smaller trees by adding a penalty per leaf. Validation picks the penalty, and a reserved test set gives the final honest score.",
    "fullSummary": "At the bottom of a decision tree, two leaves send nearly identical predictions to their respective cases. Would the tree work as well if their parent made a single prediction? Cost-complexity pruning compares the fit of a subtree with the cost of retaining its leaves. The score combines a training cost with a penalty for each leaf. Its tuning parameter, alpha, sets how much a new leaf adds to that bill. Larger values make simpler subtrees more attractive. In scikit-learn the training cost is based on the sample-weighted impurity of the leaves.\n\nSuppose a four-leaf tree for classifying fictional reading responses has total weighted impurity of 0.20. A six-leaf alternative reduces that to 0.18. At alpha equal to 0.02, the four-leaf cost is 0.20 plus four times 0.02, or 0.28. The six-leaf cost is 0.18 plus six times 0.02, or 0.30. The smaller tree wins. Now lower alpha to 0.005. The scores become 0.22 and 0.21. The larger tree wins because its small improvement in fit now covers the lower price of two extra leaves.\n\nA common misconception is that the weakest branch is the one with the fewest samples. In fact, the effective α depends on both the impurity reduction and the number of leaves removed, so a branch with many samples can still go first. Also, pruning order comes from the training data. To choose α, compare candidate subtrees on a validation set. Keep a final test set untouched until one tree and one α are selected. Otherwise the test score becomes another tuning signal and overstates performance.\n\nThe costs on that worksheet are meaningful only when the two trees use the same sample, weights and impurity definition. A teacher can ask what happens at alpha equal to 0.01. The smaller tree scores 0.24 and the larger tree scores the same. That is the price at which the gain from the two extra leaves just pays for their retention. It still leaves open a separate question about which tree predicts fresh responses more accurately.\n\nIn class, give pairs a printed six-leaf toy tree with one marginal split. Ask them to add the weighted leaf impurity and the leaf penalty for each tree at α = 0, 0.01 and 0.05, then mark which tree wins at each value. Pairs write a one-sentence rule for when the marginal split survives. Post the rules and compare them. The visible reasoning shows whether students track both fit and penalty, or only count leaves.\n\nThis method offers a transparent trade-off, not a guarantee of good generalization. Its value lies in making the cost of complexity explicit and in keeping selection and final evaluation separate. A tree chosen this way still needs a fresh test set to estimate how it will behave on new students.",
    "coreIdeas": [
      "Cost-complexity pruning compares nested subtrees using R(T) + α|T̃|, where R(T) is the misclassification rate and |T̃| is the leaf count.",
      "The effective α for a branch is the impurity reduction divided by the number of leaves removed, and the smallest effective α is pruned first.",
      "Choose α by validation performance and report the final score on a reserved test set that played no part in selection."
    ],
    "educationConnection": "Students compute cost-complexity scores for a printed toy tree at three α values and write a rule explaining when a marginal split survives, making their reasoning visible for class comparison.",
    "relatedConcepts": [
      "overfitting",
      "validation set",
      "decision tree pruning"
    ],
    "sourceUrls": [
      {
        "label": "scikit-learn — Minimal Cost-Complexity Pruning",
        "url": "https://scikit-learn.org/stable/modules/tree.html#minimal-cost-complexity-pruning"
      },
      {
        "label": "scikit-learn — Post pruning decision trees with cost complexity pruning",
        "url": "https://scikit-learn.org/stable/auto_examples/tree/plot_cost_complexity_pruning.html"
      }
    ],
    "createdAt": "2026-11-14T08:00:00.000Z"
  },
  {
    "id": "academy-240",
    "listingIdentifier": "Educational Theory 120",
    "slug": "mathematical-modeling-with-assumptions",
    "title": "Mathematical Modeling With Assumptions",
    "track": "educational-theory",
    "level": "core",
    "tags": [
      "mathematical modeling",
      "assumptions",
      "shelf packing"
    ],
    "image": "/images/academy/covers/academy-240-mathematical-modeling-with-assumptions.png",
    "imageAlt": "A student aligns three cardboard boxes on a shelf while an instructor measures the space left beside them with a folding ruler.",
    "summaryAudio": "/audio/academy/academy-240-mathematical-modeling-with-assumptions-summary.m4a",
    "summaryAudioTitle": "Listen to Mathematical Modeling With Assumptions",
    "shortSummary": "A shelf-packing model shows how stated assumptions, a worked calculation, and a physical trial reveal whether a simple division answers the real question, and how to judge when a model is good enough.",
    "fullSummary": "A classroom shelf has a usable length of 90 cm and a clearance of 12 cm between the shelf above and the board below. You want to store boxes 7 cm wide and 10 cm tall. The modeling question is how many fit, and the honest answer begins with assumptions rather than arithmetic.\n\nA first model assumes boxes sit in a single row, each takes exactly 7 cm of length, and every box fits under the clearance. Then the count is 90 divided by 7, which is about 12.86, so 12 boxes fit with 6 cm left over. Dividing centimetres by centimetres gives a count of boxes. This model is simple and its assumptions are visible, which matters more than sophistication. A modeler states what is being ignored, here gaps between boxes, box edges, and any need to reach items easily.\n\nNow test the model against a physical trial. Line up 12 real boxes and measure. Twelve nominally seven-centimetre boxes should occupy 84 cm. Measure that row before adding another. If bowed edges bring their average footprint to 7.6 cm, twelve need 91.2 cm and only eleven fit. That discrepancy is model error, not arithmetic error. The division was correct for its assumptions. The assumption of zero gap and exact widths failed. Distinguishing the two lets you revise the appropriate part of the model. Change the calculation to 90 divided by 7.6, using a measured average footprint including bowed sides, giving 11 boxes with 6.4 cm spare.\n\nA tight clearance creates a different failure. A box 10 cm tall fits under 12 cm, but tilting it to slide it in raises its effective height. A student might say “it fits, the numbers say so,” and a trial shows the corner catches. Models answer the question as posed, and posing it well means asking whether insertion, not just resting, is part of the problem.\n\nA criterion for adequacy helps. Ask whether the model's error is smaller than the decision margin. If you need to know whether 11 or 12 boxes fit, a model that could be off by one is not adequate, while a model used to order roughly a dozen is fine. Adequacy is relative to purpose, not absolute.\n\nGive pairs a shelf length, a box width, and a ruler. Ask them to write their assumptions on a card before calculating, then run a trial and record the gap between prediction and result. Post the cards and compare which assumption caused each miss. Compare two reports. “I got 12.” “We measured 11.” “So which assumption was wrong?” The conversation turns from answer-checking to assumption-checking.\n\nThe shelf teaches that a number carries its assumptions with it. State them, test them, and judge the model by the decision it must support.",
    "coreIdeas": [
      "Write down every simplifying assumption before dividing, so the calculation's meaning stays visible.",
      "Compare predictions with a measured trial and classify any gap as model error or arithmetic error.",
      "Judge a model adequate only when its likely error is smaller than the margin the decision requires."
    ],
    "educationConnection": "Pairs receive a shelf length, a box width, and a ruler, write assumptions on a card, predict the count, then measure a real row and discuss which assumption caused any difference.",
    "relatedConcepts": [
      "model assumptions",
      "model validation",
      "error analysis"
    ],
    "sourceUrls": [
      {
        "label": "SIAM — Guidelines for Assessment and Instruction in Mathematical Modeling Education, Second Edition",
        "url": "https://www.siam.org/publications/reports/guidelines-for-assessment-and-instruction-in-mathematical-modeling-education/"
      },
      {
        "label": "SIAM — Teaching Mathematical Modeling to Students",
        "url": "https://www.siam.org/publications/siam-news/articles/teaching-mathematical-modeling-to-students/"
      }
    ],
    "createdAt": "2026-11-14T08:00:00.000Z"
  },
  {
    "id": "academy-241",
    "listingIdentifier": "AI Knowledge 121",
    "slug": "random-forests-and-feature-subsampling",
    "title": "Random Forests and Feature Subsampling",
    "track": "ai-knowledge",
    "level": "core",
    "tags": [
      "random forests",
      "bootstrap sampling",
      "feature subsampling"
    ],
    "image": "/images/academy/covers/academy-241-random-forests-and-feature-subsampling.png",
    "imageAlt": "Two adults compare three diagrams on a sloped display, each linking a different pair of picture symbols to possible outcomes.",
    "summaryAudio": "/audio/academy/academy-241-random-forests-and-feature-subsampling-summary.m4a",
    "summaryAudioTitle": "Listen to Random Forests and Feature Subsampling",
    "shortSummary": "Random forests combine many decision trees, each trained on a bootstrap sample and split on random feature subsets. Averaging reduces variance, and out-of-bag checks give a practical accuracy estimate.",
    "fullSummary": "A random forest grows many decision trees, and each tree sees a slightly different world. First, the training data are resampled with replacement to form a bootstrap sample of the same size as the original. If a class has 120 students, a bootstrap sample also has 120 rows, but some students appear twice or three times while others are left out. Second, at every split the tree considers only a random subset of candidate features, chosen separately at each node. In scikit-learn's RandomForestClassifier the default max_features is \"sqrt\", so with 16 features each split inspects about 4 of them. Resampling rows and subsampling columns together produce trees whose errors are somewhat decoupled.\n\nCorrelation among trees is the key concern. If every tree saw the same rows and the same dominant feature, all trees would make nearly the same mistakes, and averaging would barely help. Suppose a forest of 101 trees classifies a new example. Ninety trees vote \"high risk\" and eleven vote \"low risk\". A majority vote returns high risk. scikit-learn's classifier instead averages each tree's predicted class probabilities and takes the largest average, which can differ from the majority vote when trees are confident or uncertain in uneven ways. These two rules are not the same and should not be described interchangeably.\n\nMore randomness is not automatically better. Setting max_features very small can leave each split with weak candidates, so individual trees underfit and the forest needs more trees to recover. The balanced setting is found by cross-validation, not assumed. Consider a forest where max_features is 1 and the best predictor is unavailable at the root. Trees may split on noise, and individual predictions may deteriorate enough to outweigh the benefit of averaging across different trees.\n\nOut-of-bag checking uses the rows each tree never saw. With bootstrap=True and oob_score=True, scikit-learn records, for every training row, predictions only from trees whose bootstrap sample excluded that row, then scores those predictions. This gives an accuracy estimate without a separate holdout set, though it is not a substitute for testing on genuinely new data.\n\nGive pairs a small table of 12 hypothetical students with four features and a pass/fail label. Each pair draws a bootstrap sample, marks excluded rows, and at each split rolls a die to choose two candidate features. Build three trees on the board, then compare a majority vote with an averaged-probability prediction for one new student. Ask pairs to explain in writing why their trees disagree and which rows were out-of-bag. Collect the explanations and read two aloud, asking the class to identify where randomness entered and where correlation would have hurt the vote.\n\nTrace one disputed result back through the three trees to see which change in rows or candidate features altered its prediction.",
    "coreIdeas": [
      "Draw bootstrap samples with replacement so each tree trains on a different resampled view of the same rows.",
      "At each split, restrict candidate features to a random subset, controlled by max_features, to decorrelate tree errors.",
      "Distinguish majority voting from scikit-learn's averaging of predicted class probabilities, and use out-of-bag scores only as an internal estimate."
    ],
    "educationConnection": "In pairs, students build three small decision trees by hand from a 12-row table, drawing bootstrap samples and rolling a die to pick two candidate features per split, then compare a majority vote with an averaged-probability prediction and justify the difference.",
    "relatedConcepts": [
      "Bootstrap resampling",
      "Decision tree variance",
      "Out-of-bag error estimation"
    ],
    "sourceUrls": [
      {
        "label": "scikit-learn — Random forests and other randomized tree ensembles",
        "url": "https://scikit-learn.org/stable/modules/ensemble.html#random-forests-and-other-randomized-tree-ensembles"
      },
      {
        "label": "scikit-learn — RandomForestClassifier",
        "url": "https://scikit-learn.org/stable/modules/generated/sklearn.ensemble.RandomForestClassifier.html"
      }
    ],
    "createdAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "academy-242",
    "listingIdentifier": "Educational Theory 121",
    "slug": "estimation-with-benchmarks",
    "title": "Estimation With Benchmarks",
    "track": "educational-theory",
    "level": "core",
    "tags": [
      "estimation",
      "benchmarks",
      "measurement"
    ],
    "image": "/images/academy/covers/academy-242-estimation-with-benchmarks.png",
    "imageAlt": "In a courtyard, a boy holds a blue folder against a wooden bench as his teacher points along the seat and a ruler rests nearby.",
    "summaryAudio": "/audio/academy/academy-242-estimation-with-benchmarks-summary.m4a",
    "summaryAudioTitle": "Listen to Estimation With Benchmarks",
    "shortSummary": "Students estimate a bench length using a known paper length, bound the estimate, then measure and compare. The gap reveals error sources, separating reasoned estimation from guessing or measuring first.",
    "fullSummary": "A student stands before a bench with no ruler, only a sheet of paper. She knows the paper is about 28 centimeters long, because she measured it once. She lays that known length along the bench in her mind and counts roughly six sheets. Six times 28 gives 168 centimeters. To keep herself honest, she sets bounds. The bench is certainly longer than four sheets, about 112 centimeters, and shorter than eight, about 224 centimeters. Her working estimate of 168 centimeters sits inside that interval. Then she measures with a tape and finds 155 centimeters. The estimate was 13 centimeters high, about 8 percent over the true length. That gap is information. Perhaps her paper-length unit was generous, or she counted a partial sheet as a whole one.\n\nThis is estimation with benchmarks. A benchmark is a length you already know well, such as the width of your thumb or the height of a door handle. You hold that known length against the unknown one and ask how many times it might fit. The estimate is reasoned, not plucked from the air, and it comes with a range you can defend. This differs from guessing, which offers a number with no referent and no range, and from measuring first, which skips the reasoning entirely. The estimate should be committed before the tape appears, so the comparison teaches something.\n\nUnits matter here. Mixing inches and centimeters, or treating a foot as a hand span, corrupts the count. Sources of error include the benchmark itself, the number of repeats, the uneven object, and the eye's judgment at each end. Naming these makes the estimate honest rather than merely close. The choice of benchmark also matters. Estimation works best when the unknown length is a modest multiple of the known one, perhaps two to ten repeats. Ask a child to estimate a corridor using a thumb width and the count becomes unreliable. In that case, switch to a larger benchmark, such as a door or a stride, and say why. Good estimators choose their referent to fit the task.\n\nIn class, give pairs a set of objects and two benchmark cards, then ask them to record the referent, the repeat count and the lower and upper bounds before measuring. Invite dialogue. \"I used my pencil, about 15 centimeters,\" one student might say. \"The shelf looked like five pencils, so about 75 centimeters, and I am sure it is between 60 and 90.\" The partner checks the logic, not the answer. After measuring, the pair writes one sentence about the likely source of error.\n\nThe habit worth building is a calm sequence. Choose a known length, count repeats, set a range, commit an estimate, then measure and compare. Over time, students learn that a thoughtful estimate with a stated range is a respectable result, and that the gap between estimate and measurement is a clue rather than a failure.",
    "coreIdeas": [
      "Choose a familiar benchmark length and count how many times it fits before committing an estimate.",
      "State a lower and upper bound so the estimate is a defensible range rather than a single guess.",
      "Measure only after estimating, then explain the gap using units, repeat counts, and object shape as sources of error."
    ],
    "educationConnection": "Pairs of students record their benchmark, repeat count, and lower and upper bounds on a card before measuring a classroom object, then write one sentence naming the likely source of error.",
    "relatedConcepts": [
      "Benchmark units",
      "Upper and lower bounds",
      "Measurement error"
    ],
    "sourceUrls": [
      {
        "label": "Illustrative Mathematics — Grade 2 measurement — Estimate lengths using familiar units",
        "url": "https://tasks.illustrativemathematics.org/content-standards/2/MD/A/3"
      },
      {
        "label": "Institute of Education Sciences — Teaching Math to Young Children Toolkit",
        "url": "https://ies.ed.gov/ncee/rel/math-young-children"
      }
    ],
    "createdAt": "2026-11-15T08:00:00.000Z"
  },
  {
    "id": "academy-243",
    "listingIdentifier": "AI Knowledge 122",
    "slug": "gradient-boosting-with-residuals",
    "title": "Gradient Boosting With Residuals",
    "track": "ai-knowledge",
    "level": "core",
    "tags": [
      "gradient boosting",
      "residual fitting",
      "regression trees"
    ],
    "image": "/images/academy/covers/academy-243-gradient-boosting-with-residuals.png",
    "imageAlt": "Two people examine a glass-board graph where a short red vertical segment marks the gap between a point on a blue curve and a black line.",
    "summaryAudio": "/audio/academy/academy-243-gradient-boosting-with-residuals-summary.m4a",
    "summaryAudioTitle": "Listen to Gradient Boosting With Residuals",
    "shortSummary": "Gradient boosting builds a prediction step by step, each shallow tree fitting the errors left by the last. A worked example shows how shrinkage controls each small update.",
    "fullSummary": "Start with a single number for every house, the mean sale price in your training set. If that mean is 200 thousand dollars, a 90 square metre house that actually sold for 260 has a residual of 60. The residual is the gap between the observed target and the current prediction. For squared-error loss, that residual is also the negative gradient of the loss with respect to the prediction, up to a conventional factor of two. Fitting a model to residuals is therefore a gradient step in function space.\n\nFit a shallow regression tree, perhaps depth two, to all the residuals rather than to the prices. This tree might learn that larger homes tend to have positive residuals and predict 40 for our 90 square metre house. With a learning rate of 0.1, the update is 0.1 times 40, or 4. The new prediction becomes 204. The same tree adds a negative adjustment where residuals were negative, so a 50 square metre house with a residual of minus 30 might receive an update of 0.1 times minus 25, or minus 2.5, lowering its prediction to 197.5. Notice the tree never sees 260 directly, only the 60 it must explain.\n\nShrinkage keeps each step modest, so many small trees can combine into a flexible curve without any single tree dominating. After the first update, the 90 square metre house still has a residual of 56, so the next tree has fresh work to do. Repeating this over dozens or hundreds of rounds slowly closes the gap. If you set the learning rate to 0.1 and run twenty rounds, each contribution is reduced, although the sequence may move upward or downward, and each tree contributes a fraction of its fitted value.\n\nContrast this with fitting many independent trees to the prices and averaging them. Each independent tree sees the full target and they combine in parallel, like a committee voting at once. The sequence matters. Tree two is fitted to what tree one and the mean left unexplained, tree three to what remains after that, and so on. The trees are deliberately weak and dependent on their predecessors.\n\nThe neat statement that residuals equal negative gradients holds for squared-error regression. With other losses, such as absolute error, the quantity fitted is a different gradient, and the simple residual arithmetic no longer applies. Also, a very small learning rate needs more trees to travel the same distance, while a large one can overshoot. Shrinkage controls pace, not a guarantee of accuracy.\n\nIn class, give pairs a small table of areas and prices and ask them to compute the mean, then residuals, then fit a one-split stump by hand. Have them apply a learning rate of 0.1 and write the new predictions beside the old. Ask each pair to explain in one sentence why their second tree used residuals instead of prices. Post the sentences and compare wording. The visible arithmetic and the written explanations show whether students see boosting as a sequence of corrections rather than a crowd of independent opinions.",
    "coreIdeas": [
      "Start a squared-error regression model at the mean target value and compute each case's residual as actual minus predicted.",
      "Fit each successive shallow tree to the current residuals, then add only a shrunken fraction of its output to the running prediction.",
      "Distinguish boosting from bagging by noting that each new tree depends on the errors of the previous ensemble rather than being fitted independently."
    ],
    "educationConnection": "Pairs compute a mean prediction, residuals and a hand-built stump on a small price table, apply a 0.1 learning rate, then write one sentence explaining why the second tree fitted residuals.",
    "relatedConcepts": [
      "learning rate",
      "decision stump",
      "loss function gradient"
    ],
    "sourceUrls": [
      {
        "label": "scikit-learn — GradientBoostingRegressor",
        "url": "https://scikit-learn.org/stable/modules/generated/sklearn.ensemble.GradientBoostingRegressor.html"
      },
      {
        "label": "scikit-learn — Gradient Boosting regression",
        "url": "https://scikit-learn.org/stable/auto_examples/ensemble/plot_gradient_boosting_regression.html"
      }
    ],
    "createdAt": "2026-11-16T08:00:00.000Z"
  },
  {
    "id": "academy-244",
    "listingIdentifier": "Educational Theory 122",
    "slug": "reasoning-about-variability-in-data",
    "title": "Reasoning About Variability in Data",
    "track": "educational-theory",
    "level": "core",
    "tags": [
      "statistical variability",
      "spread versus center",
      "measurement uncertainty"
    ],
    "image": "/images/academy/covers/academy-244-reasoning-about-variability-in-data.png",
    "imageAlt": "A pupil positions a wooden car on a ramp as a teacher and classmate watch, with two marked paper strips on the floor.",
    "summaryAudio": "/audio/academy/academy-244-reasoning-about-variability-in-data-summary.m4a",
    "summaryAudioTitle": "Listen to Reasoning About Variability in Data",
    "shortSummary": "Two toy-car distance lists can share a mean yet differ in spread. This lesson shows teachers how to read variability, connect it cautiously to friction and launch, and separate the spread of observations from uncertainty in an average.",
    "fullSummary": "Two groups of students roll toy cars down a ramp and record how far each car travels in centimetres. Group A gets 48, 50, 52, 50, 50. Group B gets 30, 45, 55, 60, 60. Both lists sum to 250, so both have a mean of 50 cm. The center is identical. The spread is not. In Group A the values cluster tightly near 50, while in Group B they range from 30 to 60, a much wider band. A mean alone hides this difference, and that is exactly why we teach students to describe a distribution by its center, spread, and shape together.\n\nA simple way to make spread visible is the range. Group A has a range of 52 minus 48, or 4 cm. Group B has a range of 60 minus 30, or 30 cm. The range is easy but sensitive to a single extreme value, so a teacher might also ask students to notice how many values sit close to the mean. In Group A, every value is within 2 cm of 50. In Group B, the shortest run sits 20 cm below the mean and the two longest sit 10 cm above it. Same center, very different story about consistency.\n\nNow consider interpretation. Students often want to say Group B's car had more friction or was launched badly. The plot supports a narrower claim. It shows that distances varied more. Plausible contributors include friction differences along the floor, uneven launches, a tilted ramp, or measurement choices such as where the car's front edge is read. The data do not tell us which. Inferring a cause from a plot alone oversteps the evidence. Careful language sounds like the larger spread is consistent with several possible sources, and we would need a controlled test to narrow them.\n\nVariability of observations is not the same as uncertainty of an average. The spread in Group B describes how individual rolls differed. The uncertainty of its mean describes how precisely we have pinned down the typical distance, and with only five rolls that estimate is shaky. A tight list can still come from a biased procedure, and a wide list can still give a reasonably stable mean if enough rolls are taken. Keep the two ideas separate in discussion.\n\nGive pairs both lists and ask them to write one sentence comparing the groups, then a second sentence about what they cannot conclude. Post the sentences and sort them into supported by the data and goes beyond the data. Listen for phrases such as about the same on average and more spread out. Ask one student to explain why equal means do not imply equal consistency. The written sentences become a record of student thinking that you and the class can examine together.",
    "coreIdeas": [
      "Two data sets with the same mean can have very different spread, so always describe center and spread together.",
      "The range is a quick spread measure but is sensitive to a single extreme value, so pair it with a look at how values cluster near the mean.",
      "A wider spread is consistent with several possible sources such as friction, launch, and measurement, and a plot alone cannot identify which cause is responsible."
    ],
    "educationConnection": "Pairs of students compare two five-value toy-car distance lists with equal means, write one data-supported sentence and one sentence about what cannot be concluded, then the class sorts the sentences into supported and beyond-the-data categories.",
    "relatedConcepts": [
      "mean",
      "range",
      "uncertainty of an average"
    ],
    "sourceUrls": [
      {
        "label": "American Statistical Association — Pre-K–12 Guidelines for Assessment and Instruction in Statistics Education II",
        "url": "https://www.amstat.org/docs/default-source/amstat-documents/gaiseiiprek-12_full.pdf"
      },
      {
        "label": "Illustrative Mathematics — Grade 6 statistics — Describing distributions",
        "url": "https://tasks.illustrativemathematics.org/content-standards/6/SP/A/2"
      }
    ],
    "createdAt": "2026-11-16T08:00:00.000Z"
  },
  {
    "id": "academy-245",
    "listingIdentifier": "AI Knowledge 123",
    "slug": "histogram-based-gradient-boosting",
    "title": "Histogram-Based Gradient Boosting",
    "track": "ai-knowledge",
    "level": "core",
    "tags": [
      "gradient boosting",
      "feature binning",
      "decision trees"
    ],
    "image": "/images/academy/covers/academy-245-histogram-based-gradient-boosting.png",
    "imageAlt": "An apprentice places a thermometer card between illustrated temperature ranges on a greenhouse control panel as her instructor watches.",
    "summaryAudio": "/audio/academy/academy-245-histogram-based-gradient-boosting-summary.m4a",
    "summaryAudioTitle": "Listen to Histogram-Based Gradient Boosting",
    "shortSummary": "Histogram-based gradient boosting groups numerical feature values into bins once, then searches only bin boundaries as split candidates. This speeds fitting on larger samples while possibly merging distinctions that finer thresholds would preserve.",
    "fullSummary": "A greenhouse fan switches on somewhere between two recorded temperatures. A decision tree looking for a cut in the data might test dozens of candidate thresholds around that transition. With hundreds of thousands of readings from many sensors, examining separate candidate values at every split takes work. Histogram-based gradient boosting groups readings into bins so that the tree can compare a shorter list of candidates. The choice affects which temperature differences the model can see.\n\nStart with four training readings of 18, 19, 27 and 28 degrees Celsius. Imagine putting the first two in one bin and the last two in another, separated by a threshold of 23 degrees. A tree working with those two bin identifiers can separate the cool pair from the warm pair. It cannot use that feature to distinguish 18 degrees from 19. This matters if the fan was off at 18 and on at 19. A different feature might still help predict the switch. The lost distinction concerns the temperature column.\n\nThe midpoint of a bin has a different role from a prediction. Both 18 and 19 follow the same branch at this split. If they reach the same leaf, their contribution from that tree is the value learned for the leaf. The model does not report a predicted temperature of 18.5. In the fan example the task is to predict an operating state, and the incoming temperature is one piece of evidence about it.\n\nSome classroom histograms have equal-width bars. A learning algorithm can choose its cut points differently. When a numerical feature has many distinct values, scikit-learn’s histogram-based boosting can use quantiles of the training observations to set boundaries. Regions with many observations may have narrow bins and a sparse region may occupy a wide one. When the feature has sufficiently few distinct values, the bins can preserve the individual levels. Dividing the observed range by the maximum bin count would therefore be a poor way to infer the actual boundaries.\n\nGive students a short, ordered list of sensor readings and a card showing whether the fan was running at each reading. Before using the state labels, have them choose three temperature bins. Then reveal the states and ask them to find two readings from different states that their bins have grouped together. Let them add a boundary, but insist that they write down its position before opening a second envelope of observations.\n\nOn the second set, compare the two classifications and tally errors near the changed boundary. One extra cut may recover an important distinction, or it may fit a single erratic reading. The original reason to bin was to spend less time searching many nearly identical values. The learners’ error counts now tell them what that saving cost on observations their cut points had never seen.",
    "coreIdeas": [
      "Binning sorts and groups each numerical feature once, so split search considers only bin edges rather than every observed value.",
      "A bin edge is a candidate threshold, while leaf predictions come from training targets, so binning is not midpoint prediction.",
      "Coarser bins speed fitting but can merge nearby values whose different outcomes the model would otherwise separate."
    ],
    "educationConnection": "Students use numbered cards for sensor readings, mark bin edges, list testable thresholds, and write about a merged distinction to make their reasoning visible.",
    "relatedConcepts": [
      "decision tree split search",
      "quantile binning",
      "held-out validation"
    ],
    "sourceUrls": [
      {
        "label": "scikit-learn — Histogram-Based Gradient Boosting",
        "url": "https://scikit-learn.org/stable/modules/ensemble.html#histogram-based-gradient-boosting"
      },
      {
        "label": "scikit-learn — HistGradientBoostingRegressor",
        "url": "https://scikit-learn.org/stable/modules/generated/sklearn.ensemble.HistGradientBoostingRegressor.html"
      }
    ],
    "createdAt": "2026-11-17T08:00:00.000Z"
  },
  {
    "id": "academy-246",
    "listingIdentifier": "Educational Theory 123",
    "slug": "scientific-models-as-revisable-explanations",
    "title": "Scientific Models as Revisable Explanations",
    "track": "educational-theory",
    "level": "core",
    "tags": [
      "scientific models",
      "evidence and revision",
      "classroom inquiry"
    ],
    "image": "/images/academy/covers/academy-246-scientific-models-as-revisable-explanations.png",
    "imageAlt": "A teacher points along a water channel in damp sand while a pupil sketches its curving path on paper.",
    "summaryAudio": "/audio/academy/academy-246-scientific-models-as-revisable-explanations-summary.m4a",
    "summaryAudioTitle": "Listen to Scientific Models as Revisable Explanations",
    "shortSummary": "A sand-tray model shows how a scientific explanation makes a testable prediction, meets an unexpected observation, and gets revised after measurement, then earns trust by forecasting something new.",
    "fullSummary": "A scientific model is a simplified explanation built to do a job, such as predicting where water will flow. In a hypothetical classroom, students build a shallow sand tray with a slope of about 5 degrees and a narrow channel pressed into it. Their diagram marks that channel as the fastest route. The model predicts that 200 millilitres of dyed water poured at the top will reach the lower edge mainly through the channel within about 20 seconds. This is a claim about flow, and it can be checked.\n\nWhen the students pour the water, most of it spreads sideways and exits along a broad front near the middle of the tray, not down the channel. The observation conflicts with the prediction. One student suggests, \"The channel is narrow, so the water piles up and spills over the sides before it can get far.\" That reasoning treats the channel as a bottleneck. It is a real hypothesis, and the class can examine it.\n\nStudents time the front’s arrival at marks 10, 20 and 30 centimetres downslope. Its wet width grows from about three centimetres near the top to nine midway. Those measurements locate the spreading, but several explanations remain possible. The channel may lack capacity for the incoming flow. A patch of tightly packed sand might also redirect water. The teacher asks the group to add the channel’s width and a possible spill path to its sketch, and to decide which observation would distinguish its explanation from the alternative.\n\nTo evaluate the proposed change, students build another tray of the same slope and packing, and widen the channel while keeping its depth and water delivery rate as similar as possible. They draw the expected wet area before the pour. More water staying inside the channel would support the capacity explanation. If the water still spreads out at exactly the same patch, the group has a reason to inspect that patch rather than widening the channel again.\n\nA visitor following the demonstration needs a different diagram from someone trying to calculate how much water can pass through the channel. A quick sketch for a visitor may show only the main channel, while a flood-risk study needs width, depth and flow rate. Neither model is simply wrong. Each is fit for its purpose, and the sketch becomes misleading only when someone asks it to predict timing.\n\nAsk pairs to write their prediction, sketch the expected path, and label one assumption. After testing, have them mark the exact place where observation and model disagree, then write one sentence naming the relationship they would revise. Collect these sentences and read a few aloud. Keep the first and second diagrams side by side so another group can point to the observation that motivated each change.",
    "coreIdeas": [
      "Students should state a model's prediction in measurable terms so observation can confirm or challenge it.",
      "Revision works best when learners change one specific relationship and then test a fresh forecast.",
      "Different models can be justified by different purposes, so fit for purpose matters more than a single correct diagram."
    ],
    "educationConnection": "In a sand-tray or stream-table lesson, pairs record a flow prediction with a time in seconds, sketch the expected path, test it, then label the exact disagreement and revise one relationship before forecasting again.",
    "relatedConcepts": [
      "Model revision",
      "Prediction and evidence",
      "Fit for purpose"
    ],
    "sourceUrls": [
      {
        "label": "National Research Council — A Framework for K–12 Science Education, Chapter 3 — Scientific and Engineering Practices",
        "url": "https://www.nationalacademies.org/read/13165/chapter/7"
      },
      {
        "label": "Next Generation Science Standards — Appendix F — Science and Engineering Practices",
        "url": "https://www.nextgenscience.org/sites/ngss/files/Appendix%20F%20%20Science%20and%20Engineering%20Practices%20in%20the%20NGSS%20-%20FINAL%20060513.pdf"
      }
    ],
    "createdAt": "2026-11-17T08:00:00.000Z"
  },
  {
    "id": "academy-247",
    "listingIdentifier": "AI Knowledge 124",
    "slug": "anomaly-detection-with-isolation-forests",
    "title": "Anomaly Detection With Isolation Forests",
    "track": "ai-knowledge",
    "level": "core",
    "tags": [
      "anomaly detection",
      "isolation forest",
      "data literacy"
    ],
    "image": "/images/academy/covers/academy-247-anomaly-detection-with-isolation-forests.png",
    "imageAlt": "A learner checks a sensor on a sunny greenhouse window while an instructor gestures beside a plot with an isolated mark.",
    "summaryAudio": "/audio/academy/academy-247-anomaly-detection-with-isolation-forests-summary.m4a",
    "summaryAudioTitle": "Listen to Anomaly Detection With Isolation Forests",
    "shortSummary": "An Isolation Forest flags unusual data points by how quickly random splits separate them. A greenhouse sensor example shows why rare points still need human context checks.",
    "fullSummary": "A greenhouse sensor records temperature and relative humidity every minute. Most afternoons the readings cluster near 22 °C and 65 percent, but one row shows 41 °C and 88 percent. An Isolation Forest can flag that row without any labels or rules. The method builds many random decision trees. Each tree starts with all the data and repeatedly picks one feature at random, then picks a random split value between that feature's minimum and maximum. The data are divided into two groups, and the process continues until every point sits alone in its own leaf. The number of splits needed to isolate a point is its path length. A point far from the crowd often gets separated after one or two splits. A point inside a dense cluster needs many splits before it stands alone. Averaging path lengths over many trees, a short average path signals a potentially unusual point, while a long average path suggests a typical one.\n\nIn the greenhouse example, a split on temperature near 30 °C might isolate the 41 °C reading immediately. A reading of 23 °C and 66 percent humidity sits inside the crowd and needs many splits. The forest therefore assigns the hot, humid row a lower normality score. This row is unusual relative to the training data, not automatically wrong. Rare does not equal erroneous. The 41 °C reading could be a genuine heat spike, a sensor placed near a heater, or a calibration drift. A short path length is a prompt for a contextual check, not a verdict. Ask whether the reading matches neighboring timestamps, whether other sensors agree, and whether maintenance records explain it. Without that check, a real event might be discarded as noise.\n\nThe method has limits. In dense regions, ordinary variation can look isolated because random splits happen to fall awkwardly. In uneven subsets, a sparse but legitimate group may produce short paths and be flagged repeatedly. With many features, random splits may rarely choose the informative ones, so results vary between runs. No Isolation Forest finds every anomaly, and none proves a point is faulty. The model only identifies points that are easy to isolate under random partitioning. A teacher can demonstrate this with a simple classroom task. Give students twenty hypothetical sensor rows on cards. Ask pairs to draw three random split lines, record how many cuts isolate each row, and write a one-sentence justification beside any flagged row. Post the cards on a wall and compare which rows different pairs flagged. Discuss why the same row received different path lengths and what extra information would settle the question. The written justifications reveal whether students treat shortness as evidence or as a question.\n\nTeachers can extend this by asking students to add a third feature, such as light level in lux, and rerun their splits. Some rows that looked isolated in two dimensions may join a broader group. This shows how feature choice shapes results and why documenting the data range matters. Keep the focus on careful questioning rather than on finding a single correct list of anomalies. The Isolation Forest does not replace human judgment. It narrows the search to rows that deserve a second look, and the second look is where the real work begins.",
    "coreIdeas": [
      "An Isolation Forest isolates points through random feature and split threshold selections, then averages path lengths across many trees.",
      "A short average path length signals a potentially unusual point, but rare does not equal erroneous, so contextual checks are essential.",
      "Dense or uneven data can produce misleading short paths, and no model finds every anomaly or proves a point is faulty."
    ],
    "educationConnection": "Students use twenty hypothetical sensor cards, draw three random split lines, record path lengths, and write justifications for flagged rows before a class comparison.",
    "relatedConcepts": [
      "outlier detection",
      "random partitioning",
      "path length"
    ],
    "sourceUrls": [
      {
        "label": "scikit-learn — Isolation Forest",
        "url": "https://scikit-learn.org/stable/modules/outlier_detection.html#isolation-forest"
      },
      {
        "label": "scikit-learn — IsolationForest example",
        "url": "https://scikit-learn.org/stable/auto_examples/ensemble/plot_isolation_forest.html"
      }
    ],
    "createdAt": "2026-11-18T08:00:00.000Z"
  },
  {
    "id": "academy-248",
    "listingIdentifier": "Educational Theory 124",
    "slug": "designing-fair-comparisons-in-science",
    "title": "Designing Fair Comparisons in Science",
    "track": "educational-theory",
    "level": "core",
    "tags": [
      "fair tests",
      "variables",
      "measurement"
    ],
    "image": "/images/academy/covers/academy-248-designing-fair-comparisons-in-science.png",
    "imageAlt": "A pupil positions a washer on a flat paper bridge while her teacher watches beside a folded paper bridge on matching supports.",
    "summaryAudio": "/audio/academy/academy-248-designing-fair-comparisons-in-science-summary.m4a",
    "summaryAudioTitle": "Listen to Designing Fair Comparisons in Science",
    "shortSummary": "A fair comparison changes one factor at a time and holds the rest constant. This lesson uses paper bridges to show why repeated trials reveal variation and what a single comparison can and cannot support.",
    "fullSummary": "A fair comparison answers one question at a time. Suppose a class asks whether folding a paper bridge makes it hold more weight. The span stays identical at 20 cm, the paper is the same brand and weight (80 g/m² copier paper), and each sheet is cut to 30 cm by 21 cm. One bridge stays flat. A second gets three equal accordion folds across its width. A third gets six. Weight is added at the midpoint of the span, one 20 g washer at a time, until the bridge touches the table. The measurement recorded is the total mass in grams at that moment. Each design is built afresh five times. The fold lines run along the span in both folded designs, and the mass added at first contact is recorded as the failure load.\n\nWhy so much specification? Change the span and the folds together and you cannot tell which caused a difference in strength. The span alters the bending moment, and the folds alter stiffness. When two factors move at once, attribution collapses. A stronger result might belong to either factor or to their interaction. Holding the span, paper and loading point constant lets the fold count carry the explanation.\n\nRepeats matter because paper is variable. Five trials of the same flat bridge might give 60 g, 80 g, 60 g, 100 g and 80 g. The average is 76 g, but the range is 40 g. Some of that variation could come from small differences between builds or in how the weight was positioned. Reporting only the best trial would mislead. A sensible summary gives the average and the range, so readers can see both the typical load and how the values varied within a design.\n\nA single comparison supports a limited claim. If the six-fold bridge averaged 220 g and the flat one 76 g under identical conditions, you can say that in this setup the folded design first touched the table at a greater applied load. You cannot claim folding always helps, that the result transfers to heavier paper, or that six folds beat three without that comparison. One comparison is a foothold, not a verdict.\n\nExamine the supports before drawing a conclusion. If folding also shortens the effective span, the two changes are entangled, and the honest response is to redesign the test or to describe the comparison as confounded rather than to attribute the result to folds alone.\n\nAsk pairs to write their plan on a card before testing. Circulate and ask, \"What did you change, and what did you hold?\" Have them predict the spread across five trials. After testing, students annotate their cards with what the data can and cannot support. A short dialogue helps. \"Our folded bridge won.\" \"Won compared with what, and how many times?\" The cards and annotations show whether students grasp control of variables, repetition and the limits of inference.",
    "coreIdeas": [
      "Keep the span, material and loading point consistent while comparing the fold designs.",
      "Run several trials with fresh materials and report both the average and the range, because variation between trials sets the scale for judging a real difference.",
      "State claims at the strength the data allow, treating one comparison as a limited foothold rather than proof."
    ],
    "educationConnection": "Students plan paper-bridge tests on planning cards, predict trial spread, then annotate results with claims the data support and claims it does not.",
    "relatedConcepts": [
      "Control of variables",
      "Measurement error and variation",
      "Evidence-based inference"
    ],
    "sourceUrls": [
      {
        "label": "National Research Council — A Framework for K–12 Science Education, Chapter 3 — Scientific and Engineering Practices",
        "url": "https://www.nationalacademies.org/read/13165/chapter/7"
      },
      {
        "label": "Next Generation Science Standards — Appendix F — Science and Engineering Practices",
        "url": "https://www.nextgenscience.org/sites/ngss/files/Appendix%20F%20%20Science%20and%20Engineering%20Practices%20in%20the%20NGSS%20-%20FINAL%20060513.pdf"
      }
    ],
    "createdAt": "2026-11-18T08:00:00.000Z"
  },
  {
    "id": "academy-249",
    "listingIdentifier": "AI Knowledge 125",
    "slug": "mixture-models-and-soft-cluster-membership",
    "title": "Mixture Models and Soft Cluster Membership",
    "track": "ai-knowledge",
    "level": "core",
    "tags": [
      "mixture models",
      "soft clustering",
      "posterior responsibility"
    ],
    "image": "/images/academy/covers/academy-249-mixture-models-and-soft-cluster-membership.png",
    "imageAlt": "Beside a beetle specimen, a learner points at two overlapping bell curves on a card held by the instructor.",
    "summaryAudio": "/audio/academy/academy-249-mixture-models-and-soft-cluster-membership-summary.m4a",
    "summaryAudioTitle": "Listen to Mixture Models and Soft Cluster Membership",
    "shortSummary": "Mixture models assign each data point a probability of belonging to each component rather than a fixed label. A 0.55/0.45 responsibility is a conditional statement given the fitted model, not evidence that two real categories exist.",
    "fullSummary": "A field ecologist measures the shell length of every beetle in a woodland sample and plots the values. The histogram shows one broad hump with a slight shoulder, a shape that could arise from two overlapping groups or simply from natural variation in one group. A mixture model treats the data as if generated by a finite number of component distributions, often Gaussians, each with its own weight, mean and covariance. Fitting estimates those parameters, and the model then reports for each point a posterior responsibility, or the probability that the point came from each component, given the fitted parameters.\n\nSuppose that for a particular beetle the two fitted components give weighted densities of 0.11 and 0.09 in the same units. Each value already combines the component’s share of the mixture and its density at that shell length. Their sum is 0.20. Dividing the first value by that sum gives a responsibility of 0.55. Dividing the second gives 0.45. The model gives the first component a slight edge. Reporting only its name would discard how closely the two components compete for this observation.\n\nResponsibility is a joint product of all three parameter types. Change the covariance and the split shifts. Change the weight and the balance moves again, since the weight multiplies the density directly. A soft label carries the imprint of the entire fitted model rather than a property of the point alone. Reporting the full pair keeps that information visible. A point far into the overlap of two components with nearly equal means can hover near 0.5 each, and small changes in the fitted covariance can flip the ordering. Reporting only the hard label from a predict step hides this fragility.\n\nA clean 0.55/0.45 split does not prove that two biological species are present. The components are modelling constructs chosen to describe the density. A single skewed distribution can sometimes be approximated by two Gaussians, and the responsibilities would still appear. The model supplies probabilities conditional on its assumptions, and those assumptions deserve the same scrutiny as the numbers.\n\nIn a classroom, give pairs of students a small table of lengths and a printed set of component parameters. Ask them to compute responsibilities for three points, showing the weight-times-density step, and to write a one-sentence claim about each. Then hand them a revised covariance and ask which claims survive. Displaying the before-and-after sentences lets the class compare how interpretations shift when the model changes, including where they overreach from probability to proof of categories.\n\nFinish by asking what evidence would be needed to defend real groups, such as independent measurements that align with the components. Students who can say precisely what 0.55 means, and what it does not, are reading the output honestly.",
    "coreIdeas": [
      "Compute posterior responsibilities by multiplying each component's weight by its density at the point, then normalising across components.",
      "Show students that changing a component's covariance or weight alters responsibilities, so a soft label reflects the whole fitted model.",
      "Ask learners to state responsibilities as conditional claims and to flag when a hard label would misrepresent genuine overlap."
    ],
    "educationConnection": "In a statistics or data literacy lesson, pairs of students receive a small table of hypothetical measurements plus two sets of component parameters, compute responsibilities for three points, and compare their written interpretations before and after the covariance changes.",
    "relatedConcepts": [
      "Expectation-maximization",
      "Gaussian mixture model",
      "Hard versus soft clustering"
    ],
    "sourceUrls": [
      {
        "label": "scikit-learn — Gaussian mixture models",
        "url": "https://scikit-learn.org/stable/modules/mixture.html"
      },
      {
        "label": "scikit-learn — GaussianMixture",
        "url": "https://scikit-learn.org/stable/modules/generated/sklearn.mixture.GaussianMixture.html"
      }
    ],
    "createdAt": "2026-11-19T08:00:00.000Z"
  },
  {
    "id": "academy-250",
    "listingIdentifier": "Educational Theory 125",
    "slug": "mechanistic-explanations-in-science",
    "title": "Mechanistic Explanations in Science",
    "track": "educational-theory",
    "level": "core",
    "tags": [
      "mechanistic explanation",
      "cause and effect",
      "evidence-based models"
    ],
    "image": "/images/academy/covers/academy-250-mechanistic-explanations-in-science.png",
    "imageAlt": "A bicycle instructor steadies a front wheel as an apprentice works the brake lever and looks down at the rim brake.",
    "summaryAudio": "/audio/academy/academy-250-mechanistic-explanations-in-science-summary.m4a",
    "summaryAudioTitle": "Listen to Mechanistic Explanations in Science",
    "shortSummary": "A cable bicycle brake shows how scientists build mechanistic explanations: a sequence of linked events, a causal claim, and a testable prediction. Students learn to separate what happens from why it happens.",
    "fullSummary": "Squeeze a bicycle brake lever and a sequence unfolds. The hand pulls the lever, the lever draws a steel cable, the cable tightens the brake arms, the arms pivot, and the rubber pads press against the metal rim of the wheel. The wheel slows and the bicycle stops. That list of events in time is a sequence. A mechanistic explanation goes further. It claims that each step causes the next, and it names the process that does the work. Here the process is friction between the pad and the rim. The pad presses on the rim, the surfaces resist sliding past each other, and that resistance produces a retarding torque on the rotating wheel.\n\nA useful explanation also yields an observable prediction. If the mechanism is correct, then pressing harder should increase the normal force between pad and rim, and the wheel should slow more quickly. A teacher can state this as a testable claim. With the same starting speed, a firmer squeeze will shorten the time needed to stop. The prediction is not the explanation. It is a consequence that can be checked.\n\nA subtlety matters here. It is tempting to say that friction always opposes motion. That sentence is too broad. Friction opposes relative sliding at the contact surface. Static friction can hold a wheel still or even drive a bicycle forward when the tyre grips the road. On the rim, the pad and rim slide against each other, so the friction direction is set by that sliding. Change the situation and the direction of the friction force can change. Precision protects the explanation.\n\nA safe classroom test uses a bicycle wheel mounted on a stand, not a moving bicycle. Students spin the wheel by hand, then press a brake pad against the rim with a spring scale and observe how long the wheel takes to stop. They record the scale reading in newtons and the stopping time in seconds. A simple table lets them compare a light press with a firm press. The aim is to make the mechanism explicit, not to prove a law. Students sketch the sequence, label the causal links with arrows, and write one prediction before testing.\n\nDialogue can help. A student says, \"The pad touches the rim, so the wheel slows.\" A partner replies, \"Touching alone is not enough. What does the contact do?\" The first student revises the explanation. \"The pad presses and friction resists the sliding, which slows the rim.\" The revision shows the difference between sequence and cause.\n\nTeachers can ask students to sort statements under the headings sequence, causal link and prediction. Statements such as \"the cable tightens\" and \"the pads press\" belong in sequence. \"Friction at the rim slows the wheel\" is a causal link. \"A firmer press shortens stopping time\" is a prediction. This sorting task reveals whether students connect events or merely list them, and it gives the teacher a clear window into their thinking before the next lesson.",
    "coreIdeas": [
      "Students should distinguish a chronological sequence of events from a causal claim that names the process linking each step.",
      "A mechanistic explanation generates observable predictions that can be tested with measurements such as force in newtons and time in seconds.",
      "Statements about friction must specify the surfaces and relative sliding rather than assuming friction always opposes motion."
    ],
    "educationConnection": "In a science lesson, students mount a bicycle wheel on a stand, press a pad against the rim with a spring scale, and record stopping times for different forces. They then sort their written statements into sequence, causal link, and prediction columns.",
    "relatedConcepts": [
      "Cause and effect",
      "Scientific models",
      "Evidence-based argumentation"
    ],
    "sourceUrls": [
      {
        "label": "National Research Council — A Framework for K–12 Science Education, Chapter 3 — Scientific and Engineering Practices",
        "url": "https://www.nationalacademies.org/read/13165/chapter/7"
      },
      {
        "label": "Next Generation Science Standards — Appendix G — Crosscutting Concepts",
        "url": "https://www.nextgenscience.org/sites/ngss/files/Appendix%20G%20-%20Crosscutting%20Concepts%20FINAL.edited.pdf"
      }
    ],
    "createdAt": "2026-11-19T08:00:00.000Z"
  },
  {
    "id": "academy-251",
    "listingIdentifier": "AI Knowledge 126",
    "slug": "hierarchical-clustering-and-dendrograms",
    "title": "Hierarchical Clustering and Dendrograms",
    "track": "ai-knowledge",
    "level": "core",
    "tags": [
      "Hierarchical clustering",
      "Linkage rules",
      "Dendrograms"
    ],
    "image": "/images/academy/covers/academy-251-hierarchical-clustering-and-dendrograms.png",
    "imageAlt": "An instructor compares two pressed leaves while a learner points to a branch on a dendrogram beside three leaf specimens.",
    "summaryAudio": "/audio/academy/academy-251-hierarchical-clustering-and-dendrograms-summary.m4a",
    "summaryAudioTitle": "Listen to Hierarchical Clustering and Dendrograms",
    "shortSummary": "Hierarchical clustering groups items by repeatedly merging the closest pair, and a dendrogram shows each merge as a branch with a height. Linkage choice and cut height decide the clusters you read.",
    "fullSummary": "Hierarchical clustering builds a family tree of groups. In the common bottom-up version, every item starts alone. The method repeatedly merges the two closest clusters until one cluster holds everything. A dendrogram draws this history as a branching diagram. Each leaf is one item. Each join, called a merge, sits at a height equal to the distance between the clusters that were combined. Low joins mean similar items. High joins mean the groups being fused are quite different. The tree records order of merging, not ancestry.\n\nPlace four leaf samples on a line according to one chosen measurement, using arbitrary scaled units. Their positions are 0.0 for A, 0.2 for B, 1.1 for C and 1.4 for D. Use single linkage, which measures the distance between two clusters by the closest pair across them. A joins B at 0.2. C joins D at 0.3. The nearest members across the remaining two clusters are B and C, 0.9 units apart, so the final join is at height 0.9. The numbers explain the drawing without suggesting that the four leaves are related by descent.\n\nLinkage choice changes the heights and sometimes the shape. Single linkage merges based on the closest pair of points across two clusters. Complete linkage uses the farthest pair. Average linkage uses the mean distance. Ward's method merges the pair that increases within-cluster variance least. Each rule answers a slightly different question about closeness, so the same data can yield different trees. None of these rules is universally correct.\n\nThe left-to-right order of leaves can flip at any branch without changing the tree, much like rotating a mobile. The grouping stays the same. Cutting the tree at a chosen height yields a set of clusters. Cut at 0.5 in the example and you get AB and CD separately. Cut at 1.0 and all four form one cluster. The cut is a decision about useful resolution, not a fact hidden in the data. The hierarchy reflects the distance measure and linkage you chose. It does not show shared ancestry, descent or cause.\n\nHand another group the distance table without the tree diagram. Give pairs of students six picture cards and a ruler-based distance rule, such as counting differing features. Ask them to merge step by step and sketch the tree with heights on a shared sheet. Then ask each pair to cut their tree at a height of their choosing and name the groups. Display several trees side by side. Ask the class to compare where leaves sit and why orders differ. Record each pair's cut height and justification on a sticky note. The notes reveal whether students understand that the tree is a tool shaped by choices, not a verdict.",
    "coreIdeas": [
      "Read each merge height as the dissimilarity at which the chosen linkage rule combined two clusters.",
      "Linkage rules such as single, complete, average and Ward define closeness differently and can produce different trees from identical data.",
      "Cutting the tree at a chosen height creates clusters at a chosen resolution, and leaf order can change without altering the grouping."
    ],
    "educationConnection": "Students draw dendrograms for six picture cards using a stated distance rule, then compare cut heights and leaf orders to discuss how measurement choices shape the groups they report.",
    "relatedConcepts": [
      "linkage criteria",
      "distance metric",
      "cluster resolution"
    ],
    "sourceUrls": [
      {
        "label": "scikit-learn — Hierarchical clustering",
        "url": "https://scikit-learn.org/stable/modules/clustering.html#hierarchical-clustering"
      },
      {
        "label": "scikit-learn — Plot Hierarchical Clustering Dendrogram",
        "url": "https://scikit-learn.org/stable/auto_examples/cluster/plot_agglomerative_dendrogram.html"
      }
    ],
    "createdAt": "2026-11-20T08:00:00.000Z"
  },
  {
    "id": "academy-252",
    "listingIdentifier": "Educational Theory 126",
    "slug": "systems-thinking-with-stocks-and-flows",
    "title": "Systems Thinking With Stocks and Flows",
    "track": "educational-theory",
    "level": "core",
    "tags": [
      "systems thinking",
      "stocks and flows",
      "rate reasoning"
    ],
    "image": "/images/academy/covers/academy-252-systems-thinking-with-stocks-and-flows.png",
    "imageAlt": "A learner points at the water level in a clear tank while an instructor adjusts the inlet and water drains from a lower hose.",
    "summaryAudio": "/audio/academy/academy-252-systems-thinking-with-stocks-and-flows-summary.m4a",
    "summaryAudioTitle": "Listen to Systems Thinking With Stocks and Flows",
    "shortSummary": "Water in a tank shows how a stock, its inflow and outflow rates, and net flow interact over time. Teachers can use a worked example and a simple diagram to make students' amount-versus-rate reasoning visible.",
    "fullSummary": "A clear tank holds water, with a hose pouring water in and a drain letting water out. The amount of water in the tank at any moment is a stock, measured in liters. The hose and the drain are flows, measured in liters per minute. Tracking a stock means watching how its flows change it over time. A single tank is a small system, but the same way of thinking applies to a lake's level, a bank balance, or carbon in the atmosphere.\n\nStart with a tank containing 12 liters of water. The inflow is a steady 4 liters per minute and the outflow is a steady 3 liters per minute. The net flow is the difference, 1 liter per minute, and it is positive because more water enters than leaves. Over 5 minutes the stock changes by net flow multiplied by elapsed time. Here, 1 liter per minute times 5 minutes equals 5 liters. Add that change to the initial amount. The calculation gives 12 liters plus 5 liters equals 17 liters. Written compactly, 12 L + (4 − 3) L/min × 5 min = 17 L. The arithmetic is simple, but the interpretation matters. The tank holds 17 liters after five minutes, and it is still rising by 1 liter each minute.\n\nThis calculation assumes the tank has enough capacity and the rates stay constant. If the tank holds only 16 liters, water would overflow once the level reaches the top. The stock would stop rising even though the hose keeps running. The model's prediction of 17 liters would then be wrong, not because the arithmetic failed but because an assumption failed. Good systems reasoning names its assumptions and asks when they break.\n\nIt is also worth asking whether a number is an amount or a rate. \"The tank has 12 liters\" reports an amount. \"The hose adds 4 liters per minute\" reports a rate. A gauge showing liters and a gauge showing liters per minute answer different questions, and mixing them up produces nonsense. Students can practice by sorting statements onto two labeled cards, Amount and Rate, and explaining each choice.\n\nGive pairs a simple tank diagram and a table with columns for time, inflow, outflow, net flow, and stock. Ask them to predict the level at 5 and 10 minutes before calculating, then to sketch a line graph of the stock over time. Circulate and ask, \"What did you add, and what did you multiply?\" The question pushes students to separate the rate from the elapsed time. Invite one pair to present a case where the drain briefly exceeds the hose and the level falls.\n\nThe tank rewards patience. Students who can say what is accumulating, what is flowing, and how fast will read many systems more carefully, from a filling bucket to a budget. The goal is not a formula to memorize but a habit of asking what changes, by how much, and over what interval.",
    "coreIdeas": [
      "Distinguish a stock, an amount measured at a moment, from a flow, a rate measured per unit of time, and label units explicitly.",
      "Compute change in a stock as net flow multiplied by elapsed time, then add it to the initial amount, checking each assumption such as constant rates and adequate capacity.",
      "Ask when a model's assumptions fail, as when a tank reaches capacity and overflow changes the predicted stock."
    ],
    "educationConnection": "In pairs, students use a tank diagram and a five-column table (time, inflow, outflow, net flow, stock) to predict water levels at 5 and 10 minutes, then sketch a stock-over-time graph and explain which numbers they added and which they multiplied.",
    "relatedConcepts": [
      "Stock and flow diagrams",
      "Net flow and rate of change",
      "System boundaries and model assumptions"
    ],
    "sourceUrls": [
      {
        "label": "National Research Council — A Framework for K–12 Science Education, Chapter 4 — Crosscutting Concepts",
        "url": "https://www.nationalacademies.org/read/13165/chapter/8"
      },
      {
        "label": "Next Generation Science Standards — Appendix G — Crosscutting Concepts",
        "url": "https://www.nextgenscience.org/sites/ngss/files/Appendix%20G%20-%20Crosscutting%20Concepts%20FINAL.edited.pdf"
      }
    ],
    "createdAt": "2026-11-20T08:00:00.000Z"
  },
  {
    "id": "academy-253",
    "listingIdentifier": "AI Knowledge 127",
    "slug": "density-based-clustering-with-dbscan",
    "title": "Density-Based Clustering With DBSCAN",
    "track": "ai-knowledge",
    "level": "core",
    "tags": [
      "density clustering",
      "DBSCAN parameters",
      "data literacy"
    ],
    "image": "/images/academy/covers/academy-253-density-based-clustering-with-dbscan.png",
    "imageAlt": "A student positions a clear circular guide over bus-stop symbols on a neighbourhood map while a teacher points at a nearby stop.",
    "summaryAudio": "/audio/academy/academy-253-density-based-clustering-with-dbscan-summary.m4a",
    "summaryAudioTitle": "Listen to Density-Based Clustering With DBSCAN",
    "shortSummary": "DBSCAN groups points by local density using a radius epsilon and a minimum sample count. Core points start clusters, border points join nearby clusters, and noise points are sparse under the chosen settings.",
    "fullSummary": "A teacher spreads a dot map on the table and asks why some dots seem to belong together while others sit alone. DBSCAN answers with two numbers. Epsilon is a radius measured in the same units as the data, such as metres on a map or points on a test. Minimum samples is the number of neighbours that must fall inside that radius before a point can start a cluster. In scikit-learn the point itself counts as one of those neighbours, so minimum samples of four means the point plus three others. Raising minimum samples or lowering epsilon demands denser evidence before a cluster forms.\n\nEach point earns one of three roles. A core point has at least the required number of neighbours within epsilon, so it sits in a dense pocket. A border point has fewer neighbours itself but lies within epsilon of a core point, so it joins that cluster. A noise point lies within epsilon of no core point. Clusters grow by chaining. Start from a core point, add its neighbours, and treat any neighbour that is itself core as a new starting point. Because the cluster follows density rather than assuming a round shape, chained neighbourhoods can wrap around curves and connect irregular shapes that a centroid method would split.\n\nImagine a map of delivery stops in a city. Epsilon is 500 metres and minimum samples is five, including the stop itself. A cluster of six stops within 500 metres of one another forms a core region. A stop 400 metres from a core stop but with only two neighbours within 500 metres becomes a border point. A stop far from every core point, perhaps a rural address visited once, receives the noise label. Noise does not mean bad data. It means the point is sparse at this epsilon and this minimum samples.\n\nClusters of different density expose the model's limits. A loose suburb beside a tight downtown cluster may be labelled noise simply because one epsilon cannot serve both. Changing epsilon from 500 metres to 800 metres can absorb that suburb, while shrinking it to 300 metres may fragment the downtown cluster. The noise label is therefore model-dependent, a verdict from your settings rather than a property of the point. Units compound this. Epsilon in metres behaves differently from epsilon in kilometres, so always state units and scaling choices.\n\nGive small groups a dot map on grid paper and ask them to mark core, border and noise points for epsilon of two squares and minimum samples of three, including the point itself. Each group writes a one-line justification beside every label, then the class compares maps made with epsilon of three. A student says, \"This dot has three neighbours, so it is core.\" Another replies, \"Then the dot beside it joins the cluster even though it has only one neighbour.\" Labels follow rules they can state, test and revise.",
    "coreIdeas": [
      "Define density explicitly with epsilon as a distance in stated units and minimum samples as a neighbour count that includes the point itself in scikit-learn.",
      "Classify each point as core, border or noise by checking neighbour counts and proximity to core points, then grow clusters by chaining core neighbourhoods.",
      "Test how noise labels change when epsilon or minimum samples shifts, and record the reasoning for each relabelled point."
    ],
    "educationConnection": "Students label dots on grid paper as core, border or noise for epsilon of two squares and minimum samples of three, write a justification per label, then repeat with epsilon of three and compare which points changed role and why.",
    "relatedConcepts": [
      "k-means clustering",
      "distance metrics and feature scaling",
      "outlier detection"
    ],
    "sourceUrls": [
      {
        "label": "scikit-learn — DBSCAN",
        "url": "https://scikit-learn.org/stable/modules/clustering.html#dbscan"
      },
      {
        "label": "scikit-learn — Demo of DBSCAN clustering algorithm",
        "url": "https://scikit-learn.org/stable/auto_examples/cluster/plot_dbscan.html"
      }
    ],
    "createdAt": "2026-11-21T08:00:00.000Z"
  },
  {
    "id": "academy-254",
    "listingIdentifier": "Educational Theory 127",
    "slug": "reasoning-across-scales-in-science",
    "title": "Reasoning Across Scales in Science",
    "track": "educational-theory",
    "level": "core",
    "tags": [
      "scale and proportion",
      "measurement reasoning",
      "magnification literacy"
    ],
    "image": "/images/academy/covers/academy-254-reasoning-across-scales-in-science.png",
    "imageAlt": "A teacher measures a leaf against a ruler as a pupil points to the scale bar on a magnified photograph of leaf cells.",
    "summaryAudio": "/audio/academy/academy-254-reasoning-across-scales-in-science-summary.m4a",
    "summaryAudioTitle": "Listen to Reasoning Across Scales in Science",
    "shortSummary": "Scale bars turn images into measurements. This lesson shows how to convert units and read a leaf beside a magnified cell section, and why magnification without scale can mislead.",
    "fullSummary": "A photograph of a leaf and a photograph of cells can sit side by side on a page and look equally authoritative. They are not the same kind of evidence until each carries a scale bar. A scale bar is a short line labeled with a real length, such as 1 cm or 50 µm (micrometers, where 1 µm is one thousandth of a millimeter). Dividing the labeled length by the bar's measured length on the page gives a conversion factor you can apply to anything in that image.\n\nTake a leaf photo. Its scale bar reads 1 cm and measures 20 mm on the printed page. The conversion factor is 10 mm ÷ 20 mm, or 0.5 real millimeters per printed millimeter. A leaf drawn 120 mm long on the page is therefore about 60 mm, or 6 cm, in life. You can reverse the calculation. 60 mm times the 20 mm bar length, divided by the 10 mm label, returns 120 mm on the page.\n\nNow a cell section. Its bar reads 50 µm and measures 25 mm on the page, giving 2 µm per printed millimeter. A cell drawn 40 mm across is about 80 µm wide. To compare honestly, express both in micrometers. 6 cm equals 60,000 µm, so the leaf is roughly 750 times the width of that one cell. State the unit at every step, because mixing centimeters and micrometers is where errors creep in.\n\nWhat is visible changes with scale. At leaf scale you can see outline, veins, and color. At cell scale you can see walls and internal compartments, but the leaf's overall shape has vanished from the frame. Magnification without scale information misleads because a small object enlarged enough can fill the page and appear larger than a big object shown small. The image size tells you about the camera and the crop, not about the organism.\n\nTwo cell sections might look identical under the same magnification while coming from leaves of very different lengths. Length alone does not tell you how many cells a leaf contains, because cell size, packing, and tissue type all vary. Counting cells requires counting, not dividing length by a guessed cell width.\n\nFor a classroom task, give pairs a leaf image and a cell image, each with a scale bar, and ask them to calculate real sizes and sketch both at the same scale on one sheet. Have them write one sentence explaining what their sketch shows and what it cannot. Collect the sketches and sentences and sort them by the reasoning they reveal, then discuss mismatches aloud. One partner objects, \"My cell looks bigger on the page.\" \"But its bar says 50 µm, so check the conversion first.\"",
    "coreIdeas": [
      "Students can divide a scale bar's labeled length by its printed length to obtain a conversion factor for any feature in the same image.",
      "Comparing a leaf and a cell requires converting both to a shared unit such as micrometers before any size claim is made.",
      "Image size reflects magnification and cropping, so drawings without scale bars cannot support comparisons of real size."
    ],
    "educationConnection": "In pairs, students measure scale bars on a leaf photo and a cell-section photo, compute real dimensions, and redraw both at one common scale beside a sentence stating what the drawing does and does not show.",
    "relatedConcepts": [
      "Scale bars and unit conversion",
      "Magnification versus actual size",
      "Cell counting and sampling"
    ],
    "sourceUrls": [
      {
        "label": "National Research Council — A Framework for K–12 Science Education, Chapter 4 — Crosscutting Concepts",
        "url": "https://www.nationalacademies.org/read/13165/chapter/8"
      },
      {
        "label": "Next Generation Science Standards — Appendix G — Crosscutting Concepts",
        "url": "https://www.nextgenscience.org/sites/ngss/files/Appendix%20G%20-%20Crosscutting%20Concepts%20FINAL.edited.pdf"
      }
    ],
    "createdAt": "2026-11-21T08:00:00.000Z"
  },
  {
    "id": "academy-255",
    "listingIdentifier": "AI Knowledge 128",
    "slug": "nonnegative-matrix-factorization",
    "title": "Nonnegative Matrix Factorization",
    "track": "ai-knowledge",
    "level": "core",
    "tags": [
      "matrix factorization",
      "spectrogram analysis",
      "additive models"
    ],
    "image": "/images/academy/covers/academy-255-nonnegative-matrix-factorization.png",
    "imageAlt": "Wearing headphones, a music student places translucent coloured strips on a printed spectrogram as her tutor follows the alignment.",
    "summaryAudio": "/audio/academy/academy-255-nonnegative-matrix-factorization-summary.m4a",
    "summaryAudioTitle": "Listen to Nonnegative Matrix Factorization",
    "shortSummary": "Nonnegative matrix factorization splits a table of nonnegative numbers into parts and weights that sum additively. A toy spectrogram shows how components combine, why solutions vary, and how to judge reconstruction error.",
    "fullSummary": "Nonnegative matrix factorization (NMF) takes a table of numbers in which every entry is zero or positive, such as a spectrogram, and approximates it as the product of two smaller nonnegative tables. One table, often called the components, holds patterns. The other, often called the weights, says how strongly each pattern appears in each column. Because nothing is negative, the patterns add together. NMF never subtracts one sound to reveal another, so every column is rebuilt by stacking scaled copies of the patterns.\n\nPicture a hypothetical spectrogram of a two-second recording with three frequency rows and four time columns, measured in arbitrary energy units. Let the rows be 2, 4, 2, 0 then 4, 8, 4, 0 then 0, 0, 3, 6. One exact factorization uses two components. The first component is a column vector with values 1, 2, 0 and the second is 0, 0, 1. The matching weight rows are 2, 4, 2, 0 and 0, 0, 3, 6. Check one cell by hand. the second row of the third column is 2 times 2 plus 0 times 3, giving 4. At the same instant, the third frequency row receives 0 times 2 plus 1 times 3, giving 3. One component describes a low tone that fades after the second column, and the other describes a high tone that begins in the third.\n\nA useful caution is that a component need not correspond to a single instrument. If a piano and a violin share the same frequency band, NMF may merge them into one component or split each into pieces. The parts are statistical patterns, not physical sources. Inspection of the reconstruction, usually by comparing the original table with the product and computing a squared error across all cells, shows how much structure the approximation misses.\n\nSolutions are also nonunique. Multiply one component by 2 and divide its weight row by 2 and the product is unchanged. Different starting values or solvers can settle on different patterns with similar error, as practitioners of the scikit-learn library note. A low error supports the fit, not a unique story about the data. Two analysts can report different components from the same table.\n\nGive pairs a small nonnegative table and ask them to propose two components by hand. Students write their component and weight tables on a card, compute the product, and post the squared error beside it. The teacher collects the cards and displays several valid answers for the same table. Invite a pair whose factor tables differ from the others to explain the comparison. Which component did you name, and what in the table supported that name? Does your reconstruction match every cell? Would a different pair of patterns fit equally well?\n\nFinally, ask which answer would help a task such as finding when a tone starts, and which would not. A component that begins sharply in the third column serves that timing task, while a blended pattern may not. This connects the mathematics to the purpose of the analysis and keeps interpretation honest. Students see that a good fit and a useful reading are separate judgments, each supported by evidence they can show.",
    "coreIdeas": [
      "Approximate a nonnegative data table as the product of a nonnegative component table and a nonnegative weight table so that patterns combine by addition.",
      "Recognize that components are patterns found by the fit rather than guaranteed physical sources such as individual instruments.",
      "Evaluate an NMF result by inspecting the reconstruction error and by asking whether the patterns serve the intended task."
    ],
    "educationConnection": "Students hand-build two-component factorizations of a small nonnegative table, compute squared reconstruction error, and compare cards to see that several different solutions can fit the same data.",
    "relatedConcepts": [
      "Principal component analysis",
      "Spectrogram",
      "Reconstruction error"
    ],
    "sourceUrls": [
      {
        "label": "scikit-learn — Non-negative matrix factorization (NMF or NNMF)",
        "url": "https://scikit-learn.org/stable/modules/decomposition.html#non-negative-matrix-factorization-nmf-or-nnmf"
      },
      {
        "label": "scikit-learn — Topic extraction with Non-negative Matrix Factorization and Latent Dirichlet Allocation",
        "url": "https://scikit-learn.org/stable/auto_examples/applications/plot_topics_extraction_with_nmf_lda.html"
      }
    ],
    "createdAt": "2026-11-22T08:00:00.000Z"
  },
  {
    "id": "academy-256",
    "listingIdentifier": "Educational Theory 128",
    "slug": "engineering-design-under-competing-criteria",
    "title": "Engineering Design Under Competing Criteria",
    "track": "educational-theory",
    "level": "core",
    "tags": [
      "engineering design",
      "criteria and constraints",
      "tradeoffs"
    ],
    "image": "/images/academy/covers/academy-256-engineering-design-under-competing-criteria.png",
    "imageAlt": "One student holds a cardboard bridge above a scale while another points to a truss diagram and their instructor listens.",
    "summaryAudio": "/audio/academy/academy-256-engineering-design-under-competing-criteria-summary.m4a",
    "summaryAudioTitle": "Listen to Engineering Design Under Competing Criteria",
    "shortSummary": "Students separate must-have constraints from desirable criteria, compare two cardboard bridge prototypes by load and mass, and revise designs based on repeated tests and a named user's priorities.",
    "fullSummary": "A cardboard bridge that holds a stack of books is one thing. A bridge that holds those books, weighs almost nothing, and can be carried by one child is another. Engineering design starts when a team writes down exactly what the bridge must do and what would make it better. A 40 cm span resting on two desks is a must. Using only cardboard and glue is a must. Carrying more load, weighing less, and using less material are wants. The first list is constraints, the second is criteria. Constraints are pass or fail. Criteria can be scored and compared.\n\nTwo prototypes both span 40 cm and meet the material rules. Prototype A is a flat deck with deep side walls. It holds 600 g at midspan before buckling and has a mass of 18 g. Prototype B is a shallow folded arch. It holds 450 g and has a mass of 9 g. If the only question were raw load, A wins. But load per unit mass tells a different story. A carries 600 g ÷ 18 g, or about 33 times its own mass. B carries 450 g ÷ 9 g, or 50 times its own mass. B is the more efficient structure. Which one is better depends on the user. A model railway bridge that stays in place may favor A for its stiffness. A bridge that students carry between classrooms may favor B for its portability.\n\nThis is a tradeoff. Gains in one criterion often cost another. Lighter is not automatically better. If the brief sets a minimum load of 550 g, B fails outright and its efficiency no longer matters. Constraints come first. Only designs that pass every constraint can be compared on criteria. A very light bridge that collapses under 200 g is not a clever solution. It is a failed design, no matter how elegant its mass ratio.\n\nTesting brings variability. Cardboard absorbs moisture from the air, glue joints cure unevenly, and a load placed a centimetre off centre changes the failure point. One test per prototype is not enough. Test three freshly made copies of each design over a shallow catch tray and report the range. If A fails between 5.6 and 6.3 kg and B between 4.2 and 4.7 kg, the gap is consistent. A team should still check that both spans were exactly 40 cm and both supports were level. A single lucky trial can mislead.\n\nA decision table helps. Students list each constraint and mark pass or fail for every prototype. Surviving designs are scored on the criteria using the user's stated priorities. If portability matters most, mass gets a higher weight than raw load. If the bridge will sit in a display, stiffness under a fixed load matters more. Ask each team to write one sentence beginning, \"We chose this design because our user needs...\" That sentence forces the choice to rest on evidence, not preference.\n\nRevision follows evidence. If the user values portability, a team may add a second arch or a top chord to increase stiffness without much extra mass. They retest and record the new load and mass. It shows which constraints were met, which criteria were scored, and why the chosen bridge fits the user's needs better than the alternative.",
    "coreIdeas": [
      "Constraints are pass-or-fail requirements that must be met before any design can be considered, while criteria are measurable goals used to compare surviving designs.",
      "Load per unit mass is a useful efficiency ratio, but it only matters after a design has passed the minimum load constraint.",
      "Repeated testing and reporting ranges, not single best results, helps teams distinguish real differences from variability in materials and setup."
    ],
    "educationConnection": "Teams build two cardboard bridges that span 40 cm, test each three times under teacher supervision, and complete a decision table that records constraints, pass or fail, load range, mass, and a one-sentence justification tied to a named user's priority.",
    "relatedConcepts": [
      "Constraints and criteria",
      "Optimization and tradeoffs",
      "Fair test and measurement variability"
    ],
    "sourceUrls": [
      {
        "label": "National Research Council — A Framework for K–12 Science Education, Chapter 8 — Engineering, Technology, and Applications of Science",
        "url": "https://www.nationalacademies.org/read/13165/chapter/12"
      },
      {
        "label": "Next Generation Science Standards — Appendix F — Science and Engineering Practices",
        "url": "https://www.nextgenscience.org/sites/ngss/files/Appendix%20F%20%20Science%20and%20Engineering%20Practices%20in%20the%20NGSS%20-%20FINAL%20060513.pdf"
      }
    ],
    "createdAt": "2026-11-22T08:00:00.000Z"
  },
  {
    "id": "academy-257",
    "listingIdentifier": "AI Knowledge 129",
    "slug": "using-sparse-matrices-for-text",
    "title": "Using Sparse Matrices for Text",
    "track": "ai-knowledge",
    "level": "core",
    "tags": [
      "sparse matrices",
      "document-word matrix",
      "text representation"
    ],
    "image": "/images/academy/covers/academy-257-using-sparse-matrices-for-text.png",
    "imageAlt": "A learner points to a symbol on a sparsely filled grid while an instructor holds a smaller slate showing the three shapes.",
    "summaryAudio": "/audio/academy/academy-257-using-sparse-matrices-for-text-summary.m4a",
    "summaryAudioTitle": "Listen to Using Sparse Matrices for Text",
    "shortSummary": "A document-word matrix records word counts per document, and sparse storage keeps only nonzero counts as coordinate triples. This lesson works a small example and shows when sparse storage pays off.",
    "fullSummary": "A document-word matrix is a grid where each row is a document and each column is a word from a shared vocabulary. A cell holds the count of how many times that word appears in that document. Most cells are zero because any single document uses only a few of the possible words. Take three short messages and a vocabulary of five words including cat, dog, walk, rain, sun. Message A is \"cat cat walk\", so its row is 2, 0, 1, 0, 0. Message B is \"dog walk rain\", so its row is 0, 1, 1, 1, 0. Message C is \"sun sun sun\", so its row is 0, 0, 0, 0, 3. The full grid has 15 cells, but only 6 hold nonzero counts. A dense array would store all 15 numbers, including 9 zeros. A sparse format stores only the 6 nonzero values plus their row and column coordinates, such as (0, 0, 2), (0, 2, 1), (1, 1, 1), (1, 2, 1), (1, 3, 1), (2, 4, 3). Everything not listed is understood to be zero.\n\nThat understanding is the core of sparse storage. The zeros are implicit, never written down, yet the array behaves as if they were there. The cost is coordinate overhead. Each stored value carries its row and column, so a sparse format spends extra integers to save many zeros. When zeros dominate, the trade is excellent. When a matrix is mostly filled with counts, the coordinates add weight without saving anything, and a dense array is simpler and often faster.\n\nAn implicit zero is not the same as a missing value. In the grid above, a zero means the word was absent from that document. But some operations need to tell a genuine zero apart from an unknown. Imagine a link between two places with weight zero versus no link at all. Sparse tools can keep an explicit zero stored in the data, and a routine that removes zeros will erase that distinction. Absence and missing data are different ideas, and the storage format quietly encodes the difference.\n\nSparsity is also fragile. Not every operation preserves it. Adding two sparse matrices usually stays sparse, and so does multiplying a sparse matrix by a dense vector. But multiplying two sparse matrices can fill in new nonzero cells, sometimes dramatically. Students should test this rather than assume it.\n\nGive groups the three-message example on cards and ask them to build both a dense table and a list of coordinate triples. Then add a fourth message, \"cat rain rain,\" and update both representations. Ask each group to count stored numbers in each version and explain the difference aloud. Finally, ask them to mark one cell as unknown rather than zero and discuss what their list would need to show. Listening to those explanations reveals whether students grasp implicit zeros, coordinate overhead, and the gap between absence and missing data.\n\nSparse storage earns its place when zeros dominate a large grid, as they do in most text collections. Learning to read the coordinates, not just the counts, is the real skill.",
    "coreIdeas": [
      "Students can build a small document-word matrix on paper and then rewrite it as coordinate triples to see which numbers a sparse format actually stores.",
      "Teachers should contrast an implicit zero with an explicit stored zero so students see that absence and missing data are different.",
      "Groups can test whether multiplying two sparse matrices keeps the same number of stored values and report what changed."
    ],
    "educationConnection": "In a literacy or computing lesson, groups receive three short messages and a five-word vocabulary, build a dense count table, then convert it to coordinate triples and count stored numbers before and after adding a fourth message.",
    "relatedConcepts": [
      "bag-of-words representation",
      "coordinate list format",
      "implicit versus explicit zeros"
    ],
    "sourceUrls": [
      {
        "label": "scikit-learn — Sparsity",
        "url": "https://scikit-learn.org/stable/modules/feature_extraction.html#sparsity"
      },
      {
        "label": "SciPy — Sparse arrays in scipy.sparse",
        "url": "https://docs.scipy.org/doc/scipy/tutorial/sparse.html"
      }
    ],
    "createdAt": "2026-11-23T08:00:00.000Z"
  },
  {
    "id": "academy-258",
    "listingIdentifier": "Educational Theory 129",
    "slug": "sourcing-historical-documents",
    "title": "Sourcing Historical Documents",
    "track": "educational-theory",
    "level": "core",
    "tags": [
      "sourcing",
      "historical thinking",
      "primary sources"
    ],
    "image": "/images/academy/covers/academy-258-sourcing-historical-documents.png",
    "imageAlt": "A historian holds open a newspaper facsimile while a student points to its ornate header above an engraving of a steam train.",
    "summaryAudio": "/audio/academy/academy-258-sourcing-historical-documents-summary.m4a",
    "summaryAudioTitle": "Listen to Sourcing Historical Documents",
    "shortSummary": "A lesson on sourcing historical documents, using a fictional railway-opening newspaper piece to show how creator, audience, date, purpose and distance shape what a source can support.",
    "fullSummary": "A yellowed newspaper from 1898 lies open on a desk. Its front page carries a breathless account of a new railway line, complete with praise for the engineers, a list of towns now connected, and a prediction of booming trade. Before asking whether the article is trustworthy, a careful reader asks who made it, for whom, when, why, and how close the writer stood to the event. These five questions are the heart of sourcing, a reading skill that treats every document as a product of a particular person in a particular situation.\n\nTake that railway article as a worked example. The creator is a named newspaper advocate, the audience is local merchants and families, the date is the opening day itself, the purpose is to celebrate and promote the line, and the distance from the event is very small. A student might reasonably conclude that the article supports one particular claim about how the opening was publicly celebrated and that local business interests expected economic benefit. It does not support a claim that the railway was profitable within a year, because the writer had no way to know that on opening day.\n\nHere is where careful readers resist a shortcut. Calling the article biased and setting it aside teaches nothing. The advocate may be entirely accurate about the crowd, the speeches and the schedule while enthusiastic about future trade. A source can be reliable for some claims and weak for others, so the useful question is which claim it could support rather than whether it is biased or unbiased.\n\nSourcing is not the same as dismissing. A promotional document can still be the best available evidence for what promoters wanted people to believe, and that belief is itself a historical fact. Distance from an event can affect the available evidence. A report written years later may be less vivid but better informed, while an on-the-spot account may capture detail but miss consequences.\n\nNow add a second evidence item. Suppose a freight ledger from the same station records tonnage for each month after the opening. Its creator is a clerk, its audience is internal accounting, its purpose is record-keeping and its distance from events is immediate and routine. Corroborating the article against the ledger lets students test the boom prediction against measured quantities rather than impressions.\n\nIn pairs, students receive the article and the ledger. Each pair writes one claim on a card, names the source that supports it, and adds a sentence explaining how creator, audience, date, purpose and distance affect that support. Post the cards and sort them into well-supported, partly supported and unsupported. Discussion of disagreements, not agreement, is the lesson's payoff.\n\nSourcing rewards patience. When students ask who made a document and why, they stop treating evidence as a verdict and start treating it as a tool for answering specific questions.",
    "coreIdeas": [
      "Teach students to interrogate creator, audience, date, purpose and distance from the event before judging a document's usefulness.",
      "Frame source evaluation around which specific claim a document can support rather than whether it is simply biased or unbiased.",
      "Require students to pair each claim with a named source and a written explanation of how sourcing affects that support."
    ],
    "educationConnection": "In pairs, students receive a fictional promotional newspaper article about a railway opening and a matching freight ledger, then write one claim each on a card with the supporting source and a sentence on how creator, audience, date, purpose and distance shape that support, before the class sorts the cards into well-supported, partly supported and unsupported.",
    "relatedConcepts": [
      "Corroboration",
      "Contextualization",
      "Close reading"
    ],
    "sourceUrls": [
      {
        "label": "Digital Inquiry Group — Historical Thinking Chart",
        "url": "https://www.inquirygroup.org/history-lessons/historical-thinking-chart"
      },
      {
        "label": "Library of Congress — Teacher’s Guides and Primary Source Analysis Tool",
        "url": "https://www.loc.gov/programs/teachers/getting-started-with-primary-sources/guides/"
      }
    ],
    "createdAt": "2026-11-23T08:00:00.000Z"
  },
  {
    "id": "academy-259",
    "listingIdentifier": "AI Knowledge 130",
    "slug": "incremental-learning-from-mini-batches",
    "title": "Incremental Learning From Mini-Batches",
    "track": "ai-knowledge",
    "level": "core",
    "tags": [
      "incremental learning",
      "mini-batches",
      "data streams"
    ],
    "image": "/images/academy/covers/academy-259-incremental-learning-from-mini-batches.png",
    "imageAlt": "At a workshop bench, a learner clips up a second strip of sensor readings while the instructor points to the shape of the first trace.",
    "summaryAudio": "/audio/academy/academy-259-incremental-learning-from-mini-batches-summary.m4a",
    "summaryAudioTitle": "Listen to Incremental Learning From Mini-Batches",
    "shortSummary": "Incremental learning lets a model update from small batches that fit in memory, reusing earlier parameters. Consistent features, declared class labels and careful evaluation keep each update meaningful, while drift still needs human attention.",
    "fullSummary": "Incremental learning means updating a model from one small batch of examples at a time rather than loading an entire dataset into memory. The batch is called a mini-batch. Each update reuses the parameters the model already learned, so training can resume after saving and restoring the fitted estimator and its settings. A library function such as partial_fit is the usual handle for this. The first call often needs extra information, and later calls simply continue from where the model stopped.\n\nConsider a hypothetical school that records quiz attempts as they happen. Each evening a batch of 500 attempts arrives, each described by 12 numeric features such as time on task and number of hints used. A linear classifier is updated with partial_fit on that batch. The next evening another 500 attempts arrive and the same parameters are adjusted again. Memory holds only one batch, yet the current parameters reflect a sequence of updates and may retain earlier patterns to different degrees. Interpretation matters here. The model is not retrained from scratch each evening, so its final state depends on the order and composition of the batches, not only on the total data.\n\nConsistent feature mappings are essential. If one batch encodes a hint count in a column and a later batch places a different quantity in that column, the reused parameters become meaningless. The same applies to scaling. A standardiser fitted on the first batch and reused later keeps columns comparable, while refitting it on each batch can shift the meaning of every weight. For classification, a learner such as scikit-learn’s SGDClassifier requires the set of possible classes on its first incremental update. Pass all possible classes to the first partial_fit call, typically by collecting them beforehand. A stateless feature extractor may cope with unseen attributes, but the learner itself may not cope with unseen target classes.\n\nSuppose the quiz changes midway through the term. Streaming simply delivers data in sequence. Adaptation to drift, where the relationship between features and outcomes changes over time, is a separate decision. An incremental model will keep updating, but nothing guarantees it tracks drift well, and a fixed learning rate may let old patterns dominate or let noise dominate. Evaluation on later observations is the honest test. Hold out batches that arrive after training and score the model on them, because accuracy on the batches used for updating overstates performance.\n\nThis process can be simulated with fictional examples on index cards. Give pairs a deck of 40 cards, each with two feature values and a label. Each pair updates a simple rule by hand after every five cards and writes the rule on a strip of paper. Then hand out ten fresh cards and ask pairs to predict before revealing labels. Ask them to compare their rule after the first batch with their rule after the last. Which batch changed the rule most, and why? Record predictions on a shared chart so the class can discuss ordering effects and whether the final rule still matches the newest cards.\n\nScore the ten new cards after recording the predictions. Ask whether a pair that changed its rule on seeing the new labels could report that same score as an independent test. The next envelope of cards gives the class a way to find out.",
    "coreIdeas": [
      "Reuse learned parameters across mini-batches so that memory holds only the current batch, while recognising that the final model depends on batch order and composition.",
      "Fix the feature mapping and scaling before the first update, and supply all possible class labels to the first partial_fit call when the learner cannot accept new classes later.",
      "Evaluate on batches that arrive after training, and treat drift adaptation as a deliberate design choice rather than a guaranteed by-product of streaming."
    ],
    "educationConnection": "In a maths or computing lesson, pairs update a simple hand-written classification rule after every five cards from a 40-card deck, record each rule version, then predict ten fresh cards to compare early and late rules.",
    "relatedConcepts": [
      "Out-of-core learning",
      "Stochastic gradient descent",
      "Concept drift"
    ],
    "sourceUrls": [
      {
        "label": "scikit-learn — Scaling with instances using out-of-core learning",
        "url": "https://scikit-learn.org/stable/computing/scaling_strategies.html#scaling-with-instances-using-out-of-core-learning"
      },
      {
        "label": "scikit-learn — SGDClassifier",
        "url": "https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.SGDClassifier.html"
      }
    ],
    "createdAt": "2026-11-24T08:00:00.000Z"
  },
  {
    "id": "academy-260",
    "listingIdentifier": "Educational Theory 130",
    "slug": "corroborating-historical-accounts",
    "title": "Corroborating Historical Accounts",
    "track": "educational-theory",
    "level": "core",
    "tags": [
      "historical corroboration",
      "source independence",
      "evidence evaluation"
    ],
    "image": "/images/academy/covers/academy-260-corroborating-historical-accounts.png",
    "imageAlt": "A pupil points to an entry in an open ledger while a classmate holds a newspaper train illustration and their teacher listens.",
    "summaryAudio": "/audio/academy/academy-260-corroborating-historical-accounts-summary.m4a",
    "summaryAudioTitle": "Listen to Corroborating Historical Accounts",
    "shortSummary": "This lesson shows teachers and students how to corroborate historical accounts by comparing two narratives of a railway opening against an independent record, and why counting sources matters less than checking their independence.",
    "fullSummary": "Corroboration means testing one account against others and against records made for different purposes. The goal is not to collect the largest pile of sources. It is to learn whether separate witnesses, working independently, describe the same event in compatible ways. Two accounts that merely repeat each other add little. A single independent record can add much.\n\nImagine a newspaper reporting that four thousand people attended an 1887 railway opening and that the first train left at nine in the morning. Fifty years later a commemorative booklet repeats the figure and the departure time. A stationmaster’s ledger from the day records 2,300 tickets punched and a departure at nine forty. The teacher adds a facsimile of the booklet’s endnotes. Its account of the opening cites the newspaper and gives no other source for the head count. The later account therefore adds evidence about how the event was remembered, but little independent support for the attendance figure.\n\nFocus on the measurements that the three records actually contain. Ask about genre, purpose and date. A newspaper aims to inform and sometimes to celebrate. A commemorative booklet aims to honour. A ledger aims to record transactions for accounting. The ledger was made on the day, according to the station’s own recording procedures, for a purpose unrelated to publicity. Its disagreement about the time and the crowd deserves attention rather than dismissal. Perhaps the newspaper counted everyone on the platform, including those without tickets, and rounded generously. Perhaps the first train was delayed. The discrepancy is a question, not a verdict.\n\nGive small groups three cards reproducing the newspaper excerpt, the booklet excerpt and the ledger excerpt, each labelled with date, author role and purpose. Ask students to draw a diagram with arrows showing who could have read whom. Then ask them to write one sentence beginning 'I trust the ledger more about the time because...' and one beginning 'The newspaper and booklet agree, but...'. Collect the sentences on the board. The spread of responses shows you which students are still counting and which are checking independence.\n\nSuppose the ledger itself was reconstructed years later from memory by a retired clerk. Then its independence from the newspaper weakens, and its authority as a same-day record falls away. Independence is a property to be argued, not assumed from a document's title.\n\nA group can report the discrepancy without inventing an attendance interval from incompatible numbers. People on the platform may never have bought tickets, and a punched ticket might have been recorded on a later train. Before choosing between the two departure times, ask whether the newspaper announced a schedule and whether the ledger recorded the ceremonial train or the first regular service. Identify which additional record could resolve one of those questions.",
    "coreIdeas": [
      "Teach students to trace possible copying between sources before treating agreement as confirmation.",
      "Ask students to identify each source's genre, purpose and date, since these shape what a record was made to do.",
      "Treat disagreements between sources as questions to investigate rather than errors to discard."
    ],
    "educationConnection": "In a history lesson, groups annotate three labelled source cards, draw arrows showing possible copying, and write one trust sentence and one doubt sentence for a class board display.",
    "relatedConcepts": [
      "sourcing",
      "primary source analysis",
      "historical thinking"
    ],
    "sourceUrls": [
      {
        "label": "Digital Inquiry Group — Historical Thinking Chart",
        "url": "https://www.inquirygroup.org/history-lessons/historical-thinking-chart"
      },
      {
        "label": "Library of Congress — Teacher’s Guides and Primary Source Analysis Tool",
        "url": "https://www.loc.gov/programs/teachers/getting-started-with-primary-sources/guides/"
      }
    ],
    "createdAt": "2026-11-24T08:00:00.000Z"
  },
  {
    "id": "academy-261",
    "listingIdentifier": "AI Knowledge 131",
    "slug": "hyperparameter-search-under-a-fixed-budget",
    "title": "Hyperparameter Search Under a Fixed Budget",
    "track": "ai-knowledge",
    "level": "core",
    "tags": [
      "hyperparameter search",
      "fixed trial budget",
      "validation design"
    ],
    "image": "/images/academy/covers/academy-261-hyperparameter-search-under-a-fixed-budget.png",
    "imageAlt": "A learner places a card on a two-axis trial chart while an instructor holds two alternatives across the table.",
    "summaryAudio": "/audio/academy/academy-261-hyperparameter-search-under-a-fixed-budget-summary.m4a",
    "summaryAudioTitle": "Listen to Hyperparameter Search Under a Fixed Budget",
    "shortSummary": "A fixed trial budget forces a choice between grid search and random search. Worked counts show how each spends fits, how validation multiplies cost, and why scale and distribution shape matter more than any guarantee.",
    "fullSummary": "A hyperparameter is a setting chosen before training, such as a regularization strength or a kernel width. Hyperparameter search means training many candidate configurations and keeping the one that validates best. Under a fixed budget, the question is not which search method is best in general but how to spend a limited number of fits.\n\nSuppose the budget covers 24 candidate configurations. A grid over two parameters with four values each gives 16 configurations, using 16 of those slots or forcing a redesign. Random search instead samples 24 configurations, each drawn from a stated distribution. A common rule is to set the number of draws to the budget and sample continuous parameters from distributions such as log-uniform, so the interval from 0.001 to 0.01 has the same chance as the interval from 0.01 to 0.1. In scikit-learn terms, GridSearchCV evaluates every combination while RandomizedSearchCV samples a fixed number of candidates, and that number can be chosen independently of how many parameters you list.\n\nValidation multiplies the count. With 24 configurations and 5-fold cross-validation, you fit 24 × 5 = 120 models. If you also refit the winner on the full training set, add 1 more fit, giving 121 fits. The held-out test set stays untouched until one final configuration is chosen, then evaluated once. Protecting the test set keeps its estimate honest, because repeated peeking turns it into another validation set. If the hard limit is 24 individual fits, four fivefold candidates and one final refit use 21. A fifth candidate would already require 25 validation fits.\n\nConsider a case with two parameters. Parameter A ranges over 0.001 to 1.0 on a log scale, and parameter B is a discrete switch with three settings. A grid of 4 values of A times 3 values of B is 12 configurations. With a budget of 12 trials, random search would draw 12 points, but each draw must include a B setting, so four per setting is the expectation if the switch is sampled uniformly. The actual counts may differ. A grid guarantees coverage of all 12 cells, which helps when you suspect interactions. Random search helps when only one parameter matters, because the draws can test many distinct values of A even while B varies.\n\nNeither method guarantees finding the best configuration. A grid can miss a narrow good region between its grid points, and random sampling can cluster by chance. A useful classroom task makes this visible. Give pairs a 3 × 4 grid drawn on paper and 12 tokens. Ask them to place tokens as a grid, then as random draws from a hat, and mark which cells receive attention. Have each pair write one sentence explaining where a narrow good region might be missed. Compare the sheets aloud. Compare the two reports. \"Our grid never tested 0.03, so we cannot say it was bad.\" \"Our random draws skipped one row entirely.\" This keeps reasoning public and shows that allocation choices, not slogans, shape what you learn.",
    "coreIdeas": [
      "Set the number of candidate configurations from the trial budget first, then decide whether those trials form a grid or random draws.",
      "Multiply configurations by cross-validation folds to estimate total fits, and evaluate the protected test set once at the end.",
      "Choose sampling distributions deliberately, using log-uniform scales for parameters that span orders of magnitude."
    ],
    "educationConnection": "In pairs, students place 12 tokens on a 3-by-4 parameter grid, once as a full grid and once as random draws, then write one sentence about which region each plan might miss.",
    "relatedConcepts": [
      "cross-validation",
      "log-uniform sampling",
      "search space design"
    ],
    "sourceUrls": [
      {
        "label": "scikit-learn — Tuning the hyper-parameters of an estimator",
        "url": "https://scikit-learn.org/stable/modules/grid_search.html"
      },
      {
        "label": "scikit-learn — Comparing randomized search and grid search for hyperparameter estimation",
        "url": "https://scikit-learn.org/stable/auto_examples/model_selection/plot_randomized_search.html"
      }
    ],
    "createdAt": "2026-11-25T08:00:00.000Z"
  },
  {
    "id": "academy-262",
    "listingIdentifier": "Educational Theory 131",
    "slug": "lateral-reading-to-evaluate-online-sources",
    "title": "Lateral Reading to Evaluate Online Sources",
    "track": "educational-theory",
    "level": "core",
    "tags": [
      "lateral reading",
      "source evaluation",
      "media literacy"
    ],
    "image": "/images/academy/covers/academy-262-lateral-reading-to-evaluate-online-sources.png",
    "imageAlt": "A student points to a wildlife photograph on one of two open webpages while a teacher listens and a second report is visible alongside.",
    "summaryAudio": "/audio/academy/academy-262-lateral-reading-to-evaluate-online-sources-summary.m4a",
    "summaryAudioTitle": "Listen to Lateral Reading to Evaluate Online Sources",
    "shortSummary": "Lateral reading means leaving a website to check what independent sources say about it. A fictional conservation claim shows how funding, original evidence, and search position matter more than a polished page.",
    "fullSummary": "A student finds a polished website from the fictional Meridian Institute for Wildlife Conservation. It claims that a common garden herbicide is \"the leading cause of songbird decline\" and urges readers to sign a petition. The page looks professional, lists references, and appears near the top of search results. Staying on the page, reading carefully, and noting its confident tone would be vertical reading. Lateral reading asks the student to open new tabs and investigate the source from the outside.\n\nThe first lateral move is to learn who runs Meridian. A search combining the institute's name with \"funding\" or \"about\" may surface a trade association, a charity register, or a news profile. Suppose the student finds that Meridian receives most of its support from a manufacturer of alternative herbicides. That fact does not make the claim false, but it identifies an interest that readers should weigh. Independence is a spectrum, and a funding link is a prompt for caution rather than a verdict.\n\nThe second move is to trace the original evidence. Meridian's page cites \"a 2019 field study\" without a title or author. The student searches for the study's key phrase and finds the actual paper. Perhaps it reports reduced insect abundance on sprayed plots but does not measure songbird populations at all. The underlying study may be real and useful, yet the website's headline claim reaches beyond what the evidence shows. What the researchers measured gives the student a specific reason to qualify the headline. A generally reputable organization can still misstate a single finding, and an organization with a commercial interest can occasionally report a claim accurately.\n\nSearch position is another weak signal. A result appearing first often reflects popularity, search optimization, or repeated syndication rather than reliability. If the same press release appears on twenty gardening blogs, the student has found one claim copied many times, not twenty independent confirmations. Counting repetitions inflates confidence without adding evidence.\n\nImagine a small, underfunded research group whose website looks plain and ranks poorly, yet whose report matches a peer-reviewed article and is described favorably by independent conservation scientists. Lateral reading would support that claim despite weak presentation. The method tests the source and the evidence, not the design budget.\n\nIn class, give pairs a claim card and ask them to record every tab they open, what they searched, and what they concluded. The chart has three columns for the claim, the outside source consulted and what that source showed. Pairs then compare charts and explain one decision where outside information changed their judgment. Ask one pair to explain which independent check was decisive and which search added nothing beyond a reprinted claim. Students leave knowing how to ask who is behind a claim, where the evidence originated, and whether independent voices agree.",
    "coreIdeas": [
      "Students should leave a website and open new tabs to learn who publishes it and who funds it before judging its claims.",
      "Tracing a cited study to its original text reveals whether the website's claim matches the evidence it invokes.",
      "Search rank and repeated appearances of a claim do not establish the independence or quality of its evidence."
    ],
    "educationConnection": "Pairs evaluate a claim card using a three-column chart recording the claim, each outside source checked, and what it showed, then compare charts to explain one judgment that changed.",
    "relatedConcepts": [
      "Vertical reading",
      "Source independence",
      "Claim versus publisher credibility"
    ],
    "sourceUrls": [
      {
        "label": "Digital Inquiry Group — Teaching Lateral Reading",
        "url": "https://cor.inquirygroup.org/curriculum/collections/teaching-lateral-reading/"
      },
      {
        "label": "Digital Inquiry Group — Our Research",
        "url": "https://cor.inquirygroup.org/research/"
      }
    ],
    "createdAt": "2026-11-25T08:00:00.000Z"
  },
  {
    "id": "academy-263",
    "listingIdentifier": "AI Knowledge 132",
    "slug": "learning-curves-for-training-set-size",
    "title": "Learning Curves for Training-Set Size",
    "track": "ai-knowledge",
    "level": "core",
    "tags": [
      "learning-curves",
      "validation-scores",
      "training-size"
    ],
    "image": "/images/academy/covers/academy-263-learning-curves-for-training-set-size.png",
    "imageAlt": "An instructor and a learner compare the endpoints of two score curves on a graph board in a computer classroom.",
    "summaryAudio": "/audio/academy/academy-263-learning-curves-for-training-set-size-summary.m4a",
    "summaryAudioTitle": "Listen to Learning Curves for Training-Set Size",
    "shortSummary": "A learning curve plots training and validation scores as training-set size grows, revealing whether more data would help. High training scores with rising validation scores suggest room to improve, while two low plateaus suggest data alone will not fix the model.",
    "fullSummary": "A learning curve plots training-set size on the horizontal axis and a performance score on the vertical axis, with two lines. One line shows how well the model scores on the examples it was trained on. The other shows how well it scores on held-out cases it never saw during training. Both lines use the same evaluation design, such as identical cross-validation folds, so the comparison stays fair. The shape of the two lines tells you whether collecting more examples is likely to help.\n\nStart with a classifier tested on a modest image set of 1,000 pictures. At 50 training examples, the training score is 0.98 and the validation score is 0.62. At 200 examples, training is 0.96 and validation is 0.74. At 800 examples, training is 0.94 and validation is 0.85. The training line stays high and dips slightly as memorization gets harder, while the validation line climbs steadily toward it. The wide gap at small sizes is the signature of a model that fits a little data well but generalizes poorly. The closing gap suggests more examples would likely lift validation accuracy further.\n\nNow picture a second model on the same 1,000 pictures. At 50 examples, training sits near 0.72 and validation near 0.68. At 200, training is 0.73 and validation is 0.70. At 800, training is 0.74 and validation is 0.71. Both lines stay flat and close together at every size. This low plateau suggests the model is too simple for the pattern, so extra data mostly repeats what it already cannot capture. The first shape invites more data, the second invites a richer model or better features.\n\nThese shapes suggest experiments rather than prove causes. A rising validation line could also reflect easier examples arriving later, or a lucky split. To reduce that risk, keep the evaluation design fixed, shuffle examples consistently, and repeat the split several times. Report the spread across folds, not just the average. A curve is evidence to guide the next test, not a guarantee of improvement.\n\nIn a classroom, give pairs a deck of picture cards labeled cat or dog. Students train a simple rule on 4 cards, then test on 8 held-out cards, recording training and test scores. Repeat with 8, 16, and all training cards, plotting both scores on a shared chart with sample size on the horizontal axis. Ask each pair to write one sentence predicting whether 10 more cards would help and why.\n\nClose by comparing pairs. Some charts will show a high training line with a rising validation line. Others will show two low, flat lines. Ask the class which chart suggests collecting more cards and which suggests changing the rule. Students can defend their choice with their plotted points, and the teacher can note that the pattern guides the next experiment rather than settling the question.",
    "coreIdeas": [
      "Plot training and validation scores against training-set size using one fixed evaluation design so the two lines are comparable.",
      "A high training score with a validation score that climbs and narrows the gap suggests more data may improve generalization.",
      "Two low, flat, close lines suggest the model is too simple, so adding data alone is unlikely to raise the score."
    ],
    "educationConnection": "Students use a labeled card deck to train a simple rule at 4, 8, 16, and all cards, test on held-out cards, plot both scores, and write a prediction about whether ten more cards would help.",
    "relatedConcepts": [
      "validation set",
      "generalization gap",
      "bias and variance"
    ],
    "sourceUrls": [
      {
        "label": "scikit-learn — Learning curve",
        "url": "https://scikit-learn.org/stable/modules/learning_curve.html#learning-curve"
      },
      {
        "label": "scikit-learn — Plotting Learning Curves and Checking Models’ Scalability",
        "url": "https://scikit-learn.org/stable/auto_examples/model_selection/plot_learning_curve.html"
      }
    ],
    "createdAt": "2026-11-26T08:00:00.000Z"
  },
  {
    "id": "academy-264",
    "listingIdentifier": "Educational Theory 132",
    "slug": "deliberating-about-a-public-question",
    "title": "Deliberating About a Public Question",
    "track": "educational-theory",
    "level": "core",
    "tags": [
      "civil dialogue",
      "evidence evaluation",
      "public reasoning"
    ],
    "image": "/images/academy/covers/academy-264-deliberating-about-a-public-question.png",
    "imageAlt": "Two students indicate coloured paths on a raised neighbourhood map with a bridge while their civics teacher listens.",
    "summaryAudio": "/audio/academy/academy-264-deliberating-about-a-public-question-summary.m4a",
    "summaryAudioTitle": "Listen to Deliberating About a Public Question",
    "shortSummary": "A lesson on deliberating a community accessibility route choice, showing how to separate factual claims from values, restate a rival option fairly, and keep disagreement open.",
    "fullSummary": "The old footbridge at the riverside district has a steep approach, and the town must choose how to make the district reachable for everyone. Option A adds a gently sloped ramp and widens the path to the existing bridge. Option B builds a longer boardwalk that bypasses the bridge entirely. Both aim at the same goal, and both carry real costs. Deliberation is the disciplined work of weighing such options together, not the race to win an argument. It asks a group to restate each option fairly, sort factual claims from value claims, check evidence, and leave room for people to revise their views.\n\nEngineers estimate the ramp route costs about 400,000 dollars and could open in roughly six months. The boardwalk costs about 650,000 dollars and takes about ten months. A survey suggests the ramp path is steeper than ideal for some wheelchair users during wet weather, while the boardwalk stays level. A supporter of Option A can describe the case for Option B in these terms. \"The boardwalk costs more and opens later, but it gives a level route that does not depend on bridge repairs.\" Notice this sentence names the rival's strongest point rather than a weak one. That is the test of fair restatement.\n\nNext, separate claims. \"The ramp exceeds a 1-in-12 slope for part of its length\" is factual and can be checked against measurements. \"A level route matters more than a faster opening\" is a value judgment about priorities. Deliberation goes wrong when a value preference is dressed as a measurement. If the bridge is scheduled for replacement in two years, the ramp's savings may shrink, so the cost gap deserves a second look. Evidence can shift a decision without settling the underlying values.\n\nParticipation needs safeguards. Set ground rules that protect quieter voices and allow anyone to pass. Keep personal medical details out of discussion. Use hypothetical users rather than asking students to speak for real disabled classmates. A facilitator can summarize both sides before opening the floor, and can note where consensus is not required.\n\nDivide students into two planning teams and one review panel. Each team writes its case on a shared sheet with two columns, one for checkable facts and one for values. Teams then swap sheets and must restate the other side in one sentence the other team accepts as fair. The panel marks which claims need evidence. A closing round asks each student to name one point that could change their mind and one point of remaining disagreement. The teacher records these on the board without scoring them.\n\nThe lesson ends where deliberation should, with a clearer map of agreement and honest difference. Students leave knowing which facts to verify, which values are in tension, and what a fair rival sounds like.",
    "coreIdeas": [
      "Teach students to restate an opposing option in a sentence its supporters would accept as fair before evaluating it.",
      "Have students sort each claim into checkable facts or value priorities so preferences are not disguised as measurements.",
      "Close deliberation by asking what evidence could change a mind and where disagreement honestly remains."
    ],
    "educationConnection": "In a civics or science class, run a two-team planning exercise on a hypothetical accessible route, with a review panel flagging claims that need evidence and a closing round naming points of remaining disagreement.",
    "relatedConcepts": [
      "civil dialogue",
      "tradeoff analysis",
      "evidence versus values"
    ],
    "sourceUrls": [
      {
        "label": "National Constitution Center — Civil Dialogue Primer",
        "url": "https://constitutioncenter.org/education/classroom-resources-by-topic/civil-dialogue-primer"
      },
      {
        "label": "National Constitution Center — Constitutional Conversations and Civil Dialogue Toolkit",
        "url": "https://constitutioncenter.org/media/files/Toolkit_Final_%28RBI%29.pdf"
      }
    ],
    "createdAt": "2026-11-26T08:00:00.000Z"
  },
  {
    "id": "academy-265",
    "listingIdentifier": "AI Knowledge 133",
    "slug": "evaluating-ranked-results-with-discounted-gain",
    "title": "Evaluating Ranked Results With Discounted Gain",
    "track": "ai-knowledge",
    "level": "core",
    "tags": [
      "discounted cumulative gain",
      "ranked relevance",
      "NDCG"
    ],
    "image": "/images/academy/covers/academy-265-evaluating-ranked-results-with-discounted-gain.png",
    "imageAlt": "A learner places an illustrated book card at the top of a ranked list while a librarian points to the next position.",
    "summaryAudio": "/audio/academy/academy-265-evaluating-ranked-results-with-discounted-gain-summary.m4a",
    "summaryAudioTitle": "Listen to Evaluating Ranked Results With Discounted Gain",
    "shortSummary": "Discounted cumulative gain scores a ranked list by adding graded relevance scores and shrinking each one with a logarithmic discount by position. Normalizing against the ideal ordering at the same cutoff turns the total into a comparable number between zero and one.",
    "fullSummary": "A search box returns a list, and the list has an order. Some results matter a lot, some a little, some not at all. Discounted Cumulative Gain, usually shortened to DCG, turns that situation into a number. Each item carries a graded relevance score, a judgment such as 3 for excellent, 2 for useful, 1 for marginal and 0 for irrelevant. The score is divided by a discount that grows with position, commonly the base-two logarithm of the sum of the position and one. Position 1 divides by log2(2), which is 1, so the top item keeps its full value. Position 2 divides by log2(3), about 1.585. Position 3 divides by 2. Later items contribute less even when their judgments are high.\n\nSuppose three documents have relevance scores 3, 1 and 2. In the order 3, 1, 2 the contributions are 3/1, 1/1.585 and 2/2, giving 3 plus 0.63 plus 1, a DCG of about 4.63 at cutoff 3. Now move the score of 2 to the front, keeping the same three items. The order 2, 3, 1 gives 2 plus 3/1.585 plus 1/2, which is 2 plus 1.89 plus 0.50, about 4.39. Here the original order wins. Reverse the test and put the best item first. The order 3, 2, 1 gives 3 plus 2/1.585 plus 1/2, about 4.76. Promoting the strongest item upward improves the total, which is the behavior the metric is designed to reward.\n\nRaw DCG depends on the judgments and on the cutoff, so comparing two queries is awkward. Normalization fixes this. Sort the same items into their best possible order at the same cutoff, compute that ideal DCG, and divide. In the first ordering above, the ideal is the 3, 2, 1 arrangement at about 4.76, so the normalized score is 4.63 divided by 4.76, roughly 0.97. With nonnegative judgments and a positive ideal DCG, the result lies between zero and one. When every judgment is zero, the ideal DCG is zero, and dividing by zero is undefined. A common convention reports 0 in that situation, since the ranking has no relevant material to reward. Teams should state this rule explicitly rather than let it vary silently between tools.\n\nStudents can work in pairs with four cards labeled with relevance scores. They arrange the cards, compute DCG at cutoff 3, then rearrange and recompute. Each pair writes the two sums on the board and explains which move helped and why. The visible arithmetic shows whether students understand that the discount, not just the labels, drives the total. A teacher might ask what happens if the top card is a zero and the second card is a three. The pair computes 0 plus 3 divided by 1.585, about 1.89, and sees that a three in second place contributes slightly less than a two in first place, yet more than a one in first place.\n\nDCG rewards putting strong judgments early and tolerates weaker ones later. Normalizing makes lists of different lengths and judgment scales easier to compare, provided the cutoff and the zero-gain convention are stated.",
    "coreIdeas": [
      "At rank r, divide the relevance score by log₂(r + 1). Sum these gains through the chosen cutoff.",
      "For nonnegative gains, dividing DCG by a positive ideal DCG at the same cutoff produces a normalized score between zero and one.",
      "State the convention that a zero ideal DCG yields a normalized score of 0, because division by zero is undefined and the list has no relevant material."
    ],
    "educationConnection": "Students arrange four relevance-score cards, compute DCG at cutoff 3 for two orderings, and write both sums on the board to explain which rearrangement raised the total and why the discount mattered.",
    "relatedConcepts": [
      "precision at k",
      "mean reciprocal rank",
      "graded relevance judgments"
    ],
    "sourceUrls": [
      {
        "label": "scikit-learn — dcg_score",
        "url": "https://scikit-learn.org/stable/modules/generated/sklearn.metrics.dcg_score.html"
      },
      {
        "label": "scikit-learn — ndcg_score",
        "url": "https://scikit-learn.org/stable/modules/generated/sklearn.metrics.ndcg_score.html"
      }
    ],
    "createdAt": "2026-11-27T08:00:00.000Z"
  },
  {
    "id": "academy-266",
    "listingIdentifier": "Educational Theory 133",
    "slug": "oral-history-as-situated-evidence",
    "title": "Oral History as Situated Evidence",
    "track": "educational-theory",
    "level": "core",
    "tags": [
      "oral history",
      "evidence literacy",
      "situated knowledge"
    ],
    "image": "/images/academy/covers/academy-266-oral-history-as-situated-evidence.png",
    "imageAlt": "An instructor holds an archival dock photograph while a learner points to a mark on a timeline beside a small speaker.",
    "summaryAudio": "/audio/academy/academy-266-oral-history-as-situated-evidence-summary.m4a",
    "summaryAudioTitle": "Listen to Oral History as Situated Evidence",
    "shortSummary": "This lesson shows how a narrator's memory of an experience differs from a dated record, using a hypothetical dock-closing interview to teach consent, access, and interpretive caution.",
    "fullSummary": "A narrator's memory and a dated record answer different questions. Oral history captures how someone experienced and now recalls an event, filtered through time and later context. A record such as a port authority minute or a newspaper notice documents a date. Neither replaces the other, and a careful reader keeps them separate before asking how they might connect.\n\nTake a hypothetical case. A retired dockworker recalls the harbour closing \"in the spring, just after my daughter started school.\" The interview is recorded and transcribed. The researcher then finds a port authority notice dated 14 October 1981 announcing the closure. The memory places the event in spring. The document dates an announcement. It leaves the last working day open. Read each account for the question it can answer. the recollection is evidence of how the closure is remembered and felt, and the notice is evidence of an administrative date. Perhaps the family moved that spring, or the school term anchored the memory. The interviewer can ask, \"You mentioned spring. What else was happening around then?\" The answer may clarify the timeline or deepen our understanding of why the season matters.\n\nIf a narrator says \"I signed the closure order on 14 October,\" that is a claim about a specific act, and the dated notice becomes directly relevant. Memory can offer evidence about events, but its reliability varies with the kind of claim. The distinction is not memory versus fact. It is a question of what kind of evidence each source provides.\n\nEthics shape what can be done with the recording. Consent should cover the interview's purposes, the recording process, any review of the transcript, plans for preservation, and potential uses. Narrators should know who may access the material and for what. If an archive later proposes a public exhibition, check the permissions and agreements for this interview. Discuss a new use with the narrator where appropriate. Explain who will hold the files, how access conditions will be recorded and what choices remain open before the recording is shared.\n\nSet an invented interview beside a dated announcement. Give pairs a short invented transcript and a dated notice that conflict. Ask students to write two columns, \"What this source tells us\" and \"What it cannot tell us,\" then draft one follow-up question. Post the columns and compare. The visible columns show whether students are treating each source as evidence for a particular claim or collapsing them into a single verdict. Discussion can then address who holds the recording, who may listen and which uses the narrator intended.\n\nSituated evidence asks readers to locate each source in its purpose and limits. A date and a recollection can sit side by side, each answering a different question, until a better question brings them into conversation.",
    "coreIdeas": [
      "Separate what a source can establish from what it cannot, and match each claim to the right kind of evidence.",
      "Design follow-up questions that explore context rather than treating a timeline mismatch as a simple error.",
      "Explain consent, intended uses, and access clearly before recording, and revisit them when materials are shared or archived."
    ],
    "educationConnection": "Students compare an invented oral history excerpt with a dated notice, fill two columns on what each source can and cannot show, then write one follow-up question for the narrator.",
    "relatedConcepts": [
      "triangulation",
      "informed consent",
      "provenance"
    ],
    "sourceUrls": [
      {
        "label": "Oral History Association — Oral History Best Practices",
        "url": "https://oralhistory.org/best-practices/"
      },
      {
        "label": "Oral History Association — OHA Core Principles",
        "url": "https://oralhistory.org/oha-core-principles/"
      }
    ],
    "createdAt": "2026-11-27T08:00:00.000Z"
  },
  {
    "id": "academy-267",
    "listingIdentifier": "AI Knowledge 134",
    "slug": "forecast-evaluation-with-time-ordered-splits",
    "title": "Forecast Evaluation With Time-Ordered Splits",
    "track": "ai-knowledge",
    "level": "core",
    "tags": [
      "walk-forward validation",
      "time series forecasting",
      "baseline comparison"
    ],
    "image": "/images/academy/covers/academy-267-forecast-evaluation-with-time-ordered-splits.png",
    "imageAlt": "A librarian traces the earlier section of a folded time-series chart while a learner positions a clear window before its dotted forecast.",
    "summaryAudio": "/audio/academy/academy-267-forecast-evaluation-with-time-ordered-splits-summary.m4a",
    "summaryAudioTitle": "Listen to Forecast Evaluation With Time-Ordered Splits",
    "shortSummary": "Walk-forward evaluation trains on past weeks only and tests on the weeks that follow, mirroring real forecasting. A baseline and honest predictor availability keep the comparison fair.",
    "fullSummary": "A library counts visitors every week. Suppose the director wants a forecast for week 41 using the 40 weekly counts already recorded. A random shuffle would scatter future weeks into the training set, so the model could learn from data it would never have had at decision time. Walk-forward evaluation avoids this. Train on weeks 1 to 20 and forecast week 21, then train on weeks 1 to 21 and forecast week 22, and continue to the end. Each training window expands and always ends before the week being predicted.\n\nPredictor availability matters as much as the split. Imagine the model uses the number of events advertised that week. If the events calendar is published two weeks ahead, a forecast made for week 30 can use the calendar for weeks 30 and 31 but not the attendance figure from week 30 itself, which arrives after the forecast is issued. Write down the publication date of each predictor and compare it with the forecast date. A predictor that fails this check belongs in the model only if you can obtain it earlier in practice.\n\nA gap parameter creates a buffer. If visitor counts are reported with a one-week delay, you might leave a one-week gap between training data and the test week so the model never sees a value that was unavailable when the forecast was issued. For a two-week gap with test week 30, training ends at week 27, leaving weeks 28 and 29 excluded. If training ends at week 28 and test week 30, only week 29 lies between them. The gap costs data, so keep it as small as the reporting delay allows and state the delay you assumed.\n\nOne-step and multi-step forecasts differ. A one-step forecast predicts week 21 from weeks 1 to 20. A three-step forecast predicts weeks 21, 22 and 23 from the same window, and the later predictions rest on weaker information. Across folds, one-step errors and three-step errors should be reported separately because they answer different questions. Averaging them hides which horizon is hard, and a model that is strong at one step may lose its advantage at three.\n\nInclude a baseline. A simple baseline predicts next week equals this week, or equals the average of the last four weeks. If a model cannot beat that baseline on the same walk-forward folds, its extra complexity has not earned its place. Walk-forward evaluation assumes the future resembles the past. If a holiday week falls in the test period, error may rise for reasons no split can fix, and you should say so rather than tune the split until numbers look tidy.\n\nFor a classroom task, give students 12 weekly counts on cards and ask pairs to build three folds by hand. They write the training weeks and test week on a grid, then mark which predictors were truly available on the forecast date. Each pair presents one fold and explains a choice. The visible grid makes their reasoning inspectable, and a quick vote on whether the baseline or the model wins prompts useful argument.",
    "coreIdeas": [
      "Train only on weeks that precede the forecast week, expanding the window as time moves forward.",
      "Check that every predictor would have been published before the forecast date, adding a gap when reporting delays exist.",
      "Report one-step and multi-step errors separately and compare both against a simple baseline."
    ],
    "educationConnection": "Students lay out 12 weekly visitor counts as cards, build three walk-forward folds on a grid, and mark which predictors were available on each forecast date before comparing a model with a last-week baseline.",
    "relatedConcepts": [
      "Expanding window",
      "Data leakage",
      "Forecast horizon"
    ],
    "sourceUrls": [
      {
        "label": "scikit-learn — Cross-validation: evaluating estimator performance",
        "url": "https://scikit-learn.org/stable/modules/cross_validation.html#time-series-split"
      },
      {
        "label": "scikit-learn — TimeSeriesSplit",
        "url": "https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.TimeSeriesSplit.html"
      }
    ],
    "createdAt": "2026-11-28T08:00:00.000Z"
  },
  {
    "id": "academy-268",
    "listingIdentifier": "Educational Theory 134",
    "slug": "contextualizing-historical-evidence",
    "title": "Contextualizing Historical Evidence",
    "track": "educational-theory",
    "level": "core",
    "tags": [
      "historical thinking",
      "contextualization",
      "primary sources"
    ],
    "image": "/images/academy/covers/academy-268-contextualizing-historical-evidence.png",
    "imageAlt": "In a railway museum, a student traces a route on an old map while holding a letter and an educator checks a timetable.",
    "summaryAudio": "/audio/academy/academy-268-contextualizing-historical-evidence-summary.m4a",
    "summaryAudioTitle": "Listen to Contextualizing Historical Evidence",
    "shortSummary": "A worked example of a traveller's letter and period timetables shows how careful contextualization, not hindsight, clarifies what words like 'late' and 'near' meant in their own time.",
    "fullSummary": "A letter from a traveller who missed a train can look like a simple record of carelessness. Contextualizing historical evidence means placing that letter in its own circumstances before judging the writer. Sourcing, close reading and corroboration work together. We identify who wrote, when and why, then read words closely, then compare with other evidence from the same period. Knowing the train left can lead us to assume the writer should have known too.\n\nTake an ordinary travel scenario from 1850. A merchant writes that he reached the station \"near eight\" and found the train gone. A period timetable shows the departure at 7:45 and a printed note that clocks along the line were not yet uniform. A route map shows his inn was a mile from the station on an unlit road. \"Near eight\" may have meant a quarter to, by his own town's clock. \"Late\" is his verdict on himself, not a measurement. The timetable and the letter are evidence of different kinds, and the map supplies distance and terrain.\n\nInterpretation follows carefully. The merchant may have left in good time by local standards and still missed a train running on railway time. That is a reasonable inference, not a certainty. Historical circumstance explains possibilities but does not excuse every choice. If a second letter from the same week shows he lingered at breakfast, circumstance alone cannot carry the explanation. Context widens the range of plausible readings without deciding among them for us.\n\nA further guard is date discipline. A timetable from 1852 and a map from 1840 cannot be blended silently with an 1850 letter. Each item answers a question about its own moment. When dates differ, say so and treat the mismatch as part of the puzzle rather than smoothing it away. Ask what changed between the dates, such as a new station or a revised schedule, and let that change become a question rather than an assumption.\n\nIn class, give pairs the letter, a timetable and a map, then ask them to annotate every time and distance word with a question. Students might write \"near eight by whose clock?\" beside the phrase. Collect these annotations on a shared board and sort them into observations, inferences and open questions. The visible record lets you hear reasoning and correct leaps, and it shows students that good history often ends in a sharper question rather than a verdict.\n\nReturning to the merchant, the lesson is not that he was punctual or careless. It is that \"late\" and \"near\" are claims about a world of clocks, roads and schedules we must reconstruct. Contextualizing evidence means rebuilding that world from dated sources, holding explanations loosely, and letting the document speak before our hindsight does.",
    "coreIdeas": [
      "Ask students to annotate every time and distance word in a document with a question about whose measurement or clock it assumes.",
      "Keep each source tied to its own date and name mismatches openly instead of blending evidence from different years.",
      "Treat circumstance as widening plausible explanations while still requiring evidence for any specific choice a person made."
    ],
    "educationConnection": "Pairs annotate a hypothetical 1850 letter, timetable and route map, then sort their notes into observations, inferences and open questions on a shared board so the teacher can see and respond to their reasoning.",
    "relatedConcepts": [
      "Sourcing",
      "Corroboration",
      "Anachronism"
    ],
    "sourceUrls": [
      {
        "label": "Digital Inquiry Group — Historical Thinking Chart",
        "url": "https://www.inquirygroup.org/history-lessons/historical-thinking-chart"
      },
      {
        "label": "Library of Congress — Teacher’s Guides and Primary Source Analysis Tool",
        "url": "https://www.loc.gov/programs/teachers/getting-started-with-primary-sources/guides/"
      }
    ],
    "createdAt": "2026-11-28T08:00:00.000Z"
  }
];
