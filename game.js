let state = JSON.parse(JSON.stringify(initialState));
let currentScene = "start";

const nameEl = document.getElementById("name");
const textEl = document.getElementById("text");
const choicesEl = document.getElementById("choices");
const nextBtn = document.getElementById("next-btn");
const saveBtn = document.getElementById("save-btn");
const loadBtn = document.getElementById("load-btn");
const restartBtn = document.getElementById("restart-btn");
const statusEl = document.getElementById("status");
const bgm = document.getElementById("bgm");

const characterEls = {
  left: document.getElementById("character-left"),
  center: document.getElementById("character-center"),
  right: document.getElementById("character-right")
};

let isTyping = false;
let typingTimer = null;
let fullText = "";
let pendingSceneText = "";

function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function getValue(value) {
  return typeof value === "function" ? value(state) : value;
}

function applyEffects(effect) {
  if (!effect) return;

  for (const key in effect) {
    const value = effect[key];
    if (typeof value === "number") {
      if (typeof state[key] !== "number") state[key] = 0;
      state[key] += value;
    } else {
      state[key] = value;
    }
  }
}

function getAvailableChoices(scene) {
  if (!scene.choices) return [];
  return scene.choices.filter(choice => {
    if (!choice.condition) return true;
    return choice.condition(state);
  });
}

function clearCharacters() {
  for (const pos in characterEls) {
    const el = characterEls[pos];
    el.style.display = "none";
    el.src = "";
    el.className = "character";
  }
}

function renderCharacters(scene) {
  clearCharacters();

  let list = [];

  if (scene.characters) {
    list = scene.characters;
  } else if (scene.character) {
    list = [scene.character];
  }

  list.forEach(charData => {
    const position = getValue(charData.position);
    const actor = getValue(charData.actor);
    const expression = getValue(charData.expression) || "normal";

    const el = characterEls[position];
    if (!el) return;

    el.style.display = "block";
    el.src = `assets/character/${actor}_${expression}.png`;
    el.classList.add("focused");
  });

  if (list.length >= 2) {
    const speaker = getValue(scene.speaker);

    list.forEach(charData => {
      const position = getValue(charData.position);
      const actor = getValue(charData.actor);
      const el = characterEls[position];

      const actorNameMap = {
        mio: "林澪",
        aya: "绫"
      };

      if (actorNameMap[actor] === speaker) {
        el.classList.remove("dimmed");
        el.classList.add("focused");
      } else {
        el.classList.remove("focused");
        el.classList.add("dimmed");
      }
    });
  }
}

function updateStatus() {
  statusEl.innerText = `第 ${state.loop} 次循环`;
}

function typeText(text, callback) {
  if (typingTimer) {
    clearInterval(typingTimer);
    typingTimer = null;
  }

  fullText = text || "";
  textEl.innerText = "";
  let index = 0;
  isTyping = true;

  typingTimer = setInterval(() => {
    textEl.innerText += fullText[index];
    index++;

    if (index >= fullText.length) {
      clearInterval(typingTimer);
      typingTimer = null;
      isTyping = false;
      if (callback) callback();
    }
  }, 28);
}

function finishTyping() {
  if (typingTimer) {
    clearInterval(typingTimer);
    typingTimer = null;
  }
  textEl.innerText = fullText;
  isTyping = false;
}

function startBgmOnce() {
  if (!bgm) return;
  bgm.volume = 0.35;
  bgm.play().catch(() => {});
}

document.body.addEventListener("click", startBgmOnce, { once: true });

function renderScene() {
  const scene = story[currentScene];

  if (scene.onEnter) {
    const fn = scene.onEnter;
    scene.onEnter = null;
    fn(state);
  }

  updateStatus();

  const sceneSpeaker = getValue(scene.speaker) || "";
  const sceneText = getValue(scene.text) || "";

  nameEl.innerText = sceneSpeaker;
  choicesEl.innerHTML = "";
  renderCharacters(scene);

  const availableChoices = getAvailableChoices(scene);

  typeText(sceneText, () => {
    if (availableChoices.length > 0) {
      nextBtn.style.display = "none";

      availableChoices.forEach(choice => {
        const button = document.createElement("button");
        button.className = "choice-btn";
        button.innerText = choice.text;
        button.onclick = () => {
          applyEffects(choice.effect);
          currentScene = choice.next;
          renderScene();
        };
        choicesEl.appendChild(button);
      });
    } else if (scene.next) {
      nextBtn.style.display = "inline-block";
    } else {
      nextBtn.style.display = "none";
    }
  });

  nextBtn.style.display = "none";
}

nextBtn.onclick = () => {
  const scene = story[currentScene];

  if (isTyping) {
    finishTyping();
    const availableChoices = getAvailableChoices(scene);
    choicesEl.innerHTML = "";

    if (availableChoices.length > 0) {
      nextBtn.style.display = "none";

      availableChoices.forEach(choice => {
        const button = document.createElement("button");
        button.className = "choice-btn";
        button.innerText = choice.text;
        button.onclick = () => {
          applyEffects(choice.effect);
          currentScene = choice.next;
          renderScene();
        };
        choicesEl.appendChild(button);
      });
      return;
    }

    if (scene.next) {
      nextBtn.style.display = "inline-block";
    } else {
      nextBtn.style.display = "none";
    }
    return;
  }

  if (scene.next) {
    currentScene = scene.next;
    renderScene();
  }
};

saveBtn.onclick = () => {
  const saveData = {
    currentScene,
    state: deepClone(state)
  };
  localStorage.setItem("galgame_save", JSON.stringify(saveData));
  alert("已存档");
};

loadBtn.onclick = () => {
  const raw = localStorage.getItem("galgame_save");
  if (!raw) {
    alert("还没有存档");
    return;
  }

  const saveData = JSON.parse(raw);
  currentScene = saveData.currentScene;
  state = saveData.state;
  renderScene();
  alert("读档成功");
};

restartBtn.onclick = () => {
  state = deepClone(initialState);
  currentScene = "start";
  renderScene();
};

renderScene();