import { el } from "redom";
// import createIcon  from "../components/createIcon";
import type { UmTrack } from "../types/UmTrack";
import {createPlayer} from "../umGame/createPlayer"

type PlayerControls = ReturnType<typeof createPlayer>;

export function createCategory(
  title: string,
  tracks: UmTrack[],
  playerControls: PlayerControls
) {
  const categoryWrapper = el("div.um__category");
  const heading = el("h2.um__heading", title);
  const cardsRow = el("div.um__cardsRow");

  function createAnimatedNoteRGB() {
  return el("div.um__icon-nota", {
    innerHTML: `
      <svg viewBox="0 0 32 32" class="um-note">

        <!-- твоя оригинальная нота -->
        <g id="Ikon">
          <ellipse cx="12.5" cy="23.5" fill="#ffb300" rx="6.5" ry="5.5"></ellipse>
          <ellipse cx="12.5" cy="23.5" fill="#fbc02d" rx="6.5" ry="5.5"></ellipse>
        </g>
        <g id="Line">
          <path d="m21.25244 3.58008a8.38653 8.38653 0 0 1 -1.39306-1.09082.99991.99991 0 0 0 -1.85938.51074v16.09583a8.0352 8.0352 0 0 0 -5.5-2.09583c-4.13574 0-7.5 2.916-7.5 6.5s3.36426 6.5 7.5 6.5c3.96883-.00618 7.10592-2.62621 7.5-6v-18.85547c.03613.02539.07227.05078.10938.07617 2.03417 1.41797 4.82031 3.35938 4.89062 6.79981a1.0429 1.0429 0 0 0 1.02051.97949 1.00088 1.00088 0 0 0 .97949-1.02051c-.0918-4.45898-3.63232-6.92578-5.74756-8.39941zm-8.75244 24.41992c-3.03271 0-5.5-2.01855-5.5-4.5s2.46729-4.5 5.5-4.5 5.5 2.01855 5.5 4.5-2.46729 4.5-5.5 4.5z"></path>
        </g>

        <!-- контур для движения лампочек -->
        <path id="notePath" 
              d="M22 2
                 C20 2 18 4 17 5
                 L17 18
                 C15 16 12 15 10 15
                 C5 15 2 19 2 23
                 C2 27 5 31 10 31
                 C15 31 18 27 18 24
                 L18 6
                 C20 6 25 8 27 12
                 C28 15 29 17 28 20
                 C27 23 25 25 23 24"
              fill="none" stroke="none"/>

        <!-- бегущие лампочки -->
        ${Array.from({length: 20}).map((_, i) => `
          <circle r="1.2" fill="#fff000">
            <animateMotion dur="2.5s" begin="${(i*0.125).toFixed(2)}s" repeatCount="indefinite">
              <mpath href="#notePath"/>
            </animateMotion>
          </circle>
        `).join('')}

      </svg>
    `
  });
}


//   function createAnimatedNote() {
//   return el("div", {
//     class: "um__icon-nota",
//     innerHTML: `
//       <svg class="um__note" viewBox="0 0 120 200">
//         <path id="notePath"
//           d="M70 20 L70 120 
//              C70 150 40 160 30 150 
//              C10 130 40 110 70 120
//              L70 60 
//              C70 40 90 30 100 40
//              C115 55 90 80 70 60Z"
//           fill="none"
//           stroke="#fff"
//           stroke-width="4"
//         />

//         <circle r="6" fill="yellow">
//           <animateMotion dur="2.2s" repeatCount="indefinite">
//             <mpath href="#notePath"/>
//           </animateMotion>
//         </circle>

//         <circle r="6" fill="yellow">
//           <animateMotion dur="2.2s" begin="0.3s" repeatCount="indefinite">
//             <mpath href="#notePath"/>
//           </animateMotion>
//         </circle>

//         <circle r="6" fill="yellow">
//           <animateMotion dur="2.2s" begin="0.6s" repeatCount="indefinite">
//             <mpath href="#notePath"/>
//           </animateMotion>
//         </circle>

//         <circle r="6" fill="yellow">
//           <animateMotion dur="2.2s" begin="0.9s" repeatCount="indefinite">
//             <mpath href="#notePath"/>
//           </animateMotion>
//         </circle>
//       </svg>
//     `,
//   });
// }

// function createAnimatedNoteRGB() {
//   return el("div.um__icon-nota", {
//     innerHTML: `
//       <svg viewBox="0 0 32 32" class="um-note">
//         <g>
//           <ellipse cx="12.5" cy="23.5" fill="#ffb300" rx="6.5" ry="5.5"></ellipse>
//           <ellipse cx="12.5" cy="23.5" fill="#fbc02d" rx="6.5" ry="5.5"></ellipse>
//           <path d="m21.25244 3.58008a8.38653 8.38653 0 0 1 -1.39306-1.09082.99991.99991 0 0 0 -1.85938.51074v16.09583a8.0352 8.0352 0 0 0 -5.5-2.09583c-4.13574 0-7.5 2.916-7.5 6.5s3.36426 6.5 7.5 6.5c3.96883-.00618 7.10592-2.62621 7.5-6v-18.85547c.03613.02539.07227.05078.10938.07617 2.03417 1.41797 4.82031 3.35938 4.89062 6.79981a1.0429 1.0429 0 0 0 1.02051.97949 1.00088 1.00088 0 0 0 .97949-1.02051c-.0918-4.45898-3.63232-6.92578-5.74756-8.39941zm-8.75244 24.41992c-3.03271 0-5.5-2.01855-5.5-4.5s2.46729-4.5 5.5-4.5 5.5 2.01855 5.5 4.5-2.46729 4.5-5.5 4.5z"></path>
//         </g>
//         <g class="lights">
//           <circle cx="6" cy="24" r="1.4"></circle>
//           <circle cx="8" cy="27" r="1.4"></circle>
//           <circle cx="11" cy="29" r="1.4"></circle>
//           <circle cx="15" cy="29" r="1.4"></circle>
//           <circle cx="18" cy="27" r="1.4"></circle>
//           <circle cx="19" cy="24" r="1.4"></circle>
//           <circle cx="17" cy="20" r="1.4"></circle>
//           <circle cx="17" cy="16" r="1.4"></circle>
//           <circle cx="17" cy="12" r="1.4"></circle>
//           <circle cx="17" cy="8" r="1.4"></circle>
//           <circle cx="19" cy="6" r="1.4"></circle>
//           <circle cx="21" cy="5" r="1.4"></circle>
//           <circle cx="23" cy="6" r="1.4"></circle>
//           <circle cx="25" cy="8" r="1.4"></circle>
//           <circle cx="26" cy="11" r="1.4"></circle>
//           <circle cx="26" cy="14" r="1.4"></circle>
//           <circle cx="25" cy="17" r="1.4"></circle>
//           <circle cx="23" cy="19" r="1.4"></circle>
//         </g>
//       </svg>
//     `
//   });
// }


  tracks.forEach((track) => {
    const card = el("div.um__card");
    const icon = createAnimatedNoteRGB(); 
    const timerEl = el("span.um__timer", "");

    card.append(icon, timerEl);

    card.onclick = () => {
      playerControls.setTrack(track, timerEl);
    };

    cardsRow.appendChild(card);
  });

  categoryWrapper.append(heading, cardsRow);
  return categoryWrapper;
}
