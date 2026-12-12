import { BlogPost, BlogCategory } from '../types/blog';

export const blogCategories: ('All' | BlogCategory)[] = [
  'All',
  'Engineering & Strategy',
  'Systems & Architecture',
  'Developer Experience',
];

export const blogPosts: BlogPost[] = [
  {
    id: 'mncs-scale-startups-speed',
    slug: 'mncs-scale-startups-speed',
    number: '01',
    title: 'In a Changing World, MNCs Have Scale. Startups Have Speed. But Who Will Win the Future?',
    subtitle: 'A conversation about AI, adaptability, opportunity & the changing mindset of engineers',
    excerpt: 'We often hear that MNCs are the safer career choice than startups. But as AI lowers the barrier to building, the real question is how both will adapt—and how engineers must evolve from job seekers to builders.',
    category: 'Engineering & Strategy',
    publishedAt: 'Nov 24, 2026',
    readTime: '4 min read',
    tags: ['AI', 'Startups', 'Enterprise', 'Engineering Culture', 'Career Mindset'],
    coverImage: 'https://raw.githubusercontent.com/tech-akash010/portfolio-assets/main/3359af07-8ba7-4092-b56f-90e4c921265d.png',
    featured: true,
    sections: [
      {
        type: 'paragraph',
        text: 'We often hear that MNCs are the safer career choice than startups.',
      },
      {
        type: 'paragraph',
        text: "And to a large extent, that's true. MNCs offer stability, structured growth, established processes, strong resources, and a recognized brand.",
      },
      {
        type: 'quote',
        text: 'Startups will remain startups. MNCs will remain MNCs. The more interesting question is: How will both adapt to a rapidly changing world?',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Scale Versus Velocity in the Era of AI',
      },
      {
        type: 'paragraph',
        text: 'The advantage of a large organization is scale. It has capital, infrastructure, talent, distribution, and the ability to execute ideas at a massive level.',
      },
      {
        type: 'paragraph',
        text: 'The advantage of a startup is speed.',
      },
      {
        type: 'paragraph',
        text: 'A smaller team can experiment, make decisions faster, change direction, and pursue emerging opportunities without carrying the same layers of processes and legacy investments.',
      },
      {
        type: 'paragraph',
        text: "And we're already seeing this distinction in AI. Many startups are building AI-powered products and tools, while large companies are investing heavily in AI infrastructure, computing, platforms, and ecosystems.",
      },
      {
        type: 'callout',
        text: "In many cases, they aren't even competing for the same thing. They are becoming integral parts of the same symbiotic technological ecosystem.",
      },
      {
        type: 'heading',
        level: 2,
        text: 'The Lowering Barrier to Building',
      },
      {
        type: 'paragraph',
        text: 'There is another change that matters—especially for engineers.',
      },
      {
        type: 'paragraph',
        text: 'A few years ago, turning an idea into a product could require significant time, money, infrastructure, and technical expertise. For many students, the opportunity cost was simply too high. You had to think about survival first:',
      },
      {
        type: 'quote',
        text: 'Get a degree → Get a job → Build financial stability → Then think about entrepreneurship.',
      },
      {
        type: 'paragraph',
        text: 'Today, that barrier is gradually becoming smaller. AI tools, cloud infrastructure, open-source technologies, no-code/low-code platforms, and global distribution have made it much easier for a small team—or even an individual—to experiment with an idea and build something.',
      },
      {
        type: 'paragraph',
        text: "That doesn't mean everyone should quit their job and start a company. Entrepreneurship doesn't necessarily mean building a flashy, venture-funded startup.",
      },
      {
        type: 'paragraph',
        text: 'It can simply mean developing the mindset to identify problems, build solutions, experiment, take ownership, and create value.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'From Job Seekers to Problem Solvers and Builders',
      },
      {
        type: 'paragraph',
        text: 'And perhaps that’s the bigger shift engineers need to make: From being only job seekers to becoming problem solvers and builders.',
      },
      {
        type: 'paragraph',
        text: 'As the cost of building continues to fall, the opportunity isn’t limited to joining an existing organization. Engineers can now experiment, solve real problems, and turn ideas into working products much earlier in their careers.',
      },
      {
        type: 'paragraph',
        text: 'The future may not belong exclusively to startups or MNCs. It may belong to people and organizations that can combine scale with speed, resources with experimentation, and stability with adaptability.',
      },
      {
        type: 'callout',
        text: 'MNCs bring scale. Startups bring speed. And for the next generation of engineers, the ability to learn, build, and adapt may be the most valuable advantage of all.',
      },
    ],
  },
  {
    id: 'rewiring-fear-exposure-therapy',
    slug: 'rewiring-fear-exposure-therapy',
    number: '02',
    title: 'Rewiring Fear: A Simple Exposure Therapy Exercise',
    subtitle: 'Visualizing positive outcomes to reshape negative memories and build confidence',
    excerpt: 'A simple two-half paper exercise from exposure therapy, and how the hippocampus and amygdala work to weaken fear responses over time.',
    category: 'Psychology & Mindset',
    publishedAt: 'Dec 12, 2026',
    readTime: '2 min read',
    tags: ['Exposure Therapy', 'Psychology', 'Mindset', 'Confidence'],
    coverImage: 'https://raw.githubusercontent.com/tech-akash010/portfolio-assets/main/3ee6666d-6679-45b2-86d6-db3dfad2802c.png',
    featured: false,
    sections: [
      {
        type: 'paragraph',
        text: 'Recently, I was listening to a podcast and got to know about a technique called Exposure Therapy, which is often used to help people overcome fears, anxiety, and traumatic experiences.',
      },
      {
        type: 'paragraph',
        text: 'One simple exercise mentioned was this:',
      },
      {
        type: 'list',
        items: [
          'Take a blank sheet of paper and divide it into two halves.',
          'On one side, draw or write the situation that caused your fear, anxiety, or trauma.',
          "On the other side, draw or write the positive outcome you'd like to experience in that same situation.",
        ],
      },
      {
        type: 'paragraph',
        text: 'For example: I get nervous when speaking in public. During a speech at my college, I made several mistakes and felt embarrassed. That experience became a negative memory for me.',
      },
      {
        type: 'paragraph',
        text: 'On the left side of the paper, I draw that difficult moment where I struggled during the speech. On the right side, I draw myself confidently delivering the speech while the audience listens attentively and appreciates my presentation.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'The Psychology Behind It',
      },
      {
        type: 'paragraph',
        text: 'Our brain has different regions that process memories and emotions.',
      },
      {
        type: 'list',
        items: [
          'The hippocampus helps form and store memories.',
          'The amygdala plays a major role in processing emotions, especially fear and anxiety.',
        ],
      },
      {
        type: 'paragraph',
        text: 'When we experience something stressful or embarrassing, the brain can associate that situation with fear. Later, when we face a similar situation, the amygdala may trigger anxiety even before anything bad actually happens.',
      },
      {
        type: 'callout',
        text: 'By repeatedly visualizing positive outcomes and gradually exposing ourselves to the feared situation, we can help the brain form new associations. Over time, the fear response becomes weaker, and our confidence grows.',
      },
    ],
  },
];
