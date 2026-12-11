// Long guides /team-building/<slug> (slugs and translated URLs: lib/i18n/teamBuildingGuidePaths.js).
// `answer`: direct answer shown under the H1. `sections[].items[].challenge`: challenge key (links to its page).
// Stay factual: durations, limits and prices must match the challenge pages and the Pricing page.
const teamBuildingGuides = {
  remoteIdeas: {
    seoTitle: '15 remote team building ideas for distributed teams',
    description: 'Remote team building ideas you can run this week: icebreakers, online collaborative games, escape room, quiz, workshops and rituals for remote and hybrid teams.',
    keywords: ['remote team building ideas', 'virtual team building activities', 'online team building games', 'team building for remote teams'],
    title: 'Remote team building ideas: 15 activities for distributed teams',
    answer: 'The best remote team building ideas are short activities where everyone has to contribute: a 10-minute icebreaker at the start of a meeting, a 15 to 35-minute online collaborative game (puzzle, escape room, quiz), a team decision workshop or a regular ritual. Pick them based on your goal and the time available, then finish with a short debrief.',
    sections: [
      {
        title: 'Before you choose: three questions to ask',
        paragraphs: [
          'A successful remote activity depends on the goal first, not the game. A team that has just been formed does not need the same thing as a close-knit team that simply wants a breather after a busy period.',
          'Ask yourself three questions. What do you want to happen: getting to know each other, communicating better, deciding together or simply sharing a good moment? How much time do you have: 10 minutes at the start of a meeting, half an hour, or a longer slot? How many people are taking part: a team of 5, a department of 30, or several teams in parallel?',
          'The answers point to the format. For 10 minutes, go for an icebreaker with no tool. For 20 to 30 minutes, an online collaborative challenge works well. For a group of more than 6, plan several teams: most collaborative games play better with 4 people than with 12.',
        ],
      },
      {
        title: 'Quick ideas with no tool (5 to 15 minutes)',
        paragraphs: ['These activities work in any video conferencing tool. They suit the start of a team meeting or a weekly check-in.'],
        items: [
          { title: '1. Desk show and tell', text: 'Everyone shows an object visible from where they work and explains in one sentence why it is there. Simple, personal without being intrusive, and useful for a team that never meets in person.' },
          { title: '2. Two truths and a lie', text: 'One person shares three statements about themselves and the others guess which one is false. It works out loud; there is also an online version with votes and points (see “Bet on me!” below).' },
          { title: '3. Team weather report', text: 'Everyone describes how they feel today as a weather forecast (“sunny spells”, “foggy”) and one sentence. In two minutes, the manager gets a sense of the mood without a formal round-table.' },
          { title: '4. Word of the week', text: 'Each participant sums up their week in one word, then one or two people expand on it. Handy for opening a retrospective or a Friday check-in.' },
          { title: '5. Common ground challenge', text: 'In breakout groups of 3 or 4, participants have 5 minutes to find three unexpected things they have in common. Each group shares the most surprising one back in the main room.' },
        ],
      },
      {
        title: 'Online collaborative games (15 to 35 minutes)',
        paragraphs: [
          'To go beyond conversation, nothing beats a challenge where the team really has to coordinate. TeamBlender challenges are played in the browser with nothing to install, in teams of 2 to 6 players; the facilitator starts and runs them live. These are the ones that work particularly well remotely.',
        ],
        items: [
          { title: '6. CoPuzzle', challenge: 'copuzzle', text: 'A puzzle rebuilt together in real time. Each player has their own set of pieces and the whole team sees the board, so people have to announce their moves and avoid duplicates. Allow 15 to 20 minutes.' },
          { title: '7. Secret Room', challenge: 'escapeRoom', text: 'An online escape room: the team analyses riddles, shares hypotheses in the chat and submits a shared answer before the timer runs out. Ideal for a team that enjoys thinking things through together.' },
          { title: '8. The Quiz', challenge: 'theQuiz', text: 'A live quiz with a leaderboard after each question. The simplest format to start with, including for participants who rarely play online games.' },
          { title: '9. Mystery Phrase', challenge: 'phraseMystere', text: 'Each player sees only part of the words and some options are decoys, so the team must pool its information to rebuild the sentence. A great prompt for a conversation about sharing information.' },
          { title: '10. Signal Maze', challenge: 'labyrintheSignals', text: 'Three maze levels to clear together while avoiding bombs and traps, with a team score. It forces players to coordinate and to describe their moves clearly.' },
          { title: '11. Crossword Live', challenge: 'crossword', text: 'A shared grid completed live: the first person to find a word earns the point, and revealed letters help everyone. A good option for a relaxed break.' },
        ],
      },
      {
        title: 'Workshops to decide or innovate together (25 to 35 minutes)',
        paragraphs: ['Some teams prefer an activity that looks like their real work. These formats build cohesion while producing something useful for discussion.'],
        items: [
          { title: '12. Critical Mission', challenge: 'missionCritique', text: 'Each player builds a project timeline without seeing the others’; the team plan brings them together phase by phase. Players have to argue their case, respect dependencies and prioritise against the clock.' },
          { title: '13. Innovation Lab', challenge: 'labInnovation', text: 'The team picks a problem, proposes anonymous solutions, votes, then builds a deployment plan. Allow 25 to 35 minutes; it is the ideal format for a team that enjoys a good debate.' },
          { title: '14. Pixel Architect', challenge: 'pixelArchitect', text: 'The team analyses a model, splits up the roles and builds the requested structure before time runs out. It quickly shows who takes the lead and how the group organises itself.' },
        ],
      },
      {
        title: 'Getting to know each other when you never meet',
        paragraphs: ['For a newly formed team or remote onboarding, focus on formats that get people talking about themselves rather than about tasks.'],
        items: [
          { title: '15. Bet on me!', challenge: 'pariSurMoi', text: 'Two truths and a lie as an online game: each round, one player picks a statement about themselves and the others vote on whether it is true or a bluff. The player scores a point if they fool someone.' },
        ],
        after: ['Pair this kind of game with a coordination challenge such as CoPuzzle: the first gets people talking, the second gets them working together. In 45 minutes, a new team has shared a few stories and achieved a first collective win.'],
      },
      {
        title: 'Running the session: a typical agenda',
        ordered: true,
        items: [
          { title: 'Prepare (the day before)', text: 'Choose one or two challenges in the Session Builder, check their rules and set up the video call link. Send the invitation and mention that nothing needs to be installed.' },
          { title: 'Open (5 minutes)', text: 'Start the video call, share the session link and code, and wait until everyone has joined. Announce the goal and the duration.' },
          { title: 'Play (15 to 35 minutes per challenge)', text: 'Explain the rules out loud before starting the challenge. During the game, stay available for technical questions rather than commenting on every move.' },
          { title: 'Debrief (10 minutes)', text: 'Use the end-of-session summary and ask three questions: what worked well, what slowed us down, and what do we take away for our meetings? Write down one concrete practice to try.' },
        ],
      },
      {
        title: 'Mistakes that make remote team building fail',
        paragraphs: [
          'Running too many activities: two challenges and a real debrief beat five games with no discussion. Making cameras mandatory: offer it, but do not make it a condition. Picking a late Friday afternoon slot: attendance drops, and so does energy.',
          'Turning scores into an assessment: results are there to discuss how the team cooperated, not to rank people. Finally, holding a single event per year: remotely, connection is built mostly through regularity. A 20 to 30-minute moment every month often has more impact than one big annual event.',
        ],
      },
    ],
    faq: [
      { question: 'Which activity should we choose for a first remote team building?', answer: 'Start with something short and simple: a 5-minute icebreaker, then a quiz or a collaborative puzzle of about 20 minutes. Keep 10 minutes for the debrief. You can offer more demanding challenges once the team is comfortable with the format.' },
      { question: 'How long should online team building last?', answer: 'Between 30 and 60 minutes in total is enough in most cases. TeamBlender challenges last 15 to 35 minutes depending on the format, plus a few minutes to explain the rules and debrief.' },
      { question: 'How many participants for an online collaborative game?', answer: 'TeamBlender challenges are played in teams of 2 to 6 players, ideally 4. For a larger group, the facilitator splits participants into several teams that play at the same time.' },
      { question: 'Do we need a video call as well as the platform?', answer: 'Yes. Participants join challenges in their browser, but TeamBlender does not replace your video conferencing tool: keep it open for spoken discussion.' },
      { question: 'Can we try it before running a real session?', answer: 'Yes. The interactive demo requires no signup, and the Trial plan lets you run up to 5 free sessions over 30 days, with no credit card. Current terms are on the Pricing page.' },
    ],
  },
  meetingIcebreakers: {
    seoTitle: 'Meeting icebreakers: 12 quick ideas for in-person or video calls',
    description: 'Meeting icebreakers that take 2 to 15 minutes: questions, mini-games and collaborative activities to open a team meeting in person or on a video call.',
    keywords: ['meeting icebreakers', 'icebreakers for virtual meetings', 'quick icebreakers for work', 'team meeting icebreaker ideas'],
    title: 'Meeting icebreakers: 12 ideas to open your team meetings',
    answer: 'A good meeting icebreaker takes 2 to 10 minutes, gives every participant a chance to speak and leads into the meeting topic. For a short meeting, ask a quick question (mood weather report, word of the week). For a workshop or a longer team meeting, plan a mini-game such as two truths and a lie or a 15-minute online quiz.',
    sections: [
      {
        title: 'What is a meeting icebreaker for?',
        paragraphs: [
          'An icebreaker is not a game for the sake of it. At the start of a meeting it does three things: it gets everyone to speak once, which makes their later contributions easier; it moves the team from their current tasks to a shared topic; and, remotely, it checks that microphones and cameras work before the important part.',
          'A good icebreaker is therefore proportionate: two minutes for a 30-minute team meeting, ten minutes for a half-day workshop. If it runs longer, it becomes a team building activity in its own right, which is fine, but then deserves its own slot.',
        ],
      },
      {
        title: 'Express icebreakers (2 to 5 minutes)',
        paragraphs: ['Perfect for a weekly meeting or a project check-in. One question, a quick round, and on to the topic.'],
        items: [
          { title: '1. Mood weather report', text: 'Everyone describes how they feel today as a weather forecast and one sentence. The manager gets a sense of the group’s energy before starting.' },
          { title: '2. Word of the week', text: 'One word per person to sum up their week. Quick, even with 12 participants, and often revealing about workload.' },
          { title: '3. A recent win', text: 'Everyone shares a success, however small, since the last meeting. A good way to set a positive tone before discussing problems.' },
          { title: '4. Question of the day', text: 'A light question that changes every week: “the most useful app you use”, “the last book that stayed with you”. Keep a list so you do not have to improvise.' },
        ],
      },
      {
        title: 'Icebreakers to get to know each other (5 to 10 minutes)',
        paragraphs: ['Useful when the team welcomes new members or brings together people who rarely work together.'],
        items: [
          { title: '5. Two truths and a lie', text: 'One person shares three statements about themselves and the group guesses the false one. The game “Bet on me!” turns the idea into an online game with a timed vote and points.', challenge: 'pariSurMoi' },
          { title: '6. Common ground', text: 'In pairs or threes, find three unexpected things in common in three minutes. On a video call, use breakout rooms.' },
          { title: '7. The object on my desk', text: 'Everyone shows an object within reach and tells its story. Particularly effective on video calls, where everyone is at home.' },
          { title: '8. My role in one sentence', text: 'In a cross-team meeting, everyone explains in one sentence what they do and what they expect from the meeting. Less playful, but very useful for framing.' },
        ],
      },
      {
        title: 'Playful icebreakers for a longer team meeting (15 to 20 minutes)',
        paragraphs: [
          'For an offsite, a working session or a monthly meeting, a collaborative mini-game creates energy and a first shared success. With TeamBlender, participants join from their browser with a link or a code, on a computer or a smartphone; there is nothing to install.',
        ],
        items: [
          { title: '9. The Quiz', challenge: 'theQuiz', text: 'A live quiz with a leaderboard after each question. The easiest to launch at the start of a meeting.' },
          { title: '10. CoPuzzle', challenge: 'copuzzle', text: 'A real-time collaborative puzzle in 15 to 20 minutes. It forces coordination from the very first seconds: perfect before a team working session.' },
          { title: '11. Crossword Live', challenge: 'crossword', text: 'A shared grid filled in together; the first person to find a word earns the point. Relaxed, with no pressure.' },
          { title: '12. Mystery Phrase', challenge: 'phraseMystere', text: 'Each player sees only part of the words, so the team must share its information to rebuild the sentence. A good lead-in to a meeting about communication or organisation.' },
        ],
      },
      {
        title: 'Icebreakers on video calls: the adjustments that make the difference',
        paragraphs: [
          'Remotely, the main risk is silence: nobody dares to go first. Set the speaking order in advance (alphabetical order, for instance) rather than asking “who wants to start?”. Also let people answer in the chat if they cannot turn their microphone on.',
          'Keep instructions very short and write them in the chat as well as saying them. If you use an online game, share the link before the meeting or as soon as it opens, so you do not lose five minutes on connections.',
        ],
      },
      {
        title: 'How to choose the right icebreaker',
        paragraphs: [
          'Start from the length of the meeting: allow roughly 5 to 10% of the total time for the icebreaker. Then consider how well the team knows each other. A close team will enjoy a challenge or a quiz; a group meeting for the first time needs simple, non-intrusive questions.',
          'Finally, connect it to the meeting topic. Before a retrospective, “a recent win” sets the scene. Before a prioritisation workshop, a challenge such as Critical Mission, where the team orders tasks together, puts everyone in the right frame of mind.',
        ],
      },
      {
        title: 'Which icebreaker for which type of meeting?',
        items: [
          { title: 'Retrospective or project review', text: '“A recent win” or “word of the sprint”: everyone recalls the period before discussing it in detail.' },
          { title: 'Project kick-off', text: '“My role in one sentence” and what everyone expects from the project. Roles are clear before the first slide.' },
          { title: 'All-hands or department meeting', text: 'With many participants, skip the round-table: a one-question poll in the chat, or a live quiz where everyone answers at the same time.' },
          { title: 'Welcoming a new colleague', text: '“Two truths and a lie”, starting with the manager to set the tone, then the new joiner if they wish.' },
          { title: 'Problem-solving workshop', text: 'A short collaborative challenge where the team has to share information, such as Mystery Phrase, puts the group in “let’s figure this out together” mode.' },
        ],
      },
      {
        title: 'Pitfalls to avoid',
        paragraphs: [
          'Avoid questions that are too personal (family, health, opinions): nobody should feel obliged to open up. Also avoid games that put one person on the spot in front of the group. Do not let the icebreaker overrun: if people enjoy it, offer to continue in a dedicated slot rather than cutting into the agenda.',
          'Finally, vary it. The same icebreaker every week ends up as a formality. Alternate express questions, getting-to-know-you games and, once a month, a slightly longer collaborative challenge.',
        ],
      },
    ],
    faq: [
      { question: 'How long should a meeting icebreaker last?', answer: 'Usually between 2 and 10 minutes, roughly 5 to 10% of the meeting. Beyond 15 minutes, it is more of a team building activity that deserves its own slot.' },
      { question: 'Which icebreaker works for a video meeting?', answer: 'Choose an activity with a speaking order set in advance, such as the mood weather report or the object on my desk. For something more playful, an online quiz or collaborative puzzle can be joined from the browser during the call.' },
      { question: 'Which icebreaker when participants do not know each other?', answer: 'Go for simple, non-intrusive questions (my role in one sentence, common ground) or a game such as two truths and a lie. Avoid personal questions and let people pass if they want to.' },
      { question: 'Should icebreakers be mandatory?', answer: 'Invite everyone, but always allow people to pass. An icebreaker is meant to make it easier to speak, not to put anyone under pressure. Choose questions that anyone can answer without revealing something personal, and keep the tone light so that taking part feels natural rather than forced.' },
      { question: 'Can a TeamBlender challenge be used as an icebreaker?', answer: 'Yes, for a fairly long meeting or workshop: challenges last 15 to 35 minutes depending on the format. For a short meeting, an express question of 2 to 5 minutes is a better fit.' },
    ],
  },
  free: {
    seoTitle: 'Free team building: ideas and tools to run it with no budget',
    description: 'How to run free team building at work: no-budget activities on-site or remote, free online tools, a 30-day trial and tips for a successful session.',
    keywords: ['free team building', 'free team building activities', 'team building with no budget', 'free online team building games'],
    title: 'Free team building: how to run a team activity with no budget',
    answer: 'Yes, you can run team building for free. On-site or remote, activities such as an icebreaker, a home-made quiz, a playful retrospective or a shared lunch cost nothing. For ready-to-use online collaborative games, the TeamBlender Trial plan is free for 30 days, with no credit card, for up to 20 participants and 5 sessions.',
    sections: [
      {
        title: 'What free team building can (and cannot) do',
        paragraphs: [
          'Team building does not need a big budget to be useful. What builds cohesion is succeeding at something together, getting to know colleagues better and taking the time to talk about it. None of that costs anything.',
          'On the other hand, free team building takes preparation time and someone to facilitate. Allow one to two hours to prepare a home-made activity, compared with a few minutes with a ready-to-use tool. That time, more than money, is often what managers lack.',
          'Also keep in mind what team building does not do: it does not resolve an entrenched conflict, an excessive workload or an organisational problem. It creates good conditions to talk about them. If the team is going through a difficult period, an honest debrief after the activity matters more than the activity itself.',
        ],
      },
      {
        title: 'Free on-site team building ideas',
        items: [
          { title: 'Shared lunch', text: 'Everyone brings a dish. No agenda, but mix teams around the tables. Simple, and often the start of conversations that never happen at the office.' },
          { title: 'Home-made quiz', text: 'Prepare 20 questions about the company, the team and general knowledge. Form mixed teams. Allow an hour to write the questions.' },
          { title: 'Team walk', text: 'A 45-minute walk around the office, in pairs that change every 15 minutes, with a question to discuss at each switch.' },
          { title: 'Playful retrospective', text: 'Look back at a recent project with a visual format: everyone places their highlights and difficulties on a timeline. Free, and useful for the work.' },
          { title: 'Skills swap', text: 'Each volunteer runs 15 minutes on a topic they know well, work-related or not. A good way to discover colleagues in a different light.' },
        ],
      },
      {
        title: 'Free remote team building ideas',
        items: [
          { title: 'Video call icebreakers', text: 'The mood weather report, the object on my desk or two truths and a lie work in any video conferencing tool.' },
          { title: 'Virtual coffee', text: 'A 20-minute slot with no agenda, using breakout rooms of 3 or 4 people drawn at random.' },
          { title: 'Home scavenger hunt', text: 'The facilitator calls out an object (“something blue”, “a holiday souvenir”) and the first person to show it on camera scores a point.' },
          { title: 'Video call quiz', text: 'With a shared spreadsheet or a free form tool, a home-made quiz also works remotely. You just need to plan marking and scoring.' },
        ],
      },
      {
        title: 'Using a team building tool for free',
        paragraphs: [
          'Home-made activities have a limit: you have to prepare everything, explain the rules, keep score and facilitate all at once. An online team building platform handles the rules, the timer, the scores and the recap, so the facilitator can focus on the group.',
          'With TeamBlender, the Trial plan is free for 30 days. It includes all challenges, up to 20 participants and 5 sessions in total, a summary at the end of each session and one manager or HR account. No credit card is required. After the trial, the Essential plan costs €39 per month (€348 per year when billed annually); the Pricing page is the reference for current terms.',
          'Even before creating an account, the interactive demo lets you walk through a complete session with no signup: prepare a team, discover challenges and view a results recap.',
        ],
      },
      {
        title: 'A ready-made one-hour free programme',
        ordered: true,
        items: [
          { title: 'Welcome and icebreaker (10 minutes)', text: 'A round of “mood weather report”, then explain the goal: working better together, not naming a winner.' },
          { title: 'First challenge (20 minutes)', text: 'A coordination challenge such as CoPuzzle or Mystery Phrase, played in teams of 4. Everyone joins from their browser with the session code.' },
          { title: 'Second challenge (20 minutes)', text: 'A more strategic challenge such as Critical Mission or Secret Room, reshuffling the teams to mix profiles.' },
          { title: 'Debrief (10 minutes)', text: 'Based on the end-of-session summary: what worked, what got in the way, one habit to adopt in upcoming meetings.' },
        ],
        after: ['This programme fits in a single Trial session. By repeating it once a month with different challenges, you use the 5 included sessions to establish a ritual and gauge the team’s interest before deciding on a budget.'],
      },
      {
        title: 'Home-made activity or free tool: how to choose',
        paragraphs: [
          'Choose a home-made activity if your team is small, if you enjoy preparing and facilitating, and if the main goal is to have a good time. A shared lunch or a home-made quiz need nothing more.',
          'Prefer a tool if you want to repeat the experience regularly, if the team works remotely or in a hybrid setup, or if you want challenges that genuinely require coordination: a collaborative puzzle or an online escape room are hard to reproduce with a spreadsheet. The tool also handles the timer, scores and summary, which leaves the facilitator free to observe the group.',
          'Either way, keep the same structure: a goal announced at the start, one or two activities, and a 10-minute debrief. The debrief is what turns a pleasant moment into learning for the team.',
        ],
      },
      {
        title: 'How to convince leadership when budget time comes',
        paragraphs: [
          'A free trial is also an argument. After a few sessions, you have concrete facts: how many people took part, how involved they were and what the team took away from the debrief. That is more convincing than asking for a budget in principle.',
          'Also compare the cost with a one-off event. An in-person team building day mobilises the whole team and a significant budget once a year. Short, regular moments keep the connection alive the rest of the year and complement that highlight without replacing it.',
        ],
      },
    ],
    faq: [
      { question: 'Is there free online team building?', answer: 'Yes. Icebreakers and home-made quizzes can be played for free on a video call. For ready-to-use collaborative games, the TeamBlender Trial plan is free for 30 days: all challenges, up to 20 participants and 5 sessions, with no credit card.' },
      { question: 'What happens at the end of the free trial?', answer: 'No payment is triggered automatically, since no credit card is requested. To continue, you choose a paid plan; current prices and terms are on the Pricing page.' },
      { question: 'How many participants for free team building?', answer: 'Without a tool, as many as the facilitator can manage, ideally in sub-groups of 4 to 6. With the TeamBlender Trial plan, a session brings together up to 20 participants, split into teams of 2 to 6 players.' },
      { question: 'Do we need to install anything for the free trial?', answer: 'No. The facilitator creates an account, prepares the session in their browser, then shares a link or a code. Participants join from their browser, on a computer or a smartphone.' },
      { question: 'What is the cheapest way to run team building for a remote team?', answer: 'Use the video call tool you already have for icebreakers and a home-made quiz, and plan short, regular moments rather than one costly event. For collaborative games such as an online escape room or a shared puzzle, start with the free 30-day trial and decide on a budget once you have seen how the team responds.' },
      { question: 'Is free team building less effective?', answer: 'Not necessarily. Effectiveness depends mostly on the goal, the facilitation and the debrief. A tool saves preparation and facilitation time, but a well-run home-made activity can work very well.' },
    ],
  },
  offsite: {
    seoTitle: 'Company offsite: how to include team building activities',
    description: 'Plan a company offsite with team building activities: goals, sample agenda, collaborative challenges, hybrid teams and follow-up after the event.',
    keywords: ['company offsite team building', 'offsite activities', 'plan a team offsite', 'corporate retreat activities'],
    title: 'Company offsite: how to include team building activities in your agenda',
    answer: 'To make a company offsite work, start with a clear goal (aligning on a strategy, integrating new joiners, rebooting collaboration), then alternate working sessions with 20 to 45-minute team building activities. Place a collaborative activity at the opening, another after lunch, and keep the connection going after the offsite with short, regular moments.',
    sections: [
      {
        title: 'Start with the goal of the offsite',
        paragraphs: [
          'An offsite is expensive in time: a whole team leaves its day-to-day work for one or more days. To make that time count, set one main goal, and only one. Do you want to share a strategy and bring the team on board? Integrate several new hires? Bring together two teams that will now work together? Rebuild momentum after a difficult period?',
          'The team building activities follow from that goal. For integration, favour games that help people get to know each other. For bringing teams together, challenges that require sharing information. For a strategic offsite, workshops where people decide and prioritise together.',
          'Write this goal in one sentence and share it with participants before the offsite. It acts as a compass for deciding the agenda: any activity that does not contribute to it can be shortened or dropped. It also helps you check, a few weeks later, whether the offsite had the intended effect.',
        ],
      },
      {
        title: 'Which team building activities for an offsite?',
        paragraphs: ['Collaborative formats in small teams work better at an offsite than big competitions: everyone takes part, and the results feed the discussion. Here are suitable challenges for each moment of the day.'],
        items: [
          { title: 'Bet on me!', challenge: 'pariSurMoi', text: 'For the opening: a truth-or-bluff game where each player picks a statement about themselves and the others vote. Ideal when participants are meeting for the first time.' },
          { title: 'CoPuzzle', challenge: 'copuzzle', text: 'To build energy: a 15 to 20-minute collaborative puzzle that requires coordination straight away.' },
          { title: 'Secret Room', challenge: 'escapeRoom', text: 'After lunch: an online escape room that brings attention back during the afternoon dip.' },
          { title: 'Critical Mission', challenge: 'missionCritique', text: 'Before a planning workshop: the team rebuilds a project timeline while respecting dependencies. A good warm-up before working on your real projects.' },
          { title: 'Innovation Lab', challenge: 'labInnovation', text: 'For an innovation-focused offsite: choosing a problem, anonymous solutions, a vote and a deployment plan, in 25 to 35 minutes.' },
        ],
      },
      {
        title: 'A sample one-day agenda',
        ordered: true,
        items: [
          { title: '9:00 – welcome and icebreaker (30 minutes)', text: 'Coffee, then a getting-to-know-you game in mixed teams. Announce the goal of the day and the agenda.' },
          { title: '9:30 – first working session (2 hours)', text: 'Presentation of the strategy or main topic, followed by discussion in sub-groups.' },
          { title: '11:30 – collaborative challenge (30 minutes)', text: 'A coordination challenge in teams of 4 to 6, followed by a 10-minute debrief on how the teams organised themselves.' },
          { title: '14:00 – post-lunch challenge (30 minutes)', text: 'An escape room or a quiz to re-energise the group after lunch.' },
          { title: '14:30 – working workshop (2 hours)', text: 'Work on concrete actions, reusing what the morning challenges revealed.' },
          { title: '16:30 – wrap-up (30 minutes)', text: 'Commitments from each team, next steps and the date of the next team get-together.' },
        ],
      },
      {
        title: 'Hybrid offsite: including remote colleagues',
        paragraphs: [
          'Part of the team often cannot travel. Browser-based challenges have an advantage here: on-site and remote participants join the same session with the same code. Form mixed teams or, if the sound quality does not allow it, fully on-site and fully remote teams playing in parallel.',
          'Set up a video call for spoken discussion, test the room microphone from a remote computer and repeat instructions out loud. Remote participants must be able to contribute to decisions, not just watch.',
        ],
      },
      {
        title: 'Logistics to plan for the activities',
        paragraphs: [
          'Each participant needs a computer or smartphone with a browser and an internet connection. Check the venue’s Wi-Fi before the offsite and bring a few spare devices. A shared screen in the room helps the facilitator present the rules and the agenda.',
          'Think about accessibility too: check that the room allows everyone to see the shared screen and hear the instructions, and offer a quieter role in each team to anyone who prefers to contribute without being in the spotlight. Collaborative challenges leave room for different ways of taking part: some people coordinate, others analyse or check the details.',
          'The facilitator prepares the challenges in advance in the Session Builder, then starts each challenge at the planned time. At the end of the session, they get a summary for the debrief. Also plan the teams: 4 players per team is a good balance, between 2 and 6 depending on the challenge.',
        ],
      },
      {
        title: 'Debriefing the activities during the offsite',
        paragraphs: [
          'An activity without a debrief is just a nice moment; with a debrief, it becomes material for the day’s work. Plan 10 minutes after each challenge, first in teams and then all together.',
          'Three questions are enough: how did the team organise itself, what slowed it down, and what does that say about how we work day to day? The end-of-session summary helps keep the discussion factual, without turning scores into a ranking of people.',
          'Write the findings on a board everyone can see. During the afternoon workshop, come back to them: “this morning, the team that appointed a coordinator finished faster; how do we organise ourselves for this project?”. That link between the game and real work is what gives the activities meaning.',
        ],
      },
      {
        title: 'After the offsite: making the effect last',
        paragraphs: [
          'The energy of an offsite fades quickly if nothing follows. An offsite creates a strong memory once or twice a year; short, regular team moments keep the connection alive the rest of the year. TeamBlender is designed for that complementary role: it does not replace the offsite, it extends what the offsite started.',
          'Before leaving, set a monthly 30-minute get-together: one challenge, one debrief and a check on the commitments made at the offsite. Remote colleagues, who could not always attend, have their place in it too.',
        ],
      },
    ],
    faq: [
      { question: 'How many team building activities should an offsite include?', answer: 'Over one day, two or three activities of 20 to 45 minutes are enough: one at the opening, one before or after lunch, possibly one before the wrap-up. The rest of the time is for working on the goal of the offsite.' },
      { question: 'Can online games be used at an in-person offsite?', answer: 'Yes. Participants join TeamBlender challenges from their browser, on a computer or smartphone, with a link or a code. Teams can play in the same room or mix on-site and remote participants.' },
      { question: 'How many participants can play at the same time?', answer: 'Challenges are played in teams of 2 to 6 players, and several teams can play in parallel in the same session. The total number of participants depends on your plan: current limits are on the Pricing page.' },
      { question: 'How far in advance should the activities be prepared?', answer: 'Choose the activities when you set the agenda, usually a few weeks before the offsite, so they match its goal. Preparing the challenges in the Session Builder takes only a few minutes; do it a few days before, and test the venue Wi-Fi and the sound for remote participants at the same time.' },
      { question: 'Does TeamBlender replace an offsite?', answer: 'No, it complements it. The offsite creates a highlight; regular 20 to 30-minute team moments then keep the connection and the follow-up on commitments going throughout the year.' },
      { question: 'How do you run an offsite with part of the team remote?', answer: 'Choose activities that can be played in the browser, set up a good-quality video call for spoken discussion, test the room sound from a remote computer and form teams where remote participants can genuinely contribute.' },
    ],
  },
  shortSession: {
    seoTitle: 'Short team building: a team moment in under an hour',
    description: 'Run short team building: one 15 to 35 minute challenge, clear rules and a quick debrief, repeated every month without blocking the agenda.',
    keywords: ['short team building', 'team building under an hour', 'quick team activity', 'regular team moments'],
    title: 'Short team building: run a team moment in under an hour',
    answer: 'Short team building fits in 30 to 60 minutes: a few minutes to explain the rules, a single 15 to 35 minute challenge, then a 5 to 10 minute debrief. Prepare the session in advance, keep a single goal and repeat the format every month rather than waiting for one big annual event.',
    sections: [
      {
        title: 'Why a short format works',
        paragraphs: [
          'An offsite or team day takes weeks to organise and only comes round once or twice a year. A short moment fits a busy agenda: it takes the place of a meeting, ties nobody up for half a day and is easy to repeat.',
          'Regularity is what keeps a team connected, especially when it is hybrid or remote. A 20 minute challenge every month gives colleagues a chance to work together differently, without waiting for the next big event.',
        ],
      },
      {
        title: 'Fit into the slot',
        paragraphs: ['Book the whole slot and keep a single goal: do not add other agenda items.'],
        items: [
          { title: 'Rules (3 to 5 minutes)', text: 'Share the session link and code, wait for everyone to join, then explain the rules aloud.' },
          { title: 'Challenge (15 to 35 minutes)', text: 'The length depends on the format. An hour is enough for most challenges; a longer one such as the Innovation Lab (25 to 35 minutes) needs the whole slot.' },
          { title: 'Debrief (5 to 10 minutes)', text: 'Two or three questions and one concrete action to take back into daily work.' },
        ],
      },
      {
        title: 'Which challenges suit a short moment?',
        paragraphs: ['TeamBlender challenges run in the browser with nothing to install, in teams of 2 to 6 players. Check each challenge’s page before choosing.'],
        items: [
          { title: 'The Quiz', challenge: 'theQuiz', text: 'The simplest way to start: live questions and a leaderboard after each one.' },
          { title: 'CoPuzzle', challenge: 'copuzzle', text: 'A puzzle rebuilt together, each player with their own set of pieces: players announce their moves and coordinate.' },
          { title: 'Mystery Phrase', challenge: 'phraseMystere', text: 'Each player sees only some of the words: the team pools its information to rebuild the sentence.' },
          { title: 'Bet on me!', challenge: 'pariSurMoi', text: 'Each player offers a statement about themselves and the others vote true or bluff: ideal for a team that is still getting to know each other.' },
        ],
      },
      {
        title: 'A typical run',
        ordered: true,
        items: [
          { title: 'Choose one challenge that fits the slot', text: 'Check each challenge’s length and rules in the catalogue, then pick the one that fits your slot with time to explain and debrief.' },
          { title: 'Prepare ahead of time', text: 'Create the session in the Session Builder before the day and test access with the link and code. On the day, you only need to invite participants, explain the rules and start the challenge.' },
          { title: 'Debrief in a few minutes', text: 'Use the end-of-session summary: what helped the group cooperate, and what would we try differently? Note one concrete action.' },
          { title: 'Set the next date', text: 'One challenge a month or a quarter, varying challenges from the catalogue so each session brings something new.' },
        ],
      },
    ],
    faq: [
      { question: 'Does short team building replace a team day?', answer: 'No, it complements it. A team day creates a strong memory a few times a year; a short moment keeps the connection alive in between.' },
      { question: 'How much time should we plan in total?', answer: 'Count the rules, the challenge and a debrief: 30 to 60 minutes depending on the challenge, which lasts 15 to 35 minutes.' },
      { question: 'Do participants need any preparation?', answer: 'No. Everyone joins from their browser with the link and code. The facilitator explains the rules at the start of the session.' },
    ],
  },
};

export default teamBuildingGuides;
