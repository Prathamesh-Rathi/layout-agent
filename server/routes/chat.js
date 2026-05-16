import express from 'express';
import { callLLM } from '../services/llmService.js';
import { buildSystemPrompt } from '../prompts/systemPrompt.js';
import { validateLayout } from '../utils/jsonValidator.js';

const router = express.Router();

router.post('/', async (req, res) => {
  const { message, layout, history = [] } = req.body;

  if (!message) {
    return res.status(400).json({ error: 'Message is required' });
  }
  if (!layout) {
    return res.status(400).json({ error: 'Layout is required' });
  }

  try {
    const systemPrompt = buildSystemPrompt(layout);
    const result = await callLLM(systemPrompt, history, message);

    if (!result.updatedLayout) {
      throw new Error('LLM response missing updatedLayout field');
    }

    validateLayout(result.updatedLayout);

    return res.json({
      updatedLayout: result.updatedLayout,
      explanation: result.explanation || 'Layout updated.',
    });

  } catch (err) {
    console.error('Chat route error:', err.message);

    // Groq specific errors
    if (err.message?.includes('Invalid API Key')) {
      return res.status(401).json({
        error: 'Invalid Groq API key. Check llmService.js and paste your real gsk_... key.',
      });
    }
    if (err.message?.includes('decommissioned')) {
      return res.status(400).json({
        error: 'Model is outdated. Change model in llmService.js to llama-3.3-70b-versatile.',
      });
    }
    if (err.message?.includes('invalid JSON')) {
      return res.status(500).json({
        error: 'AI returned unreadable response. Try rephrasing your instruction.',
      });
    }

    return res.status(500).json({
      error: err.message || 'Something went wrong on the server.',
    });
  }
});

export default router;