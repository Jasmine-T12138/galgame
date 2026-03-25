const story = {
  start: {
    name: "旁白",
    text: "这是一个下雨的夜晚，你独自走在街头。",
    character: null,
    next: "scene2"
  },

  scene2: {
    name: "旁白",
    text: "路灯下，你看见一个撑着伞的女孩正安静地看着你。",
    character: "girl.png",
    next: "scene3"
  },

  scene3: {
    name: "女孩",
    text: "这么晚了，你怎么一个人在这里？",
    character: "girl.png",
    choices: [
      { text: "我只是随便走走。", next: "walk" },
      { text: "我好像有点迷路了。", next: "lost" }
    ]
  },

  walk: {
    name: "女孩",
    text: "这样啊……那你还真是个奇怪的人呢。",
    character: "girl.png",
    next: "walk2"
  },

  walk2: {
    name: "旁白",
    text: "她对你笑了笑，然后转身消失在夜色里。普通结局。",
    character: null
  },

  lost: {
    name: "女孩",
    text: "那我带你走一段吧，刚好我也顺路。",
    character: "girl.png",
    next: "lost2"
  },

  lost2: {
    name: "旁白",
    text: "你们并肩走进雨里。也许，这是故事的开始。好结局。",
    character: null
  }
};

let currentScene = "start";

const nameEl = document.getElementById("name");
const textEl = document.getElementById("text");
const choicesEl = document.getElementById("choices");
const nextBtn = document.getElementById("next-btn");
const characterImg = document.getElementById("character");

function renderScene() {
  const scene = story[currentScene];

  nameEl.innerText = scene.name;
  textEl.innerText = scene.text;
  choicesEl.innerHTML = "";

  if (scene.character) {
    characterImg.style.display = "block";
    characterImg.src = "assets/character/" + scene.character;
  } else {
    characterImg.style.display = "none";
  }

  if (scene.choices) {
    nextBtn.style.display = "none";

    scene.choices.forEach(choice => {
      const button = document.createElement("button");
      button.className = "choice-btn";
      button.innerText = choice.text;

      button.onclick = () => {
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
}

nextBtn.onclick = () => {
  const scene = story[currentScene];

  if (scene.next) {
    currentScene = scene.next;
    renderScene();
  }
};

renderScene();