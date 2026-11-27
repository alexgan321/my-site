let clicks = 0;
const btn = document.getElementById('btn');
const countSpan = document.getElementById('count');
const themeBtn = document.getElementById('theme-btn');

btn.onclick = function() {
	clicks = clicks + 1;
	countSpan.textContent = clicks;
};

themeBtn.onclick = function() {
	document.body.classList.toggle('light');
	
	if (document.body.classList.contains('light')) {
		themeBtn.textContent = 'Тёмная тема 🌙';
	} else {
		themeBtn.textContent = 'Светлая тема ☀️';
	}
};
