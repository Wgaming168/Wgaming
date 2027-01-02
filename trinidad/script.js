document.addEventListener('DOMContentLoaded', function() {
    const resultsContainer = document.getElementById('results-container');
    const paginationContainer = document.getElementById('page-numbers-container');
    const currentPageElement = document.getElementById('current-page');
    const totalPagesElement = document.getElementById('total-pages');
    const prevPageButton = document.getElementById('prev-page');
    const nextPageButton = document.getElementById('next-page');
    const countdownElement = document.getElementById('countdown');

    const resultsPerPage = 5;
    let currentPage = 1;

    const results = [
        { date: '02 JAN 2027', numbers: '3 2 5 7' },
        { date: '01 JAN 2027', numbers: '0 5 2 0' },
        { date: '31 DEC 2026', numbers: '5 2 0 4' },
        { date: '30 DEC 2026', numbers: '5 4 1 2' },
        { date: '29 DEC 2026', numbers: '1 8 6 0' },
        { date: '28 DEC 2026', numbers: '1 3 5 5' },
        { date: '27 DEC 2026', numbers: '0 1 7 6' },
        { date: '26 DEC 2026', numbers: '7 6 8 0' },
        { date: '25 DEC 2026', numbers: '3 4 6 9' },
        { date: '24 DEC 2026', numbers: '8 9 6 2' },
        { date: '23 DEC 2026', numbers: '0 2 9 9' },
        { date: '22 DEC 2026', numbers: '1 5 7 1' },
        { date: '21 DEC 2026', numbers: '2 1 6 5' },
        { date: '20 DEC 2026', numbers: '0 3 5 2' },
        { date: '19 DEC 2026', numbers: '3 3 0 8' },
        { date: '18 DEC 2026', numbers: '6 5 3 3' },
        { date: '17 DEC 2026', numbers: '3 6 1 7' },
        { date: '16 DEC 2026', numbers: '1 7 0 3' },
        { date: '15 DEC 2026', numbers: '1 9 5 7' },
        { date: '14 DEC 2026', numbers: '2 7 3 2' },
        { date: '13 DEC 2026', numbers: '8 1 1 5' },
        { date: '12 DEC 2026', numbers: '3 9 9 5' },
        { date: '11 DEC 2026', numbers: '7 3 8 2' },
        { date: '10 DEC 2026', numbers: '1 5 2 6' },
        { date: '09 DEC 2026', numbers: '5 2 1 9' },
        { date: '08 DEC 2026', numbers: '9 0 7 3' },
        { date: '07 DEC 2026', numbers: '9 4 1 8' },
        { date: '06 DEC 2026', numbers: '4 3 0 4' },
        { date: '05 DEC 2026', numbers: '2 8 7 5' },
        { date: '04 DEC 2026', numbers: '6 7 2 8' },
        { date: '03 DEC 2026', numbers: '2 9 5 8' },
        { date: '02 DEC 2026', numbers: '0 9 4 6' },
        { date: '01 DEC 2026', numbers: '7 4 4 9' },
        { date: '30 NOV 2026', numbers: '0 8 6 0' },
        { date: '29 NOV 2026', numbers: '5 8 8 3' },
        { date: '28 NOV 2026', numbers: '5 0 9 8' },
        { date: '27 NOV 2026', numbers: '3 1 1 8' },
        { date: '26 NOV 2026', numbers: '9 0 0 5' },
        { date: '25 NOV 2026', numbers: '2 4 7 5' },
        { date: '24 NOV 2026', numbers: '8 0 6 7' },
        { date: '23 NOV 2026', numbers: '0 9 9 5' },
        { date: '22 NOV 2026', numbers: '9 3 1 1' },
        { date: '21 NOV 2026', numbers: '1 6 5 6' },
        { date: '20 NOV 2026', numbers: '5 6 9 3' },
        { date: '19 NOV 2026', numbers: '0 1 0 9' },
        { date: '18 NOV 2026', numbers: '3 4 1 3' },
        { date: '17 NOV 2026', numbers: '3 1 3 6' },
        { date: '16 NOV 2026', numbers: '6 1 8 5' },
        { date: '15 NOV 2026', numbers: '6 4 0 6' },
        { date: '14 NOV 2026', numbers: '8 2 1 5' },
        { date: '13 NOV 2026', numbers: '0 8 6 2' },
        { date: '12 NOV 2026', numbers: '6 7 1 8' },
        { date: '11 NOV 2026', numbers: '2 2 8 0' },
        { date: '10 NOV 2026', numbers: '7 4 6 1' },
        { date: '09 NOV 2026', numbers: '6 5 7 4' },
        { date: '08 NOV 2026', numbers: '2 8 5 4' },
        { date: '07 NOV 2026', numbers: '1 1 9 8' },
        { date: '06 NOV 2026', numbers: '7 5 3 9' },
        { date: '05 NOV 2026', numbers: '2 2 9 0' },
        { date: '04 NOV 2026', numbers: '8 3 3 4' },
        { date: '03 NOV 2026', numbers: '5 0 6 5' },
        { date: '02 NOV 2026', numbers: '3 6 7 1' },
        { date: '01 NOV 2026', numbers: '4 0 8 2' },
        { date: '31 OCT 2026', numbers: '1 0 2 6' },
        { date: '30 OCT 2026', numbers: '7 4 5 1' },
        { date: '29 OCT 2026', numbers: '4 0 1 2' },
        { date: '28 OCT 2026', numbers: '3 8 1 9' },
        { date: '27 OCT 2026', numbers: '6 3 1 5' },
        { date: '26 OCT 2026', numbers: '5 4 8 6' },
        { date: '25 OCT 2026', numbers: '2 7 4 0' },
        { date: '24 OCT 2026', numbers: '9 7 8 3' },
        { date: '23 OCT 2026', numbers: '1 4 4 6' },
        { date: '22 OCT 2026', numbers: '7 5 7 9' },
        { date: '21 OCT 2026', numbers: '8 4 2 5' },
        { date: '20 OCT 2026', numbers: '6 2 1 3' },
        { date: '19 OCT 2026', numbers: '0 7 3 6' },
        { date: '18 OCT 2026', numbers: '4 6 0 9' },
        { date: '17 OCT 2026', numbers: '9 1 5 8' },
        { date: '16 OCT 2026', numbers: '7 3 9 4' },
        { date: '15 OCT 2026', numbers: '2 6 5 1' },
        { date: '14 OCT 2026', numbers: '3 8 7 2' },
        { date: '13 OCT 2026', numbers: '8 1 4 3' },
        { date: '12 OCT 2026', numbers: '5 7 0 5' },
        { date: '11 OCT 2026', numbers: '9 4 6 6' },
        { date: '10 OCT 2026', numbers: '1 8 2 0' },
        { date: '09 OCT 2026', numbers: '2 5 4 9' },
        { date: '08 OCT 2026', numbers: '6 4 1 7' },
        { date: '07 OCT 2026', numbers: '0 6 3 2' },
        { date: '06 OCT 2026', numbers: '3 5 8 8' },
        { date: '05 OCT 2026', numbers: '8 2 9 6' },
        { date: '04 OCT 2026', numbers: '7 1 5 4' },
        { date: '03 OCT 2026', numbers: '3 1 7 8' },
        { date: '02 OCT 2026', numbers: '4 8 6 2' },
        { date: '01 OCT 2026', numbers: '5 3 0 8' },
        { date: '30 SEP 2026', numbers: '4 6 2 9' },
        { date: '29 SEP 2026', numbers: '2 5 1 7' },
        { date: '28 SEP 2026', numbers: '0 7 3 6' },
        { date: '27 SEP 2026', numbers: '8 9 1 3' },
        { date: '26 SEP 2026', numbers: '4 0 8 4' },
        { date: '25 SEP 2026', numbers: '7 3 9 2' },
        { date: '24 SEP 2026', numbers: '6 1 4 0' },
        { date: '23 SEP 2026', numbers: '5 6 3 9' },
        { date: '22 SEP 2026', numbers: '2 8 7 1' },
        { date: '21 SEP 2026', numbers: '2 4 5 7' },
        { date: '20 SEP 2026', numbers: '1 7 6 3' },
        { date: '19 SEP 2026', numbers: '6 9 2 5' },
        { date: '18 SEP 2026', numbers: '3 5 4 1' },
        { date: '17 SEP 2026', numbers: '3 0 8 8' },
        { date: '16 SEP 2026', numbers: '8 7 0 4' },
        { date: '15 SEP 2026', numbers: '2 3 9 3' },
        { date: '14 SEP 2026', numbers: '4 5 1 6' },
        { date: '13 SEP 2026', numbers: '9 4 2 8' },
        { date: '12 SEP 2026', numbers: '6 1 3 7' },
        { date: '11 SEP 2026', numbers: '0 1 9 5' },
        { date: '10 SEP 2026', numbers: '8 6 0 2' },
        { date: '09 SEP 2026', numbers: '5 3 7 4' },
        { date: '08 SEP 2026', numbers: '6 9 8 2' },
        { date: '07 SEP 2026', numbers: '7 0 4 1' },
        { date: '06 SEP 2026', numbers: '2 8 6 4' },
        { date: '05 SEP 2026', numbers: '3 7 5 2' },
        { date: '04 SEP 2026', numbers: '1 9 5 0' },
        { date: '03 SEP 2026', numbers: '4 7 8 3' },
        { date: '02 SEP 2026', numbers: '9 2 7 6' },
        { date: '01 SEP 2026', numbers: '0 3 5 1' },
        { date: '31 AUGUST 2026', numbers: '6 4 9 5' },
        { date: '30 AUGUST 2026', numbers: '8 2 5 3' },
        { date: '29 AUGUST 2026', numbers: '1 6 3 7' },
        { date: '28 AUGUST 2026', numbers: '8 0 0 4' },
        { date: '27 AUGUST 2026', numbers: '9 5 7 2' },
        { date: '26 AUGUST 2026', numbers: '0 3 9 4' },
        { date: '25 AUGUST 2026', numbers: '6 3 1 2' },
        { date: '24 AUGUST 2026', numbers: '8 4 7 5' },
        { date: '23 AUGUST 2026', numbers: '9 0 2 3' },
        { date: '22 AUGUST 2026', numbers: '5 1 8 2' },
        { date: '21 AUGUST 2026', numbers: '4 7 6 3' },
        { date: '20 AUGUST 2026', numbers: '3 8 0 9' },
        { date: '19 AUGUST 2026', numbers: '9 2 1 6' },
        { date: '18 AUGUST 2026', numbers: '7 1 3 5' },
        { date: '17 AUGUST 2026', numbers: '3 6 8 5' },
        { date: '16 AUGUST 2026', numbers: '2 7 0 8' },
        { date: '15 AUGUST 2026', numbers: '1 9 5 4' },
        { date: '14 AUGUST 2026', numbers: '0 4 3 2' },
        { date: '13 AUGUST 2026', numbers: '6 8 2 9' },
        { date: '12 AUGUST 2026', numbers: '7 5 0 3' },
        { date: '11 AUGUST 2026', numbers: '8 9 4 6' },
        { date: '10 AUGUST 2026', numbers: '4 3 0 2' },
        { date: '09 AUGUST 2026', numbers: '1 1 2 5' },
        { date: '08 AUGUST 2026', numbers: '0 7 8 3' },
        { date: '07 AUGUST 2026', numbers: '2 4 3 0' },
        { date: '06 AUGUST 2026', numbers: '9 2 1 3' },
        { date: '05 AUGUST 2026', numbers: '5 7 8 9' },
        { date: '04 AUGUST 2026', numbers: '3 4 5 0' },
        { date: '03 AUGUST 2026', numbers: '7 1 2 8' },
        { date: '02 AUGUST 2026', numbers: '1 9 3 4' },
        { date: '01 AUGUST 2026', numbers: '8 2 9 5' },

        
        // Add more results here
    ];

    function loadResults(page) {
        const start = (page - 1) * resultsPerPage;
        const end = start + resultsPerPage;
        resultsContainer.innerHTML = '';
        results.slice(start, end).forEach(result => {
            const resultElement = document.createElement('div');
            resultElement.className = 'result';
            resultElement.innerHTML = `
                <div class="date">DATE <span>${result.date}</span></div>
                <div class="numbers">RESULT NUMBER <span>${result.numbers}</span></div>
                <button>More Result</button>
            `;
            resultsContainer.appendChild(resultElement);
        });

        
        renderPagination();
            }

            function renderPagination() {
                const totalPages = Math.ceil(results.length / resultsPerPage);
                totalPagesElement.textContent = totalPages;
                paginationContainer.innerHTML = '';

                const maxPagesToShow = 3;
                let startPage = Math.max(currentPage - Math.floor(maxPagesToShow / 2), 1);
                let endPage = Math.min(startPage + maxPagesToShow - 1, totalPages);

                if (endPage - startPage + 1 < maxPagesToShow) {
                    startPage = Math.max(endPage - maxPagesToShow + 1, 1);
                }

                if (currentPage > 1) {
                    const prevPage = document.createElement('a');
                    prevPage.textContent = '«';
                    prevPage.onclick = () => {
                        currentPage--;
                        loadResults(currentPage);
                    };
                    paginationContainer.appendChild(prevPage);
                }

                for (let i = startPage; i <= endPage; i++) {
                    const pageLink = document.createElement('a');
                    pageLink.textContent = i;
                    if (i === currentPage) {
                        pageLink.classList.add('active');
                    }
                    pageLink.onclick = () => {
                        currentPage = i;
                        loadResults(currentPage);
                    };
                    paginationContainer.appendChild(pageLink);
                }

                if (currentPage < totalPages) {
                    const nextPage = document.createElement('a');
                    nextPage.textContent = '»';
                    nextPage.onclick = () => {
                        currentPage++;
                        loadResults(currentPage);
                    };
                    paginationContainer.appendChild(nextPage);
                }
            }

    function startCountdown() {
        function updateCountdown() {
            const now = new Date();
            const targetTime = new Date();
            targetTime.setUTCHours(23);  // 6 AM GMT+7 is 11 PM UTC (previous day)
            targetTime.setUTCMinutes(0);
            targetTime.setUTCSeconds(0);
            if (now >= targetTime) {
                targetTime.setUTCDate(targetTime.getUTCDate() + 1); // move to the next day
            }
            const timeDiff = targetTime - now;

            const hours = Math.floor((timeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((timeDiff % (1000 * 60)) / 1000);

            countdownElement.textContent = `COUNTDOWN: ${hours}h ${minutes}m ${seconds}s`;

            if (timeDiff <= 0) {
                clearInterval(countdownInterval);
                startCountdown(); // Restart the countdown for the next cycle
            }
        }

        updateCountdown();
        const countdownInterval = setInterval(updateCountdown, 1000);
    }

    loadResults(currentPage);
    startCountdown();
    
    prevPageButton.addEventListener('click', function(event) {
                event.preventDefault();
                if (currentPage > 1) {
                    currentPage--;
                    loadResults(currentPage);
                }
            });

            nextPageButton.addEventListener('click', function(event) {
                event.preventDefault();
                const totalPages = Math.ceil(results.length / resultsPerPage);
                if (currentPage < totalPages) {
                    currentPage++;
                    loadResults(currentPage);
                }
            });
});
