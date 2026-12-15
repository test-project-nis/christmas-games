'use strict';
const $ = id => document.getElementById(id);
let rounds = [], questions = [], index = 0, scores = [0, 0], revealed = false;
function show(id, visible) { $(id).classList.toggle('hidden', !visible); }
function render() {
  $('scoreA').textContent = `Team A: ${scores[0]}`;
  $('scoreB').textContent = `Team B: ${scores[1]}`;
  if (index === questions.length) {
    show('play', false); show('finished', true);
    const winner = scores[0] === scores[1] ? "It's a tie!" : `${scores[0] > scores[1] ? 'Team A' : 'Team B'} wins!`;
    $('result').textContent = `Team A ${scores[0]} – Team B ${scores[1]}. ${winner}`;
    return;
  }
  const q = questions[index];
  $('round').textContent = `Round ${q.roundNumber}: ${q.roundName} · Question ${index + 1} of ${questions.length}`;
  $('turn').textContent = `${index % 2 === 0 ? 'Team A' : 'Team B'}’s turn`;
  $('clue').textContent = q.clue;
  $('answer').textContent = `Answer: ${q.answer}`;
  revealed = false; show('answer', false); show('judge', false); show('reveal', true);
}
function begin() { index = 0; scores = [0, 0]; show('menu', false); show('finished', false); show('play', true); render(); }
$('start').addEventListener('click', begin);
$('restart').addEventListener('click', begin);
$('reveal').addEventListener('click', () => { revealed = true; show('answer', true); show('judge', true); show('reveal', false); });
function judge(correct) { if (!revealed) return; if (correct) scores[index % 2]++; index++; render(); }
$('correct').addEventListener('click', () => judge(true));
$('incorrect').addEventListener('click', () => judge(false));
$('start').disabled = true;
fetch('questions.json').then(response => { if (!response.ok) throw new Error('Failed to load questions'); return response.json(); }).then(data => {
  rounds = data;
  questions = rounds.flatMap((round, i) => round.questions.map(q => ({...q, roundName: round.name, roundNumber: i + 1})));
  if (!questions.length) throw new Error('No questions available');
  $('start').disabled = false;
}).catch(() => { $('start').textContent = 'Unable to load questions'; $('menu').insertAdjacentText('beforeend', ' Please check that questions.json is deployed with the site.'); });
