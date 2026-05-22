/**
 * detection-ring.js — Draws and animates an SVG detection ring on result.html.
 * Reads confidence from data-confidence attribute (0..1 float).
 * Ring color matches severity: green ≥0.7, amber ≥0.4, red <0.4.
 */
(function () {
    'use strict';

    var containers = document.querySelectorAll('.detection-overlay');
    if (!containers.length) return;

    containers.forEach(function (container) {
        var confidence = parseFloat(container.getAttribute('data-confidence') || '0');
        var img = container.querySelector('img');
        if (!img) return;

        function createRing() {
            var w = img.offsetWidth;
            var h = img.offsetHeight;
            var size = Math.min(w, h) * 0.7;
            var r = size / 2 - 4;
            var circumference = 2 * Math.PI * r;

            // Color based on severity
            var color;
            if (confidence >= 0.7) color = '#10B981';
            else if (confidence >= 0.4) color = '#F59E0B';
            else color = '#EF4444';

            var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
            svg.setAttribute('width', size);
            svg.setAttribute('height', size);
            svg.setAttribute('viewBox', '0 0 ' + size + ' ' + size);
            svg.style.position = 'absolute';
            svg.style.top = '50%';
            svg.style.left = '50%';
            svg.style.transform = 'translate(-50%, -50%)';
            svg.style.pointerEvents = 'none';

            var circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            circle.setAttribute('cx', size / 2);
            circle.setAttribute('cy', size / 2);
            circle.setAttribute('r', r);
            circle.setAttribute('class', 'detection-ring');
            circle.style.stroke = color;
            circle.style.strokeDasharray = circumference;
            circle.style.strokeDashoffset = circumference;
            circle.style.animation = 'drawRing 1.2s ease forwards 0.3s';

            svg.appendChild(circle);

            // Remove old SVG if re-creating
            var old = container.querySelector('svg');
            if (old) old.remove();

            container.appendChild(svg);
        }

        if (img.complete) {
            createRing();
        } else {
            img.addEventListener('load', createRing);
        }
    });
})();
