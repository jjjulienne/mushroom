// ==UserScript==
// @name         Грибы | ПНТ
// @namespace    http://tampermonkey.net/
// @version      1.2
// @description  подстветка травящих грибов
// @author       jj
// @match        http*://*.catwar.net/cw3/
// @match        http*://*.catwar.su/cw3/
// @updateURL    https://github.com/jjjulienne/mushroom/raw/refs/heads/main/mushroomPNT.user.js
// @downloadURL  https://github.com/jjjulienne/mushroom/raw/refs/heads/main/mushroomPNT.user.js
// @icon         https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNUUkbYOyYNGbESfEPxyD3cf8TfJJtsoVow_RMTVquuQ&s==
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    const replacements = {
        '11169': 'https://allwebs.ru/image/11169.UK9pQS',
        '17970': 'https://allwebs.ru/image/17970.UK9UEl',
        '11171': 'https://allwebs.ru/image/11171.UK9h5t',
        '11172': 'https://allwebs.ru/image/11172.UK9YME',
        '11173': 'https://allwebs.ru/image/11173.UK9u14',
        '11174': 'https://allwebs.ru/image/11174.UK90to',
        '11175': 'https://allwebs.ru/image/11175.UK9oz0',
        '11176': 'https://allwebs.ru/image/11176.UK9n28',
        '11177': 'https://allwebs.ru/image/11177.UK92if',
        '11170': 'https://previews.dropbox.com/p/thumb/ADSGNWXmWmjRqsrPy1xjnou74t_rczT-zU3wZr42TW10xEKTHC8mkxgHyCivl45ONoURumZ1Evb9uYwbb5y_X1GiISNgJhAh03Kywpex9cWJsVBHANkSWCv0407lLeeypaK9adaXdFUiQrukCCng49g-0NlfavhIqSpWdcJSUaaAfYR6LgVEOGqkDQBsRDe3E5N52Pq3q4YqFF4X7Phtt4eI13zNzftJZDSaneW56YJ_eAdttBryVpicmtF1SU5wHFJi1RBjKR43U3SDKeRa1kOOGRqoJ8mf7tey_RyFnIjnSPZ4X1GbiOQF3Y2UkrVODTDAzlqPva5bQxR367lIg1b6/p.png?is_prewarmed=true',

    };

    function getReplacement(url) {
        const match = url.match(/things\/(\d+)\.png(?:[?#]|$)/i);

        if (!match) return null;

        return replacements[match[1]] || null;
    }

    function replaceImages() {
        document.querySelectorAll('img[src]').forEach(img => {
            const replacement = getReplacement(img.getAttribute('src') || '');

            if (replacement) {
                img.src = replacement;
            }
        });
    }

    function replaceBackgrounds() {
        document.querySelectorAll('.cage, .cage_items').forEach(cell => {
            const background = cell.style.backgroundImage;

            if (!background) return;

            const newBackground = background.replace(
                /url\((["']?)([^"')]+)\1\)/gi,
                (original, quote, url) => {
                    const replacement = getReplacement(url);

                    return replacement
                        ? `url("${replacement}")`
                        : original;
                }
            );

            if (newBackground !== background) {
                cell.style.backgroundImage = newBackground;
            }
        });
    }

    function update() {
        replaceImages();
        replaceBackgrounds();
    }

    update();

    const observer = new MutationObserver(update);

    observer.observe(document.body, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['src', 'style']
    });

})();
