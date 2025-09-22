// List of sounds with metadata
const SOUNDS = [
  { id:'bfh', title:'BFH', subtitle:'Big fat hog', img:'img/BFH.jpg', file:'sounds/BFH.mp3' },
  { id:'homerd', title:'Homer Nerd', subtitle:'NERD', img:'img/homerd.jpg', file:'sounds/homerd.mp3' },
  { id:'rolln', title:'Keep on rolling', subtitle:'babyyy', img:'img/rolln.jpg', file:'sounds/rolln.mp3' },
  { id:'welcum', title:'WELCOME', subtitle:'to the cum zone', img:'img/welcum.jpg', file:'sounds/welcum.mp3' },
  { id:'epicsax', title:'Epic sax guy', subtitle:'*play music*', img:'img/epicsax.jpg', file:'sounds/epicsax.mp3' },
  { id:'lie', title:'LIE', subtitle:'EHHHHHHHH', img:'img/lie.jpg', file:'sounds/lie.mp3' },
  { id:'truth', title:'Truth', subtitle:'Correct', img:'img/truth.jpg', file:'sounds/truth.mp3' },
  { id:'france', title:'OUH HUH HUH', subtitle:'oui oui', img:'img/france.jpg', file:'sounds/france.mp3' },
  { id:'ooh', title:'ooh', subtitle:'roblox', img:'img/ooh.jpg', file:'sounds/ooh.mp3' },
  { id:'huh', title:'HUH', subtitle:'funny cat', img:'img/huh.jpg', file:'sounds/huh.mp3' },
  { id:'alia', title:'Ali-A', subtitle:'funny intro song', img:'img/alia.jpg', file:'sounds/alia.mp3' },
  { id:'galaxybrain', title:'Galaxy Brain', subtitle:'truly smort', img:'img/galaxybrain.jpg', file:'sounds/galaxybrain.mp3' },
  { id:'dq8menu', title:'Dragonquest VIII', subtitle:'Menu music', img:'img/dq8menu.jpg', file:'sounds/dq8menu.mp3' },
  { id:'bbtlaugh', title:'Laugh track', subtitle:'from TBBT', img:'img/bbtlaugh.jpg', file:'sounds/bbtlaugh.mp3' },
];

// Map to track currently playing audio
const audioMap = new Map();

const soundboard = document.getElementById("soundboard");

// Create a button for each sound
SOUNDS.forEach(sound => {
  const btn = document.createElement("button");
  btn.className = "sound-btn";
  btn.dataset.id = sound.id;

  // Image
  const img = document.createElement("img");
  img.src = sound.img;
  img.alt = sound.title;

  // Labels
  const label = document.createElement("div");
  label.className = "label";
  label.innerHTML = `<strong>${sound.title}</strong><br><small>${sound.subtitle}</small>`;

  // Add image and label to button
  btn.appendChild(img);
  btn.appendChild(label);

  // Click event: toggle play/stop
  btn.addEventListener("click", () => {
    let audio = audioMap.get(sound.id);

    if (audio && !audio.paused) {
      // Stop if already playing
      audio.pause();
      audio.currentTime = 0;
      btn.classList.remove("playing");
    } else {
      // Optionally stop all other audio (only one plays at a time)
      audioMap.forEach((a, key) => {
        if (!a.paused) {
          a.pause();
          a.currentTime = 0;
          document.querySelector(`[data-id="${key}"]`)?.classList.remove("playing");
        }
      });

      // Play this sound
      audio = new Audio(sound.file);
      audioMap.set(sound.id, audio);
      audio.play();
      btn.classList.add("playing");

      // Remove highlight when finished
      audio.addEventListener("ended", () => {
        btn.classList.remove("playing");
      });
    }
  });

  soundboard.appendChild(btn);
});

// Optional: search filter if you have a search input
const searchInput = document.getElementById("search");
if (searchInput) {
  searchInput.addEventListener("input", () => {
    const query = searchInput.value.toLowerCase();
    document.querySelectorAll(".sound-btn").forEach(btn => {
      const text = btn.innerText.toLowerCase();
      btn.style.display = text.includes(query) ? "flex" : "none";
    });
  });
}

