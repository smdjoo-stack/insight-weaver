import { App, Modal, Setting, TFile } from 'obsidian';
import { AIEngineConfig, AnalysisStyle, InsightWeaverSettings } from './settings';
import { createAIEngine } from './engines';

export class InsightModal extends Modal {
    settings: InsightWeaverSettings;
    file: TFile;
    onSubmit: (engine: AIEngineConfig, style: AnalysisStyle, depth: string) => void;

    constructor(app: App, settings: InsightWeaverSettings, file: TFile, onSubmit: (engine: AIEngineConfig, style: AnalysisStyle, depth: string) => void) {
        super(app);
        this.settings = settings;
        this.file = file;
        this.onSubmit = onSubmit;
    }

    onOpen() {
        const { contentEl } = this;
        contentEl.createEl('h2', { text: 'Generate AI Insight' });

        let selectedEngine: AIEngineConfig = this.settings.engines[0];
        let selectedStyle: AnalysisStyle = this.settings.analysisStyles[0];
        let selectedDepth = 'medium';

        new Setting(contentEl)
            .setName('AI Engine')
            .addDropdown(dropdown => {
                this.settings.engines.forEach(engine => {
                    dropdown.addOption(engine.engineId, engine.engineId.toUpperCase());
                });
                dropdown.setValue(selectedEngine.engineId);
                dropdown.onChange(value => {
                    selectedEngine = this.settings.engines.find(e => e.engineId === value) || selectedEngine;
                });
            });

        new Setting(contentEl)
            .setName('Analysis Style')
            .addDropdown(dropdown => {
                this.settings.analysisStyles.forEach(style => {
                    dropdown.addOption(style.id, style.name);
                });
                dropdown.setValue(selectedStyle.id);
                dropdown.onChange(value => {
                    selectedStyle = this.settings.analysisStyles.find(s => s.id === value) || selectedStyle;
                });
            });

        new Setting(contentEl)
            .setName('Output Depth')
            .addDropdown(dropdown => {
                dropdown.addOption('short', 'Short');
                dropdown.addOption('medium', 'Medium');
                dropdown.addOption('deep', 'Deep');
                dropdown.setValue(selectedDepth);
                dropdown.onChange(value => {
                    selectedDepth = value;
                });
            });

        new Setting(contentEl)
            .addButton(button => button
                .setButtonText('Generate')
                .setCta()
                .onClick(() => {
                    this.onSubmit(selectedEngine, selectedStyle, selectedDepth);
                    this.close();
                }));
    }

    onClose() {
        const { contentEl } = this;
        contentEl.empty();
    }
}