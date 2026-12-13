// ==UserScript==
// @name         Грибы | ПНТ
// @namespace    http://tampermonkey.net/
// @version      1.3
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
        '11174': 'https://private-user-images.githubusercontent.com/59412803/740213837-c7695d0b-ae04-4cdf-818a-8d1d0116ca26.png?jwt=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTUiLCJleHAiOjE3OTcxNjA3MjgsIm5iZiI6MTc5NzE2MDQyOCwicGF0aCI6Ii81OTQxMjgwMy83NDAyMTM4MzctYzc2OTVkMGItYWUwNC00Y2RmLTgxOGEtOGQxZDAxMTZjYTI2LnBuZz9YLUFtei1BbGdvcml0aG09QVdTNC1ITUFDLVNIQTI1NiZYLUFtei1DcmVkZW50aWFsPUFLSUFWQ09EWUxTQTUzUFFLNFpBJTJGMjAyNjEyMTMlMkZ1cy1lYXN0LTElMkZzMyUyRmF3czRfcmVxdWVzdCZYLUFtei1EYXRlPTIwMjYxMjEzVDExMTM0OFomWC1BbXotRXhwaXJlcz0zMDAmWC1BbXotU2lnbmF0dXJlPWJiMjc4OTI5OWQ5NTQ0MDhhZDU4ZjM3OTg5NDNhMmI4ODhlNmU3ZWUyNThhYWQ4MzJlZDQwZjc4YjA2MjIxM2QmWC1BbXotU2lnbmVkSGVhZGVycz1ob3N0JnJlc3BvbnNlLWNvbnRlbnQtdHlwZT1pbWFnZSUyRnBuZyJ9.OXIJF0eaPyWSeu809w1Qov0wIe_8pNv00EZCYqc5VMo',
        '11175': 'https://allwebs.ru/image/11175.UK9oz0',
        '11176': 'https://allwebs.ru/image/11176.UK9n28',
        '11177': 'https://allwebs.ru/image/11177.UK92if',
        '11170': 'https://github-production-user-asset-6210df.s3.amazonaws.com/59412803/740211609-2203ebce-ff45-4e84-8952-a14a351dc667.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=AKIAVCODYLSA53PQK4ZA%2F20261213%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261213T110814Z&X-Amz-Expires=300&X-Amz-Signature=3787ce44b45216eeaf90ff22142efebdedb939e28b3eb50e494c6bb3689c7df4&X-Amz-SignedHeaders=host&response-content-type=image%2Fpng',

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
