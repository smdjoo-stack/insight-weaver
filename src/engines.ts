import OpenAI from 'openai';
import Anthropic from '@anthropic-ai/sdk';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { AIEngineConfig } from './settings';

export interface AIResponse {
    content: string;
}

export abstract class AIEngine {
    config: AIEngineConfig;

    constructor(config: AIEngineConfig) {
        this.config = config;
    }

    abstract analyze(prompt: string): Promise<AIResponse>;
}

export class OpenAIEngine extends AIEngine {
    private client: OpenAI;

    constructor(config: AIEngineConfig) {
        super(config);
        this.client = new OpenAI({
            apiKey: config.apiKey,
            dangerouslyAllowBrowser: true
        });
    }

    async analyze(prompt: string): Promise<AIResponse> {
        const response = await this.client.chat.completions.create({
            model: this.config.model,
            messages: [{ role: 'user', content: prompt }],
            max_tokens: 2000
        });
        return { content: response.choices[0].message.content || '' };
    }
}

export class AnthropicEngine extends AIEngine {
    private client: Anthropic;

    constructor(config: AIEngineConfig) {
        super(config);
        this.client = new Anthropic({
            apiKey: config.apiKey
        });
    }

    async analyze(prompt: string): Promise<AIResponse> {
        const response = await this.client.messages.create({
            model: this.config.model,
            max_tokens: 2000,
            messages: [{ role: 'user', content: prompt }]
        });
        return { content: response.content[0].type === 'text' ? { content: response.content[0].text } : { content: '' } };
    }
}

export class GeminiEngine extends AIEngine {
    private client: GoogleGenerativeAI;
    private model: any;

    constructor(config: AIEngineConfig) {
        super(config);
        this.client = new GoogleGenerativeAI(config.apiKey || '');
        this.model = this.client.getGenerativeModel({ model: config.model });
    }

    async analyze(prompt: string): Promise<AIResponse> {
        const result = await this.model.generateContent(prompt);
        const response = await result.response;
        return { content: response.text() };
    }
}

export class LocalEngine extends AIEngine {
    async analyze(prompt: string): Promise<AIResponse> {
        const response = await fetch(`${this.config.baseUrl}/api/generate`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                model: this.config.model,
                prompt: prompt,
                stream: false
            })
        });
        const data = await response.json();
        return { content: data.response || '' };
    }
}

export function createAIEngine(config: AIEngineConfig): AIEngine {
    switch (config.engineId) {
        case 'openai':
            return new OpenAIEngine(config);
        case 'anthropic':
            return new AnthropicEngine(config);
        case 'gemini':
            return new GeminiEngine(config);
        case 'local':
            return new LocalEngine(config);
        default:
            throw new Error('Unknown engine');
    }
}