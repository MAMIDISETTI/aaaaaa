// CommonJS syntax
const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')
const OpenAI = require('openai')

dotenv.config()

const app = express()
app.use(
  cors({
    origin: 'http://localhost:3000',
    method: ['GET', 'POST'],
  }),
)
app.use(express.json())

// Initialize OpenAI with your API key from .env
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

// Simple endpoint for AI chat
app.post('/chat', async (req, res) => {
  try {
    const {message} = req.body

    if (!message || message.trim() === '') {
      return res.status(400).json({reply: 'Message cannot be empty.'})
    }
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [{role: 'user', content: message}],
    })

    const reply = completion.choices[0].message.content

    res.json({reply})
    console.log(reply)
  } catch (error) {
    // Detailed error logging
    console.error(
      'OpenAI error details:',
      error.response ? error.response.data : error.message,
    )
    res.status(500).json({reply: 'Sorry, AI is not available.'})
  }
})

// Start server
const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
