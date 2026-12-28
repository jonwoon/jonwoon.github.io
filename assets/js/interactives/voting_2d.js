document.addEventListener('DOMContentLoaded', function() {
    const MAX_CANDIDATES = 5; // Maximum number of candidates

    const canvas = document.getElementById('votingCanvas');
    const ctx = canvas.getContext('2d');
    const addCandidateButton = document.getElementById('addCandidate');
    const resetButton = document.getElementById('resetCanvas');
    const tableBody = document.getElementById('candidateTable').getElementsByTagName('tbody')[0];
    const candidateSelect = document.getElementById('candidateSelect');
    const toggleBisectors = document.getElementById('toggleBisectors');
    const totalCanvasArea = canvas.width * canvas.height;
    
    let candidates = []; // Array to store candidates - start empty
    const candidateColors = ['#5a9cb6', '#FF8A66', '#4CBFAA', '#FFD07F', '#B8AEE6']; // Fixed colors matching 1D app
    let areaPercentages = []; // Array to store area percentages of each candidate's polygon
    let currentCandidateIndex = 0; // Index of the candidate being updated
    let draggedCandidateIndex = null;
    let showBisectors = false;

    // console.log(candidateColors);

    // FUNCTIONS

    function redrawCandidates() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        drawVoronoi(); // Draw Voronoi polygons first
        if (showBisectors) {
            drawPerpendicularBisectors(); // Then draw the bisectors
        }
        // Finally, draw the candidates
        candidates.forEach((candidate, index) => {
            if (candidate.x !== null && candidate.y !== null) {
                drawDot(candidate.x, candidate.y, index);
            }
        });
    }

    function drawDot(x, y, candidateIndex) {
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, 2 * Math.PI); // Radius of the dot
        ctx.fillStyle = candidateColors[candidateIndex];
        ctx.fill();
        ctx.strokeStyle = '#333';
        ctx.lineWidth = 1;
        ctx.stroke();
    }

    function drawPerpendicularBisectors() {
        const canvasWidth = canvas.width;
        const canvasHeight = canvas.height;

        for (let i = 0; i < candidates.length; i++) {
            for (let j = i + 1; j < candidates.length; j++) {
                const midPoint = {
                    x: (candidates[i].x + candidates[j].x) / 2,
                    y: (candidates[i].y + candidates[j].y) / 2
                };
                let slope = (candidates[j].y - candidates[i].y) / (candidates[j].x - candidates[i].x);
                let perpSlope = -1 / slope;
                let yIntercept = midPoint.y - perpSlope * midPoint.x;

                // Calculate intersection points with canvas boundaries
                let leftY = perpSlope * 0 + yIntercept;
                let rightY = perpSlope * canvasWidth + yIntercept;
                let topX = (0 - yIntercept) / perpSlope;
                let bottomX = (canvasHeight - yIntercept) / perpSlope;

                ctx.beginPath();
                if (leftY >= 0 && leftY <= canvasHeight) {
                    ctx.moveTo(0, leftY);
                } else {
                    ctx.moveTo(topX, 0);
                }
                if (rightY >= 0 && rightY <= canvasHeight) {
                    ctx.lineTo(canvasWidth, rightY);
                } else {
                    ctx.lineTo(bottomX, canvasHeight);
                }
                ctx.stroke();
            }
        }
    }

    function drawVoronoi() {
        // ... existing code to filter candidates ...    
        const validCandidates = candidates.filter(candidate => candidate.x != null && candidate.y != null);
        // Create mapping from valid candidate index to original candidate index
        const validToOriginalIndex = [];
        candidates.forEach((candidate, originalIndex) => {
            if (candidate.x != null && candidate.y != null) {
                validToOriginalIndex.push(originalIndex);
            }
        });

        let areaPercentages = new Array(candidates.length).fill(0); // Initialize with zeros

        if (validCandidates.length > 1) {
            const points = validCandidates.map(candidate => [candidate.x, candidate.y]);
            const delaunay = d3.Delaunay.from(points);
            const voronoi = delaunay.voronoi([0, 0, canvas.width, canvas.height]);
    
            let validIndex = 0;
            for (const cell of voronoi.cellPolygons()) {
                const originalIndex = validToOriginalIndex[validIndex];
                const polygon = Array.from(cell);
                const area = calculatePolygonArea(polygon);
                const areaPercentage = (area / totalCanvasArea) * 100;
                areaPercentages[originalIndex] = areaPercentage;              

                ctx.beginPath();
                for (const [x, y] of cell) {
                    ctx.lineTo(x, y);
                }
                ctx.closePath();
                ctx.fillStyle = candidateColors[originalIndex];
                ctx.fill();
                ctx.stroke();
                
                validIndex++;
            }
            updateCoordinatesDisplay(areaPercentages);
        } else if (validCandidates.length === 1) {
            // Handle single candidate case - they get 100% of the area
            const originalIndex = validToOriginalIndex[0];
            areaPercentages[originalIndex] = 100;
            updateCoordinatesDisplay(areaPercentages);
        } else {
            // No valid candidates, clear the table
            updateCoordinatesDisplay(areaPercentages);
        }
    }

    function calculatePolygonArea(vertices) {
        let area = 0;
        const numPoints = vertices.length;
    
        for (let i = 0; i < numPoints; i++) {
            const j = (i + 1) % numPoints;
            area += vertices[i][0] * vertices[j][1];
            area -= vertices[j][0] * vertices[i][1];
        }
    
        return Math.abs(area / 2);
    }

    function updateCoordinatesDisplay(areaPercentages) {
        // Clear the table
        tableBody.innerHTML = '';
        
        // Create array of candidates with their data for sorting
        const candidateData = candidates.map((candidate, index) => ({
            index: index,
            x: candidate.x,
            y: candidate.y,
            voteShare: areaPercentages[index] || 0,
            name: `Candidate ${index + 1}`
        })).filter(c => c.x !== null && c.y !== null);
        
        // Sort by vote share (descending)
        candidateData.sort((a, b) => b.voteShare - a.voteShare);
        
        // Populate table
        candidateData.forEach((candidate, rank) => {
            const row = document.createElement('tr');
            
            // Rank
            const rankCell = document.createElement('td');
            rankCell.textContent = rank + 1;
            row.appendChild(rankCell);
            
            // Candidate name
            const nameCell = document.createElement('td');
            nameCell.textContent = candidate.name;
            // Highlight if this is the currently selected candidate
            if (candidate.index === currentCandidateIndex) {
                row.classList.add('highlighted');
            }
            row.appendChild(nameCell);
            
            // Position
            const positionCell = document.createElement('td');
            positionCell.textContent = `(${candidate.x.toFixed(1)}, ${candidate.y.toFixed(1)})`;
            row.appendChild(positionCell);
            
            // Vote Share
            const voteShareCell = document.createElement('td');
            voteShareCell.textContent = candidate.voteShare > 0 ? candidate.voteShare.toFixed(2) + '%' : 'N/A';
            row.appendChild(voteShareCell);
            
            tableBody.appendChild(row);
        });
    }

    function updateDropdown() {
        candidateSelect.innerHTML = '';
        candidates.forEach((candidate, index) => {
            const option = document.createElement('option');
            option.value = index;
            option.textContent = 'Candidate ' + (index + 1);
            candidateSelect.appendChild(option);
        });
        candidateSelect.value = currentCandidateIndex;
    }


    function clearCanvas() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }

    function clearCoordinatesDisplay() {
        tableBody.innerHTML = '';
    }


    // EVENT LISTENERS

    canvas.addEventListener('click', function(event) {
        // Only allow clicking to move candidates if there are candidates and one is selected
        if (candidates.length > 0 && currentCandidateIndex >= 0 && currentCandidateIndex < candidates.length) {
            const rect = canvas.getBoundingClientRect();
            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            candidates[currentCandidateIndex] = { x, y };

            // Redraw all candidates and update table
            redrawCandidates();
        }
    });

    canvas.addEventListener('mousedown', function(event) {
        const rect = canvas.getBoundingClientRect();
        const mouseX = event.clientX - rect.left;
        const mouseY = event.clientY - rect.top;

        // console.log('mousedown'); // Debugging output

        candidates.forEach((candidate, index) => {
            const distance = Math.sqrt(Math.pow(candidate.x - mouseX, 2) + Math.pow(candidate.y - mouseY, 2));
            if (distance < 5 && draggedCandidateIndex === null) {
                draggedCandidateIndex = index;
                currentCandidateIndex = draggedCandidateIndex;
                candidateSelect.value = draggedCandidateIndex;
                // console.log('mousedown - dragging candidate:', draggedCandidateIndex); // Debugging output
                return
            }
        });

    });

    canvas.addEventListener('mousemove', function(event) {
        if (draggedCandidateIndex !== null) {
            // console.log('mousemove - dragging candidate:', draggedCandidateIndex); // Debugging output
            const rect = canvas.getBoundingClientRect();
            const mouseX = event.clientX - rect.left;
            const mouseY = event.clientY - rect.top;

            candidates[draggedCandidateIndex] = { x: mouseX, y: mouseY };
            redrawCandidates();
        }
    });

    canvas.addEventListener('mouseup', function() {
        // console.log('mouseup'); // Debugging output

        draggedCandidateIndex = null;
    });

    addCandidateButton.addEventListener('click', function() {
        if (candidates.length < MAX_CANDIDATES) {
            // Generate random position within canvas bounds
            // Leave some margin (10px) from edges to avoid placing too close to boundaries
            const margin = 10;
            const randomX = margin + Math.random() * (canvas.width - 2 * margin);
            const randomY = margin + Math.random() * (canvas.height - 2 * margin);
            
            // Add the new candidate with the random position
            // This will be candidate number (candidates.length + 1)
            candidates.push({ x: randomX, y: randomY });
            areaPercentages.push(0);
            
            // Set the newly added candidate as the current one
            currentCandidateIndex = candidates.length - 1;
            
            // Update UI
            updateDropdown();
            candidateSelect.value = currentCandidateIndex;
            
            // Redraw canvas (which will also update the table)
            redrawCandidates();
        } else {
            alert('Maximum number of candidates reached.');
        }
    });

    candidateSelect.addEventListener('change', function() {
        currentCandidateIndex = candidateSelect.value;
    });

    toggleBisectors.addEventListener('click', function() {
        // console.log('toggle clicked');
        showBisectors = showBisectors ? false : true;
        toggleBisectors.innerHTML = showBisectors ? 'Hide bisectors' : 'Show bisectors';
        // console.log(showBisectors);
        redrawCandidates();
    })

    resetCanvas.addEventListener('click', function() {
        // Reset functionality
        currentCandidateIndex = 0;
        candidates = []; // Start with empty array
        areaPercentages = [];
        clearCanvas();
        clearCoordinatesDisplay();
        updateDropdown();
        updateCoordinatesDisplay([]);
    });

    // Initialize dropdown and table on page load
    updateDropdown();
    updateCoordinatesDisplay([]);

});
