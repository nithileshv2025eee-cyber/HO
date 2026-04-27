let votes = {
  Alice: 0,
  Bob: 0,
  Charlie: 0
};

document.getElementById("voteForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let selected = document.querySelector('input[name="candidate"]:checked');

  if (!selected) {
    alert("Please select a candidate!");
    return;
  }

  let candidate = selected.value;
  votes[candidate]++;

  updateResults();

  alert("Vote submitted successfully!");
});

function updateResults() {
  for (let candidate in votes) {
    document.getElementById(candidate).innerText = votes[candidate];
  }
}