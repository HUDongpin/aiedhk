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
        "url": "https://eric.ed.gov/?id=ED225135"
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
  }
];
