import Anthropic from '@anthropic-ai/sdk'
import { NextRequest, NextResponse } from 'next/server'

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

export async function POST(req: NextRequest) {
  const { text } = await req.json()

  const message = await client.messages.create({
    model: 'claude-sonnet-4-5',
    max_tokens: 1024,
    messages: [
      {
        role: 'user',
        content: `以下の文章を3行以内で要約してください。\n\n${text}`
      }
    ]
  })

  const summary = (message.content[0] as { type: string; text: string }).text
  return NextResponse.json({ summary })
}
