/**
 * upload-zone.js — Drag-and-drop file upload enhancement for detect.html.
 * Enhances any element with class .upload-zone that wraps a file input.
 */
(function () {
    'use strict';

    var zone = document.querySelector('.upload-zone');
    if (!zone) return;

    var input = zone.querySelector('input[type="file"]');

    function prevent(e) {
        e.preventDefault();
        e.stopPropagation();
    }

    ['dragenter', 'dragover'].forEach(function (evt) {
        zone.addEventListener(evt, function (e) {
            prevent(e);
            zone.classList.add('drag-over');
        });
    });

    ['dragleave', 'drop'].forEach(function (evt) {
        zone.addEventListener(evt, function (e) {
            prevent(e);
            zone.classList.remove('drag-over');
        });
    });

    zone.addEventListener('drop', function (e) {
        prevent(e);
        if (input && e.dataTransfer.files.length > 0) {
            input.files = e.dataTransfer.files;

            // Trigger change event so Django/JS preview handlers pick it up
            var changeEvent = new Event('change', { bubbles: true });
            input.dispatchEvent(changeEvent);

            // Show filename
            var nameEl = zone.querySelector('.upload-zone__filename');
            if (nameEl) {
                nameEl.textContent = e.dataTransfer.files[0].name;
                nameEl.style.display = 'block';
            }
        }
    });

    // Click-to-browse
    zone.addEventListener('click', function (e) {
        if (e.target !== input) {
            input.click();
        }
    });

    if (input) {
        input.addEventListener('change', function () {
            var nameEl = zone.querySelector('.upload-zone__filename');
            if (nameEl && input.files.length > 0) {
                nameEl.textContent = input.files[0].name;
                nameEl.style.display = 'block';
            }
        });
    }
})();
