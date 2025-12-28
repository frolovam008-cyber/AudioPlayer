import { el } from "redom";
import type { UmTrack } from "../types/UmTrack";


const TIMER_DURATION = 60; // 60 секунд
const beep = new Audio("/assets/um_audio/um_sounds/sounds/um_wrong.mp3");

// показываем только секунды
function formatTime(sec: number): string {
  return sec.toString();
}

export function createPlayer() {
  const audio = new Audio();
  let currentTime = TIMER_DURATION;
  let intervalId: number | null = null;

  let activeTimerEl: HTMLElement | null = null;
  let activeTrack: UmTrack | null = null;

  const player = el("div.player.hidden");
  const titleEl = el("h3", "Выберите трек");

  const playBtn = el("button", "▶️");
  const pauseBtn = el("button", "⏸️");
  const stopBtn = el("button", "⏹️");
  const resetBtn = el("button", "🔄");

  const stopPlayback = () => {
    audio.pause();
    audio.currentTime = 0;
    currentTime = TIMER_DURATION;

    if (intervalId) {
      clearInterval(intervalId);
      intervalId = null;
    }

    if (activeTimerEl) {
      activeTimerEl.textContent = "";
    }
  };

  playBtn.onclick = () => {
    audio.play();
    if (!intervalId) {
      intervalId = window.setInterval(() => {
        if (currentTime > 0) {
          currentTime--;
          if (activeTimerEl) {
            activeTimerEl.textContent = formatTime(currentTime);
          }
        } else {
          stopPlayback();
          beep.play();
        }
      }, 1000);
    }
  };

  pauseBtn.onclick = () => {
    audio.pause();
    if (intervalId) {
      clearInterval(intervalId);
      intervalId = null;
    }
  };

  stopBtn.onclick = stopPlayback;

  resetBtn.onclick = () => {
    audio.currentTime = 0;
    currentTime = TIMER_DURATION;
    if (activeTimerEl) {
      activeTimerEl.textContent = "";
    }
  };

  player.append(titleEl, playBtn, pauseBtn, stopBtn, resetBtn);

  return {
    player,
    audio,
    setTrack: (track: UmTrack, timerEl: HTMLElement) => {
      stopPlayback();
      activeTrack = track;
      activeTimerEl = timerEl;
      audio.src = track.urlMinus;
      titleEl.textContent = track.title;

      currentTime = TIMER_DURATION;
      timerEl.textContent = formatTime(currentTime);
      playBtn.click();

      player.classList.remove("hidden");
    },
  };
}
