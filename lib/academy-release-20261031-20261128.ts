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
  }
];
