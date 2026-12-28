---
layout: interactive
title: candidate competition
heading: Candidate competition
permalink: /interactives/candidate-competition/
published: false
description: You can use this demo to investigate candidate competition and the spatial model of voting.
script: /assets/js/interactives/candidates_1d.js
---
<div class="interactive-shell">
  <div class="interactive-guide">
    <div class="instructions-panel">
      <div class="instruction-page active" id="page1">
        <p>You can use this demo to investigate candidate competition and the spatial model of voting.</p>
        <p>Start by clicking on the “Add Candidate” button. You will see the position of candidate Alex appear in the figure and table, and you can click or drag Alex to another position.</p>
        <p>When you think Alex is ready to face some competition, click on “Add Candidate” again to add Billy.</p>
        <p>As you move Alex and Billy to different positions, the table will update to show you their new vote shares.</p>
      </div>
      <div class="instruction-page" id="page2">
        <p>If Alex is losing the election, find a new position so that they win. If Billy is losing, find them a new position so that they win instead.</p>
        <p>Then keep repeating this process, leaving the winner at the same position and finding a new position for the loser so that they become the winner.</p>
        <p>Can you find a position for one of the candidates that guarantees they will always win no matter what the other candidate’s position is? What is it?</p>
      </div>
      <div class="instruction-page" id="page3">
        <p>The heights of the vertical bars represent the share of voters at each position. In the original scenario, there are an equal number of voters at each position: voters are <i>uniformly</i> distributed.</p>
        <p>Use the dropdown button to change the distribution from uniform to <i>unimodal</i>, where there are more voters in the middle positions and fewer at the ends.</p>
        <p>Does this change whether or not there is a position that can guarantee a win?</p>
        <p>Go ahead and try the <i>bimodal</i> and <i>random</i> distributions, too. Does this change your answer?</p>
      </div>
      <div class="instruction-page" id="page4">
        <p>Change the distribution back to uniform, then add a third candidate. Can Chris get the most votes to win the election?</p>
        <p>What happens now if you keep repeating the process in which one of the losing candidates finds a new position to win the most votes? It may sometimes be the case that only one of the losing candidates can find a new winning position.</p>
        <p>Does this process ever stop? Does your answer depend on the distribution?</p>
        <p>You can add up to five candidates. Does your answer depend on the number of candidates?</p>
      </div>
      <div class="instruction-page" id="page5">
        <h2>Further reading</h2>
        <p>Harold Hotelling. 1928. Stability in competition. <i>Economic Journal</i> 39:41-57</p>
        <p>Anthony Downs. 1957. <i>An Economic Theory of Democracy</i>. New York: Harper.</p>
        <p>Gary W. Cox. 1987. Electoral equilibrium under alternative voting institutions. <i>American Journal of Political Science</i> 31:82-108</p>
      </div>
    </div>
    <div class="interactive-pager">
      <button class="arrow" type="button" id="prevPageBtn">Previous</button>
      <span class="page-indicator" id="pageIndicator">Page 1 of 5</span>
      <button class="arrow" type="button" id="nextPageBtn">Next</button>
    </div>
  </div>
  <div class="interactive-apparatus">
    <canvas id="myCanvas" role="img" aria-label="One-dimensional candidate competition model"></canvas>
    <div class="interactive-controls">
      <button id="addCandidateButton" type="button">Add Candidate</button>
      <label class="sr-only" for="distributionSelect">Voter distribution</label>
      <select id="distributionSelect">
        <option value="uniform">Uniform distribution</option>
        <option value="unimodal">Unimodal distribution</option>
        <option value="bimodal">Bimodal distribution</option>
        <option value="random">Random distribution</option>
      </select>
      <button id="resetCanvasButton" type="button">Reset</button>
    </div>
    <table id="candidateTable">
      <thead>
        <tr>
          <th>Rank</th>
          <th>Candidate</th>
          <th>Position</th>
          <th>Vote Share</th>
        </tr>
      </thead>
      <tbody></tbody>
    </table>
  </div>
</div>
