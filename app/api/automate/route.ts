import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { taskType, input } = await request.json()

    if (!input || !taskType) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const output = await generateContent(taskType, input)

    return NextResponse.json({ output })
  } catch (error) {
    console.error('Error processing request:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

async function generateContent(taskType: string, input: string): Promise<string> {
  const prompts: Record<string, string> = {
    'title-generator': `Generate 10 engaging YouTube video titles for the following topic:\n\n${input}\n\nMake them clickable, SEO-friendly, and attention-grabbing.`,
    'description-generator': `Write a comprehensive YouTube video description for:\n\n${input}\n\nInclude: overview, key points, timestamps suggestions, call-to-action, and relevant hashtags.`,
    'tags-generator': `Generate 30 relevant YouTube tags for:\n\n${input}\n\nInclude a mix of broad and specific tags for maximum discoverability.`,
    'script-writer': `Write a detailed YouTube video script for:\n\n${input}\n\nInclude: hook, introduction, main content sections, and outro with call-to-action.`,
    'thumbnail-ideas': `Generate 5 creative thumbnail concepts for a YouTube video about:\n\n${input}\n\nDescribe visual elements, text overlay, colors, and composition for each.`,
    'seo-optimizer': `Provide SEO optimization recommendations for a YouTube video about:\n\n${input}\n\nInclude: keyword suggestions, title optimization, description structure, and tagging strategy.`
  }

  const prompt = prompts[taskType] || `Generate content for: ${input}`

  // Simulated AI response - in production, integrate with OpenAI or Claude API
  const responses: Record<string, (input: string) => string> = {
    'title-generator': (topic) => `1. ${topic} - Ultimate Guide 2024
2. How to Master ${topic} (Step-by-Step)
3. ${topic}: What Nobody Tells You
4. 10 Secrets About ${topic} Revealed
5. ${topic} Tutorial for Beginners
6. Why ${topic} is Changing Everything
7. ${topic} vs Alternatives: Complete Comparison
8. The Truth About ${topic} Exposed
9. ${topic} Mistakes You Must Avoid
10. ${topic} - Pro Tips and Tricks`,

    'description-generator': (topic) => `🎯 In this video, we dive deep into ${topic}!

📝 What You'll Learn:
• Comprehensive overview of ${topic}
• Step-by-step implementation guide
• Best practices and pro tips
• Common mistakes to avoid

⏰ Timestamps:
0:00 - Introduction
1:30 - Getting Started
5:00 - Main Content
12:00 - Advanced Tips
15:30 - Conclusion

🔗 Resources mentioned in this video:
[Add your links here]

👍 If you found this helpful, please like and subscribe for more content about ${topic}!

💬 Questions? Drop them in the comments below!

#${topic.replace(/\s+/g, '')} #Tutorial #HowTo #Guide #Tips`,

    'tags-generator': (topic) => {
      const baseTag = topic.toLowerCase()
      return `${baseTag}, ${baseTag} tutorial, ${baseTag} guide, ${baseTag} tips, how to ${baseTag}, ${baseTag} for beginners, ${baseTag} 2024, ${baseTag} explained, learn ${baseTag}, ${baseTag} course, ${baseTag} strategies, ${baseTag} techniques, best ${baseTag}, ${baseTag} secrets, ${baseTag} hacks, ${baseTag} tricks, ${baseTag} advice, ${baseTag} help, ${baseTag} tutorial for beginners, ${baseTag} step by step, ${baseTag} walkthrough, ${baseTag} demonstration, ${baseTag} examples, ${baseTag} review, ${baseTag} comparison, ${baseTag} vs, complete ${baseTag}, ultimate ${baseTag}, professional ${baseTag}`
    },

    'script-writer': (topic) => `🎬 YOUTUBE VIDEO SCRIPT: ${topic}

[HOOK - First 5 seconds]
"Did you know that ${topic} can completely transform your results? Stay tuned because I'm about to show you exactly how."

[INTRODUCTION - 30 seconds]
Hey everyone, welcome back to the channel! Today we're diving into ${topic}. If you're new here, make sure to hit that subscribe button because we regularly share valuable content like this.

[MAIN CONTENT]

Section 1: Understanding ${topic}
Let's start with the basics. ${topic} is essential because...
[Expand with 3-5 key points]

Section 2: Step-by-Step Guide
Now let me walk you through the exact process:
Step 1: [First action]
Step 2: [Second action]
Step 3: [Third action]

Section 3: Pro Tips
Here are some insider tips that most people don't know about ${topic}:
• Tip 1: [Advanced technique]
• Tip 2: [Optimization strategy]
• Tip 3: [Common pitfall to avoid]

[OUTRO]
And that's everything you need to know about ${topic}! If you found this valuable, smash that like button and subscribe for more. Drop your questions in the comments below, and I'll see you in the next video!`,

    'thumbnail-ideas': (topic) => `🎨 THUMBNAIL CONCEPTS FOR: ${topic}

Concept 1: "Bold Text Overlay"
• Background: Vibrant gradient (purple to blue)
• Main element: Your face with surprised/excited expression
• Text: "${topic}" in large, bold yellow text with black outline
• Small element: Arrow pointing to your face

Concept 2: "Before/After Split"
• Split screen design (50/50)
• Left side: "Without ${topic}" (darker, less appealing)
• Right side: "With ${topic}" (bright, successful)
• Central text: "VS" in large letters

Concept 3: "Minimalist Clean"
• White or light gray background
• Central icon/graphic representing ${topic}
• Clean sans-serif font for title
• Your headshot in bottom corner (small)

Concept 4: "Question Format"
• Confused/thinking emoji or your confused face
• Large text: "Is ${topic} Worth It?"
• Contrasting color scheme (red and white)
• Question marks as design elements

Concept 5: "Results-Focused"
• Screenshot or graph showing results
• Your face in corner with thumbs up
• Text: "I Tried ${topic} for 30 Days"
• Bright, eye-catching colors`,

    'seo-optimizer': (topic) => `🔍 SEO OPTIMIZATION GUIDE FOR: ${topic}

KEYWORD RESEARCH:
Primary Keywords:
• ${topic}
• ${topic} tutorial
• how to ${topic}

Secondary Keywords:
• ${topic} for beginners
• ${topic} guide 2024
• best ${topic} tips
• learn ${topic}

Long-tail Keywords:
• how to get started with ${topic}
• ${topic} step by step guide
• complete ${topic} course

TITLE OPTIMIZATION:
✅ Include primary keyword at the beginning
✅ Keep it under 60 characters
✅ Add emotional trigger words (Ultimate, Secret, Proven)
✅ Include year if relevant (2024)
Example: "${topic} Tutorial 2024 - Complete Beginner's Guide"

DESCRIPTION STRUCTURE:
1. First 2-3 lines (visible before "Show More"): Include primary keyword and compelling hook
2. Detailed overview with secondary keywords naturally integrated
3. Timestamp section
4. Links and resources
5. Call-to-action
6. Hashtags (3-5 relevant ones)

TAGGING STRATEGY:
• Use 25-30 tags
• Mix of broad and specific tags
• Include misspellings and variations
• Add tags for related topics
• Don't stuff irrelevant tags

ENGAGEMENT OPTIMIZATION:
• Ask question in first 5 seconds
• Pattern interrupt to grab attention
• Clear CTA for likes/subscribes
• Pin engaging comment to start discussion
• End screen with related video suggestions`
  }

  const generateResponse = responses[taskType]
  if (generateResponse) {
    return generateResponse(input)
  }

  return `Generated content for ${taskType}:\n\n${input}\n\nContent has been optimized and is ready to use!`
}
