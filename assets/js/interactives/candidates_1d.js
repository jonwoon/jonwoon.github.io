document.addEventListener('DOMContentLoaded', function () {
    const canvas = document.getElementById('myCanvas');
    const ctx = canvas.getContext('2d');
    const resetCanvasButton = document.getElementById('resetCanvasButton');
    const addCandidateButton = document.getElementById('addCandidateButton');
    const distributionSelect = document.getElementById('distributionSelect');
    const tableBody = document.getElementById('candidateTable').getElementsByTagName('tbody')[0];

    // Set the canvas size
    canvas.width = 600;
    canvas.height = 200;

    const MAX_CANDIDATES = 5;
    const MAX_COL_HEIGHT = 0.5;
    const CAND_HEIGHT = 0.75;
    const DEFAULT_VARIANCE = 10;
    const UNIFORM_HEIGHT = 0.75 * MAX_COL_HEIGHT * canvas.height;

    var voterHeights = new Array(101).fill(UNIFORM_HEIGHT); // Array to store voter heights

    let currentHue = Math.floor(Math.random() * 360); // Random starting hue

    var currentCandidateIndex = 0;
    var candidatePositions = [];
    var candidateColors = ['#5a9cb6', '#FF8A66', '#4CBFAA', '#FFD07F', '#B8AEE6'];


    var isDragging = false;
    var draggedCandidateIndex = -1;

    var candidateLabels = ['Alex', 'Billy', 'Chris', 'Dan', 'Eve'];
    var alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

    initializeLabels(MAX_CANDIDATES);
    calculateUniformDistribution();
    drawInitialRectangles('white'); // Draw white rectangles on initial load
    // console.log(voterHeights);


    function initializeLabels(MAX_CANDIDATES) {
        for (let i = 0; i < MAX_CANDIDATES; i++) {
            // console.log(candidateLabels[i]);
            if (candidateLabels[i] == null) {
                candidateLabels[i] = alphabet[i] || 'X'; // Default to 'X' if alphabet runs out
            }
        }
        // console.log(candidateLabels);
    }

    function calculateUniformDistribution() {
        voterHeights.fill(UNIFORM_HEIGHT);
    }

    function calculateUnimodalDistribution() {
        var peak = MAX_COL_HEIGHT * canvas.height;
        var midPoint = Math.floor(voterHeights.length / 2);
        for (let i = 0; i < voterHeights.length; i++) {
            var distanceFromMid = Math.abs(midPoint - i);
            var uheight = peak - (peak / midPoint) * distanceFromMid;
            voterHeights[i] = uheight;
        }
    }

    function calculateBimodalDistribution() {
        var peakHeight = MAX_COL_HEIGHT * canvas.height;
        var baseHeight = 0.1 * canvas.height; // 10% of the total canvas height
    
        for (let i = 0; i < voterHeights.length; i++) {
            if (i <= 25) {
                voterHeights[i] = baseHeight + ((peakHeight - baseHeight) / 25 * i);
            } else if (i <= 50) {
                voterHeights[i] = peakHeight - ((peakHeight - baseHeight) / 25 * (i - 25));
            } else if (i <= 75) {
                voterHeights[i] = baseHeight + ((peakHeight - baseHeight) / 25 * (i - 50));
            } else {
                voterHeights[i] = peakHeight - ((peakHeight - baseHeight) / 25 * (i - 75));
            }
        }
    }

    function randomNormal(mean, stdDev) {
        // Function to generate a random number from a normal distribution
        // This is a simple implementation and can be replaced with a more accurate one if needed
        var u = 1 - Math.random();
        var v = 1 - Math.random();
        return mean + stdDev * Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
    }

    function calculateRandomWalkDistribution(variance) {
        var maxPossibleHeight = MAX_COL_HEIGHT * canvas.height;
        var currentHeight = Math.random() * maxPossibleHeight;

        voterHeights[0] = currentHeight;

        for (let i = 1; i < voterHeights.length; i++) {
            currentHeight += randomNormal(0, variance);
            // Censor the height to stay within 0 and maxPossibleHeight
            currentHeight = Math.max(0, Math.min(currentHeight, maxPossibleHeight));
            voterHeights[i] = currentHeight;
        }
    }

    function redrawCanvas() {
        drawRectangles();
        updateCandidateTable();
    
        for (let i = 0; i < candidatePositions.length; i++) {
            drawCandidate(candidatePositions[i], i);
        }

        // console.log(candidateColors);
    }

    function drawInitialRectangles() {
        ctx.translate(0.5, 0.5);

        ctx.clearRect(-0.5, -0.5, canvas.width, canvas.height);
        ctx.strokeStyle = 'black';
        ctx.lineWidth = 1;

        for (var i = 0; i < voterHeights.length; i++) {
            let x = i * 6;
            let height = voterHeights[i];
            let y = canvas.height - height; // Start drawing from the bottom of the canvas
            let width = 5;
            ctx.fillStyle = 'white';
            ctx.fillRect(x, y, width, height);
            ctx.strokeRect(x, y, width, height);
            // console.log(height);
        }

        ctx.translate(-0.5, -0.5);
    }

    function drawRectangles() {
        ctx.translate(0.5, 0.5);
        ctx.clearRect(-0.5, -0.5, canvas.width, canvas.height);
        ctx.strokeStyle = 'black';
        ctx.lineWidth = 1;
    
        for (let i = 0; i < voterHeights.length; i++) {
            let x = i * 6;
            let height = voterHeights[i];
            let y = canvas.height - height;
            let width = 5;
    
            // Determine the color based on the closest candidate(s)
            let closestCandidates = findClosestCandidates(i);
            if (closestCandidates.length === 1 || candidatePositions.length < 2) {
                // Single closest candidate, use their color
                ctx.fillStyle = candidateColors[closestCandidates[0]];
            } else {
                // Tied, use alternating pattern
                ctx.fillStyle = createAlternatingColorsPattern(closestCandidates, width, height);
            }
    
            ctx.fillRect(x, y, width, height);
            ctx.strokeRect(x, y, width, height);
            // console.log(height);
        }
    
        ctx.translate(-0.5, -0.5);
    }
    
    function drawCandidate(position, index) {
        var x = position * 6 + 3 - 0.5;
        var lineHeight = canvas.height * CAND_HEIGHT;
        var color = candidateColors[index];
    
        // Draw label
        var label = candidateLabels[index] || alphabet[index];
        ctx.font = '14px Arial';
        var textWidth = ctx.measureText(label).width;
        var labelX = x - textWidth / 2; // Adjust to center over the triangle
        var labelY = canvas.height - (lineHeight) - 10; // Adjust Y position as needed
        ctx.fillStyle = 'black';
        ctx.fillText(label, labelX, labelY);

        // Draw vertical line
        ctx.beginPath();
        ctx.moveTo(x, canvas.height);
        ctx.lineTo(x, canvas.height - lineHeight);
        ctx.strokeStyle = 'black';
        ctx.lineWidth = 1;
        ctx.stroke();
    
        // Draw triangle 
        var triangleBase = 20; // Width of 3 rectangles (5px each)
        var triangleHeight = triangleBase * Math.sqrt(3) / 2; // Calculate height of equilateral triangle
        ctx.beginPath();
        ctx.moveTo(x - triangleBase / 2, canvas.height - lineHeight);
        ctx.lineTo(x + triangleBase / 2, canvas.height - lineHeight);
        ctx.lineTo(x, canvas.height - lineHeight + triangleHeight); // Flip the vertex downwards
        ctx.closePath();
        ctx.fillStyle = color;
        ctx.fill();
    }
    
    function updateCandidatePosition(event, index) {
        var rect = canvas.getBoundingClientRect();
        var x = event.clientX - rect.left;
        var candidatePosition = Math.round(x / 6);
    
        if (!isPositionTaken(candidatePosition, index)) {
            candidatePositions[index] = candidatePosition;
            updateCandidateTable(); // Update the table with new positions
            redrawCanvas();
        }
    }

    function updateCandidateTable() {
        var voteShares = calculateVoteShares();
        var ranks = calculateRanks(voteShares);
    
        // Sort candidates by rank
        var sortedCandidates = candidatePositions
            .map((position, index) => ({ position, index, rank: ranks[index], voteShare: voteShares[index] }))
            .sort((a, b) => parseInt(a.rank) - parseInt(b.rank));
    
        var tableBody = document.getElementById('candidateTable').getElementsByTagName('tbody')[0];
        tableBody.innerHTML = '';
    
        sortedCandidates.forEach(candidate => {
            var row = tableBody.insertRow();
            row.setAttribute('data-candidate', candidateLabels[candidate.index]);

            var rankCell = row.insertCell(0);
            rankCell.textContent = candidate.rank;
    
            var candidateCell = row.insertCell(1);
            candidateCell.textContent = candidateLabels[candidate.index];
    
            var positionCell = row.insertCell(2);
            positionCell.textContent = candidate.position;
    
            var voteShareCell = row.insertCell(3);
            voteShareCell.textContent = candidate.voteShare + '%';
        });

        var selectedCandidateLabel = candidateLabels[currentCandidateIndex];
        highlightRow(selectedCandidateLabel);
    }

    function highlightRow(selectedCandidateLabel) {
        var rows = document.querySelectorAll('#candidateTable tbody tr');
        rows.forEach(row => {
            if (row.getAttribute('data-candidate') === selectedCandidateLabel) {
                row.classList.add('highlighted');
            } else {
                row.classList.remove('highlighted');
            }
        });
    }
    
    function calculateVoteShares() {
        var totalVoters = voterHeights.reduce((sum, height) => sum + height, 0);
        var voteShares = new Array(candidatePositions.length).fill(0);
    
        for (let i = 0; i < voterHeights.length; i++) {
            let closest = findClosestCandidates(i);
            closest.forEach(c => voteShares[c] += voterHeights[i] / closest.length);
        }
    
        // Convert to percentages
        return voteShares.map(share => (share / totalVoters * 100).toFixed(2));
    }

    function calculateRanks(voteShares) {
        // Create an array of {index, share} objects and sort by share in descending order
        var sortedCandidates = voteShares.map((share, index) => ({index, share}))
                                         .sort((a, b) => b.share - a.share);
    
        var ranks = Array(voteShares.length);
        var currentRank = 1;
        var rankCount = {};
    
        for (let i = 0; i < sortedCandidates.length; i++) {
            if (i == 0 ) {
                ranks[sortedCandidates[i].index] = currentRank;
            } else if (i > 0 && sortedCandidates[i].share === sortedCandidates[i - 1].share) {
                // This candidate is tied with the previous one
                ranks[sortedCandidates[i].index] = currentRank;
            } else {
                // Not tied, assign current rank and increment for the next candidate
                currentRank = i + 1; // Next rank is current position + 1
                ranks[sortedCandidates[i].index] = currentRank;
            }
            rankCount[currentRank] = (rankCount[currentRank] || 0) + 1;
        }

        // Append 'T' to ranks with more than one candidate
        for (let i = 0; i < ranks.length; i++) {
            if (rankCount[ranks[i]] > 1) {
                ranks[i] += '*';
            }
        }
    
        return ranks;
    }
    
    function findClosestCandidates(position) {
        var minDistance = Math.min(...candidatePositions.map(cPos => Math.abs(cPos - position)));
        return candidatePositions.reduce((acc, cPos, index) => {
            if (Math.abs(cPos - position) === minDistance) acc.push(index);
            return acc;
        }, []);
    }
    
    function isTriangleClicked(event, candidatePosition) {
        var rect = canvas.getBoundingClientRect();
        var clickX = event.clientX - rect.left;
        var clickY = event.clientY - rect.top;
        var triangleBase = 15;
        var triangleHeight = triangleBase * Math.sqrt(3) / 2;
        var x = candidatePosition * 6;
        var y = canvas.height - (canvas.height * CAND_HEIGHT) + triangleHeight;
    
        // Define the triangle's bounding box and check if the click is within it
        return (clickX >= x - triangleBase / 2 && clickX <= x + triangleBase / 2 && clickY >= y - triangleHeight && clickY <= y);
    }

    function isPositionTaken(newPosition, currentIndex) {
        return candidatePositions.some((position, index) => {
            return position === newPosition && index !== currentIndex;
        });
    }
    
    function createAlternatingColorsPattern(candidateIndexes) {
        var patternCanvas = document.createElement('canvas');
        var patternContext = patternCanvas.getContext('2d');
        var patternSize = 10; // Size of each square in the pattern
    
        patternCanvas.width = patternCanvas.height = patternSize * 2; // Make the canvas big enough for two squares
    
        for (let i = 0; i < 2; i++) {
            for (let j = 0; j < 2; j++) {
                patternContext.fillStyle = candidateColors[candidateIndexes[(i + j) % candidateIndexes.length]];
                patternContext.fillRect(i * patternSize, j * patternSize, patternSize, patternSize);
            }
        }
    
        return ctx.createPattern(patternCanvas, 'repeat');
    }

    

    // EVENT LISTENERS


    canvas.addEventListener('click', function(event) {
        if (currentCandidateIndex >= 0) {
            updateCandidatePosition(event, currentCandidateIndex);
        }
        // console.log('Click:' + currentCandidateIndex);
    });
    
    canvas.addEventListener('mousedown', function(event) {
        for (let i = 0; i < candidatePositions.length; i++) {
            if (isTriangleClicked(event, candidatePositions[i])) {
                isDragging = true;
                draggedCandidateIndex = i;
                // currentCandidateIndex = draggedCandidateIndex;
                break;
            }
            // console.log('Mousedown:' + draggedCandidateIndex);
        }
    });

    canvas.addEventListener('mousemove', function(event) {
        if (isDragging && draggedCandidateIndex >= 0) {
            updateCandidatePosition(event, draggedCandidateIndex);
            currentCandidateIndex = draggedCandidateIndex;
        }

    });
    
    canvas.addEventListener('mouseup', function() {
        isDragging = false;
        // currentCandidateIndex = draggedCandidateIndex;
        draggedCandidateIndex = -1;
    });
    
    addCandidateButton.addEventListener('click', function() {

        if (candidatePositions.length < MAX_CANDIDATES) {


            if (candidatePositions.length === 0 || candidatePositions[currentCandidateIndex] !== undefined) {                
                var randomPosition = Math.floor(Math.random() * 101); // Assuming positions range from 0 to 100

                // Check if a candidate already exists at the random position
                while (candidatePositions.includes(randomPosition)) {
                    randomPosition = Math.floor(Math.random() * 101);
                }
        
                // Add the new candidate with the random position
                currentCandidateIndex = candidatePositions.length;
                candidatePositions[currentCandidateIndex] = randomPosition;
                redrawCanvas();
                updateCandidateTable();
            }
        } else {
            alert("Maximum number of candidates reached!"); // Optional: Alert the user
        }

    });
    
    resetCanvasButton.addEventListener('click', function() {
        // drawRectangles('white'); // Reset to white rectangles
        candidatePositions = []; // Clear candidate positions
        currentCandidateIndex = 0; // Reset candidate index
        // candidateColors = [getNextColor()];
        distributionSelect.value = 'uniform';
        calculateUniformDistribution();
        drawInitialRectangles();
        // drawInitialRectangles('white'); // Draw white rectangles on initial load
        redrawCanvas();
    })

    distributionSelect.addEventListener('change', function(event) {
        var selectedDistribution = event.target.value;
        // Logic to handle distribution change
        // This will be implemented in the next steps
        if (selectedDistribution === 'uniform') {
            calculateUniformDistribution();
        } else if (selectedDistribution === 'unimodal') {
            calculateUnimodalDistribution();
        } else if (selectedDistribution === 'bimodal') {
            calculateBimodalDistribution();
        } else if (selectedDistribution === 'random') {
            calculateRandomWalkDistribution(DEFAULT_VARIANCE);
        }
        redrawCanvas(); // Assuming you have a function that calls drawRectangles and other necessary updates

        // console.log("Selected distribution:", selectedDistribution); // Placeholder for debugging
    });

    // HANDLE INSTRUCTIONS PAGES

    let currentPageIndex = 0;
    const pages = document.querySelectorAll('.instruction-page');
    const totalPages = pages.length;
    const prevBtn = document.getElementById('prevPageBtn');
    const nextBtn = document.getElementById('nextPageBtn');
    const pageIndicator = document.getElementById('pageIndicator');

    function updateNavigation() {
        // Update page indicator
        pageIndicator.textContent = `Page ${currentPageIndex + 1} of ${totalPages}`;
        
        // Update button states
        prevBtn.disabled = currentPageIndex === 0;
        nextBtn.disabled = currentPageIndex === totalPages - 1;
    }

    prevBtn.addEventListener('click', () => {
        if (currentPageIndex > 0) {
            changePage(currentPageIndex - 1);
        }
    });

    nextBtn.addEventListener('click', () => {
        if (currentPageIndex < totalPages - 1) {
            changePage(currentPageIndex + 1);
        }
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        // Only handle if not typing in an input field
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT' || e.target.tagName === 'TEXTAREA') {
            return;
        }
        
        if (e.key === 'ArrowLeft' && currentPageIndex > 0) {
            changePage(currentPageIndex - 1);
        } else if (e.key === 'ArrowRight' && currentPageIndex < totalPages - 1) {
            changePage(currentPageIndex + 1);
        }
    });

    function changePage(newIndex) {
        pages[currentPageIndex].classList.remove('active');
        pages[newIndex].classList.add('active');
        currentPageIndex = newIndex;
        updateNavigation();
    }

    // Initialize the first page
    changePage(0);


});