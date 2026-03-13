// ==UserScript==
// @name         Torn Blur Player Names
// @namespace    http://tampermonkey.net/
// @version      1.4
// @description  Blur username pemain di Torn + hide elements
// @match        https://www.torn.com/*
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    function blurUsernames(root = document) {

        // Blur username di link profile
        const players = root.querySelectorAll("a[href*='profiles.php']");

        players.forEach(player => {
            if (!player.dataset.blurred) {
                player.style.filter = "blur(5px)";
                player.style.userSelect = "none";
                player.dataset.blurred = "true";
            }
        });

        // Blur username sendiri di header
        const myUsername = root.querySelector("#skip-to-content");

        if (myUsername && !myUsername.dataset.blurred) {
            myUsername.style.filter = "blur(5px)";
            myUsername.style.userSelect = "none";
            myUsername.dataset.blurred = "true";
        }

        // Hapus div .user.name
        const userDivs = root.querySelectorAll(".user.name");

        userDivs.forEach(div => {
            div.remove();
        });

        // Hapus <ul class="info-table">
        const infoTables = root.querySelectorAll("ul.info-table");

        infoTables.forEach(table => {
            table.remove();
        });

    }

    // run pertama
    blurUsernames();

    // observer untuk perubahan DOM (instant)
    const observer = new MutationObserver((mutations) => {
        mutations.forEach(mutation => {
            mutation.addedNodes.forEach(node => {
                if (node.nodeType === 1) {
                    blurUsernames(node);
                }
            });
        });
    });

    observer.observe(document.body, {
        childList: true,
        subtree: true
    });

})();
