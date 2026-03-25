const initialState = {
  trust: 0,
  awareness: 0,
  courage: 0,
  loop: 1,
  knowName: false,
  foundLetter: false,
  foundPhone: false,
  keyFound: false,
  metAya: false,
  promisedStay: false,
  trueEndUnlocked: false
};

const story = {
  start: {
    speaker: "旁白",
    text: (s) =>
      s.loop === 1
        ? "雨下得很大。你独自走在狭窄的夜巷里，鞋底踩过积水，霓虹在水面上碎成一片。"
        : `又是这条巷子。又是这场雨。你隐约觉得，这已经是第 ${s.loop} 次回到这里。`,
    next: "street1"
  },

  street1: {
    speaker: "旁白",
    text: (s) =>
      s.loop === 1
        ? "前方的路灯下，站着一个撑伞的女孩。"
        : "前方的路灯下，那道身影依然站在那里，像一段永远不会结束的画面。",
    next: "meetMio"
  },

  meetMio: {
    speaker: "林澪",
    character: {
      position: "center",
      actor: "mio",
      expression: (s) => (s.loop >= 3 ? "serious" : "normal")
    },
    text: (s) => {
      if (s.loop === 1) return "“这么晚了，你怎么一个人在这里？”";
      if (s.loop === 2) return "“又见面了。”她轻轻笑了一下，“虽然你大概不记得我。”";
      return "“你终于开始发现，这个夜晚不正常了，对吗？”";
    },
    choices: [
      {
        text: "正常回应：只是路过。",
        next: "casualTalk",
        effect: { trust: 1 }
      },
      {
        text: "试探她：我们是不是见过？",
        next: "memoryProbe",
        effect: { awareness: 1 }
      },
      {
        text: "直接问：这里是不是在循环？",
        next: "askLoop",
        condition: (s) => s.loop >= 2,
        effect: { awareness: 2 }
      }
    ]
  },

  casualTalk: {
    speaker: "林澪",
    character: {
      position: "center",
      actor: "mio",
      expression: "smile"
    },
    text: (s) =>
      s.loop === 1
        ? "“这种天气还在外面走的人，可不像只是路过。”"
        : "“你每次都这么说，但你每次最后都会走到同一个地方。”",
    choices: [
      {
        text: "问她为什么站在这里。",
        next: "whyWait",
        effect: { trust: 1 }
      },
      {
        text: "不接她的话，先观察四周。",
        next: "observeStreet",
        effect: { awareness: 1 }
      }
    ]
  },

  memoryProbe: {
    speaker: "林澪",
    character: {
      position: "center",
      actor: "mio",
      expression: "serious"
    },
    text: (s) => {
      if (s.loop === 1) return "“也许吧。”她没有正面回答。";
      if (s.loop === 2) return "“对我来说，是见过。对你来说，可能还不算。”";
      return "“你终于问出口了。”";
    },
    choices: [
      {
        text: "继续追问她知道什么。",
        next: "pressMio",
        effect: { awareness: 1, trust: -1 }
      },
      {
        text: "放缓语气，说自己只是想弄清楚。",
        next: "softAsk",
        effect: { trust: 2 }
      }
    ]
  },

  askLoop: {
    speaker: "林澪",
    character: {
      position: "center",
      actor: "mio",
      expression: "serious"
    },
    text: "她沉默了几秒，像是在确认你究竟是猜的，还是终于开始想起来了。“对，这里在重复。”",
    choices: [
      {
        text: "让她解释。",
        next: "loopExplain",
        effect: { trust: 1, awareness: 1 }
      },
      {
        text: "不问她，自己找线索。",
        next: "observeStreet",
        effect: { awareness: 1 }
      }
    ]
  },

  whyWait: {
    speaker: "林澪",
    character: {
      position: "center",
      actor: "mio",
      expression: "sad"
    },
    text: (s) =>
      s.knowName
        ? "“我在等你记住我。”"
        : "“等一个总会忘记我的人。”",
    choices: [
      {
        text: "问她名字。",
        next: "askName",
        effect: { trust: 1 }
      },
      {
        text: "问她为什么说‘忘记’。",
        next: "forgetHint",
        effect: { awareness: 1 }
      }
    ]
  },

  askName: {
    speaker: "林澪",
    character: {
      position: "center",
      actor: "mio",
      expression: "normal"
    },
    text: "“林澪。”她看着你，“至少这一次，别太快忘掉。”",
    choices: [
      {
        text: "重复她的名字。",
        next: "repeatName",
        effect: { knowName: true, trust: 2 }
      },
      {
        text: "先记下，继续问别的。",
        next: "forgetHint",
        effect: { knowName: true, trust: 1 }
      }
    ]
  },

  repeatName: {
    speaker: "林澪",
    character: {
      position: "center",
      actor: "mio",
      expression: "smile"
    },
    text: "她怔了一下，像是很久没听见你认真念出她的名字。“嗯……这次，记久一点。”",
    choices: [
      {
        text: "问她怎样才能离开这里。",
        next: "loopExplain",
        effect: { awareness: 1 }
      },
      {
        text: "问她我们以前发生过什么。",
        next: "pastHint",
        effect: { trust: 1, awareness: 1 }
      }
    ]
  },

  forgetHint: {
    speaker: "林澪",
    character: {
      position: "center",
      actor: "mio",
      expression: "sad"
    },
    text: "“因为每一次到最后，你都会把今晚忘得干干净净。包括我。”",
    choices: [
      {
        text: "去找证据。",
        next: "observeStreet",
        effect: { awareness: 1 }
      },
      {
        text: "让她继续说。",
        next: "loopExplain",
        effect: { trust: 1 }
      }
    ]
  },

  pressMio: {
    speaker: "林澪",
    character: {
      position: "center",
      actor: "mio",
      expression: "serious"
    },
    text: "“你总是这样，一察觉异常就逼问答案。”她的语气冷了几分，“可真正不愿面对答案的人，是你。”",
    choices: [
      {
        text: "沉默下来。",
        next: "observeStreet",
        effect: { awareness: 1 }
      },
      {
        text: "转身自己去找线索。",
        next: "observeStreet",
        effect: { awareness: 1 }
      }
    ]
  },

  softAsk: {
    speaker: "林澪",
    character: {
      position: "center",
      actor: "mio",
      expression: "sad"
    },
    text: "她看了你很久。“那你先答应我，等会儿不管看见什么，都别立刻逃。”",
    choices: [
      {
        text: "答应她。",
        next: "loopExplain",
        effect: { trust: 2, promisedStay: true }
      },
      {
        text: "先让她解释清楚。",
        next: "pastHint",
        effect: { awareness: 1 }
      }
    ]
  },

  loopExplain: {
    speaker: "林澪",
    character: {
      position: "center",
      actor: "mio",
      expression: "serious"
    },
    text: "“每到午夜零点，这条巷子会重置。你会失去大部分记忆，而我会留下来。”",
    choices: [
      {
        text: "为什么只有你记得？",
        next: "whyRemember",
        effect: { awareness: 1 }
      },
      {
        text: "怎样才能打破循环？",
        next: "breakLoop",
        effect: { courage: 1, awareness: 1 }
      },
      {
        text: "先自己去巷子深处看看。",
        next: "ayaMeet",
        effect: { courage: 1 }
      }
    ]
  },

  whyRemember: {
    speaker: "林澪",
    character: {
      position: "center",
      actor: "mio",
      expression: "sad"
    },
    text: "“因为我不属于这个循环。或者说……我本来就不该还停在这里。”",
    choices: [
      {
        text: "继续追问。",
        next: "pastHint",
        effect: { awareness: 1 }
      },
      {
        text: "先去找别的线索。",
        next: "ayaMeet",
        effect: { courage: 1 }
      }
    ]
  },

  pastHint: {
    speaker: "林澪",
    character: {
      position: "center",
      actor: "mio",
      expression: "sad"
    },
    text: "“你以前答应过我，会陪我走出这条巷子。可最后停下脚步的人，是你。”",
    choices: [
      {
        text: "继续往深处查。",
        next: "ayaMeet",
        effect: { courage: 1, awareness: 1 }
      },
      {
        text: "问她我到底做了什么。",
        next: "memoryGate",
        effect: { awareness: 1 }
      }
    ]
  },

  observeStreet: {
    speaker: "旁白",
    text: (s) => {
      let t = "你环顾四周。店招、积水、灯影，甚至风吹动纸牌的角度，都有一种不自然的熟悉感。";
      if (s.loop >= 3 && !s.keyFound) {
        t += " 你在自动贩卖机旁发现了一枚银色小钥匙。";
      }
      return t;
    },
    choices: [
      {
        text: "捡起钥匙。",
        next: "foundKey",
        condition: (s) => s.loop >= 3 && !s.keyFound,
        effect: { keyFound: true, awareness: 1 }
      },
      {
        text: "去巷子更深处。",
        next: "ayaMeet",
        effect: { courage: 1 }
      },
      {
        text: "回去找林澪。",
        next: "returnMio",
        effect: { trust: 1 }
      }
    ]
  },

  foundKey: {
    speaker: "旁白",
    text: "你捡起那枚钥匙，冰凉得过分。它像是专门在等你发现。",
    choices: [
      {
        text: "去巷子深处。",
        next: "ayaMeet",
        effect: { courage: 1 }
      },
      {
        text: "回去给林澪看。",
        next: "returnMio",
        effect: { trust: 1 }
      }
    ]
  },

  returnMio: {
    speaker: "林澪",
    character: {
      position: "center",
      actor: "mio",
      expression: (s) => (s.keyFound ? "serious" : "normal")
    },
    text: (s) =>
      s.keyFound
        ? "你摊开掌心的钥匙。她的神情一下子变了：“你真的找到它了……”"
        : "你重新站回她面前。她并不意外，仿佛早就知道你会回来。",
    choices: [
      {
        text: "问她钥匙是做什么的。",
        next: "keyInfo",
        condition: (s) => s.keyFound,
        effect: { awareness: 1, trust: 1 }
      },
      {
        text: "问她是不是一直在等你。",
        next: "emotionTalk",
        effect: { trust: 2 }
      },
      {
        text: "去巷子深处。",
        next: "ayaMeet",
        effect: { courage: 1 }
      }
    ]
  },

  keyInfo: {
    speaker: "林澪",
    character: {
      position: "center",
      actor: "mio",
      expression: "sad"
    },
    text: "“那是诊所储物柜的钥匙。”她低声说，“里面放着你一直不肯面对的东西。”",
    choices: [
      {
        text: "现在就去。",
        next: "ayaMeet",
        effect: { courage: 2, awareness: 1 }
      },
      {
        text: "先问她那晚的事。",
        next: "emotionTalk",
        effect: { trust: 1 }
      }
    ]
  },

  emotionTalk: {
    speaker: "林澪",
    character: {
      position: "center",
      actor: "mio",
      expression: "sad"
    },
    text: "她沉默了片刻，终于点头：“对。我一直在等你愿意面对那晚发生的事。”",
    choices: [
      {
        text: "说这次不会逃。",
        next: "ayaMeet",
        effect: { trust: 2, courage: 1, promisedStay: true }
      },
      {
        text: "让她直接说真相。",
        next: "memoryGate",
        effect: { awareness: 1 }
      }
    ]
  },

  ayaMeet: {
    speaker: "绫",
    characters: [
      {
        position: "left",
        actor: "aya",
        expression: "serious"
      },
      {
        position: "right",
        actor: "mio",
        expression: "serious"
      }
    ],
    text: (s) => {
      if (!s.metAya) {
        return "你走到巷子尽头附近，一个短发女孩忽然从诊所门边的阴影里看向你：“你果然又来了。”";
      }
      return "绫靠在诊所门边，像是早就在等你：“这次总算没绕太久。”";
    },
    onEnter: (s) => {
      s.metAya = true;
    },
    choices: [
      {
        text: "问她是谁。",
        next: "ayaIntro",
        effect: { awareness: 1 }
      },
      {
        text: "直接进诊所。",
        next: "clinicEntrance",
        effect: { courage: 1 }
      }
    ]
  },

  ayaIntro: {
    speaker: "绫",
    characters: [
      {
        position: "left",
        actor: "aya",
        expression: "normal"
      },
      {
        position: "right",
        actor: "mio",
        expression: "sad"
      }
    ],
    text: "“叫我绫就行。”她看了林澪一眼，“比起我是谁，你更该想想，为什么每次站在这里都会退缩。”",
    choices: [
      {
        text: "问她是不是也记得循环。",
        next: "ayaKnows",
        effect: { awareness: 1 }
      },
      {
        text: "不废话，直接进诊所。",
        next: "clinicEntrance",
        effect: { courage: 1 }
      }
    ]
  },

  ayaKnows: {
    speaker: "绫",
    characters: [
      {
        position: "left",
        actor: "aya",
        expression: "smile"
      },
      {
        position: "right",
        actor: "mio",
        expression: "serious"
      }
    ],
    text: "“我不在你的循环里。”绫淡淡说，“但我知道你每次都会在这里停住，因为你怕想起来。”",
    choices: [
      {
        text: "继续往里走。",
        next: "clinicEntrance",
        effect: { courage: 1, awareness: 1 }
      }
    ]
  },

  clinicEntrance: {
    speaker: "旁白",
    text: "你来到废弃诊所门前。卷帘门半开，里面黑得像深井。某种强烈的不安正从胸口一点点爬上来。",
    choices: [
      {
        text: "走进去。",
        next: "clinicLobby",
        effect: { courage: 1 }
      },
      {
        text: "站在门口，不敢再进。",
        next: "loopReset"
      }
    ]
  },

  clinicLobby: {
    speaker: "旁白",
    text: "诊所里弥漫着潮湿和药水残留的味道。墙上的时钟停在 11:59，像是永远差最后一分钟。",
    choices: [
      {
        text: "查看前台病历。",
        next: "records",
        effect: { awareness: 1 }
      },
      {
        text: "去后面的房间。",
        next: "backRoom",
        effect: { courage: 1 }
      },
      {
        text: "如果有钥匙，去开储物柜。",
        next: "locker",
        condition: (s) => s.keyFound,
        effect: { awareness: 1 }
      }
    ]
  },

  records: {
    speaker: "旁白",
    text: "你翻开潮湿发皱的登记册。最后一页还能辨认：家属签名一栏，写着你的名字。",
    choices: [
      {
        text: "继续查看。",
        next: "records2",
        effect: { awareness: 1 }
      },
      {
        text: "去后面的房间。",
        next: "backRoom",
        effect: { courage: 1 }
      }
    ]
  },

  records2: {
    speaker: "旁白",
    text: (s) =>
      s.knowName
        ? "同页患者姓名那一栏，隐约能辨认出“林澪”两个字。你的手忽然有些发抖。"
        : "患者姓名那一栏已经模糊，但你莫名觉得自己早就知道那个名字。",
    choices: [
      {
        text: "去后面的房间。",
        next: "backRoom",
        effect: { courage: 1, awareness: 1 }
      },
      {
        text: "去开储物柜。",
        next: "locker",
        condition: (s) => s.keyFound,
        effect: { awareness: 1 }
      }
    ]
  },

  locker: {
    speaker: "旁白",
    text: "你把钥匙插进储物柜。咔哒一声后，柜门缓缓打开。里面只有一部旧手机和一封被雨水浸过的信。",
    choices: [
      {
        text: "先看手机。",
        next: "phoneTruth",
        effect: { foundPhone: true, awareness: 2 }
      },
      {
        text: "先拆开信。",
        next: "letterTruth",
        effect: { foundLetter: true, awareness: 1 }
      }
    ]
  },

  phoneTruth: {
    speaker: "旁白",
    text: "手机自动亮起，屏幕停在未发送的录音转文字：‘对不起，林澪，如果你真的醒不过来，我不知道自己该怎么继续活下去。’",
    choices: [
      {
        text: "再看那封信。",
        next: "letterTruth",
        effect: { foundLetter: true, awareness: 1 }
      },
      {
        text: "去后面的房间。",
        next: "backRoom",
        effect: { courage: 1 }
      }
    ]
  },

  letterTruth: {
    speaker: "旁白",
    text: "信纸上只有短短几行字：‘别把我困在你的愧疚里。那不是陪伴，只是惩罚。——林澪’",
    choices: [
      {
        text: "承认自己一直在逃避。",
        next: "memoryGate",
        effect: { awareness: 2, courage: 1 }
      },
      {
        text: "还是不想面对。",
        next: "loopReset"
      }
    ]
  },

  backRoom: {
    speaker: "旁白",
    text: "你推开里面的门。狭小房间中央摆着一张病床，床边的白布已经泛黄。你的头忽然剧烈疼了起来，一段被压住的记忆开始松动。",
    choices: [
      {
        text: "强行回想。",
        next: "memoryGate",
        effect: { awareness: 2, courage: 1 }
      },
      {
        text: "逃离这里。",
        next: "loopReset"
      }
    ]
  },

  memoryGate: {
    speaker: "旁白",
    text: "记忆像碎玻璃一样刺进脑海：那晚你和林澪约好离开这条巷子，可突如其来的事故让她再也没能走出去。你活了下来，却把自己困在“如果当时我再快一点”的执念里。",
    choices: [
      {
        text: "回去见林澪。",
        next: "finalCheck",
        effect: { trueEndUnlocked: true }
      },
      {
        text: "我承受不了，再次逃开。",
        next: "loopReset"
      }
    ]
  },

  finalCheck: {
    speaker: "旁白",
    text: "你拖着发沉的身体回到路灯下。林澪站在那里，像是在等你给这个夜晚一个答案。",
    choices: [
      {
        text: "面对她。",
        next: "finalTalk"
      }
    ]
  },

  finalTalk: {
    speaker: "林澪",
    character: {
      position: "center",
      actor: "mio",
      expression: "sad"
    },
    text: "“这一次，你想起来了吗？”她看着你，眼神安静得近乎温柔。",
    choices: [
      {
        text: "道歉并放她离开。",
        next: "trueEnding",
        condition: (s) =>
          s.trust >= 6 &&
          s.awareness >= 8 &&
          s.courage >= 4 &&
          s.foundLetter === true &&
          s.metAya === true &&
          s.knowName === true &&
          s.loop >= 3 &&
          s.promisedStay === true
      },
      {
        text: "求她留下来陪你。",
        next: "obsessionEnding"
      },
      {
        text: "沉默，什么也不说。",
        next: "normalEnding"
      }
    ]
  },

  trueEnding: {
    speaker: "林澪",
    character: {
      position: "center",
      actor: "mio",
      expression: "smile"
    },
    text: "你低声说：“对不起……也谢谢你一直等我。”\n她看着你，终于露出了真正轻松的笑容：“你终于愿意醒来了。”\n下一秒，雨停了，巷子开始褪色，天边透出黎明般的光。\n真结局：雨夜终明。",
    choices: [
      {
        text: "回到标题",
        next: "hardReset"
      }
    ]
  },

  obsessionEnding: {
    speaker: "林澪",
    character: {
      position: "center",
      actor: "mio",
      expression: "sad"
    },
    text: "她怔了一下，随后慢慢垂下眼睛：“原来你还是不肯放我走。”\n雨声再次变得尖锐刺耳，巷子的灯一盏接一盏熄灭。\n坏结局：囚于执念。",
    choices: [
      {
        text: "重新开始",
        next: "hardReset"
      }
    ]
  },

  normalEnding: {
    speaker: "旁白",
    text: "你最终什么也没说。她只是看着你，然后在雨幕里一点点后退，像一场安静结束的梦。\n普通结局：未完成的告别。",
    choices: [
      {
        text: "重新开始",
        next: "hardReset"
      }
    ]
  },

  loopReset: {
    speaker: "旁白",
    text: (s) =>
      `电子钟归零。世界像被按下了重启键。等你再次回过神来，雨还在下，而你又站回了最初的街口。\n循环次数 +1（当前：${s.loop}）`,
    choices: [
      {
        text: "再次睁开眼。",
        next: "increaseLoop"
      }
    ]
  },

  increaseLoop: {
    speaker: "旁白",
    text: "",
    onEnter: (s) => {
      s.loop += 1;
    },
    next: "start"
  },

  hardReset: {
    speaker: "旁白",
    text: "",
    onEnter: (s) => {
      Object.assign(s, JSON.parse(JSON.stringify(initialState)));
    },
    next: "start"
  }
};