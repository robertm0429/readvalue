import { NextResponse } from 'next/server'
import OpenAI from 'openai'

export async function POST(request) {
  try {
    const { reportName, notes, sourceUrl, screenshots } = await request.json()
    
    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: 'OpenAI API key not configured' },
        { status: 500 }
      )
    }

    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    })

    const screenshotContext = screenshots
      .map((s, i) => `Screenshot ${i + 1}: ${s.comment || 'No comment'}`)
      .join('\n')

    const prompt = `You are a professional blog writer creating content for Medium. Based on the following report analysis, create an engaging, well-structured blog post.

Report Title: ${reportName}
Source URL: ${sourceUrl}

User's Notes and Insights:
${notes}

Screenshot Comments:
${screenshotContext}

Please create a Medium-ready blog post that:
1. Has a compelling title
2. Starts with an engaging introduction that hooks the reader
3. Includes key insights and takeaways from the report
4. Incorporates relevant quotes or data points (you can create plausible examples based on the topic)
5. Uses clear section headers for better readability
6. Ends with a strong conclusion and call-to-action
7. Includes a reference to the source article at the end
8. Is formatted in Markdown for easy copying to Medium
9. Aims for 800-1200 words

Make the content insightful, professional, and valuable to readers interested in this topic.`

    const completion = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [
        {
          role: "system",
          content: "You are a professional blog writer who creates engaging, insightful content for Medium based on report analyses."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 2000
    })

    const blogPost = completion.choices[0].message.content

    return NextResponse.json({ blogPost })
  } catch (error) {
    console.error('Error generating blog post:', error)
    return NextResponse.json(
      { error: 'Failed to generate blog post' },
      { status: 500 }
    )
  }
}