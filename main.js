const { Plugin } = require('obsidian');

class InsightWeaverPlugin extends Plugin {
    onload() {
        this.addCommand({
            id: 'build-required',
            name: 'Build Required',
            callback: () => {
                this.app.notices.showNotice('Please build the plugin first: npm run build', 5000);
            }
        });
    }
}

module.exports = InsightWeaverPlugin;
