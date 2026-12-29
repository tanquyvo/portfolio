// One-based page numbers in the curated decks, shared by notes and previews.
export const notes = {
  "koko-krunch": {
    topic: "Team lead · Launch plan",
    observation:
      "The cereal aisle offered kids few flavours. Parents had another concern. Would this count as breakfast or just a sweet snack?",
    decision:
      "We used strawberry to get kids curious at sampling booths. For the parent choosing a box, we showed how it fit into a busy school morning.",
    part: "I led the research and segmentation, wrote the core message and coordinated the five teams behind the launch proposal.",
    evidence: [
      [5, "Barriers"],
      [6, "Audience"],
      [7, "Message"],
    ],
    nextTest: "Would parents buy a second box after the first taste test?",
    captions: [
      "Limited flavours left room for strawberry, but parents also questioned how much sugar cereal contained.",
      "The parent chose what to buy. The child helped decide whether the box would be finished.",
      "We paired convenience for parents with a flavour children could look forward to.",
    ],
  },
  "huda-ice-twist": {
    topic: "Team lead · Consumer research",
    observation:
      "Our competitor review showed a price gap between everyday lager and fruity cider. Young adults also worried about missing the best parts of a night out with friends.",
    decision:
      "The 250 ml can gave us a way to talk about the cost of trying a new flavour. For the campaign, we led with what friends wanted to remember. “Uống là để NHỚ chứ không phải để QUÊN.”",
    part: "I led the team, defined the 18–27 audience and developed the insight about staying present with friends.",
    evidence: [
      [4, "Price"],
      [6, "Audience"],
      [7, "Insight"],
    ],
    nextTest:
      "Which message would get more people to try it, price or the occasion?",
    captions: [
      "A case of Strongbow cost more than a case of the local lagers in our comparison.",
      "We focused on adults aged 18–27 in cities in central Vietnam.",
      "The brief centred on what friends would remember about the evening.",
    ],
  },
  "scentie-ecommerce": {
    topic: "Team project · E-commerce",
    observation:
      "How do you choose a scent through a screen? In our survey of 113 people, 77% said they planned to buy the patches within three months. We still had to help them pick one.",
    decision:
      "We gave each fragrance a familiar mood. A shopper could start with a study session or a date, then explore the scents. Focus was the top pick at 23.9%.",
    part: "I planned pricing and bundles with the team, mapped the store and coded its front end in HTML, CSS and JavaScript.",
    evidence: [
      [7, "Scents"],
      [9, "Survey"],
      [10, "Findings"],
    ],
    nextTest: "Do shoppers pick the same scent after they smell it?",
    captions: [
      "We grouped patches by five moods so shoppers could choose by occasion.",
      "Of 113 valid responses, 77.9% came from people aged 18–22.",
      "77% intended to buy within three months. Focus led the five scents at 23.9%.",
    ],
  },
  "babe-digital-creatory": {
    topic: "Team project · Campaign plan",
    observation:
      "A list of ingredients leaves a first-time buyer with a personal question. What would using this product feel like on my skin?",
    decision:
      "We proposed a 14-day routine diary so people could follow someone’s experience over time. Our target was 1,000 diary entries or more.",
    part: "I researched skincare habits, developed audience segments and helped Team ECOMMark shape the message and campaign idea.",
    evidence: [
      [10, "Insight"],
      [11, "Strategy"],
      [15, "Diary"],
    ],
    nextTest: "Would a daily diary help a first-time buyer decide what to try?",
    captions: [
      "The research pointed to a need for reassurance before starting a new routine.",
      "We wanted first-time buyers to hear how a routine fits into someone’s day.",
      "We proposed a 14-day diary with creators and community contributions.",
    ],
  },
};
export const thumb = (src) => src.replace("assets/", "thumbs/");
