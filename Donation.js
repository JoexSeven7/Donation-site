let targetAmount = 10000; // Match the target in HTML
let raised = 0;

function updateProgress() {
	let progress = (raised / targetAmount) * 100;
	if (progress > 100) progress = 100;
	document.getElementById('raised').innerText = '$' + raised;
	document.getElementById('progress-bar').style.width = progress + '%';
	document.getElementById('progress-bar').innerText = Math.floor(progress) + '%';
}

function donate() {
	let amountInput = document.getElementById('amount');
	let donation = parseInt(amountInput.value, 10);
	if (isNaN(donation) || donation <= 0) {
		alert('Please enter a valid donation amount.');
		return;
	}
	raised += donation;
	if (raised > targetAmount) raised = targetAmount;
	updateProgress();
	alert('Thank you for donating $' + donation + '!');
	amountInput.value = '';
}
// Initialize progress bar on page load
window.onload = updateProgress;
