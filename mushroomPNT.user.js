// ==UserScript==
// @name         Грибы | ПНТ
// @namespace    http://tampermonkey.net/
// @version      1.4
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
        '11169': 'https://private-user-images.githubusercontent.com/59412803/740213844-ce82cee9-e0b6-421a-b116-cd405cf9d2ac.png?jwt=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTUiLCJleHAiOjE3OTcxNjA3MjgsIm5iZiI6MTc5NzE2MDQyOCwicGF0aCI6Ii81OTQxMjgwMy83NDAyMTM4NDQtY2U4MmNlZTktZTBiNi00MjFhLWIxMTYtY2Q0MDVjZjlkMmFjLnBuZz9YLUFtei1BbGdvcml0aG09QVdTNC1ITUFDLVNIQTI1NiZYLUFtei1DcmVkZW50aWFsPUFLSUFWQ09EWUxTQTUzUFFLNFpBJTJGMjAyNjEyMTMlMkZ1cy1lYXN0LTElMkZzMyUyRmF3czRfcmVxdWVzdCZYLUFtei1EYXRlPTIwMjYxMjEzVDExMTM0OFomWC1BbXotRXhwaXJlcz0zMDAmWC1BbXotU2lnbmF0dXJlPTg0NTY3ZThkZGNjNmNkNWRhOTI2MDUwY2I0MWM1YzdiNGI0NDAxM2M0NmI2MWYwMWU1NTk5NjQ4Y2JiNDJiNjkmWC1BbXotU2lnbmVkSGVhZGVycz1ob3N0JnJlc3BvbnNlLWNvbnRlbnQtdHlwZT1pbWFnZSUyRnBuZyJ9.CJ6kZoGmqaXeaHR_Ys7n8VKiVBe2PqabQ5r-ndLeyy0',
        '17970': 'https://private-user-images.githubusercontent.com/59412803/740213840-3c73ec0e-67ba-4de1-990c-c60df4237b78.png?jwt=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTUiLCJleHAiOjE3OTcxNjA3MjgsIm5iZiI6MTc5NzE2MDQyOCwicGF0aCI6Ii81OTQxMjgwMy83NDAyMTM4NDAtM2M3M2VjMGUtNjdiYS00ZGUxLTk5MGMtYzYwZGY0MjM3Yjc4LnBuZz9YLUFtei1BbGdvcml0aG09QVdTNC1ITUFDLVNIQTI1NiZYLUFtei1DcmVkZW50aWFsPUFLSUFWQ09EWUxTQTUzUFFLNFpBJTJGMjAyNjEyMTMlMkZ1cy1lYXN0LTElMkZzMyUyRmF3czRfcmVxdWVzdCZYLUFtei1EYXRlPTIwMjYxMjEzVDExMTM0OFomWC1BbXotRXhwaXJlcz0zMDAmWC1BbXotU2lnbmF0dXJlPWExM2VmZTU1MGE3YTM5NDBiODhlMDMzMzM5NGIxM2I3YjYxOGRjZGU5OTk1YzEzY2ZmZmI0OTdmYzZlMmQ4MmEmWC1BbXotU2lnbmVkSGVhZGVycz1ob3N0JnJlc3BvbnNlLWNvbnRlbnQtdHlwZT1pbWFnZSUyRnBuZyJ9.2qGFHC15szr0na-21kSRsre9JD1OvzXyVL0n0rJQvnM',
        '11171': 'https://private-user-images.githubusercontent.com/59412803/740213845-b8e48e1d-a8c1-4f48-91af-63412dd2678d.png?jwt=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTUiLCJleHAiOjE3OTcxNjA3MjgsIm5iZiI6MTc5NzE2MDQyOCwicGF0aCI6Ii81OTQxMjgwMy83NDAyMTM4NDUtYjhlNDhlMWQtYThjMS00ZjQ4LTkxYWYtNjM0MTJkZDI2NzhkLnBuZz9YLUFtei1BbGdvcml0aG09QVdTNC1ITUFDLVNIQTI1NiZYLUFtei1DcmVkZW50aWFsPUFLSUFWQ09EWUxTQTUzUFFLNFpBJTJGMjAyNjEyMTMlMkZ1cy1lYXN0LTElMkZzMyUyRmF3czRfcmVxdWVzdCZYLUFtei1EYXRlPTIwMjYxMjEzVDExMTM0OFomWC1BbXotRXhwaXJlcz0zMDAmWC1BbXotU2lnbmF0dXJlPTQwM2U4Mjg1ZTdjOTIyZWVmZTAxNWYyYmUzMTI2MWJjZWU4ZTUxNWI3M2UxZjNhNTg1OGM4MjQxOTY3ZDNjZjcmWC1BbXotU2lnbmVkSGVhZGVycz1ob3N0JnJlc3BvbnNlLWNvbnRlbnQtdHlwZT1pbWFnZSUyRnBuZyJ9.YCDLSksmhJbZ4fP5Iab3oAqIX1Y7_1uM2MQH9yWQclU',
        '11172': 'https://private-user-images.githubusercontent.com/59412803/740213838-143d06ce-3e6f-4764-a5ee-971379b3fe4b.png?jwt=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTUiLCJleHAiOjE3OTcxNjA3MjgsIm5iZiI6MTc5NzE2MDQyOCwicGF0aCI6Ii81OTQxMjgwMy83NDAyMTM4MzgtMTQzZDA2Y2UtM2U2Zi00NzY0LWE1ZWUtOTcxMzc5YjNmZTRiLnBuZz9YLUFtei1BbGdvcml0aG09QVdTNC1ITUFDLVNIQTI1NiZYLUFtei1DcmVkZW50aWFsPUFLSUFWQ09EWUxTQTUzUFFLNFpBJTJGMjAyNjEyMTMlMkZ1cy1lYXN0LTElMkZzMyUyRmF3czRfcmVxdWVzdCZYLUFtei1EYXRlPTIwMjYxMjEzVDExMTM0OFomWC1BbXotRXhwaXJlcz0zMDAmWC1BbXotU2lnbmF0dXJlPTI2YTcxYWJjNGVhZTNiNWY4OTRmNDgyOWExNTI5MDkzMTAyMTAwZWRjOTY0OTljYTc5NmUwZDVlN2E1OGI0ZmUmWC1BbXotU2lnbmVkSGVhZGVycz1ob3N0JnJlc3BvbnNlLWNvbnRlbnQtdHlwZT1pbWFnZSUyRnBuZyJ9.6fqgL88DW-ZKTLDdJkO8eueLNBFZF0kaaDpw2UJK8VM',
        '11173': 'https://private-user-images.githubusercontent.com/59412803/740213842-093fcb78-943c-4267-baca-fe4204e91443.png?jwt=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTUiLCJleHAiOjE3OTcxNjA3MjgsIm5iZiI6MTc5NzE2MDQyOCwicGF0aCI6Ii81OTQxMjgwMy83NDAyMTM4NDItMDkzZmNiNzgtOTQzYy00MjY3LWJhY2EtZmU0MjA0ZTkxNDQzLnBuZz9YLUFtei1BbGdvcml0aG09QVdTNC1ITUFDLVNIQTI1NiZYLUFtei1DcmVkZW50aWFsPUFLSUFWQ09EWUxTQTUzUFFLNFpBJTJGMjAyNjEyMTMlMkZ1cy1lYXN0LTElMkZzMyUyRmF3czRfcmVxdWVzdCZYLUFtei1EYXRlPTIwMjYxMjEzVDExMTM0OFomWC1BbXotRXhwaXJlcz0zMDAmWC1BbXotU2lnbmF0dXJlPTAxNDE5MzNmMDA2MDhiYzdkZDUwNTZlMDY5NGQ3Nzg1NWU0NTQ4M2VhMjU1NmI5NmM1YzZlYzY4M2E0N2JiNjQmWC1BbXotU2lnbmVkSGVhZGVycz1ob3N0JnJlc3BvbnNlLWNvbnRlbnQtdHlwZT1pbWFnZSUyRnBuZyJ9.s9rT0w9SoQpP-OLQok9M31CCZ--VNwpmsEYAahOjNV8',
        '11174': 'https://private-user-images.githubusercontent.com/59412803/740213837-c7695d0b-ae04-4cdf-818a-8d1d0116ca26.png?jwt=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTUiLCJleHAiOjE3OTcxNjA3MjgsIm5iZiI6MTc5NzE2MDQyOCwicGF0aCI6Ii81OTQxMjgwMy83NDAyMTM4MzctYzc2OTVkMGItYWUwNC00Y2RmLTgxOGEtOGQxZDAxMTZjYTI2LnBuZz9YLUFtei1BbGdvcml0aG09QVdTNC1ITUFDLVNIQTI1NiZYLUFtei1DcmVkZW50aWFsPUFLSUFWQ09EWUxTQTUzUFFLNFpBJTJGMjAyNjEyMTMlMkZ1cy1lYXN0LTElMkZzMyUyRmF3czRfcmVxdWVzdCZYLUFtei1EYXRlPTIwMjYxMjEzVDExMTM0OFomWC1BbXotRXhwaXJlcz0zMDAmWC1BbXotU2lnbmF0dXJlPWJiMjc4OTI5OWQ5NTQ0MDhhZDU4ZjM3OTg5NDNhMmI4ODhlNmU3ZWUyNThhYWQ4MzJlZDQwZjc4YjA2MjIxM2QmWC1BbXotU2lnbmVkSGVhZGVycz1ob3N0JnJlc3BvbnNlLWNvbnRlbnQtdHlwZT1pbWFnZSUyRnBuZyJ9.OXIJF0eaPyWSeu809w1Qov0wIe_8pNv00EZCYqc5VMo',
        '11175': 'https://private-user-images.githubusercontent.com/59412803/740213843-b1cc7e4e-1f8e-4629-ad0d-94dd8526932b.png?jwt=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTUiLCJleHAiOjE3OTcxNjA3MjgsIm5iZiI6MTc5NzE2MDQyOCwicGF0aCI6Ii81OTQxMjgwMy83NDAyMTM4NDMtYjFjYzdlNGUtMWY4ZS00NjI5LWFkMGQtOTRkZDg1MjY5MzJiLnBuZz9YLUFtei1BbGdvcml0aG09QVdTNC1ITUFDLVNIQTI1NiZYLUFtei1DcmVkZW50aWFsPUFLSUFWQ09EWUxTQTUzUFFLNFpBJTJGMjAyNjEyMTMlMkZ1cy1lYXN0LTElMkZzMyUyRmF3czRfcmVxdWVzdCZYLUFtei1EYXRlPTIwMjYxMjEzVDExMTM0OFomWC1BbXotRXhwaXJlcz0zMDAmWC1BbXotU2lnbmF0dXJlPWRmZTI4NWE5Njc1NGY1MDU3MTEwMzBmOWM0NWE0MjRhZmJhMjQ4NWIyNDY4OTg0Zjc3NDgzZWJjYWEzNzU4M2ImWC1BbXotU2lnbmVkSGVhZGVycz1ob3N0JnJlc3BvbnNlLWNvbnRlbnQtdHlwZT1pbWFnZSUyRnBuZyJ9.flvOcuHYo9PAZ8Nn-9BUkhz9HjPR94do03O6BzeLhf4',
        '11176': 'https://private-user-images.githubusercontent.com/59412803/740213841-22898639-95a2-4cf8-aec3-5072a55efe29.png?jwt=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTUiLCJleHAiOjE3OTcxNjA3MjgsIm5iZiI6MTc5NzE2MDQyOCwicGF0aCI6Ii81OTQxMjgwMy83NDAyMTM4NDEtMjI4OTg2MzktOTVhMi00Y2Y4LWFlYzMtNTA3MmE1NWVmZTI5LnBuZz9YLUFtei1BbGdvcml0aG09QVdTNC1ITUFDLVNIQTI1NiZYLUFtei1DcmVkZW50aWFsPUFLSUFWQ09EWUxTQTUzUFFLNFpBJTJGMjAyNjEyMTMlMkZ1cy1lYXN0LTElMkZzMyUyRmF3czRfcmVxdWVzdCZYLUFtei1EYXRlPTIwMjYxMjEzVDExMTM0OFomWC1BbXotRXhwaXJlcz0zMDAmWC1BbXotU2lnbmF0dXJlPWQwMTc4MmFhMzc0OWFkN2Y0N2VlNzRhNmQxZjYzMDdmYjJhNjk3ZjQ5MDAyNzY2MWJiOWRjY2U2ZjY3M2UxZDUmWC1BbXotU2lnbmVkSGVhZGVycz1ob3N0JnJlc3BvbnNlLWNvbnRlbnQtdHlwZT1pbWFnZSUyRnBuZyJ9.ZjLl-KL8QwE0n1dSFixmMWFepfIlQoMtmVggg6tvlP4',
        '11177': 'https://private-user-images.githubusercontent.com/59412803/740213839-8ada0267-0422-4dc8-847b-621e905055b6.png?jwt=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTUiLCJleHAiOjE3OTcxNjA3MjgsIm5iZiI6MTc5NzE2MDQyOCwicGF0aCI6Ii81OTQxMjgwMy83NDAyMTM4MzktOGFkYTAyNjctMDQyMi00ZGM4LTg0N2ItNjIxZTkwNTA1NWI2LnBuZz9YLUFtei1BbGdvcml0aG09QVdTNC1ITUFDLVNIQTI1NiZYLUFtei1DcmVkZW50aWFsPUFLSUFWQ09EWUxTQTUzUFFLNFpBJTJGMjAyNjEyMTMlMkZ1cy1lYXN0LTElMkZzMyUyRmF3czRfcmVxdWVzdCZYLUFtei1EYXRlPTIwMjYxMjEzVDExMTM0OFomWC1BbXotRXhwaXJlcz0zMDAmWC1BbXotU2lnbmF0dXJlPWRkMWM1MGU4MjQzYzc1MDNhZDdjOTM3YjM2ODEyOGRmZGUzYjNiYzVjNGNjZTRlMGZlZTMyNmYyOTVlOTRkOWUmWC1BbXotU2lnbmVkSGVhZGVycz1ob3N0JnJlc3BvbnNlLWNvbnRlbnQtdHlwZT1pbWFnZSUyRnBuZyJ9.GmoeD9zGZ41Sg-ze_w-2e-2WSU815QhIUd-mcovv6jI',
        '11170': 'https://private-user-images.githubusercontent.com/59412803/740213846-d4d3804e-fe75-4e9d-8873-1441fc23be9e.png?jwt=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTUiLCJleHAiOjE3OTcxNjA3MjgsIm5iZiI6MTc5NzE2MDQyOCwicGF0aCI6Ii81OTQxMjgwMy83NDAyMTM4NDYtZDRkMzgwNGUtZmU3NS00ZTlkLTg4NzMtMTQ0MWZjMjNiZTllLnBuZz9YLUFtei1BbGdvcml0aG09QVdTNC1ITUFDLVNIQTI1NiZYLUFtei1DcmVkZW50aWFsPUFLSUFWQ09EWUxTQTUzUFFLNFpBJTJGMjAyNjEyMTMlMkZ1cy1lYXN0LTElMkZzMyUyRmF3czRfcmVxdWVzdCZYLUFtei1EYXRlPTIwMjYxMjEzVDExMTM0OFomWC1BbXotRXhwaXJlcz0zMDAmWC1BbXotU2lnbmF0dXJlPTE2Y2Q1NWI3YzRiOTFmNDE5MDE3MDAzNjQ1ODM2Mzc5ZTE2MTkzYWMxYmIxNTkzNTA0MjU2MzJmNGFiZTM4ODgmWC1BbXotU2lnbmVkSGVhZGVycz1ob3N0JnJlc3BvbnNlLWNvbnRlbnQtdHlwZT1pbWFnZSUyRnBuZyJ9.ACQls_1-oEPG17ZYHmSYb1VhPeFpWjdkMSnQ-uz2RYU',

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
