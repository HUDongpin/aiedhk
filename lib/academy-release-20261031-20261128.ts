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
  }
];
