---
layout: interactive
title: spatial voting
heading: Spatial voting in two dimensions
permalink: /interactives/spatial-voting/
published: false
description: Welcome to the spatial voting model in two dimensions. Click on the canvas to place candidates in the policy space.
d3: true
script: /assets/js/interactives/voting_2d.js
---
<div class="interactive-shell">
  <div class="interactive-guide">
    <div class="instructions-panel">
      <div class="instruction-page active" id="page1">
        <p>Welcome to the spatial voting model in two dimensions. Click on the canvas to place candidates in the policy space.</p>
        <p>Each candidate is represented by a colored point. Voters are distributed throughout the space and vote for the candidate closest to their ideal point.</p>
      </div>
      <div class="instruction-page" id="page2">
        <p>Use the “Add Candidate” button to place new candidates. You can select a candidate from the dropdown and move them by clicking on a new position.</p>
        <p>The “Show bisectors” button displays the Voronoi diagram, which shows how the space is divided among candidates based on proximity.</p>
      </div>
      <div class="instruction-page" id="page3">
        <p>In spatial voting models, voters choose the candidate closest to their ideal point in the policy space.</p>
        <p>This creates regions of support for each candidate, bounded by perpendicular bisectors between candidate pairs.</p>
        <p>Experiment with different candidate positions to see how the regions of support change.</p>
      </div>
    </div>
    <div class="interactive-pager">
      <button class="arrow" type="button" id="prevPageBtn">Previous</button>
      <span class="page-indicator" id="pageIndicator">Page 1 of 3</span>
      <button class="arrow" type="button" id="nextPageBtn">Next</button>
    </div>
  </div>
  <div class="interactive-apparatus">
    <canvas id="votingCanvas" width="600" height="200" role="img" aria-label="Two-dimensional spatial voting model"></canvas>
    <div class="interactive-controls">
      <button id="addCandidate" type="button">Add Candidate</button>
      <label class="sr-only" for="candidateSelect">Selected candidate</label>
      <select id="candidateSelect">
        <option value="0">Candidate 1</option>
      </select>
      <button id="toggleBisectors" type="button">Show bisectors</button>
      <button id="resetCanvas" type="button">Reset</button>
    </div>
    <table id="candidateTable">
      <thead>
        <tr>
          <th>Rank</th>
          <th>Candidate</th>
          <th>Position (x, y)</th>
          <th>Vote Share</th>
        </tr>
      </thead>
      <tbody></tbody>
    </table>
  </div>
</div>
