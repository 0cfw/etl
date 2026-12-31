/**
 * ETL Host LITE <-> WebKitty exploit engine bridge
 * Wires the real upstream exploit chains into the neon ETL UI.
 * WebKitty (ArabPixel) - AGPL-3.0-or-later
 */
(function () {
    'use strict';

    var GOLDHEN_FILES = {
        '2.4b19.3': './includes/payloads/HEN/goldhen_v2.4b19.3.bin',
        '2.4b19':   './includes/payloads/HEN/goldhen_v2.4b19.bin',
        '2.4b18.14':'./includes/payloads/HEN/goldhen_v2.4b18.14.bin',
        '2.4b18.13':'./includes/payloads/HEN/goldhen_v2.4b18.13.bin',
        '2.4b18.12':'./includes/payloads/HEN/goldhen_v2.4b18.12.bin',
        '2.4b18.10':'./includes/payloads/HEN/goldhen_v2.4b18.10.bin'
    };

    // --- Minimal globals expected by WebKitty scripts ---
    window.devMode = false;
    window.mainPage = './index.html';
    window.reloadAfterJb = false;
    window.autoJbInterval = null;
    window.lastScrollY = 0;
    window.lastSection = 'initial';
    window.hideUnsupportedPayloads = false;
    window.defaultAutoJbTimer = 5;
    window.commonMax = 14.05;
    window.lang = window.lang || {};

    window.user = {
        currentLanguage: 'en',
        currentJbFlavor: 'nexHEN',
        platform: 'PS4',
        lastTab: 'tools',
        advancedPayloads: false,
        ip: (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
            ? '127.0.0.1' : window.location.hostname,
        ps4Fw: null,
        clearLog: false,
        bareboneJB: false,
        exploitChain: null,
        blockJailbreak: false
    };

    window.ui = {
        consoleElement: document.getElementById('logOutput'),
        exploitState: document.getElementById('exploitStatus'),
        initialScreen: null,
        exploitScreen: null,
        successRateText: null
    };

    // --- Helpers WebKitty calls ---
    window.testModeUrl = function (url) { return url; };
    window.requiresPayloadServer = function () { return false; };
    window.guessIp = function () { return Promise.resolve(window.user.ip); };
    window.updateJbStats = function () {};
    window.toggleVisibility = function () {};
    window.getReloadAfterJbValue = function () { return false; };
    window.isRtl = function () { return false; };
    window.isLocalIP = window.isLocalIP || function (ip) {
        return /^(127\.|192\.168\.|10\.|172\.(1[6-9]|2[0-9]|3[0-1])\.)/.test(ip);
    };

    // Route WebKitty's log(msg, color) into our UI console
    function mapColor(color) {
        switch (String(color || '').toLowerCase()) {
            case 'green': return 'success';
            case 'red': return 'error';
            case 'orange':
            case 'yellow': return 'warning';
            default: return 'info';
        }
    }
    window.log = function (message, color) {
        if (typeof window.etlLog === 'function') {
            window.etlLog(String(message), mapColor(color));
        } else {
            console.log('[ETL Host]', message);
        }
    };

    // Called by real exploit chains on success
    window.jailbreakSuccess = function (statusMessage) {
        window.etlKernelSuccess = true;
        window.dispatchEvent(new CustomEvent('etlJailbreakSuccess', {
            detail: { message: statusMessage || 'Jailbreak successful!' }
        }));
    };

    function resolvePayloadPath(henType, goldhenVer, fw) {
        if (henType === 'standard') {
            if (fw === '4.55') return './includes/payloads/HEN/PS4HEN-455.bin';
            if (fw === '4.74') return './includes/payloads/HEN/PS4HEN-474.bin';
            return './includes/payloads/HEN/PS4HEN.bin';
        }
        if (henType === 'goldhen') {
            // Prefer user-supplied file in payloads/ if present
            var shortVer = String(goldhenVer || '6.00').replace(/^v/, '');
            return 'payloads/goldhen_' + shortVer + '.bin';
        }
        return './includes/payloads/HEN/nexHEN-ps4.bin';
    }

    var ETLHostJailbreak = {
        currentPayload: null,
        running: false,

        resolvePayload: resolvePayloadPath,

        start: async function (henType, goldhenVer, fw) {
            if (this.running) return false;
            this.running = true;
            window.etlKernelSuccess = false;

            var firmware = fw || window.getPs4FwVersion();
            if (!firmware) {
                window.etlLog('No firmware detected. Select one manually.', 'error');
                this.running = false;
                return false;
            }

            if (typeof window.isPS4Console !== 'function' || !window.isPS4Console()) {
                window.etlLog('Not a PS4 browser — real exploit will only run on a PS4.', 'warning');
                this.running = false;
                return false;
            }

            if (typeof window.getAvailableChains !== 'function' ||
                window.getAvailableChains(parseFloat(firmware)).length === 0) {
                window.etlLog('Firmware ' + firmware + ' is not supported by any exploit chain.', 'error');
                this.running = false;
                return false;
            }

            // Select the best chain for this firmware
            window.user.ps4Fw = firmware;
            window.user.exploitChain = window.getDefaultChain(parseFloat(firmware));
            var chainLabel = window.getChainLabel(window.user.exploitChain);
            window.etlLog('Exploit chain: ' + chainLabel + ' (' + firmware + ')', 'info');

            var payloadPath = resolvePayloadPath(henType, goldhenVer, firmware);
            // Fallback to bundled GoldHEN if user did not commit their own
            if (henType === 'goldhen') {
                try {
                    var head = await fetch(payloadPath, { method: 'HEAD' });
                    if (!head.ok) {
                        payloadPath = GOLDHEN_FILES['2.4b19.3'];
                        window.etlLog('Custom GoldHEN not found — using bundled ' + payloadPath, 'warning');
                    }
                } catch (e) {
                    payloadPath = GOLDHEN_FILES['2.4b19.3'];
                }
            }

            try {
                var check = await fetch(payloadPath, { method: 'HEAD' });
                if (!check.ok) {
                    window.etlLog('Payload missing: ' + payloadPath, 'error');
                    this.running = false;
                    return false;
                }
            } catch (e) {
                window.etlLog('Payload check failed: ' + payloadPath, 'error');
                this.running = false;
                return false;
            }

            this.currentPayload = payloadPath;
            window.user.currentJbFlavor = (henType === 'standard') ? 'PS4HEN'
                : (henType === 'goldhen' ? 'GoldHEN' : 'nexHEN');
            window.storage.session.set('payload_path', payloadPath);
            window.storage.session.set('jailbreakNow', true);
            window.storage.session.remove('binloader');
            window.etlLog('Payload armed: ' + payloadPath, 'success');

            // Hand off to WebKitty's real jailbreak engine
            try {
                await window.jailbreak();
            } catch (e) {
                window.etlLog('Exploit error: ' + (e && e.message ? e.message : e), 'error');
                this.running = false;
            }
            return true;
        }
    };

    // Override chooseHEN so WebKitty keeps the payload path we chose in the neon UI
    window.chooseHEN = function () {
        if (ETLHostJailbreak.currentPayload) {
            window.storage.session.set('payload_path', ETLHostJailbreak.currentPayload);
        }
    };

    window.ETLHostJailbreak = ETLHostJailbreak;
})();
