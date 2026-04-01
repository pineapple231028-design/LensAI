import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { styleInfo, subject, platform } = await request.json()

    const apiKey = process.env.DEEPSEEK_API_KEY
    const apiUrl = process.env.DEEPSEEK_API_URL || 'https://api.deepseek.com/v1'

    if (!apiKey || apiKey === 'sk-your-api-key-here' || apiKey === 'your-api-key-here') {
      return NextResponse.json(
        { error: 'DeepSeek API Key 未配置，请在 .env.local 文件中设置 DEEPSEEK_API_KEY' },
        { status: 400 }
      )
    }

    // 构建提示词
    const systemPrompt = `你是一位专业的AI视频提示词工程师，擅长根据电影风格生成高质量的AI视频生成提示词。`

    const userPrompt = `请为以下电影风格生成一个专业的AI视频提示词：

风格名称：${styleInfo.name}
风格类型：${styleInfo.type === 'director' ? '导演风格' : '视觉风格'}
关键词：${styleInfo.keywords.join('、')}
视觉特征：
- 光影：${styleInfo.visual_elements.lighting}
- 色调：${styleInfo.visual_elements.color}
- 镜头：${styleInfo.visual_elements.camera}
叙事节奏：${styleInfo.narrative_rhythm}
代表作品：${styleInfo.representative_works.join('、')}

用户想要生成的画面主体：${subject || '一个场景'}
目标平台：${platform === 'jiming' ? '即梦' : '可灵'}

请生成一个自然流畅、专业级的提示词，要求：
1. 融合该风格的核心视觉特征
2. 自然融入用户指定的主体
3. 适合${platform === 'jiming' ? '即梦' : '可灵'}平台的AI视频生成
4. 语言风格：${platform === 'jiming' ? '使用英文关键词配合中文描述，用逗号分隔' : '使用流畅的中文描述'}
5. 长度控制在100-200字左右
6. 包含画面主体、风格特征、光影色调、镜头运动等要素

直接返回提示词文本，不要有任何解释或前缀。`

    // 调用 DeepSeek API
    const response = await fetch(`${apiUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
        temperature: 0.7,
        max_tokens: 500,
      }),
    })

    if (!response.ok) {
      const error = await response.text()
      console.error('DeepSeek API error:', error)
      return NextResponse.json(
        { error: `DeepSeek API 调用失败: ${error}` },
        { status: 500 }
      )
    }

    const data = await response.json()
    const generatedPrompt = data.choices?.[0]?.message?.content?.trim()

    if (!generatedPrompt) {
      return NextResponse.json(
        { error: '生成的提示词为空' },
        { status: 500 }
      )
    }

    return NextResponse.json({ prompt: generatedPrompt })
  } catch (error) {
    console.error('Generate prompt error:', error)
    return NextResponse.json(
      { error: '服务器内部错误' },
      { status: 500 }
    )
  }
}
