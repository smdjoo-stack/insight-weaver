import { PluginSettingTab, Setting, App } from 'obsidian';

export interface AIEngineConfig {
    engineId: 'openai' | 'anthropic' | 'gemini' | 'local';
    model: string;
    apiKey?: string;
    baseUrl?: string; // for local LLM
}

export interface AnalysisStyle {
    id: string;
    name: string;
    description: string;
    promptTemplate: string;
}

export interface InsightWeaverSettings {
    inboxPath: string;
    defaultEngine: AIEngineConfig;
    engines: AIEngineConfig[];
    analysisStyles: AnalysisStyle[];
}

export const DEFAULT_SETTINGS: InsightWeaverSettings = {
    inboxPath: 'Inbox',
    defaultEngine: {
        engineId: 'openai',
        model: 'gpt-4',
        apiKey: ''
    },
    engines: [
        {
            engineId: 'openai',
            model: 'gpt-4',
            apiKey: ''
        },
        {
            engineId: 'anthropic',
            model: 'claude-3-sonnet-20240229',
            apiKey: ''
        },
        {
            engineId: 'gemini',
            model: 'gemini-pro',
            apiKey: ''
        },
        {
            engineId: 'local',
            model: 'llama2',
            baseUrl: 'http://localhost:11434'
        }
    ],
    analysisStyles: [
        {
            id: 'executive-briefing',
            name: 'Executive Briefing',
            description: 'Core summary, key insights, important questions, applicability',
            promptTemplate: `Analyze the following note and provide an executive briefing:

Note content:
{{noteContent}}

Provide:
- Core summary
- Key insights (3-5)
- Important questions
- Applicability`
        },
        {
            id: 'concept-map',
            name: 'Concept Map Brief',
            description: 'Main concepts and their relationships',
            promptTemplate: `Create a concept map brief for the note:

Note content:
{{noteContent}}

Provide:
- Main concepts
- Relationships between concepts
- Core claims`
        },
        {
            id: 'sermon-briefing',
            name: 'Sermon Briefing',
            description: 'Core message, questions for audience, application points, illustration ideas',
            promptTemplate: `Prepare a sermon briefing from the note:

Note content:
{{noteContent}}

Provide:
- Core message
- Questions for the audience
- Application points
- Illustration ideas`
        },
        {
            id: 'critical-review',
            name: 'Critical Review',
            description: 'Summary of claims, strengths, limitations, possible counterarguments',
            promptTemplate: `Provide a critical review of the note:

Note content:
{{noteContent}}

Provide:
- Summary of claims
- Strengths
- Limitations
- Possible counterarguments`
        },
        {
            id: 'research-questions',
            name: 'Follow-up Research Questions',
            description: 'Unanswered questions, expandable research topics, connectable existing notes',
            promptTemplate: `Generate follow-up research questions from the note:

Note content:
{{noteContent}}

Provide:
- Unanswered questions
- Expandable research topics
- Connectable existing notes`
        }
    ]
};

export class InsightWeaverSettingTab extends PluginSettingTab {
    plugin: any;

    constructor(app: App, plugin: any) {
        super(app, plugin);
        this.plugin = plugin;
    }

    display(): void {
        const { containerEl } = this;
        containerEl.empty();

        containerEl.createEl('h2', { text: 'Insight Weaver Settings' });

        new Setting(containerEl)
            .setName('Inbox Path')
            .setDesc('Path to save generated insight notes')
            .addText(text => text
                .setPlaceholder('Inbox')
                .setValue(this.plugin.settings.inboxPath)
                .onChange(async (value) => {
                    this.plugin.settings.inboxPath = value;
                    await this.plugin.saveSettings();
                }));

        containerEl.createEl('h3', { text: 'AI Engines' });

        this.plugin.settings.engines.forEach((engine: AIEngineConfig, index: number) => {
            const engineDiv = containerEl.createDiv();
            engineDiv.createEl('h4', { text: engine.engineId.toUpperCase() });

            new Setting(engineDiv)
                .setName('Model')
                .addText(text => text
                    .setValue(engine.model)
                    .onChange(async (value) => {
                        this.plugin.settings.engines[index].model = value;
                        await this.plugin.saveSettings();
                    }));

            if (engine.engineId !== 'local') {
                new Setting(engineDiv)
                    .setName('API Key')
                    .addText(text => text
                        .setValue(engine.apiKey || '')
                        .onChange(async (value) => {
                            this.plugin.settings.engines[index].apiKey = value;
                            await this.plugin.saveSettings();
                        }));
            } else {
                new Setting(engineDiv)
                    .setName('Base URL')
                    .addText(text => text
                        .setValue(engine.baseUrl || '')
                        .onChange(async (value) => {
                            this.plugin.settings.engines[index].baseUrl = value;
                            await this.plugin.saveSettings();
                        }));
            }
        containerEl.createEl('h3', { text: 'Analysis Styles' });

        this.plugin.settings.analysisStyles.forEach((style: AnalysisStyle, index: number) => {
            const styleDiv = containerEl.createDiv();
            styleDiv.createEl('h4', { text: style.name });

            new Setting(styleDiv)
                .setName('Name')
                .addText(text => text
                    .setValue(style.name)
                    .onChange(async (value) => {
                        this.plugin.settings.analysisStyles[index].name = value;
                        await this.plugin.saveSettings();
                    }));

            new Setting(styleDiv)
                .setName('Description')
                .addText(text => text
                    .setValue(style.description)
                    .onChange(async (value) => {
                        this.plugin.settings.analysisStyles[index].description = value;
                        await this.plugin.saveSettings();
                    }));

            new Setting(styleDiv)
                .setName('Prompt Template')
                .addTextArea(text => text
                    .setValue(style.promptTemplate)
                    .onChange(async (value) => {
                        this.plugin.settings.analysisStyles[index].promptTemplate = value;
                        await this.plugin.saveSettings();
                    }));
        });

        new Setting(containerEl)
            .addButton(button => button
                .setButtonText('Add New Style')
                .onClick(async () => {
                    const newStyle: AnalysisStyle = {
                        id: `custom-${Date.now()}`,
                        name: 'New Style',
                        description: 'Custom analysis style',
                        promptTemplate: 'Analyze the following note:\n\nNote content:\n{{noteContent}}\n\nProvide insights:'
                    };
                    this.plugin.settings.analysisStyles.push(newStyle);
                    await this.plugin.saveSettings();
                    this.display(); // Refresh the settings tab
                }));