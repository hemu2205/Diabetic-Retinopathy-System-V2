/**
 * table-sort.js — Lightweight sortable table headers.
 * Works on any table with class .table-sortable.
 * Sorts by text content. Detects numeric values automatically.
 */
(function () {
    'use strict';

    var tables = document.querySelectorAll('.table-sortable');

    tables.forEach(function (table) {
        var headers = table.querySelectorAll('thead th');
        var tbody = table.querySelector('tbody');
        if (!tbody) return;

        headers.forEach(function (th, colIndex) {
            if (th.hasAttribute('data-no-sort')) return;

            // Add sort icon
            var icon = document.createElement('span');
            icon.className = 'sort-icon';
            icon.textContent = ' ↕';
            th.appendChild(icon);

            var ascending = true;

            th.addEventListener('click', function () {
                var rows = Array.from(tbody.querySelectorAll('tr'));

                // Remove active from all
                headers.forEach(function (h) { h.classList.remove('sort-active'); });
                th.classList.add('sort-active');

                rows.sort(function (a, b) {
                    var cellA = a.children[colIndex];
                    var cellB = b.children[colIndex];
                    if (!cellA || !cellB) return 0;

                    var valA = (cellA.getAttribute('data-sort') || cellA.textContent).trim();
                    var valB = (cellB.getAttribute('data-sort') || cellB.textContent).trim();

                    // Numeric check
                    var numA = parseFloat(valA);
                    var numB = parseFloat(valB);

                    if (!isNaN(numA) && !isNaN(numB)) {
                        return ascending ? numA - numB : numB - numA;
                    }

                    var cmp = valA.localeCompare(valB, undefined, { numeric: true, sensitivity: 'base' });
                    return ascending ? cmp : -cmp;
                });

                rows.forEach(function (row) {
                    tbody.appendChild(row);
                });

                // Update icon
                icon.textContent = ascending ? ' ↑' : ' ↓';

                ascending = !ascending;
            });
        });
    });
})();
