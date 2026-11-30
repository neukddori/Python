/* ============================================================
   FUN PYTHON — 🏆 도전 미션 10종 데이터
   90 스테이지(levels.js)와 같은 형식이라 실행·채점·3단계 힌트를 그대로 씁니다.
   check.type = "output" | "turtle" (app.js 의 checkLevel 참고)
   ============================================================ */
window.CHALLENGES = [
 {
  "id": "C-1",
  "no": 1,
  "icon": "⭐",
  "title": "별 피라미드 만들기",
  "tag": "for · 문자열 곱하기",
  "level": 1,
  "concept": "for 반복문은 같은 일을 정해진 횟수만큼 되풀이해요.\n글자에 숫자를 곱하면 그 글자가 그 숫자만큼 붙어요. \"**\" * 3 = \"******\"\n그래서 \"별\" * i 를 출력하면 i층마다 별이 하나씩 늘어나요.",
  "syntax": "for i in range(1, 6):\n    print(\"*\" * i)",
  "task": "1층부터 5층까지 별(*) 피라미드를 출력하세요.\n1층은 별 1개, 5층은 별 5개예요.",
  "goal": "별이 1개 → 2개 → 3개 → 4개 → 5개, 모두 다섯 줄",
  "starter": "# 1층부터 5층까지! 별을 i개씩 출력해 보세요.\nfor i in range(1, 6):\n    # 여기에 print() 한 줄을 채우세요\n    pass\n",
  "answer": "for i in range(1, 6):\n    print(\"*\" * i)",
  "hints": [
   "print(\"*\" * i) 처럼 별표 글자에 i를 곱하면 별이 i개 찍혀요.",
   "for i in range(1, 6):\n    print(\"*\" * ____)"
  ],
  "check": {
   "type": "output",
   "expect": [
    "*",
    "**",
    "***",
    "****",
    "*****"
   ]
  },
  "mission": true,
  "world": 0,
  "inputs": []
 },
 {
  "id": "C-2",
  "no": 2,
  "icon": "✖️",
  "title": "구구단 7단 외우기",
  "tag": "for · 곱셈",
  "level": 1,
  "concept": "range(1, 10) 은 1부터 9까지 하나씩 꺼내요. (10은 안 들어가요!)\nprint() 안에 쉼표(,)로 여러 개를 넣으면 사이에 띄어쓰기가 하나씩 들어가요.",
  "syntax": "for i in range(1, 10):\n    print(\"7 x\", i, \"=\", 7 * i)",
  "task": "7단을 1부터 9까지 출력하세요.\n'7 x 1 = 7' 처럼 보이게 만들면 돼요.",
  "goal": "7 x 1 = 7 부터 7 x 9 = 63 까지 9줄",
  "starter": "# 7단을 1부터 9까지! \nfor i in range(1, 10):\n    # \"7 x\", i, \"=\", 7 * i 를 출력해 보세요\n    pass\n",
  "answer": "for i in range(1, 10):\n    print(\"7 x\", i, \"=\", 7 * i)",
  "hints": [
   "print(\"7 x\", i, \"=\", 7 * i) 처럼 곱한 값을 쉼표로 이어서 넣어요.",
   "for i in range(1, 10):\n    print(\"7 x\", i, \"=\", 7 * ____)"
  ],
  "check": {
   "type": "output",
   "expect": [
    "7 x 1 = 7",
    "7 x 2 = 14",
    "7 x 3 = 21",
    "7 x 4 = 28",
    "7 x 5 = 35",
    "7 x 6 = 42",
    "7 x 7 = 49",
    "7 x 8 = 56",
    "7 x 9 = 63"
   ]
  },
  "mission": true,
  "world": 0,
  "inputs": []
 },
 {
  "id": "C-3",
  "no": 3,
  "icon": "🚀",
  "title": "로켓 발사 카운트다운",
  "tag": "range 거꾸로",
  "level": 1,
  "concept": "range(10, 0, -1) 은 10부터 1까지 하나씩 줄면서 세요. (마지막 -1 = 거꾸로 세기)\n반복문이 다 끝난 다음 줄에 print(\"발사!\") 를 쓰면 마지막에 한 번만 나와요.",
  "syntax": "for i in range(10, 0, -1):\n    print(i)\nprint(\"발사!\")",
  "task": "10부터 1까지 거꾸로 세고, 맨 마지막에 '발사!' 를 출력하세요.",
  "goal": "10, 9, 8 … 1 다음에 마지막 줄 발사!",
  "starter": "# 10부터 1까지 거꾸로!\nfor i in range(10, 0, -1):\n    print(i)\n\n# 여기에 \"발사!\" 한 줄을 더하세요\n",
  "answer": "for i in range(10, 0, -1):\n    print(i)\nprint(\"발사!\")",
  "hints": [
   "반복문 밖(들여쓰기 없이)에 print(\"발사!\") 를 한 줄 더 쓰면 돼요.",
   "for i in range(____, 0, -1):\n    print(i)\nprint(\"____\")"
  ],
  "check": {
   "type": "output",
   "expect": [
    "10",
    "9",
    "8",
    "7",
    "6",
    "5",
    "4",
    "3",
    "2",
    "1",
    "발사!"
   ]
  },
  "mission": true,
  "world": 0,
  "inputs": []
 },
 {
  "id": "C-4",
  "no": 4,
  "icon": "💯",
  "title": "시험 점수 등급 판별기",
  "tag": "if · elif · else",
  "level": 2,
  "concept": "if → elif → else 는 위에서부터 차례대로 확인하고, 처음 맞는 것 하나만 실행해요.\n그래서 90점 이상을 먼저 물어봐야 95점도 A가 나와요.",
  "syntax": "if score >= 90:\n    print(\"등급: A\")\nelif score >= 80:\n    print(\"등급: B\")\nelse:\n    print(\"등급: C\")",
  "task": "score = 85 일 때 \"등급: B\" 가 나오게 만드세요.\n90점 이상 A · 80점 이상 B · 70점 이상 C · 그 아래는 D 예요.",
  "goal": "점수: 85 / 등급: B — 두 줄",
  "starter": "score = 85\nprint(\"점수:\", score)\n\n# 여기에 if / elif / else 로 등급을 출력하세요\n",
  "answer": "score = 85\nprint(\"점수:\", score)\nif score >= 90:\n    print(\"등급: A\")\nelif score >= 80:\n    print(\"등급: B\")\nelif score >= 70:\n    print(\"등급: C\")\nelse:\n    print(\"등급: D\")",
  "hints": [
   "먼저 if score >= 90: 으로 A를 확인하고, 아니면 elif score >= 80: 으로 B를 확인해요.",
   "score = 85\nprint(\"점수:\", score)\nif score >= 90:\n    print(\"등급: A\")\nelif score >= ____:\n    print(\"등급: B\")\nelse:\n    print(\"등급: D\")"
  ],
  "check": {
   "type": "output",
   "expect": [
    "점수: 85",
    "등급: B"
   ]
  },
  "mission": true,
  "world": 0,
  "inputs": []
 },
 {
  "id": "C-5",
  "no": 5,
  "icon": "➕",
  "title": "1부터 100까지 짝수만 더하기",
  "tag": "누적 합계",
  "level": 2,
  "concept": "total = total + i 를 짧게 쓰면 total += i 예요. (값을 계속 쌓아 더하기)\ni % 2 == 0 은 \"i를 2로 나눈 나머지가 0\" = 짝수라는 뜻이에요.",
  "syntax": "total = 0\nfor i in range(1, 101):\n    if i % 2 == 0:\n        total += i\nprint(total)",
  "task": "1부터 100까지 중에서 짝수만 골라 모두 더한 값을 출력하세요.\n(1부터 100까지라서 range(1, 101) 이에요! 100도 들어가야 하니까요.)",
  "goal": "1부터 100까지 짝수의 합: 2550",
  "starter": "total = 0\nfor i in range(1, 101):\n    # 짝수일 때만 total 에 더하세요\n    pass\nprint(\"1부터 100까지 짝수의 합:\", total)\n",
  "answer": "total = 0\nfor i in range(1, 101):\n    if i % 2 == 0:\n        total += i\nprint(\"1부터 100까지 짝수의 합:\", total)",
  "hints": [
   "if i % 2 == 0: 으로 짝수만 골라 내고, 그 안에서 total += i 를 해요.",
   "total = 0\nfor i in range(1, 101):\n    if i % 2 == ____:\n        total += i\nprint(\"1부터 100까지 짝수의 합:\", total)"
  ],
  "check": {
   "type": "output",
   "expect": [
    "1부터 100까지 짝수의 합: 2550"
   ]
  },
  "mission": true,
  "world": 0,
  "inputs": []
 },
 {
  "id": "C-6",
  "no": 6,
  "icon": "💰",
  "title": "용돈 저금통 계산기",
  "tag": "변수 · f-string",
  "level": 1,
  "concept": "변수는 값을 담는 상자예요. money = 500 은 \"money 상자에 500을 넣어 둔다\"는 뜻이에요.\nf\"…{total}…\" 처럼 앞에 f를 붙이면 문자열 안에 변수 값을 끼워 넣을 수 있어요.",
  "syntax": "money = 500\ndays = 30\ntotal = money * days\nprint(f\"30일 동안 모은 돈: {total}원\")",
  "task": "하루에 500원씩 30일 동안 모으면 얼마인지 계산해서 출력하세요.\ntotal 변수에 계산한 값을 넣으면 돼요.",
  "goal": "하루에 모으는 돈: 500원 / 30일 동안 모은 돈: 15000원",
  "starter": "money = 500\ndays = 30\n\n# total 에 30일 동안 모은 돈을 계산해 넣으세요\ntotal = 0\n\nprint(f\"하루에 모으는 돈: {money}원\")\nprint(f\"30일 동안 모은 돈: {total}원\")\n",
  "answer": "money = 500\ndays = 30\ntotal = money * days\nprint(f\"하루에 모으는 돈: {money}원\")\nprint(f\"30일 동안 모은 돈: {total}원\")",
  "hints": [
   "total = money * days 처럼 곱하기(*)로 계산해 넣어요. 500 × 30!",
   "money = 500\ndays = 30\ntotal = money * ____\nprint(f\"하루에 모으는 돈: {money}원\")\nprint(f\"30일 동안 모은 돈: {total}원\")"
  ],
  "check": {
   "type": "output",
   "expect": [
    "하루에 모으는 돈: 500원",
    "30일 동안 모은 돈: 15000원"
   ]
  },
  "mission": true,
  "world": 0,
  "inputs": []
 },
 {
  "id": "C-7",
  "no": 7,
  "icon": "🎲",
  "title": "주사위 3번 굴리기",
  "tag": "리스트 · sum",
  "level": 2,
  "concept": "진짜 파이썬에는 random 모듈로 주사위를 굴리지만, 우리 놀이터에서는 주사위 눈을 리스트로 정해 두고 연습해요.\ndice[0] 은 리스트의 첫 번째 값이에요. (번호는 0부터 시작해요!)",
  "syntax": "dice = [3, 5, 6]\nfor i in range(3):\n    print(f\"{i + 1}번째 주사위: {dice[i]}\")\nprint(\"세 눈의 합:\", sum(dice))",
  "task": "리스트 dice = [3, 5, 6] 을 for 문으로 하나씩 꺼내 '1번째 주사위: 3' 처럼 3줄을 출력하세요.\n마지막 줄에는 세 눈의 합도 출력해요.",
  "goal": "1번째 주사위: 3 / 2번째 주사위: 5 / 3번째 주사위: 6 / 세 눈의 합: 14",
  "starter": "dice = [3, 5, 6]\n\n# for 문으로 3번 꺼내서 출력해 보세요\nfor i in range(3):\n    # print(f\"{i + 1}번째 주사위: {dice[i]}\")  ← 주석을 풀고 확인해 보세요\n    pass\n\n# 마지막에 세 눈의 합도 출력!\n",
  "answer": "dice = [3, 5, 6]\nfor i in range(3):\n    print(f\"{i + 1}번째 주사위: {dice[i]}\")\nprint(\"세 눈의 합:\", sum(dice))",
  "hints": [
   "dice[i] 로 i번째 주사위 눈을 꺼내요. 세 눈의 합은 sum(dice) 로 한 번에!",
   "dice = [3, 5, 6]\nfor i in range(3):\n    print(f\"{i + 1}번째 주사위: {dice[____]}\")\nprint(\"세 눈의 합:\", ____(dice))"
  ],
  "check": {
   "type": "output",
   "expect": [
    "1번째 주사위: 3",
    "2번째 주사위: 5",
    "3번째 주사위: 6",
    "세 눈의 합: 14"
   ]
  },
  "mission": true,
  "world": 0,
  "inputs": []
 },
 {
  "id": "C-8",
  "no": 8,
  "icon": "🐢",
  "title": "거북이로 무지개 별 그리기",
  "tag": "turtle · 반복 회전",
  "level": 2,
  "concept": "🐢 준비: import turtle → t = turtle.Turtle() (아래 기초 카드 참고)\n별은 한 줄을 긋고 144도씩 돌면 그려져요. (정오각형 72도의 두 배!)\n색은 리스트 colors 에 담아 두고, i번째 색을 하나씩 꺼내 써요.",
  "syntax": "for i in range(5):\n    t.pencolor(colors[i])\n    t.forward(150)\n    t.right(144)",
  "task": "다섯 가지 무지개 색으로 별을 그리세요.\n한 변을 150만큼 긋고 144도씩 돌면 뾰족한 별이 돼요.",
  "goal": "색이 다른 다섯 개의 선으로 만든 뾰족한 별",
  "starter": "import turtle\nt = turtle.Turtle()\nt.pensize(3)\ncolors = [\"red\", \"orange\", \"green\", \"blue\", \"purple\"]\n\n# 5번 반복: 색 바꾸기 → 앞으로 150 → 오른쪽 144도\nfor i in range(5):\n    pass\n",
  "answer": "import turtle\nt = turtle.Turtle()\nt.pensize(3)\ncolors = [\"red\", \"orange\", \"green\", \"blue\", \"purple\"]\nfor i in range(5):\n    t.pencolor(colors[i])\n    t.forward(150)\n    t.right(144)",
  "hints": [
   "반복문 안에서 t.pencolor(colors[i]) 로 색을 바꾸고, t.forward(150) → t.right(144) 순서로 그려요.",
   "import turtle\nt = turtle.Turtle()\ncolors = [\"red\", \"orange\", \"green\", \"blue\", \"purple\"]\nfor i in range(____):\n    t.pencolor(colors[i])\n    t.forward(150)\n    t.right(____)"
  ],
  "check": {
   "type": "turtle",
   "minSegments": 5,
   "maxSegments": 6,
   "closedStrokes": 1,
   "minWidth": 100,
   "colorsMin": 5,
   "features": [
    "For"
   ]
  },
  "mission": true,
  "world": 0,
  "inputs": []
 },
 {
  "id": "C-9",
  "no": 9,
  "icon": "🌼",
  "title": "거북이로 꽃잎 6장 그리기",
  "tag": "turtle · 원호 반복",
  "level": 3,
  "concept": "🐢 준비: import turtle → t = turtle.Turtle() (아래 기초 카드 참고)\n꽃잎 하나는 둥근 원호 두 개로 만들어요. circle(70, 60) = 반지름 70인 원을 60도만큼!\n[꽃잎] circle(70, 60) → left(120) → circle(70, 60) → left(60) 을 6번 반복하면 꽃잎 6장이 돼요.",
  "syntax": "for i in range(6):\n    t.circle(70, 60)\n    t.left(120)\n    t.circle(70, 60)\n    t.left(60)",
  "task": "원호 두 개로 꽃잎을 만들고, 6번 반복해서 꽃잎 6장짜리 꽃을 그리세요.",
  "goal": "가운데에서 꽃잎 6장이 둥글게 펼쳐진 꽃",
  "starter": "import turtle\nt = turtle.Turtle()\nt.pensize(3)\nt.pencolor(\"hotpink\")\n\n# 꽃잎 하나: circle(70, 60) → left(120) → circle(70, 60) → left(60)\nfor i in range(6):\n    pass\n",
  "answer": "import turtle\nt = turtle.Turtle()\nt.pensize(3)\nt.pencolor(\"hotpink\")\nfor i in range(6):\n    t.circle(70, 60)\n    t.left(120)\n    t.circle(70, 60)\n    t.left(60)",
  "hints": [
   "네 줄을 그대로 반복문 안에 넣어요: circle(70, 60) → left(120) → circle(70, 60) → left(60).",
   "import turtle\nt = turtle.Turtle()\nt.pencolor(\"hotpink\")\nfor i in range(6):\n    t.circle(70, ____)\n    t.left(120)\n    t.circle(70, 60)\n    t.left(____)"
  ],
  "check": {
   "type": "turtle",
   "minSegments": 40,
   "closedStrokes": 1,
   "minWidth": 90,
   "features": [
    "For"
   ]
  },
  "mission": true,
  "world": 0,
  "inputs": []
 },
 {
  "id": "C-10",
  "no": 10,
  "icon": "🏠",
  "title": "거북이로 내 집 그리기",
  "tag": "turtle · 도형 조합",
  "level": 3,
  "concept": "🐢 준비: import turtle → t = turtle.Turtle() (아래 기초 카드 참고)\n네모 벽은 4번(90도씩), 세모 지붕은 3번(120도씩) 돌면 그려져요.\nbegin_fill() … end_fill() 사이에 그린 도형은 색으로 꽉 채워져요.",
  "syntax": "t.color(\"black\", \"skyblue\")\nt.begin_fill()\nfor i in range(4):\n    t.forward(140)\n    t.left(90)\nt.end_fill()",
  "task": "한 변 140인 네모 벽 + 세모 지붕을 그려 집을 완성하세요.\n색으로 채우면 더 멋져요. (지붕은 (0, 140)에서 시작해요.)",
  "goal": "색이 채워진 벽(네모)과 지붕(세모)이 있는 집",
  "starter": "import turtle\nt = turtle.Turtle()\nt.pensize(3)\n\n# ① 벽: 네모 140\nt.color(\"black\", \"skyblue\")\nt.begin_fill()\nfor i in range(4):\n    t.forward(140)\n    t.left(90)\nt.end_fill()\n\n# ② 지붕: (0, 140)에서 세모 140\nt.penup()\nt.goto(0, 140)\nt.pendown()\n",
  "answer": "import turtle\nt = turtle.Turtle()\nt.pensize(3)\nt.color(\"black\", \"skyblue\")\nt.begin_fill()\nfor i in range(4):\n    t.forward(140)\n    t.left(90)\nt.end_fill()\nt.penup()\nt.goto(0, 140)\nt.pendown()\nt.color(\"black\", \"tomato\")\nt.begin_fill()\nfor i in range(3):\n    t.forward(140)\n    t.left(120)\nt.end_fill()",
  "hints": [
   "지붕도 벽과 똑같아요: begin_fill → for 3번(forward 140, left 120) → end_fill. 색은 t.color(\"black\", \"tomato\").",
   "t.penup()\nt.goto(0, 140)\nt.pendown()\nt.color(\"black\", \"tomato\")\nt.begin_fill()\nfor i in range(____):\n    t.forward(140)\n    t.left(____)\nt.end_fill()"
  ],
  "check": {
   "type": "turtle",
   "minSegments": 6,
   "closedStrokes": 2,
   "strokeCountMin": 2,
   "fillsMin": 2,
   "colorsMin": 2,
   "minHeight": 170,
   "features": [
    "For"
   ]
  },
  "mission": true,
  "world": 0,
  "inputs": []
 }
];
