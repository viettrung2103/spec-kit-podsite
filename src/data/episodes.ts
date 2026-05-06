export interface Episode {
  id: string;
  title: string;
  episodeNumber: number;
  date: string;
  summary: string;
  description: string;
  coverImage: string;
  audioUrl?: string;
  duration?: string;
  guests?: string[];
  tags?: string[];
}

export const episodes: Episode[] = [
  {
    id: "episode-01",
    title: "Launch Story: How the Show Began",
    episodeNumber: 1,
    date: "2026-05-05",
    summary: "A behind-the-scenes story of the podcast launch and the first episode vision.",
    description: "Meet the host, hear about the creative process, and learn why this podcast exists. We also share the first season goals and the types of conversations to expect.",
    coverImage: "https://via.placeholder.com/800x500?text=Episode+1",
    audioUrl: "#",
    duration: "28:14",
    guests: ["Host"],
    tags: ["launch", "story"]
  },
  {
    id: "episode-02",
    title: "Designing for Everyday Creativity",
    episodeNumber: 2,
    date: "2026-05-12",
    summary: "A conversation about building creative habits and launching side projects.",
    description: "We explore how creative routines shape a more meaningful workflow, including simple rituals that help ideas move from concept to completion.",
    coverImage: "https://via.placeholder.com/800x500?text=Episode+2",
    audioUrl: "#",
    duration: "32:07",
    guests: ["Host"],
    tags: ["creativity", "process"]
  },
  {
    id: "episode-03",
    title: "The Growth Mindset for Modern Creators",
    episodeNumber: 3,
    date: "2026-05-19",
    summary: "How to stay curious and adaptive in fast-moving creative fields.",
    description: "This episode focuses on practical mindset shifts that help creators move past perfectionism and into confident experimentation.",
    coverImage: "https://via.placeholder.com/800x500?text=Episode+3",
    audioUrl: "#",
    duration: "30:55",
    guests: ["Host"],
    tags: ["mindset", "growth"]
  },
  {
    id: "episode-04",
    title: "Building a Better Work-Life Rhythm",
    episodeNumber: 4,
    date: "2026-05-26",
    summary: "A practical look at routines, rest, and motivation in creative careers.",
    description: "We share tools for balancing work drive with rest, and how to design a schedule that supports focus without burning out.",
    coverImage: "https://via.placeholder.com/800x500?text=Episode+4",
    audioUrl: "#",
    duration: "27:22",
    guests: ["Host"],
    tags: ["balance", "routine"]
  },
  {
    id: "episode-05",
    title: "Visual Storytelling for Brand Builders",
    episodeNumber: 5,
    date: "2026-06-02",
    summary: "How visuals and narrative combine to create compelling brand stories.",
    description: "Learn the craft of telling a brand story through imagery, voice, and carefully chosen content touchpoints.",
    coverImage: "https://via.placeholder.com/800x500?text=Episode+5",
    audioUrl: "#",
    duration: "29:40",
    guests: ["Host"],
    tags: ["brand", "storytelling"]
  },
  {
    id: "episode-06",
    title: "Creating Digital Experiences That Feel Human",
    episodeNumber: 6,
    date: "2026-06-09",
    summary: "Designing websites and products that feel personal and memorable.",
    description: "We discuss the principles behind emotionally resonant digital experiences and why human-centered details matter.",
    coverImage: "https://via.placeholder.com/800x500?text=Episode+6",
    audioUrl: "#",
    duration: "31:08",
    guests: ["Host"],
    tags: ["experience", "design"]
  },
  {
    id: "episode-07",
    title: "Scripting Conversations for Better Interviews",
    episodeNumber: 7,
    date: "2026-06-16",
    summary: "A guide to preparing questions and topics that keep interviews flowing.",
    description: "The host shares interviewing techniques, conversation structure, and how to create space for authentic answers.",
    coverImage: "https://via.placeholder.com/800x500?text=Episode+7",
    audioUrl: "#",
    duration: "33:10",
    guests: ["Host"],
    tags: ["interview", "writing"]
  },
  {
    id: "episode-08",
    title: "Audience First: Designing for Real People",
    episodeNumber: 8,
    date: "2026-06-23",
    summary: "How empathy and research shape the product experience.",
    description: "We cover simple audience research methods and why understanding your people matters more than chasing trends.",
    coverImage: "https://via.placeholder.com/800x500?text=Episode+8",
    audioUrl: "#",
    duration: "28:52",
    guests: ["Host"],
    tags: ["audience", "research"]
  },
  {
    id: "episode-09",
    title: "Making Time for Deep Work in a Noisy World",
    episodeNumber: 9,
    date: "2026-06-30",
    summary: "Practical strategies for focus when interruptions are everywhere.",
    description: "This episode shares tools and habits for carving out uninterrupted creative time and protecting it from distraction.",
    coverImage: "https://via.placeholder.com/800x500?text=Episode+9",
    audioUrl: "#",
    duration: "26:45",
    guests: ["Host"],
    tags: ["focus", "productivity"]
  },
  {
    id: "episode-10",
    title: "The Power of Simple Content Systems",
    episodeNumber: 10,
    date: "2026-07-07",
    summary: "How to build content workflows that reduce friction and increase consistency.",
    description: "We outline tactical systems for planning, writing, and publishing content without burning out.",
    coverImage: "https://via.placeholder.com/800x500?text=Episode+10",
    audioUrl: "#",
    duration: "30:02",
    guests: ["Host"],
    tags: ["systems", "workflow"]
  },
  {
    id: "episode-11",
    title: "Brand Tone: Writing Voice That Connects",
    episodeNumber: 11,
    date: "2026-07-14",
    summary: "Tips for developing a consistent and memorable writing voice.",
    description: "We discuss how to define tone, keep messages coherent, and use language that resonates with an audience.",
    coverImage: "https://via.placeholder.com/800x500?text=Episode+11",
    audioUrl: "#",
    duration: "29:18",
    guests: ["Host"],
    tags: ["voice", "branding"]
  },
  {
    id: "episode-12",
    title: "Feedback Loops for Creative Projects",
    episodeNumber: 12,
    date: "2026-07-21",
    summary: "How to gather and apply feedback without losing momentum.",
    description: "The episode explains how to use feedback effectively, who to ask, and how to stay grounded while iterating.",
    coverImage: "https://via.placeholder.com/800x500?text=Episode+12",
    audioUrl: "#",
    duration: "31:36",
    guests: ["Host"],
    tags: ["feedback", "iteration"]
  },
  {
    id: "episode-13",
    title: "Creating Visual Identity with Purpose",
    episodeNumber: 13,
    date: "2026-07-28",
    summary: "The role of color, typography, and imagery in shaping a modern brand.",
    description: "We explore how to make design decisions that feel intentional and support the story behind your work.",
    coverImage: "https://via.placeholder.com/800x500?text=Episode+13",
    audioUrl: "#",
    duration: "28:04",
    guests: ["Host"],
    tags: ["visual", "identity"]
  },
  {
    id: "episode-14",
    title: "Making Collaboration Easier for Small Teams",
    episodeNumber: 14,
    date: "2026-08-04",
    summary: "Practical methods for workflows, handoffs, and shared ownership.",
    description: "We share collaborative patterns that help small teams move faster and keep communication clear.",
    coverImage: "https://via.placeholder.com/800x500?text=Episode+14",
    audioUrl: "#",
    duration: "32:00",
    guests: ["Host"],
    tags: ["team", "collaboration"]
  },
  {
    id: "episode-15",
    title: "Story Frameworks for Better Messaging",
    episodeNumber: 15,
    date: "2026-08-11",
    summary: "How narrative structure can make your message more persuasive.",
    description: "We break down storytelling frameworks and show how to apply them to project pitches, product copy, and creative work.",
    coverImage: "https://via.placeholder.com/800x500?text=Episode+15",
    audioUrl: "#",
    duration: "29:55",
    guests: ["Host"],
    tags: ["story", "messaging"]
  },
  {
    id: "episode-16",
    title: "Designing with Constraints for Faster Results",
    episodeNumber: 16,
    date: "2026-08-18",
    summary: "Why limits help creativity and how to use them effectively.",
    description: "We discuss the benefits of constraint-based thinking for faster, more focused creative output.",
    coverImage: "https://via.placeholder.com/800x500?text=Episode+16",
    audioUrl: "#",
    duration: "27:48",
    guests: ["Host"],
    tags: ["constraints", "productivity"]
  },
  {
    id: "episode-17",
    title: "Designing for Accessibility from Day One",
    episodeNumber: 17,
    date: "2026-08-25",
    summary: "Simple accessibility improvements that benefit every user.",
    description: "This episode highlights how accessibility work improves usability and trust for all audiences.",
    coverImage: "https://via.placeholder.com/800x500?text=Episode+17",
    audioUrl: "#",
    duration: "30:12",
    guests: ["Host"],
    tags: ["accessibility", "design"]
  },
  {
    id: "episode-18",
    title: "Narrative Design for Product Stories",
    episodeNumber: 18,
    date: "2026-09-01",
    summary: "How to turn product details into meaningful audience stories.",
    description: "We explore the difference between listing features and telling a story that audiences can connect with.",
    coverImage: "https://via.placeholder.com/800x500?text=Episode+18",
    audioUrl: "#",
    duration: "31:18",
    guests: ["Host"],
    tags: ["narrative", "product"]
  },
  {
    id: "episode-19",
    title: "Design Systems for Small Teams",
    episodeNumber: 19,
    date: "2026-09-08",
    summary: "How to use component systems without creating process overhead.",
    description: "We share practical design system patterns for teams that want consistency without bureaucracy.",
    coverImage: "https://via.placeholder.com/800x500?text=Episode+19",
    audioUrl: "#",
    duration: "29:28",
    guests: ["Host"],
    tags: ["systems", "team"]
  },
  {
    id: "episode-20",
    title: "Future-Proofing Your Creative Practice",
    episodeNumber: 20,
    date: "2026-09-15",
    summary: "Long-term habits for staying inspired, productive, and fulfilled.",
    description: "The finale episode wraps up the season with practical advice for keeping creative work grounded and sustainable.",
    coverImage: "https://via.placeholder.com/800x500?text=Episode+20",
    audioUrl: "#",
    duration: "34:12",
    guests: ["Host"],
    tags: ["future", "practice"]
  }
];

export const featuredEpisode = episodes[0];
