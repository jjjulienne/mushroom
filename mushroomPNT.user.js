// ==UserScript==
// @name         Грибы | ПНТ
// @namespace    http://tampermonkey.net/
// @version      2.1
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
        '11169': 'https://private-user-images.githubusercontent.com/59412803/740213844-ce82cee9-e0b6-421a-b116-cd405cf9d2ac.png?jwt=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTUiLCJleHAiOjE3OTcxNjE2MDUsIm5iZiI6MTc5NzE2MTMwNSwicGF0aCI6Ii81OTQxMjgwMy83NDAyMTM4NDQtY2U4MmNlZTktZTBiNi00MjFhLWIxMTYtY2Q0MDVjZjlkMmFjLnBuZz9YLUFtei1BbGdvcml0aG09QVdTNC1ITUFDLVNIQTI1NiZYLUFtei1DcmVkZW50aWFsPUFLSUFWQ09EWUxTQTUzUFFLNFpBJTJGMjAyNjEyMTMlMkZ1cy1lYXN0LTElMkZzMyUyRmF3czRfcmVxdWVzdCZYLUFtei1EYXRlPTIwMjYxMjEzVDExMjgyNVomWC1BbXotRXhwaXJlcz0zMDAmWC1BbXotU2lnbmF0dXJlPTY3MTNjMTU3ODE0MDM1ZTc0OGU0Yzk5OTNiMDU2ZTk2OTNjYmE5N2I2M2EzNGU3MzY4NjNhNTY1ZWIwZGMxYzEmWC1BbXotU2lnbmVkSGVhZGVycz1ob3N0JnJlc3BvbnNlLWNvbnRlbnQtdHlwZT1pbWFnZSUyRnBuZyJ9.lX84u3T0cjnE4gElHdzvCoEaQvx6oupG10j3E3Rp_kQ',
        '17970': 'https://private-user-images.githubusercontent.com/59412803/740213840-3c73ec0e-67ba-4de1-990c-c60df4237b78.png?jwt=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTUiLCJleHAiOjE3OTcxNjE2MDUsIm5iZiI6MTc5NzE2MTMwNSwicGF0aCI6Ii81OTQxMjgwMy83NDAyMTM4NDAtM2M3M2VjMGUtNjdiYS00ZGUxLTk5MGMtYzYwZGY0MjM3Yjc4LnBuZz9YLUFtei1BbGdvcml0aG09QVdTNC1ITUFDLVNIQTI1NiZYLUFtei1DcmVkZW50aWFsPUFLSUFWQ09EWUxTQTUzUFFLNFpBJTJGMjAyNjEyMTMlMkZ1cy1lYXN0LTElMkZzMyUyRmF3czRfcmVxdWVzdCZYLUFtei1EYXRlPTIwMjYxMjEzVDExMjgyNVomWC1BbXotRXhwaXJlcz0zMDAmWC1BbXotU2lnbmF0dXJlPTRjNmM4ZjVkZjE1Mjk3NDA0OGNiYjgwMWExNDNkMWVmZGQzMmYwZjkwODY0ZmE5MWZmZjEyOWI5OGMyYzVhMmQmWC1BbXotU2lnbmVkSGVhZGVycz1ob3N0JnJlc3BvbnNlLWNvbnRlbnQtdHlwZT1pbWFnZSUyRnBuZyJ9._iM6BjuKghV1MOwn2oMeMnRYYzmblU91HEZBFpy8d08',
        '11171': 'https://private-user-images.githubusercontent.com/59412803/740213845-b8e48e1d-a8c1-4f48-91af-63412dd2678d.png?jwt=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTUiLCJleHAiOjE3OTcxNjE2MDUsIm5iZiI6MTc5NzE2MTMwNSwicGF0aCI6Ii81OTQxMjgwMy83NDAyMTM4NDUtYjhlNDhlMWQtYThjMS00ZjQ4LTkxYWYtNjM0MTJkZDI2NzhkLnBuZz9YLUFtei1BbGdvcml0aG09QVdTNC1ITUFDLVNIQTI1NiZYLUFtei1DcmVkZW50aWFsPUFLSUFWQ09EWUxTQTUzUFFLNFpBJTJGMjAyNjEyMTMlMkZ1cy1lYXN0LTElMkZzMyUyRmF3czRfcmVxdWVzdCZYLUFtei1EYXRlPTIwMjYxMjEzVDExMjgyNVomWC1BbXotRXhwaXJlcz0zMDAmWC1BbXotU2lnbmF0dXJlPTllMGNiYTllOGRmNjczYjhhZTI1Y2FhMzljMzNkYTE0ZTA2NDY0YzBmODc1MTEyODI0MjNiN2MwZGZhOTBmYzAmWC1BbXotU2lnbmVkSGVhZGVycz1ob3N0JnJlc3BvbnNlLWNvbnRlbnQtdHlwZT1pbWFnZSUyRnBuZyJ9.xcu2V70a1mMTgJW_2q_I3LzwH2aofOdVkyO7l8XMnqA',
        '11172': 'https://private-user-images.githubusercontent.com/59412803/740213838-143d06ce-3e6f-4764-a5ee-971379b3fe4b.png?jwt=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTUiLCJleHAiOjE3OTcxNjE2MDUsIm5iZiI6MTc5NzE2MTMwNSwicGF0aCI6Ii81OTQxMjgwMy83NDAyMTM4MzgtMTQzZDA2Y2UtM2U2Zi00NzY0LWE1ZWUtOTcxMzc5YjNmZTRiLnBuZz9YLUFtei1BbGdvcml0aG09QVdTNC1ITUFDLVNIQTI1NiZYLUFtei1DcmVkZW50aWFsPUFLSUFWQ09EWUxTQTUzUFFLNFpBJTJGMjAyNjEyMTMlMkZ1cy1lYXN0LTElMkZzMyUyRmF3czRfcmVxdWVzdCZYLUFtei1EYXRlPTIwMjYxMjEzVDExMjgyNVomWC1BbXotRXhwaXJlcz0zMDAmWC1BbXotU2lnbmF0dXJlPTVlYWQxYzEzYTRkM2IzNzE2ODcwZjUxZjEwODY0YzU0NDVjZmY0MDdiZDUzY2QwZDQyMTE4ZGVmMDYwNzZkYzMmWC1BbXotU2lnbmVkSGVhZGVycz1ob3N0JnJlc3BvbnNlLWNvbnRlbnQtdHlwZT1pbWFnZSUyRnBuZyJ9.USaFyIERfzxp3mAhZzsFISH2oCws3gxFvQBolpTEs5I',
        '11173': 'https://private-user-images.githubusercontent.com/59412803/740213842-093fcb78-943c-4267-baca-fe4204e91443.png?jwt=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTUiLCJleHAiOjE3OTcxNjE2MDUsIm5iZiI6MTc5NzE2MTMwNSwicGF0aCI6Ii81OTQxMjgwMy83NDAyMTM4NDItMDkzZmNiNzgtOTQzYy00MjY3LWJhY2EtZmU0MjA0ZTkxNDQzLnBuZz9YLUFtei1BbGdvcml0aG09QVdTNC1ITUFDLVNIQTI1NiZYLUFtei1DcmVkZW50aWFsPUFLSUFWQ09EWUxTQTUzUFFLNFpBJTJGMjAyNjEyMTMlMkZ1cy1lYXN0LTElMkZzMyUyRmF3czRfcmVxdWVzdCZYLUFtei1EYXRlPTIwMjYxMjEzVDExMjgyNVomWC1BbXotRXhwaXJlcz0zMDAmWC1BbXotU2lnbmF0dXJlPTA4MTU0MmY0MjgzOWQwOWE3OWZhZDhjNTUxNmExYzc5Zjk1ZGVkOWMwMzkzNDczNDI4M2Y2ODE1YzU2MGFjYTYmWC1BbXotU2lnbmVkSGVhZGVycz1ob3N0JnJlc3BvbnNlLWNvbnRlbnQtdHlwZT1pbWFnZSUyRnBuZyJ9.ik3UrVbDXFmfdQ-IbZE-8v4Y5OamTrWb-baawopM1Us',
        '11174': 'https://private-user-images.githubusercontent.com/59412803/740213837-c7695d0b-ae04-4cdf-818a-8d1d0116ca26.png?jwt=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTUiLCJleHAiOjE3OTcxNjE2MDUsIm5iZiI6MTc5NzE2MTMwNSwicGF0aCI6Ii81OTQxMjgwMy83NDAyMTM4MzctYzc2OTVkMGItYWUwNC00Y2RmLTgxOGEtOGQxZDAxMTZjYTI2LnBuZz9YLUFtei1BbGdvcml0aG09QVdTNC1ITUFDLVNIQTI1NiZYLUFtei1DcmVkZW50aWFsPUFLSUFWQ09EWUxTQTUzUFFLNFpBJTJGMjAyNjEyMTMlMkZ1cy1lYXN0LTElMkZzMyUyRmF3czRfcmVxdWVzdCZYLUFtei1EYXRlPTIwMjYxMjEzVDExMjgyNVomWC1BbXotRXhwaXJlcz0zMDAmWC1BbXotU2lnbmF0dXJlPTEzYTU4ZWZjMWQyYzgxZGZlNzA5YzQ0NGUwZjgzMzQ2NTBhY2NlNjBlYTUzYjcwMmZiN2I1OGFhMzMyNmE3M2YmWC1BbXotU2lnbmVkSGVhZGVycz1ob3N0JnJlc3BvbnNlLWNvbnRlbnQtdHlwZT1pbWFnZSUyRnBuZyJ9.v5mVyVLA4fCSZlPbp1sM7jOyRWG2gtp-Y8siG1dDchY',
        '11175': 'https://private-user-images.githubusercontent.com/59412803/740213843-b1cc7e4e-1f8e-4629-ad0d-94dd8526932b.png?jwt=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTUiLCJleHAiOjE3OTcxNjE2MDUsIm5iZiI6MTc5NzE2MTMwNSwicGF0aCI6Ii81OTQxMjgwMy83NDAyMTM4NDMtYjFjYzdlNGUtMWY4ZS00NjI5LWFkMGQtOTRkZDg1MjY5MzJiLnBuZz9YLUFtei1BbGdvcml0aG09QVdTNC1ITUFDLVNIQTI1NiZYLUFtei1DcmVkZW50aWFsPUFLSUFWQ09EWUxTQTUzUFFLNFpBJTJGMjAyNjEyMTMlMkZ1cy1lYXN0LTElMkZzMyUyRmF3czRfcmVxdWVzdCZYLUFtei1EYXRlPTIwMjYxMjEzVDExMjgyNVomWC1BbXotRXhwaXJlcz0zMDAmWC1BbXotU2lnbmF0dXJlPTYyZTQ2MjZiNTE3YjAyNzUyNGE5NTU4ZjMzZTQ4YTg4ODBmMjNlNmIwNWZiYWQ4ZDBmMWRiNWU2OGViY2Y4YzcmWC1BbXotU2lnbmVkSGVhZGVycz1ob3N0JnJlc3BvbnNlLWNvbnRlbnQtdHlwZT1pbWFnZSUyRnBuZyJ9.zR-rpdtZjYI-8Km86WE45iyKH_GpEaa9heEjuGQ6-fE',
        '11176': 'https://private-user-images.githubusercontent.com/59412803/740213841-22898639-95a2-4cf8-aec3-5072a55efe29.png?jwt=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTUiLCJleHAiOjE3OTcxNjE2MDUsIm5iZiI6MTc5NzE2MTMwNSwicGF0aCI6Ii81OTQxMjgwMy83NDAyMTM4NDEtMjI4OTg2MzktOTVhMi00Y2Y4LWFlYzMtNTA3MmE1NWVmZTI5LnBuZz9YLUFtei1BbGdvcml0aG09QVdTNC1ITUFDLVNIQTI1NiZYLUFtei1DcmVkZW50aWFsPUFLSUFWQ09EWUxTQTUzUFFLNFpBJTJGMjAyNjEyMTMlMkZ1cy1lYXN0LTElMkZzMyUyRmF3czRfcmVxdWVzdCZYLUFtei1EYXRlPTIwMjYxMjEzVDExMjgyNVomWC1BbXotRXhwaXJlcz0zMDAmWC1BbXotU2lnbmF0dXJlPWUzYzdjOWYzNGY2YzMzZDkwZjc4NmE3YmIyYjM4OGMzNGZmYmZlYThkNGYxOWRhZDkzMmJhODU5YThkMGNlZWQmWC1BbXotU2lnbmVkSGVhZGVycz1ob3N0JnJlc3BvbnNlLWNvbnRlbnQtdHlwZT1pbWFnZSUyRnBuZyJ9.kOQcSeNKvARe3qaFR2jhzCtF1U2R0FRywzsqW9qziJc',
        '11177': 'https://private-user-images.githubusercontent.com/59412803/740213839-8ada0267-0422-4dc8-847b-621e905055b6.png?jwt=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTUiLCJleHAiOjE3OTcxNjE2MDUsIm5iZiI6MTc5NzE2MTMwNSwicGF0aCI6Ii81OTQxMjgwMy83NDAyMTM4MzktOGFkYTAyNjctMDQyMi00ZGM4LTg0N2ItNjIxZTkwNTA1NWI2LnBuZz9YLUFtei1BbGdvcml0aG09QVdTNC1ITUFDLVNIQTI1NiZYLUFtei1DcmVkZW50aWFsPUFLSUFWQ09EWUxTQTUzUFFLNFpBJTJGMjAyNjEyMTMlMkZ1cy1lYXN0LTElMkZzMyUyRmF3czRfcmVxdWVzdCZYLUFtei1EYXRlPTIwMjYxMjEzVDExMjgyNVomWC1BbXotRXhwaXJlcz0zMDAmWC1BbXotU2lnbmF0dXJlPTIxYTRkOTQzY2MzMzk1MzRjMjQ1Njg1M2IzMDI0YmU2YmRmMDY0YjU4NDU4Mzg3MTdkY2I1NWRiZGRhNDczNDcmWC1BbXotU2lnbmVkSGVhZGVycz1ob3N0JnJlc3BvbnNlLWNvbnRlbnQtdHlwZT1pbWFnZSUyRnBuZyJ9.syD6h96DGJb7B9e60AYA0YEH93IVgAOCNDIUqE-pNCs',
        '11170': 'https://private-user-images.githubusercontent.com/59412803/740213846-d4d3804e-fe75-4e9d-8873-1441fc23be9e.png?jwt=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTUiLCJleHAiOjE3OTcxNjE2MDUsIm5iZiI6MTc5NzE2MTMwNSwicGF0aCI6Ii81OTQxMjgwMy83NDAyMTM4NDYtZDRkMzgwNGUtZmU3NS00ZTlkLTg4NzMtMTQ0MWZjMjNiZTllLnBuZz9YLUFtei1BbGdvcml0aG09QVdTNC1ITUFDLVNIQTI1NiZYLUFtei1DcmVkZW50aWFsPUFLSUFWQ09EWUxTQTUzUFFLNFpBJTJGMjAyNjEyMTMlMkZ1cy1lYXN0LTElMkZzMyUyRmF3czRfcmVxdWVzdCZYLUFtei1EYXRlPTIwMjYxMjEzVDExMjgyNVomWC1BbXotRXhwaXJlcz0zMDAmWC1BbXotU2lnbmF0dXJlPWMwYjNjYjMzM2UxY2VhZWFjYzEwOGExMTc1NjM4ZWZkMmU1YWE1NDcyNWEyYjc5YjNkMTU5ZjAyNDc1M2NkMWQmWC1BbXotU2lnbmVkSGVhZGVycz1ob3N0JnJlc3BvbnNlLWNvbnRlbnQtdHlwZT1pbWFnZSUyRnBuZyJ9.pIjiCXIjWfm3oe0GGGdkuTjvIcd0xeHuCD2MfZ_tmJg',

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
