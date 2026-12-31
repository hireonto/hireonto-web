export type RichSegment = string | { text: string; href: string }
export type RichParagraph = RichSegment[]

export type BlogPost = {
  slug: string
  title: string
  metaTitle: string
  description: string
  keywords: string[]
  category: string
  datePublished: string
  dateLabel: string
  readingTime: string
  intro: RichParagraph[]
  sections: { heading: string; paragraphs: RichParagraph[]; bullets?: string[] }[]
  faqs: { q: string; a: string }[]
  related: { href: string; label: string; desc: string }[]
}

const l = (text: string, href: string): RichSegment => ({ text, href })

export const blogPosts: BlogPost[] = [
  {
    slug: 'how-to-reduce-time-to-hire-with-ai-screening',
    title: 'How to Reduce Time-to-Hire with AI Screening',
    metaTitle: 'How to Reduce Time-to-Hire with AI Screening',
    description:
      'Where time-to-hire actually leaks — resume queues, scheduling and slow first rounds — and how AI screening plus 24/7 voice interviews compress each stage without removing human decisions.',
    keywords: ['reduce time-to-hire', 'time to hire AI screening', 'faster hiring process', 'AI screening time to hire'],
    category: 'Hiring operations',
    datePublished: '2026-12-31',
    dateLabel: '31 December 2026',
    readingTime: '5 min read',
    intro: [
      [
        'Time-to-hire rarely leaks at the offer stage. It leaks in the quiet days before anyone talks to the candidate: applications sitting unread, shortlists waiting for a recruiter with a free hour, first rounds waiting for two calendars to agree. By the time a strong candidate hears from you, a faster team may already be interviewing them.',
      ],
      [
        'AI screening attacks exactly those quiet days. This guide maps where the time goes, what automation can honestly compress, and what must stay human so speed does not become sloppiness.',
      ],
    ],
    sections: [
      {
        heading: 'Where the days actually go',
        paragraphs: [
          [
            'Break a typical funnel into stages and the pattern is consistent. Resume review waits on recruiter capacity, so a spike in applications becomes a queue. Scheduling a first round adds calendar ping-pong across time zones. The first round itself repeats the same questions, and its notes are hard to compare, so hiring managers ask for another round of screening before deciding.',
          ],
          [
            'None of those stages needs a human to be slow — they need a human to be careful. The opportunity is to move the repetitive parts to software and reserve recruiter judgment for the decisions that matter, which is the model behind ',
            l('automated candidate screening', '/automated-candidate-screening'),
            '.',
          ],
        ],
        bullets: [
          'Unread applications queueing behind recruiter capacity',
          'Calendar ping-pong to schedule a 15-minute first round',
          'Repeated first-round questions with incomparable notes',
          'Hiring managers re-screening because evidence is thin',
        ],
      },
      {
        heading: 'Compress stage one: same-day screening',
        paragraphs: [
          [
            'When every application is screened the day it arrives, the queue disappears. ',
            l('Onric, the AI hiring agent', '/ai-resume-screening-software'),
            ', parses each resume, scores fit against the role with written reasoning, shortlists the strongest matches and flags duplicates — so recruiters start from a ranked, explained list instead of a pile.',
          ],
          [
            'Explainability is what makes the speed usable. A score a recruiter can interrogate gets trusted; a black-box rank gets re-checked by hand, and the time saving evaporates. If you want to see the difference between keyword matching and fit reasoning, try the free ',
            l('resume score checker', '/tools/resume-score-checker'),
            ' on one of your own job descriptions.',
          ],
        ],
      },
      {
        heading: 'Compress stage two: interviews without calendars',
        paragraphs: [
          [
            'The first round is where scheduling costs the most days. A self-paced ',
            l('AI voice interview', '/product/ai-interviews'),
            ' removes the calendar entirely: shortlisted candidates complete a structured round when it suits them — evenings, weekends, another time zone — and recruiters review comparable reports the next morning. Tovia asks the same core questions of everyone, follows up adaptively, and always discloses that she is an AI.',
          ],
          [
            'For high-volume roles this is the single biggest lever, which is why ',
            l('AI phone screening for high-volume hiring', '/blog/ai-phone-screening-high-volume-hiring'),
            ' has its own guide. The principle is identical at any volume: the first round should wait on the candidate, not on your calendar.',
          ],
        ],
      },
      {
        heading: 'Keep the speed honest',
        paragraphs: [
          [
            'Faster is only better if quality and fairness hold. Three guardrails matter: candidates know they are speaking with AI, questions stay anchored to the job, and every score carries reasoning a human can override — the approach set out in our ',
            l('AI hiring compliance guide', '/ai-hiring-compliance'),
            '. Integrity signals from ',
            l('proctoring', '/blog/how-ai-interview-proctoring-works'),
            ' are context for reviewers, never automatic rejections.',
          ],
          [
            'Measure the change stage by stage — application to shortlist, shortlist to first round, first round to hiring-manager review — rather than trusting a single time-to-hire number. If you want to test the compression on a real role, ',
            l('try HireOnto free for 3 days', '/try-free'),
            ' or read the ',
            l('AI interview software guide', '/ai-interview-software'),
            ' before comparing vendors.',
          ],
        ],
      },
    ],
    faqs: [
      {
        q: 'How does AI screening reduce time-to-hire?',
        a: 'It compresses the two slowest early stages: every application is screened and shortlisted the day it arrives instead of queueing for recruiter time, and the first interview round runs self-paced 24/7 instead of waiting on calendars.',
      },
      {
        q: 'Does faster screening mean lower quality?',
        a: 'Not if scores are explainable. Written reasoning behind each fit score and interview evaluation lets recruiters challenge the AI, override it, and keep final hiring decisions human.',
      },
      {
        q: 'Which roles benefit most?',
        a: 'Roles with application volume — high-volume, campus, staffing and RPO hiring — feel it first, but any team losing candidates to slow first rounds gains from same-day screening and calendar-free interviews.',
      },
      {
        q: 'What does it cost in HireOnto?',
        a: 'Growth is $499/month with resume screening, 500 AI interview minutes and standard proctoring included. Scale is $1,499/month. A 3-day free trial needs no credit card.',
      },
    ],
    related: [
      { href: '/try-free', label: 'Try free for 3 days', desc: 'Run screening and voice interviews on your own role.' },
      { href: '/compare/lever-alternative', label: 'Lever alternative', desc: 'ATS plus CRM vs screening-first, compared.' },
      { href: '/ai-interview-software', label: 'AI interview software guide', desc: 'The full cluster in one place.' },
    ],
  },
  {
    slug: 'ai-phone-screening-high-volume-hiring',
    title: 'AI Phone Screening for High-Volume Hiring: A Practical Guide',
    metaTitle: 'AI Phone Screening for High-Volume Hiring',
    description:
      'How AI phone screening works for high-volume hiring: structured voice first rounds, candidate disclosure, explainable scoring and where human recruiters stay in charge.',
    keywords: ['AI phone screening', 'AI phone screening for high-volume hiring', 'automated phone screen', 'voice AI screening'],
    category: 'High-volume hiring',
    datePublished: '2026-12-29',
    dateLabel: '29 December 2026',
    readingTime: '5 min read',
    intro: [
      [
        'High-volume hiring breaks at the phone screen. Hundreds of applicants, a handful of recruiters, and a first round that is mostly the same questions asked one calendar slot at a time. Candidates wait days for a fifteen-minute call; recruiters spend their week repeating it. AI phone screening exists to remove that queue — not to remove recruiters.',
      ],
      [
        'Done well, an AI phone screen gives every shortlisted candidate the same structured first round, at a time that suits them, and hands recruiters comparable evidence instead of call notes. Done badly, it is a robot interrogation with a score nobody can explain. This guide separates the two.',
      ],
    ],
    sections: [
      {
        heading: 'What AI phone screening actually is',
        paragraphs: [
          [
            'AI phone screening is a structured first-round interview conducted by voice. The candidate answers core questions derived from the job description, follow-ups adapt to what they actually say, and the evaluation scores the conversation against a rubric — role fit, communication, problem-solving — with written reasoning and a transcript behind it.',
          ],
          [
            'In HireOnto, the screen starts earlier: ',
            l('Onric screens resumes first', '/ai-resume-screening-software'),
            ', so phone-screen time goes to candidates who already match the role. ',
            l('Tovia, the AI voice interviewer', '/product/ai-interviews'),
            ', then runs the round 24/7 in a self-paced window. Candidates always know they are speaking with an AI, and if a microphone is unavailable the same interview continues in chat with the same evaluation.',
          ],
        ],
      },
      {
        heading: 'Why high-volume teams feel it first',
        paragraphs: [
          [
            'Volume turns small delays into lost candidates. When applications spike — a new site, a seasonal ramp, a staffing requisition — the first team to interview qualified people usually wins them. A self-paced voice screen removes scheduling from the critical path: shortlisted candidates complete the round the same day, and recruiters review ranked reports instead of booking calls.',
          ],
          [
            'Consistency matters as much as speed. The same core questions and rubric for every candidate means comparisons are fair and defensible, which is the core idea behind ',
            l('structured AI interviews', '/blog/ai-interview-questions-structured-ai-interviews'),
            '. For ',
            l('staffing agencies and RPO teams', '/solutions/rpo'),
            ', that evidence package is also what gets submitted to the client.',
          ],
        ],
        bullets: [
          'Same core questions and rubric for every candidate',
          'Adaptive follow-ups that probe vague or inflated claims',
          'Self-paced completion instead of calendar ping-pong',
          'Explainable scores with transcript evidence',
          'Human override at every stage',
        ],
      },
      {
        heading: 'Guardrails that keep it fair',
        paragraphs: [
          [
            'Three rules are non-negotiable. Disclosure: candidates are told they speak with AI — an interviewer pretending to be human destroys trust. Job relevance: questions stay anchored to the role, never drifting into personal territory that proxies for protected characteristics. Explainability: every score carries reasoning a recruiter can challenge, as set out in our ',
            l('AI hiring compliance guide', '/ai-hiring-compliance'),
            '.',
          ],
          [
            'Integrity signals need the same restraint. ',
            l('Proctoring events', '/blog/how-ai-interview-proctoring-works'),
            ' are context for a human reviewer, not automatic proof of cheating and never an automatic rejection.',
          ],
        ],
      },
      {
        heading: 'What it costs, and how to evaluate it',
        paragraphs: [
          [
            'Pricing models differ — per interview, per minute, per seat or quote-only — so compare at your real volume and interview length using the ',
            l('AI interview software pricing guide', '/ai-interview-software-pricing'),
            '. HireOnto publishes Growth at $499/month with 500 AI interview minutes and Scale at $1,499/month with 3,000 minutes, screening included. Before buying anything, ask vendors where questions come from, whether you can see the rubric, and how a recruiter overrides the outcome. The ',
            l('AI interview software hub', '/ai-interview-software'),
            ' collects the full checklist, or ',
            l('book a demo', '/demo'),
            ' and judge a screen on one of your own roles.',
          ],
        ],
      },
    ],
    faqs: [
      {
        q: 'What is AI phone screening?',
        a: 'A structured first-round voice interview run by AI: core questions from the job description, adaptive follow-ups, and an explainable evaluation report for human recruiters.',
      },
      {
        q: 'Do candidates know they are speaking with AI?',
        a: 'Yes. In HireOnto, candidates are told they are speaking with an AI interviewer, complete the round in a self-paced window, and can continue in chat with the same evaluation if voice is unavailable.',
      },
      {
        q: 'Does AI phone screening replace recruiters?',
        a: 'No. It removes scheduling and repetition from the first round. Recruiters review evidence, override outcomes and make final hiring decisions.',
      },
      {
        q: 'What does AI phone screening cost in HireOnto?',
        a: 'Growth is $499/month with 500 AI interview minutes and resume screening included. Scale is $1,499/month with 3,000 minutes and unlimited jobs. Enterprise is custom.',
      },
    ],
    related: [
      { href: '/ai-interview-software', label: 'AI interview software guide', desc: 'The full cluster in one place.' },
      { href: '/solutions/high-volume-hiring', label: 'High-volume hiring', desc: 'Same-day first rounds at scale.' },
      { href: '/tools/resume-score-checker', label: 'Free resume score checker', desc: 'Keyword fit in your browser, no upload.' },
    ],
  },
  {
    slug: 'ai-interview-questions-structured-ai-interviews',
    title: 'AI Interview Questions: How Structured AI Interviews Work',
    metaTitle: 'AI Interview Questions: How Structured AI Interviews Work',
    description:
      'What good AI interview questions look like, how structured AI interviews combine core questions with adaptive follow-ups, and how rubric scoring keeps human decisions in charge.',
    keywords: ['AI interview questions', 'structured AI interviews', 'how AI interviews work', 'AI interview question examples'],
    category: 'Structured interviewing',
    datePublished: '2026-12-28',
    dateLabel: '28 December 2026',
    readingTime: '5 min read',
    intro: [
      [
        'Search for “AI interview questions” and you will find two very different things: lists of questions candidates might be asked, and a harder question for hiring teams — what should an AI interviewer actually ask, and how should the answers be judged? The second question matters more. A list of clever questions produces very little hiring signal if every candidate gets a different conversation and nobody can explain why one person advanced and another did not.',
      ],
      [
        'A structured AI interview solves that by fixing the parts that should be comparable — the core questions, the competencies they map to and the scoring rubric — while letting follow-up questions adapt to what each candidate actually says. This article explains how that structure works, what good AI interview questions look like in practice, and where human judgement must stay in charge.',
      ],
    ],
    sections: [
      {
        heading: 'What “structured” means in an AI interview',
        paragraphs: [
          [
            'Structure is not a script read word for word. In a structured interview, every candidate for a role faces the same core questions, tied to the same job requirements, and is scored against the same rubric. What varies is the follow-up: when an answer is vague, the interviewer probes for specifics; when a candidate claims deep experience, the interviewer asks them to walk through a real example. Fixed core, adaptive follow-up: comparable answers, without a robotic conversation.',
          ],
          [
            'In HireOnto, ',
            l('Tovia, the AI voice interviewer', '/product/ai-interviews'),
            ', builds the round from the job description and your round settings, then asks adaptive follow-ups based on each answer rather than reading a fixed list. Candidates interview 24/7 in a self-paced window, always knowing they are speaking with an AI, and if a microphone is unavailable the same interview continues in chat with the same evaluation.',
          ],
        ],
      },
      {
        heading: 'The anatomy of a good AI interview question',
        paragraphs: [
          [
            'Good interview questions share three traits. They are anchored to a requirement in the job description, so the answer tells you something about the actual role. They invite evidence rather than opinion — “walk me through a time you…” beats “are you good at…?”. And they have a follow-up path: a strong first answer should trigger a harder probe, and a weak one should trigger a clarifying question before it is scored.',
          ],
          [
            'That is also why generic question banks disappoint. “Tell me about yourself” and “what is your greatest weakness?” produce rehearsed answers that are hard to score and harder to defend. Questions derived from the role — the systems the person will use, the decisions they will own, the failures they will have to handle — produce answers that separate candidates who have done the work from candidates who can describe it.',
          ],
        ],
        bullets: [
          'Role-fit: “Which parts of this job description match work you have already owned, and which would be new for you?”',
          'Depth: “Walk me through the hardest problem you solved in your last role — what did you try first, and what changed your approach?”',
          'Communication: “Explain a technical or complex decision you made to someone outside your team. How did you check they understood?”',
          'Problem-solving: “If you joined and inherited a process that was clearly broken, what would you inspect before changing anything?”',
          'Follow-up probe: “You mentioned improving that result — what was your specific contribution, and how was the improvement measured?”',
        ],
      },
      {
        heading: 'From questions to a score a human can defend',
        paragraphs: [
          [
            'Questions only create signal when the scoring is as structured as the asking. Each core question should map to a rubric dimension — for example role fit, communication, technical depth and problem-solving — with the evaluation explaining, in writing, what the candidate said that supports the score. A transcript sits behind the report, so a recruiter who doubts a score can read the exact exchange instead of trusting a number.',
          ],
          [
            'The interview also works better when it is not the first filter. With ',
            l('automated candidate screening', '/automated-candidate-screening'),
            ', Onric screens resumes first — parsing each one, scoring candidate–role fit with written reasoning and shortlisting above a threshold you set — so interview time goes to candidates who already match the role. Tovia then interviews the shortlist, and recruiters review comparable reports. At every stage the AI recommends and humans decide: recruiters can override the shortlist or the interview outcome, and final hiring decisions stay with your team. That division of labour is set out in our guide to ',
            l('AI hiring compliance', '/ai-hiring-compliance'),
            '.',
          ],
        ],
      },
      {
        heading: 'What structured AI interviews should never do',
        paragraphs: [
          [
            'Three failure modes are worth naming. First, questions that drift into territory unrelated to the job — personal circumstances, or anything that proxies for a protected characteristic — create legal and ethical risk with no hiring benefit. Second, an interviewer that pretends to be human destroys candidate trust the moment it is discovered; disclosure is not optional. Third, a score with no reasoning is a black box: if nobody can explain why a candidate ranked where they did, the process cannot be audited, calibrated or defended to the candidate.',
          ],
          [
            'Integrity needs the same restraint. Proctoring signals such as tab switches or a missing face are context for a human reviewer, not automatic proof of cheating. A structured process treats them that way — recorded on a timeline next to the answers, weighed by a person — rather than letting an event counter quietly reject someone.',
          ],
        ],
      },
      {
        heading: 'Evaluating structure before you buy',
        paragraphs: [
          [
            'When you evaluate AI interview software, ask vendors to show you the structure, not just the avatar: where do the questions come from, can you see and edit the rubric, does the report explain each score, and can a recruiter override the outcome? Then check what the structure costs at your volume. HireOnto publishes ',
            l('Growth at $499/month and Scale at $1,499/month', '/ai-interview-software-pricing'),
            ', with Enterprise custom, and our ',
            l('HireVue alternative comparison', '/compare/hirevue-alternative'),
            ' sets that published pricing against quote-only enterprise models. If you want to see the question flow and report for one of your own roles, ',
            l('book a demo', '/demo'),
            ' and judge the structure on evidence rather than a feature list.',
          ],
        ],
      },
    ],
    faqs: [
      {
        q: 'What questions does an AI interviewer ask?',
        a: 'In HireOnto, Tovia builds core questions from the job description and your round settings — covering areas such as role fit, communication, technical depth and problem-solving — then asks adaptive follow-up questions based on what each candidate actually says.',
      },
      {
        q: 'What makes an AI interview structured?',
        a: 'Every candidate for a role gets the same core questions mapped to the same rubric, so answers are comparable. Follow-up questions adapt to each answer, and the evaluation explains each score in writing with a transcript behind it.',
      },
      {
        q: 'Do candidates know they are speaking with AI?',
        a: 'Yes. Candidates are told they are speaking with an AI interviewer, complete the round in a self-paced window, and can continue in chat with the same evaluation if a microphone is unavailable.',
      },
      {
        q: 'Does the AI decide who gets hired?',
        a: 'No. Onric screens, Tovia interviews and both produce evidence and recommendations. Human recruiters retain final hiring decisions and can override the AI at every stage.',
      },
    ],
    related: [
      { href: '/product/ai-interviews', label: 'AI voice interviews', desc: 'How Tovia runs structured first rounds.' },
      { href: '/ai-hiring-compliance', label: 'AI hiring compliance', desc: 'Disclosure, explainable scores and human final decisions.' },
      { href: '/try-free', label: 'Try free for 3 days', desc: 'See the question flow and report for your role.' },
    ],
  },
  {
    slug: 'ai-resume-screening-for-staffing-agencies',
    title: 'AI Resume Screening for Staffing Agencies: Send Clients Evidence, Not Piles',
    metaTitle: 'AI Resume Screening for Staffing Agencies',
    description:
      'How staffing agencies can use AI resume screening, fit scoring and voice interviews to send clients pre-interviewed candidates with explainable reports.',
    keywords: ['AI resume screening for staffing agencies', 'staffing agency screening software', 'AI interviews for staffing agencies'],
    category: 'Staffing agencies',
    datePublished: '2026-12-26',
    dateLabel: 'December 2026',
    readingTime: '5 min read',
    intro: [
      [
        'A staffing agency does not get paid for forwarding resumes. It gets paid when a client trusts a shortlist enough to interview, hire and come back with the next requisition. That trust is hard to build when every submission is a PDF, a recruiter’s summary and a hope that the client reads both the same way.',
      ],
      [
        'AI resume screening changes the unit of work. Instead of a recruiter opening every application in sequence, software parses each resume, scores candidate–role fit against the job description, explains the score and shortlists everyone above a threshold the agency controls. The recruiter’s job shifts from reading everything to judging the strongest matches — and defending them to the client with evidence.',
      ],
    ],
    sections: [
      {
        heading: 'The agency screening problem is really a consistency problem',
        paragraphs: [
          [
            'Agency recruiters work across many clients, roles and hiring managers at once. Two recruiters can read the same resume and reach different conclusions; the same recruiter can judge differently on a busy Friday than on a quiet Tuesday. Clients notice. When a shortlist feels random, the client starts re-screening submissions themselves, response times grow, and the agency’s margin quietly becomes unpaid quality control.',
          ],
          [
            'A structured screen does not remove judgement — it makes judgement comparable. Every candidate for a role is parsed into the same profile shape, scored against the same job description and ranked with written reasoning. If a client asks why one candidate made the shortlist and another did not, the answer is in the report rather than in someone’s memory of a phone call.',
          ],
        ],
      },
      {
        heading: 'How AI resume screening works, step by step',
        paragraphs: [
          [
            'With HireOnto, the flow starts when resumes arrive for a role. ',
            l('Onric, the AI hiring agent', '/agents'),
            ', parses each resume into a structured profile, scores fit against the job description, flags duplicate candidates so the same person is not screened twice, and auto-shortlists everyone above the threshold you set for that job. Recruiters can override the threshold in either direction — shortlist someone the model ranked lower, or remove someone it ranked highly — because local knowledge about a client often beats a generic score.',
          ],
          [
            'The important design choice is explainability. A score without reasoning is just a new black box for the client to distrust. ',
            l('HireOnto’s resume screening', '/product/resume-screening'),
            ' pairs the fit score with written reasoning, so a recruiter can see which requirements matched, which are missing and where to probe in conversation. That reasoning also makes calibration conversations with clients concrete: instead of “send me stronger candidates,” you can discuss which scored criteria the client actually values.',
          ],
        ],
        bullets: [
          'Parse every resume into a structured, comparable profile',
          'Score candidate–role fit against the specific job description',
          'Explain each score in writing a recruiter can challenge',
          'Auto-shortlist above a per-job threshold, with manual override',
          'Detect duplicates before they waste a client submission slot',
        ],
      },
      {
        heading: 'Screening alone is not the submission — add the interview',
        paragraphs: [
          [
            'A ranked resume list still leaves the client’s real question unanswered: can this person communicate, explain their experience and solve problems at the level the role needs? That is why screening works best when the shortlist flows straight into a structured first interview. ',
            l('Tovia, HireOnto’s AI voice interviewer', '/product/ai-interviews'),
            ', runs that round 24/7 in a self-paced window, asks follow-up questions based on what the candidate actually said, and produces an ',
            l('explainable evaluation report', '/product/evaluation'),
            ' covering areas such as role fit, communication, technical depth and problem-solving.',
          ],
          [
            'For an agency, the submission becomes a package: ranked fit score with reasoning, interview report with strengths and concerns, and integrity context from ',
            l('proctoring', '/product/proctoring'),
            ' where it is enabled. Guest review links let a hiring manager assess that evidence without needing an account. The client still makes the hiring decision — but they make it from evidence the agency assembled, which is exactly the value an agency is supposed to add.',
          ],
        ],
      },
      {
        heading: 'What to configure before the first requisition',
        paragraphs: [
          [
            'AI screening rewards agencies that invest an hour in setup per role family. Write job descriptions that separate genuine must-haves from nice-to-haves, because the score can only reflect the criteria it is given. Set the auto-shortlist threshold deliberately: too low and recruiters drown in mediocre matches; too high and strong but unconventional candidates disappear before a human sees them. Review the first shortlists manually and adjust — calibration is a normal part of the first weeks, not a sign the tool failed.',
          ],
          [
            'Also decide, in advance, what the client sees. Some clients want the full report; others want a one-page summary with the option to dig deeper. Agreeing the submission format before candidates arrive prevents the common failure where good evidence exists but never reaches the decision-maker in a usable form. Our ',
            l('staffing agencies solution page', '/solutions/staffing-agencies'),
            ' outlines how this workflow is structured end to end.',
          ],
        ],
      },
      {
        heading: 'Guardrails: what AI screening should never do',
        paragraphs: [
          [
            'Three guardrails matter. First, the AI should recommend, not decide: recruiters retain override control and final submission decisions, and overrides should be recorded. Second, candidates should know when they are interacting with AI — an interviewer that pretends to be human destroys trust the moment it is discovered. Third, scores should be auditable: if you cannot explain why a candidate ranked where they did, you cannot defend the shortlist to a client or correct the model when it is wrong.',
          ],
          [
            'Pricing should be equally legible. HireOnto publishes ',
            l('Growth at $499/month and Scale at $1,499/month', '/pricing'),
            ', so an agency can model screening cost per requisition before a sales call; the ',
            l('AI interview software pricing guide', '/ai-interview-software-pricing'),
            ' explains how that compares with per-interview and quote-only models. The goal is not to remove recruiters from screening. It is to give every recruiter a consistent first pass, every client an evidence-backed shortlist, and every candidate a fair, structured chance to be seen.',
          ],
        ],
      },
    ],
    faqs: [
      {
        q: 'How does AI resume screening help staffing agencies?',
        a: 'It parses every resume, scores candidate–role fit with written reasoning, flags duplicates and shortlists above a threshold the agency sets. Recruiters spend time judging the strongest matches and defending them to clients with evidence instead of reading every application.',
      },
      {
        q: 'Can recruiters override the AI shortlist?',
        a: 'Yes. Recruiters can shortlist or remove any candidate manually. The AI recommends; the agency decides who is submitted to the client.',
      },
      {
        q: 'Can clients review candidate evidence without an account?',
        a: 'Yes. Guest review links let hiring managers see the evaluation evidence and submit their assessment without a HireOnto account.',
      },
      {
        q: 'What does HireOnto cost for a staffing agency?',
        a: 'Growth is $499/month for 2 active jobs and 500 AI interview minutes, including resume parse, shortlist and standard proctoring. Scale is $1,499/month for unlimited jobs and 3,000 minutes. Enterprise is custom.',
      },
    ],
    related: [
      { href: '/solutions/staffing-agencies', label: 'AI screening for staffing agencies', desc: 'The end-to-end agency workflow in HireOnto.' },
      { href: '/product/resume-screening', label: 'AI resume screening', desc: 'Fit scores, reasoning, thresholds and duplicates.' },
      { href: '/pricing', label: 'HireOnto pricing', desc: 'Published plans from $499/month.' },
    ],
  },
  {
    slug: 'ai-voice-interviews-for-high-volume-hiring',
    title: 'AI Voice Interviews for High-Volume Hiring: Structure at Application Scale',
    metaTitle: 'AI Voice Interviews for High-Volume Hiring',
    description:
      'How AI voice interviews keep first-round screening structured and consistent when application volume spikes, without removing human hiring decisions.',
    keywords: ['AI voice interviews for high-volume hiring', 'high-volume hiring software', 'AI voice interview software'],
    category: 'High-volume hiring',
    datePublished: '2026-12-26',
    dateLabel: 'December 2026',
    readingTime: '5 min read',
    intro: [
      [
        'High-volume hiring breaks in a predictable place: the first screen. A role attracts more applications than recruiters can call, so the process quietly becomes first-come-first-served, keyword bingo, or a queue that ages until good candidates accept other offers. The problem is rarely a lack of applicants. It is a lack of structured evaluation capacity at the exact moment applications arrive.',
      ],
      [
        'AI voice interviews address that bottleneck directly. Every shortlisted candidate gets the same structured first round, at any hour, with follow-up questions based on their answers — and recruiters review comparable reports instead of racing to schedule calls. Done well, volume stops being a reason to lower the bar or slow the process.',
      ],
    ],
    sections: [
      {
        heading: 'Why phone screens do not scale',
        paragraphs: [
          [
            'A human phone screen has three hidden costs. Scheduling: candidates and recruiters trade messages across time zones and shifts. Consistency: each recruiter asks slightly different questions and weighs answers differently. Documentation: notes vary in quality, so hiring managers cannot compare candidates who were screened by different people. At low volume these costs are manageable. At high volume they compound into delays, inconsistent decisions and a candidate experience that feels arbitrary.',
          ],
          [
            'One-way recorded video solves scheduling but introduces its own problem: candidates perform for a camera without any follow-up, so vague answers stay vague. A conversational voice interview keeps the scheduling advantage while restoring the follow-up — the part of a screen where real signal usually appears.',
          ],
        ],
      },
      {
        heading: 'How an AI voice interview round works',
        paragraphs: [
          [
            'In HireOnto, ',
            l('Onric screens resumes first', '/product/resume-screening'),
            ', scoring fit and shortlisting above your threshold, so interview capacity goes to candidates who already match the role. Shortlisted candidates receive a private invite and complete the interview in a self-paced window you set. ',
            l('Tovia, the AI voice interviewer', '/product/ai-interviews'),
            ', builds questions from the job description and your round settings, listens to each answer, and asks adaptive follow-ups rather than reading a fixed script. If a microphone is unavailable, the same interview continues in chat with the same evaluation.',
          ],
          [
            'When the interview ends, recruiters get a transcript and an ',
            l('explainable evaluation report', '/product/evaluation'),
            ': rubric scores, written reasoning, strengths and concerns. Candidates can be compared on the same criteria even if they interviewed at 2 p.m. and 2 a.m. ',
            l('Scheduling for human rounds', '/product/scheduling'),
            ' then happens only for candidates who clear the structured screen, which is where recruiter and hiring-manager time creates the most value.',
          ],
        ],
        bullets: [
          'Screen resumes first, so interviews go to plausible matches',
          'Invite candidates into a self-paced window — no calendar ping-pong',
          'Ask every candidate the same core questions, with adaptive follow-ups',
          'Score against a rubric and explain the reasoning in writing',
          'Reserve human rounds for candidates who clear the structured screen',
        ],
      },
      {
        heading: 'Consistency is the real product',
        paragraphs: [
          [
            'The strongest argument for AI voice interviews at volume is not speed, although removing scheduling delays helps. It is consistency. Every candidate faces the same core questions, the same rubric and the same standard of evidence. That makes shortlists easier to defend internally, calibration conversations with hiring managers more concrete, and process audits possible: you can inspect what was asked, what was answered and why a candidate scored as they did.',
          ],
          [
            'Consistency also protects candidates. A structured round gives a quiet, qualified applicant the same chance to demonstrate depth as a confident self-promoter, because follow-ups probe the substance of answers. Recruiters keep override control and final decisions — the AI standardises the evidence, humans judge it. That division of labour is the model described on our ',
            l('high-volume hiring page', '/solutions/high-volume-hiring'),
            '.',
          ],
        ],
      },
      {
        heading: 'Integrity and trust at volume',
        paragraphs: [
          [
            'Volume creates temptation: candidates may look up answers, get help off-camera or leave the interview tab. ',
            l('Proctoring and integrity monitoring', '/product/proctoring'),
            ' capture signals such as face presence, tab and focus changes and microphone events on a timeline next to the evaluation. Used properly, these signals are context for a human reviewer — not an automatic rejection machine. A dropped connection and a deliberate attempt to cheat can look similar in raw events; judgement is how you tell them apart.',
          ],
          [
            'Trust also runs the other way. Candidates should know they are speaking with an AI, understand how long the round takes, and receive warnings before any integrity strike is applied. A process that feels like a trap produces guarded answers and abandoned interviews, which quietly taxes the very funnel it was meant to widen. Our guide to ',
            l('how AI interview proctoring works', '/blog/how-ai-interview-proctoring-works'),
            ' covers the signal-by-signal detail.',
          ],
        ],
      },
      {
        heading: 'Costing volume honestly',
        paragraphs: [
          [
            'High-volume pricing only makes sense against your real interview length and shortlist rate. HireOnto meters AI interview minutes: ',
            l('Growth includes 500 minutes at $499/month and Scale includes 3,000 minutes at $1,499/month', '/pricing'),
            '. As simple arithmetic, 3,000 minutes is roughly 300 illustrative ten-minute interviews — and because resume screening happens first, those minutes are spent on shortlisted candidates rather than every applicant.',
          ],
          [
            'Compare that with per-interview allowances and quote-only enterprise platforms using the ',
            l('AI interview software pricing guide', '/ai-interview-software-pricing'),
            ', and with conversational screening platforms in our ',
            l('Paradox comparison', '/compare/paradox-alternative'),
            '. The right choice depends on where your bottleneck sits: applicant conversion, scheduling, or structured evaluation. If it is evaluation at scale, a voice interview round that every candidate can actually complete is the missing capacity.',
          ],
        ],
      },
    ],
    faqs: [
      {
        q: 'What is an AI voice interview?',
        a: 'A structured first-round interview conducted by an AI interviewer over voice. It asks core questions from the job description, follows up adaptively on each answer, and produces a transcript and rubric-based evaluation report for human reviewers.',
      },
      {
        q: 'How do AI voice interviews help high-volume hiring?',
        a: 'They remove scheduling bottlenecks by letting shortlisted candidates interview 24/7 in a self-paced window, and they make evaluation consistent: same questions, same rubric, comparable reports, regardless of when each candidate interviewed.',
      },
      {
        q: 'Does the AI decide who gets hired?',
        a: 'No. The AI screens, interviews and produces evidence and recommendations. Human recruiters retain final hiring decisions and can override the AI.',
      },
      {
        q: 'What if a candidate cannot use voice?',
        a: 'In HireOnto, if the microphone is unavailable or turned off, the interview continues in chat with the same questions and evaluation.',
      },
    ],
    related: [
      { href: '/solutions/high-volume-hiring', label: 'High-volume hiring', desc: 'Screening and voice interviews when applications spike.' },
      { href: '/product/ai-interviews', label: 'AI voice interviews', desc: 'How Tovia runs structured first rounds.' },
      { href: '/ai-interview-software-pricing', label: 'Pricing guide', desc: 'Per interview, per minute and quote-only models compared.' },
    ],
  },
  {
    slug: 'how-ai-interview-proctoring-works',
    title: 'How AI Interview Proctoring Works: Integrity Signals, Not Automatic Rejection',
    metaTitle: 'How AI Interview Proctoring Works',
    description:
      'What AI interview proctoring actually monitors — face presence, tab switches, mic events and strike policies — and why humans should review the timeline.',
    keywords: ['how AI interview proctoring works', 'AI interview proctoring', 'interview integrity monitoring'],
    category: 'Interview integrity',
    datePublished: '2026-12-26',
    dateLabel: 'December 2026',
    readingTime: '5 min read',
    intro: [
      [
        'Remote AI interviews create an obvious question: how do you know the person answering is the candidate, answering unaided? Proctoring is the set of integrity signals collected during a session to help answer that question. It is often sold as cheating detection, but that framing misleads. Good proctoring does not prove intent; it records events, in context, so a human reviewer can judge what actually happened.',
      ],
      [
        'This article explains the signals HireOnto captures, how strike policies work, and why the most important design decision is what happens after an event is flagged — not how many events the system can collect.',
      ],
    ],
    sections: [
      {
        heading: 'The signals: what gets monitored during a session',
        paragraphs: [
          [
            'HireOnto’s ',
            l('proctoring and integrity monitoring', '/product/proctoring'),
            ' watch a small set of high-signal events. Face detection checks the candidate camera throughout the session and logs missing or extra faces. Tab and focus events capture when the candidate leaves the interview tab or window, with a timestamp. Microphone monitoring records muted microphones and audio issues, which matter both for integrity and for understanding a poor transcript. Before the interview starts, pre-flight checks verify camera, microphone, connection and fullscreen, so technical problems surface before they can be mistaken for misconduct.',
          ],
          [
            'Each event lands on an integrity timeline next to the ',
            l('evaluation report', '/product/evaluation'),
            '. That placement is deliberate. A tab switch during a coding question means something different from a tab switch while reading the instructions, and a reviewer who can see the question, the answer and the event together can tell the difference. Isolated flags without context invite exactly the false accusations proctoring is supposed to prevent.',
          ],
        ],
        bullets: [
          'Face presence: missing or extra faces logged during the session',
          'Tab and focus changes: leaving the interview window, timestamped',
          'Microphone events: mutes and audio issues recorded for context',
          'Pre-flight checks: camera, mic, connection and fullscreen verified first',
          'Integrity timeline: every event beside the questions and evaluation',
        ],
      },
      {
        heading: 'Strike policies: warnings before consequences',
        paragraphs: [
          [
            'Collecting events is only half the system. The other half is deciding what an event costs the candidate. HireOnto lets each team configure a strike policy: how many strikes end an interview. Candidates see a secure-session indicator and receive warnings before a strike is applied, so the rules are visible rather than sprung on them afterwards. A candidate whose child walks into frame, whose connection drops, or who clicks away by accident gets a warning and a chance to correct course.',
          ],
          [
            'This transparency is not softness; it is accuracy. A process that silently accumulates secret flags will eventually punish an honest candidate for an ambiguous event, and the team will never know. A process that warns in the moment separates accidents, which stop after a warning, from deliberate behaviour, which usually does not. The pattern after the warning is often more informative than the first event itself.',
          ],
        ],
      },
      {
        heading: 'Why proctoring should not auto-reject',
        paragraphs: [
          [
            'Unless a team configures a strike policy that ends the interview, HireOnto surfaces integrity events to reviewers as context for a human decision. That default matters. Integrity signals are probabilistic: an extra face might be a helper, or a family member in a shared home. A muted microphone might hide a whispered answer, or a candidate coughing. A long pause might be a search engine, or a person thinking carefully about a hard question.',
          ],
          [
            'Automatic rejection treats those ambiguities as certainties and hides the decision from scrutiny. Human review does the opposite: the reviewer sees the timeline, weighs it against the quality and consistency of the answers, and records a decision that can be explained. Recruiters retain final hiring decisions across HireOnto, and proctoring is designed to support that judgement rather than replace it — the same principle behind ',
            l('explainable fit scoring in resume screening', '/product/resume-screening'),
            '.',
          ],
        ],
      },
      {
        heading: 'Proctoring in coding rounds',
        paragraphs: [
          [
            'Integrity matters most where answers are easiest to outsource: technical assessments. On HireOnto’s Scale plan, ',
            l('AI coding rounds', '/solutions/tech-hiring'),
            ' run with sandboxed execution and submission history, and the integrity timeline sits alongside the code and the voice interview. A reviewer can see not only whether the solution works, but how it was produced — the sequence of submissions, the events during the session, and whether the candidate could explain their own approach when Tovia asked follow-up questions.',
          ],
          [
            'That combination — code, conversation and timeline — is harder to fake than any single signal. A copied solution still has to survive a follow-up conversation about why it works. Proctoring raises the cost of dishonesty; structured follow-up questions are what actually expose it. Teams evaluating ',
            l('AI voice interviews for high-volume hiring', '/blog/ai-voice-interviews-for-high-volume-hiring'),
            ' should look for both, not either alone.',
          ],
        ],
      },
      {
        heading: 'Setting a policy your team can defend',
        paragraphs: [
          [
            'Start by deciding what each signal means in your process before candidates arrive. Which events are warnings, which are strikes, and how many strikes end a session? Who reviews flagged timelines, and what outcomes are available — proceed, re-interview, or reject with a recorded reason? Tell candidates the rules up front, in plain language, including that they are speaking with an AI interviewer. A defensible policy is one you could read aloud to a rejected candidate without embarrassment.',
          ],
          [
            'Finally, price integrity as part of the platform rather than an afterthought. HireOnto includes standard proctoring in ',
            l('Growth at $499/month', '/pricing'),
            ', with AI coding and the integrity timeline on Scale at $1,499/month; the ',
            l('pricing guide', '/ai-interview-software-pricing'),
            ' shows how bundled integrity compares with add-on models elsewhere. The goal is not a surveillance product. It is an interview result your team can trust, produced by a process candidates can understand.',
          ],
        ],
      },
    ],
    faqs: [
      {
        q: 'What does AI interview proctoring monitor?',
        a: 'HireOnto captures face presence, tab and focus changes, and microphone events during the session, after pre-flight checks of camera, microphone, connection and fullscreen. Events appear on an integrity timeline next to the evaluation.',
      },
      {
        q: 'Does proctoring automatically reject candidates?',
        a: 'Only if you configure a strike policy that ends the interview. Otherwise events are shown to reviewers as context for a human decision, because signals like a muted mic or an extra face can have innocent explanations.',
      },
      {
        q: 'What do candidates see during a proctored interview?',
        a: 'Candidates see a secure-session indicator and receive warnings before a strike is applied, so the rules are transparent rather than applied silently afterwards.',
      },
      {
        q: 'Which HireOnto plans include proctoring?',
        a: 'Standard proctoring is included in Growth at $499/month. AI coding rounds and the integrity timeline are included in Scale at $1,499/month.',
      },
    ],
    related: [
      { href: '/product/proctoring', label: 'Proctoring & integrity', desc: 'Signals, strike policies and the integrity timeline.' },
      { href: '/solutions/tech-hiring', label: 'Technical hiring', desc: 'Voice interviews plus proctored coding rounds.' },
      { href: '/pricing', label: 'HireOnto pricing', desc: 'Standard proctoring included from $499/month.' },
    ],
  },
]

export const getBlogPost = (slug: string) => blogPosts.find((p) => p.slug === slug)
