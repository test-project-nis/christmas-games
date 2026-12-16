'use strict';
const $ = id => document.getElementById(id);
let words = [], sets = [], index = 0, scores = [0, 0], revealed = false;
let rapidSet, rapidIndex = 0, rapidPoints = 0, timerId = null, timerEnd = 0;
const screens = ['menu', 'word', 'wordEnd', 'rapidSetup', 'rapid', 'rapidEnd'];
function show(id, visible) { $(id).classList.toggle('hidden', !visible); }
function stopTimer() { if (timerId !== null) clearInterval(timerId); timerId = null; }
function screen(id) { stopTimer(); screens.forEach(name => show(name, name === id)); }
function renderWord() {
  $('scoreA').textContent = `Team A: ${scores[0]}`; $('scoreB').textContent = `Team B: ${scores[1]}`;
  if (index === words.length) {
    const winner = scores[0] === scores[1] ? "It's a tie!" : `${scores[0] > scores[1] ? 'Team A' : 'Team B'} wins!`;
    $('result').textContent = `Team A ${scores[0]} – Team B ${scores[1]}. ${winner}`; screen('wordEnd'); return;
  }
  const q = words[index];
  $('round').textContent = `Round ${q.roundNumber}: ${q.roundName} · Question ${index + 1} of ${words.length}`;
  $('turn').textContent = `${index % 2 === 0 ? 'Team A' : 'Team B'}’s turn`;
  $('clue').textContent = q.clue; $('answer').textContent = `Answer: ${q.answer}`;
  revealed = false; show('answer', false); show('judge', false); show('reveal', true);
}
function beginWord() { index = 0; scores = [0, 0]; screen('word'); renderWord(); }
$('startWord').onclick = beginWord; $('restartWord').onclick = beginWord;
$('reveal').onclick = () => { revealed = true; show('answer', true); show('judge', true); show('reveal', false); };
function judge(correct) { if (!revealed) return; if (correct) scores[index % 2]++; index++; renderWord(); }
$('correct').onclick = () => judge(true); $('incorrect').onclick = () => judge(false);
document.querySelectorAll('.menuButton').forEach(button => button.onclick = () => screen('menu'));
$('openRapid').onclick = () => screen('rapidSetup');
$('anotherParticipant').onclick = () => { $('participantName').value = ''; screen('rapidSetup'); };
function renderRapid() {
  stopTimer();
  if (rapidIndex === rapidSet.questions.length) {
    $('rapidResult').textContent = `${$('participantName').value.trim() || `Participant ${rapidSet.number}`} scored ${rapidPoints} out of 24 points in ${rapidSet.title}.`;
    screen('rapidEnd'); return;
  }
  const q = rapidSet.questions[rapidIndex];
  $('rapidProgress').textContent = `${rapidSet.title} · Question ${rapidIndex + 1} of ${rapidSet.questions.length}`;
  $('rapidPlayer').textContent = $('participantName').value.trim() || `Participant ${rapidSet.number}`;
  $('rapidQuestion').textContent = q.question;
  $('rapidOptions').replaceChildren(...q.options.map(option => { const li = document.createElement('li'); li.textContent = option; return li; }));
  $('timer').textContent = 'Timer: ready'; $('timerStart').disabled = false;
  $('onTime').checked = false; $('bonus').value = '0'; $('rapidScore').textContent = `Current score: ${rapidPoints} / 24`;
}
$('startRapid').onclick = () => { rapidSet = sets[Number($('participantSet').value)]; rapidIndex = 0; rapidPoints = 0; screen('rapid'); renderRapid(); };
$('timerStart').onclick = () => {
  stopTimer(); timerEnd = Date.now() + 10000; $('timerStart').disabled = true;
  function tick() { const left = Math.max(0, Math.ceil((timerEnd - Date.now()) / 1000)); $('timer').textContent = left ? `Time remaining: ${left} seconds` : 'Time is up!'; if (!left) stopTimer(); }
  tick(); timerId = setInterval(tick, 200);
};
$('rapidNext').onclick = () => { rapidPoints += ($('onTime').checked ? 1 : 0) + Number($('bonus').value); rapidIndex++; renderRapid(); };
Promise.all(['questions.json', 'rapid-fire.json'].map(path => fetch(path).then(response => { if (!response.ok) throw new Error(path); return response.json(); }))).then(([rounds, rapidSets]) => {
  words = rounds.flatMap((round, i) => round.questions.map(q => ({...q, roundName: round.name, roundNumber: i + 1})));
  sets = rapidSets;
  if (!words.length || !sets.length) throw new Error('Missing game questions');
  $('participantSet').replaceChildren(...sets.map((set, i) => { const option = document.createElement('option'); option.value = i; option.textContent = `Participant ${set.number} – ${set.title}`; return option; }));
  $('startWord').disabled = false; $('openRapid').disabled = false;
}).catch(() => { $('loadError').textContent = 'Unable to load game questions. Check that questions.json and rapid-fire.json are deployed with the site.'; show('loadError', true); });
