/**
 * ETL Host LITE - Firmware Detection
 * Reads firmware from the PlayStation browser User-Agent (no bogus network probes)
 */

const FirmwareDetector = {
    /**
     * Detect PS4 firmware from User-Agent.
     * Known formats:
     *   Mozilla/5.0 (PlayStation 4 11.02) AppleWebKit/...
     *   Mozilla/5.0 (PlayStation 4/9.00) AppleWebKit/...
     *   Mozilla/5.0 (PlayStation; PlayStation 5/5.50) AppleWebKit/...
     */
    detect() {
        const ua = navigator.userAgent || '';
        const idx = ua.indexOf('PlayStation');
        if (idx === -1) {
            console.warn('[ETL Host] Not a PlayStation browser. UA:', ua);
            return null;
        }

        // Isolate the PlayStation platform token only (avoids "Mozilla/5.0")
        const end = ua.indexOf(') Apple', idx);
        const segment = ua.substring(idx, end !== -1 ? end : ua.length);

        const match = segment.match(/(\d{1,2})[./](\d{2})/);
        if (!match) {
            console.warn('[ETL Host] Could not parse firmware from UA segment:', segment);
            return null;
        }

        const version = parseInt(match[1], 10) + '.' + match[2];
        console.log('[ETL Host] Firmware from UA:', version, '| UA:', ua);
        return version;
    },

    /** Return 'PS4' or 'PS5' based on UA */
    getConsoleType() {
        const ua = navigator.userAgent || '';
        if (ua.includes('PlayStation 5')) return 'PS5';
        if (ua.includes('PlayStation 4')) return 'PS4';
        return null;
    },

    /** Get exploit chain for a firmware version */
    getExploitChain(firmware) {
        const config = window.ETLConfig || CONFIG;
        return config.exploits[firmware] || null;
    },

    /** Check if firmware has a configured chain */
    isSupported(firmware) {
        return !!this.getExploitChain(firmware);
    },

    /** List supported firmware versions, newest first */
    getSupportedVersions() {
        const config = window.ETLConfig || CONFIG;
        return Object.keys(config.exploits).sort((a, b) => this.compareVersions(b, a));
    },

    compareVersions(v1, v2) {
        const a = v1.split('.').map(Number);
        const b = v2.split('.').map(Number);
        for (let i = 0; i < Math.max(a.length, b.length); i++) {
            if ((a[i] || 0) !== (b[i] || 0)) return (a[i] || 0) - (b[i] || 0);
        }
        return 0;
    }
};

window.FirmwareDetector = FirmwareDetector;
