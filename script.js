const day = document.querySelector(".day");
const hours = document.querySelector(".hours");
const minutes = document.querySelector(".minutes");
const seconds = document.querySelector(".seconds");
const startBtn = document.querySelector(".start-btn");
const pauseBtn = document.querySelector(".pause-btn");
const resetBtn = document.querySelector(".reset-btn");

let timeStart = localStorage.getItem("startTime");
let savedElapsed = Number(localStorage.getItem("savedElapsed")) || 0;
let timeInterval = null;

// Отдельная функция для красивой отрисовки любого количества миллисекунд на экране
function drawTime(elapsed) {
	const dayTime = parseInt(elapsed / 1000 / 60 / 60 / 24);
	const hoursTime = parseInt((elapsed / 1000 / 60 / 60) % 24);
	const minutesTime = parseInt((elapsed / 1000 / 60) % 60);
	const secondsTime = parseInt((elapsed / 1000) % 60);

	if (dayTime < 10) {
		day.innerHTML = "0" + dayTime;
	} else {
		day.innerHTML = dayTime;
	}

	if (hoursTime < 10) {
		hours.innerHTML = "0" + hoursTime;
	} else {
		hours.innerHTML = hoursTime;
	}

	if (minutesTime < 10) {
		minutes.innerHTML = "0" + minutesTime;
	} else {
		minutes.innerHTML = minutesTime;
	}

	if (secondsTime < 10) {
		seconds.innerHTML = "0" + secondsTime;
	} else {
		seconds.innerHTML = secondsTime;
	}
}

function timerRender() {
	const timeNow = new Date().getTime();
	const elapsed = (timeNow - timeStart) + savedElapsed;
	drawTime(elapsed);
}

// Проверяем состояние при загрузке или обновлении страницы:
if (timeStart) {
	// Если секундомер был запущен и не стоял на паузе — продолжаем счёт
	timerRender();
	timeInterval = setInterval(timerRender, 1000);
} else if (savedElapsed > 0) {
	// Если секундомер был поставлен на паузу — показываем сохранённое время
	drawTime(savedElapsed);
}

// Кнопка "Старт" — запускает отсчёт с нуля или продолжает после паузы
startBtn.addEventListener("click", function () {
	// Если секундомер уже идёт, повторный клик по "Старт" игнорируем
	if (timeInterval !== null) {
		return;
	}

	timeStart = new Date().getTime();
	localStorage.setItem("startTime", timeStart);

	timerRender();
	timeInterval = setInterval(timerRender, 1000);
});

// Кнопка "Стоп" — ставит секундомер на паузу и запоминает прошедшее время
pauseBtn.addEventListener("click", function () {
	if (timeInterval === null) {
		return;
	}

	clearInterval(timeInterval);
	timeInterval = null;

	const timeNow = new Date().getTime();
	savedElapsed = (timeNow - timeStart) + savedElapsed;

	localStorage.setItem("savedElapsed", savedElapsed);
	localStorage.removeItem("startTime");
	timeStart = null;
});

// Кнопка "Сбросить" — полностью обнуляет секундомер и память
resetBtn.addEventListener("click", function () {
	clearInterval(timeInterval);
	timeInterval = null;

	localStorage.removeItem("startTime");
	localStorage.removeItem("savedElapsed");
	timeStart = null;
	savedElapsed = 0;

	drawTime(0);
});

