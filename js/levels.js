/* Python Quest - 90 stage curriculum data (generated) */
window.LEVELS = [
 {
  "id": "1-1",
  "world": 1,
  "no": 1,
  "title": "첫 인사",
  "tag": "print",
  "concept": "print()는 화면에 글자를 보여 주는 마법 상자예요.\n글자는 꼭 따옴표(\" \")로 감싸야 해요!",
  "syntax": "print(\"안녕!\")",
  "task": "화면에 \"안녕하세요, 파이썬!\" 이라고 출력해 보세요.",
  "goal": "출력 결과에 \"안녕하세요, 파이썬!\" 한 줄이 나오면 성공!",
  "starter": "# 여기에 코드를 작성하세요\n",
  "answer": "print(\"안녕하세요, 파이썬!\")",
  "hints": [
   "print 다음에 괄호 ( )를 열고, 그 안에 큰따옴표로 감싼 문장을 넣어요.",
   "print(\"__________, 파이썬!\")  ← 따옴표 안의 빈칸을 채워 보세요."
  ],
  "check": {
   "type": "output",
   "expect": [
    "안녕하세요, 파이썬!"
   ]
  },
  "inputs": []
 },
 {
  "id": "1-2",
  "world": 1,
  "no": 2,
  "title": "두 줄 출력",
  "tag": "print",
  "concept": "print()를 한 줄에 하나씩 쓰면 한 줄씩 따로 나와요.\n컴퓨터는 코드를 위에서 아래로 차례대로 실행해요.",
  "syntax": "print(\"첫째 줄\")\nprint(\"둘째 줄\")",
  "task": "첫 줄에 \"파이썬\", 둘째 줄에 \"재밌다\" 를 출력하세요.",
  "goal": "두 줄이 차례대로 출력되면 성공!",
  "starter": "print(\"파이썬\")\n# 아래에도 한 줄 더\n",
  "answer": "print(\"파이썬\")\nprint(\"재밌다\")",
  "hints": [
   "print(\"파이썬\") 아래에 print()를 하나 더 써요.",
   "print(\"파이썬\")\nprint(\"______\")  ← 둘째 줄에 들어갈 말을 채우세요."
  ],
  "check": {
   "type": "output",
   "expect": [
    "파이썬",
    "재밌다"
   ]
  },
  "inputs": []
 },
 {
  "id": "1-3",
  "world": 1,
  "no": 3,
  "title": "주석과 순서",
  "tag": "# 주석",
  "concept": "# 뒤에 쓴 글은 주석이에요. 컴퓨터는 그냥 넘어가요.\n메모를 남기거나, 코드를 잠깐 꺼 둘 때 써요.",
  "syntax": "# 이건 주석이에요\nprint(\"실행됨\")",
  "task": "\"시작\" 과 \"끝\" 을 출력하세요. 가운데 주석 줄은 실행되지 않아요.",
  "goal": "\"시작\" 과 \"끝\" 두 줄만 출력되면 성공!",
  "starter": "print(\"시작\")\n# print(\"이 줄은 실행되지 않아요\")\n",
  "answer": "print(\"시작\")\n# print(\"이 줄은 실행되지 않아요\")\nprint(\"끝\")",
  "hints": [
   "맨 마지막에 print(\"끝\") 한 줄만 더하면 돼요.",
   "print(\"시작\")\n# print(\"이 줄은 실행되지 않아요\")\nprint(\"____\")"
  ],
  "check": {
   "type": "output",
   "expect": [
    "시작",
    "끝"
   ]
  },
  "inputs": []
 },
 {
  "id": "1-4",
  "world": 1,
  "no": 4,
  "title": "변수에 값 담기",
  "tag": "변수",
  "concept": "변수는 이름표를 붙인 값 상자예요.\n`상자이름 = 값` 으로 담고, 이름만 부르면 그 값이 나와요.",
  "syntax": "coin = 100\nprint(coin)",
  "task": "coin 이라는 변수에 100을 담고, print(coin) 으로 출력하세요.",
  "goal": "화면에 100 이 나오면 성공!",
  "starter": "# 변수를 만들고 출력하세요\n",
  "answer": "coin = 100\nprint(coin)",
  "hints": [
   "먼저 `coin = 100` 으로 상자에 100을 담아요.",
   "coin = ____\nprint(coin)"
  ],
  "check": {
   "type": "output",
   "expect": [
    "100"
   ]
  },
  "inputs": []
 },
 {
  "id": "1-5",
  "world": 1,
  "no": 5,
  "title": "변수 값 바꾸기",
  "tag": "변수",
  "concept": "같은 변수에 새 값을 담으면 예전 값은 사라져요.\n맨 마지막에 담은 값이 남아요.",
  "syntax": "score = 10\nscore = 30\nprint(score)   # 30",
  "task": "score 에 10을 담았다가 30으로 바꾸고, 마지막 값을 출력하세요.",
  "goal": "30 이 출력되면 성공!",
  "starter": "score = 10\n# 값을 30으로 바꾸고 출력해 보세요\n",
  "answer": "score = 10\nscore = 30\nprint(score)",
  "hints": [
   "`score = 30` 처럼 같은 이름에 다시 담으면 값이 바뀌어요.",
   "score = 10\nscore = ____\nprint(score)"
  ],
  "check": {
   "type": "output",
   "expect": [
    "30"
   ]
  },
  "inputs": []
 },
 {
  "id": "1-6",
  "world": 1,
  "no": 6,
  "title": "사칙연산",
  "tag": "연산자",
  "concept": "컴퓨터는 계산기예요. + - * / 로 계산해요.\n곱셈이 덧셈보다 먼저! 순서를 바꾸려면 ( )를 써요.",
  "syntax": "print(3 + 4 * 2)      # 11\nprint((3 + 4) * 2)    # 14",
  "task": "3 + 4 * 2 와 (3 + 4) * 2 를 각각 출력하세요.",
  "goal": "11 과 14 가 차례대로 나오면 성공!",
  "starter": "print(3 + 4 * 2)\n# 괄호를 넣은 계산도 출력해 보세요\n",
  "answer": "print(3 + 4 * 2)\nprint((3 + 4) * 2)",
  "hints": [
   "두 번째는 (3 + 4) 를 괄호로 묶어 먼저 계산하게 해요.",
   "print(3 + 4 * 2)\nprint(____)"
  ],
  "check": {
   "type": "output",
   "expect": [
    "11",
    "14"
   ]
  },
  "inputs": []
 },
 {
  "id": "1-7",
  "world": 1,
  "no": 7,
  "title": "몫과 나머지",
  "tag": "//, %",
  "concept": "// 는 몫(몇 번 들어가는지), % 는 나머지예요.\n사탕을 똑같이 나눠 줄 때 딱이에요!",
  "syntax": "print(23 // 5)   # 몫 4\nprint(23 % 5)    # 나머지 3",
  "task": "사탕 23개를 5명에게 똑같이 나누면, 한 명이 받는 개수와 남는 개수를 출력하세요.",
  "goal": "4 와 3 이 차례대로 나오면 성공!",
  "starter": "candy = 23\npeople = 5\n# 몫과 나머지를 출력하세요\n",
  "answer": "candy = 23\npeople = 5\nprint(candy // people)\nprint(candy % people)",
  "hints": [
   "몫은 candy // people, 나머지는 candy % people 이에요.",
   "candy = 23\npeople = 5\nprint(candy __ people)\nprint(candy __ people)"
  ],
  "check": {
   "type": "output",
   "expect": [
    "4",
    "3"
   ]
  },
  "inputs": []
 },
 {
  "id": "1-8",
  "world": 1,
  "no": 8,
  "title": "거듭제곱",
  "tag": "**",
  "concept": "** 는 거듭제곱이에요. 2 ** 3 은 2×2×2 = 8!\n거듭제곱도 덧셈보다 먼저 계산돼요.",
  "syntax": "print(2 ** 10)    # 1024\nprint(2 + 3 ** 2) # 11",
  "task": "2의 10제곱과, 2 + 3의 2제곱을 출력하세요.",
  "goal": "1024 와 11 이 차례대로 나오면 성공!",
  "starter": "print(2 ** 10)\n# 2 + 3 ** 2 도 출력해 보세요\n",
  "answer": "print(2 ** 10)\nprint(2 + 3 ** 2)",
  "hints": [
   "3 ** 2 는 9, 거기에 2를 더하면 11이에요.",
   "print(2 ** 10)\nprint(2 + ____)"
  ],
  "check": {
   "type": "output",
   "expect": [
    "1024",
    "11"
   ]
  },
  "inputs": []
 },
 {
  "id": "1-9",
  "world": 1,
  "no": 9,
  "title": "문자열 잇기",
  "tag": "문자열",
  "concept": "문자열끼리 + 하면 두 글자가 이어 붙어요.\n숫자와 붙이고 싶으면 str() 로 글자로 바꿔요.",
  "syntax": "first = \"파이\"\nsecond = \"썬\"\nprint(first + second)",
  "task": "first 에 \"파이\", second 에 \"썬\" 을 담고, 둘을 이어서 \"파이썬\" 을 출력하세요.",
  "goal": "화면에 파이썬 이 나오면 성공!",
  "starter": "first = \"파이\"\nsecond = \"썬\"\n# 두 변수를 이어서 출력하세요\n",
  "answer": "first = \"파이\"\nsecond = \"썬\"\nprint(first + second)",
  "hints": [
   "print(first + second) 처럼 + 로 이어 붙여요.",
   "first = \"파이\"\nsecond = \"썬\"\nprint(first __ second)"
  ],
  "check": {
   "type": "output",
   "expect": [
    "파이썬"
   ]
  },
  "inputs": []
 },
 {
  "id": "1-10",
  "world": 1,
  "no": 10,
  "title": "문자열 반복",
  "tag": "문자열",
  "concept": "문자열에 * 숫자를 하면 그만큼 반복돼요.\n장식용 줄 만들 때 아주 편해요!",
  "syntax": "print(\"★\" * 5)     # ★★★★★\nprint(\"-\" * 10)",
  "task": "\"★\" 을 5번, \"-\" 를 10번 반복한 줄을 출력하세요.",
  "goal": "★★★★★ 와 ---------- (하이픈 10개)가 나오면 성공!",
  "starter": "print(\"★\" * 5)\n# \"-\" 도 10번 반복해 보세요\n",
  "answer": "print(\"★\" * 5)\nprint(\"-\" * 10)",
  "hints": [
   "print(\"-\" * 10) 처럼 * 뒤에 반복할 횟수를 적어요.",
   "print(\"★\" * ____)\nprint(\"-\" * ____)"
  ],
  "check": {
   "type": "output",
   "expect": [
    "★★★★★",
    "----------"
   ]
  },
  "inputs": []
 },
 {
  "id": "1-11",
  "world": 1,
  "no": 11,
  "title": "f-string",
  "tag": "f-string",
  "concept": "f\"...\" 안에 {변수} 를 넣으면 값이 그 자리에 쏙 들어가요.\n숫자와 글자를 + 로 붙이지 않아도 돼서 편해요.",
  "syntax": "name = \"거북이\"\nlevel = 3\nprint(f\"{name}는 레벨 {level}\")",
  "task": "name 에 \"거북이\", level 에 3을 담고, f-string으로 \"거북이는 레벨 3\" 을 출력하세요.",
  "goal": "거북이는 레벨 3 이 나오면 성공!",
  "starter": "name = \"거북이\"\nlevel = 3\n# f-string으로 출력하세요\n",
  "answer": "name = \"거북이\"\nlevel = 3\nprint(f\"{name}는 레벨 {level}\")",
  "hints": [
   "따옴표 앞에 f를 붙이고, 변수 이름을 { } 로 감싸요.",
   "name = \"거북이\"\nlevel = 3\nprint(f\"____는 레벨 ____\")"
  ],
  "check": {
   "type": "output",
   "expect": [
    "거북이는 레벨 3"
   ]
  },
  "inputs": []
 },
 {
  "id": "1-12",
  "world": 1,
  "no": 12,
  "title": "글자 수 세기",
  "tag": "len()",
  "concept": "len() 은 글자 수를 세어 줘요. 띄어쓰기도 한 글자예요.\n리스트 개수를 셀 때도 똑같아요.",
  "syntax": "print(len(\"python\"))   # 6",
  "task": "word 에 \"python\" 을 담아 글자 수를 출력하고, \"안녕하세요\" 의 글자 수도 출력하세요.",
  "goal": "6 과 5 가 차례대로 나오면 성공!",
  "starter": "word = \"python\"\n# len()으로 글자 수를 출력하세요\n",
  "answer": "word = \"python\"\nprint(len(word))\nprint(len(\"안녕하세요\"))",
  "hints": [
   "print(len(word)) 처럼 len() 안에 문자열이나 변수를 넣어요.",
   "word = \"python\"\nprint(____(word))\nprint(len(\"__________\"))"
  ],
  "check": {
   "type": "output",
   "expect": [
    "6",
    "5"
   ]
  },
  "inputs": []
 },
 {
  "id": "1-13",
  "world": 1,
  "no": 13,
  "title": "입력받기",
  "tag": "input()",
  "concept": "input() 은 값을 입력받아요. 괄호 안 글자는 안내 문구로 먼저 보여요.\n받은 값은 항상 글자라는 점, 잊지 마요!",
  "syntax": "name = input(\"이름: \")\nprint(name + \"님 환영합니다\")",
  "task": "이름을 입력받아 \"○○님 환영합니다\" 를 출력하세요. (테스트 입력값: 파이썬)",
  "goal": "\"파이썬님 환영합니다\" 가 출력되면 성공!",
  "starter": "name = input(\"이름을 입력하세요: \")\n# 인사 문장을 출력하세요\n",
  "answer": "name = input(\"이름을 입력하세요: \")\nprint(name + \"님 환영합니다\")",
  "hints": [
   "input() 으로 받은 값을 name 에 담고, 뒤에 \"님 환영합니다\" 를 이어 붙여요.",
   "name = input(\"이름을 입력하세요: \")\nprint(name + \"____________\")"
  ],
  "check": {
   "type": "output",
   "expect": [
    "이름을 입력하세요: 파이썬",
    "파이썬님 환영합니다"
   ]
  },
  "inputs": [
   "파이썬"
  ]
 },
 {
  "id": "1-14",
  "world": 1,
  "no": 14,
  "title": "숫자로 바꿔 계산",
  "tag": "int()",
  "concept": "input() 으로 받은 값은 글자라서 더하면 7+5=75가 돼요!\nint() 로 숫자로 바꾼 뒤 계산해요.",
  "syntax": "a = int(input(\"첫 번째 수: \"))\nb = int(input(\"두 번째 수: \"))\nprint(a + b)",
  "task": "두 수를 입력받아 더한 값을 출력하세요. (테스트 입력값: 7, 5)",
  "goal": "두 입력값 7과 5를 더한 12 가 나오면 성공!",
  "starter": "a = int(input(\"첫 번째 수: \"))\nb = int(input(\"두 번째 수: \"))\n# a + b 를 출력하세요\n",
  "answer": "a = int(input(\"첫 번째 수: \"))\nb = int(input(\"두 번째 수: \"))\nprint(a + b)",
  "hints": [
   "input() 을 int(...) 로 감싸면 숫자가 돼요.",
   "a = int(input(\"첫 번째 수: \"))\nb = int(input(\"두 번째 수: \"))\nprint(a __ b)"
  ],
  "check": {
   "type": "output",
   "expect": [
    "첫 번째 수: 7",
    "두 번째 수: 5",
    "12"
   ]
  },
  "inputs": [
   "7",
   "5"
  ]
 },
 {
  "id": "1-15",
  "world": 1,
  "no": 15,
  "title": "소수와 반올림",
  "tag": "float, round",
  "concept": "나눗셈 / 의 결과는 소수예요.\nround(값, 자리수) 로 보기 좋게 반올림해요.",
  "syntax": "print(7 / 2)          # 3.5\nprint(round(10 / 3, 2))  # 3.33",
  "task": "7을 2로 나눈 값과, 10을 3으로 나눈 값을 소수 둘째 자리까지 출력하세요.",
  "goal": "3.5 와 3.33 이 나오면 성공!",
  "starter": "print(7 / 2)\n# 10 / 3 을 소수 둘째 자리까지 출력하세요\n",
  "answer": "print(7 / 2)\nprint(round(10 / 3, 2))",
  "hints": [
   "round(값, 2) 는 소수 둘째 자리까지 남긴다는 뜻이에요.",
   "print(7 / 2)\nprint(____(10 / 3, __))"
  ],
  "check": {
   "type": "output",
   "expect": [
    "3.5",
    "3.33"
   ]
  },
  "inputs": []
 },
 {
  "id": "1-16",
  "world": 1,
  "no": 16,
  "title": "비교 연산자",
  "tag": "bool",
  "concept": ">, <, >=, <=, ==, != 로 비교하면 True(맞다) / False(아니다) 가 나와요.\n== 는 \"같다?\" 물어보기, = 는 값 담기!",
  "syntax": "print(5 > 3)    # True\nprint(5 == 5)   # True",
  "task": "5 > 3, 5 == 5, 5 != 5 를 각각 출력하세요.",
  "goal": "True, True, False 가 차례대로 나오면 성공!",
  "starter": "print(5 > 3)\n# 나머지 두 개도 출력해 보세요\n",
  "answer": "print(5 > 3)\nprint(5 == 5)\nprint(5 != 5)",
  "hints": [
   "크다(>), 같다(==), 다르다(!=) 기호를 그대로 써요.",
   "print(5 > 3)\nprint(5 __ 5)\nprint(5 __ 5)"
  ],
  "check": {
   "type": "output",
   "expect": [
    "True",
    "True",
    "False"
   ]
  },
  "inputs": []
 },
 {
  "id": "1-17",
  "world": 1,
  "no": 17,
  "title": "and / or / not",
  "tag": "논리",
  "concept": "and 는 둘 다 맞아야 True, or 는 하나만 맞아도 True!\nnot 은 반대로 뒤집어요.",
  "syntax": "print(3 > 2 and 1 < 2)   # True\nprint(not True)          # False",
  "task": "3 > 2 and 1 < 2, 3 > 5 or 2 == 2, not True 를 각각 출력하세요.",
  "goal": "True, True, False 가 나오면 성공!",
  "starter": "print(3 > 2 and 1 < 2)\n# or 와 not 도 출력해 보세요\n",
  "answer": "print(3 > 2 and 1 < 2)\nprint(3 > 5 or 2 == 2)\nprint(not True)",
  "hints": [
   "and는 \"그리고\", or는 \"또는\", not은 \"아니다\" 로 읽어요.",
   "print(3 > 2 ____ 1 < 2)\nprint(3 > 5 ____ 2 == 2)\nprint(____ True)"
  ],
  "check": {
   "type": "output",
   "expect": [
    "True",
    "True",
    "False"
   ]
  },
  "inputs": []
 },
 {
  "id": "1-18",
  "world": 1,
  "no": 18,
  "title": "if 조건문",
  "tag": "if",
  "concept": "if 조건이 True 일 때만 들여쓰기(4칸) 한 줄이 실행돼요.\n들여쓰기 = \"이 줄은 if 안에 있어요\" 라는 표시!",
  "syntax": "score = 80\nif score >= 60:\n    print(\"통과!\")",
  "task": "score 가 60 이상이면 \"통과!\" 를 출력하세요. (score = 80)",
  "goal": "조건이 맞으니 \"통과!\" 가 출력되면 성공!",
  "starter": "score = 80\n# score가 60 이상일 때 \"통과!\"를 출력하세요\n",
  "answer": "score = 80\nif score >= 60:\n    print(\"통과!\")",
  "hints": [
   "if score >= 60: 다음 줄을 4칸 들여쓰고 print를 써요.",
   "score = 80\nif score ____ 60:\n    print(\"통과!\")"
  ],
  "check": {
   "type": "output",
   "expect": [
    "통과!"
   ]
  },
  "inputs": []
 },
 {
  "id": "1-19",
  "world": 1,
  "no": 19,
  "title": "if / else",
  "tag": "else",
  "concept": "조건이 맞으면 if, 틀리면 else 가 실행돼요.\n둘 중 하나는 반드시 실행돼요.",
  "syntax": "age = 12\nif age >= 20:\n    print(\"어른\")\nelse:\n    print(\"어린이\")",
  "task": "age 가 20 이상이면 \"어른\", 아니면 \"어린이\" 를 출력하세요. (age = 12)",
  "goal": "\"어린이\" 가 출력되면 성공!",
  "starter": "age = 12\n# if / else 로 나누어 출력하세요\n",
  "answer": "age = 12\nif age >= 20:\n    print(\"어른\")\nelse:\n    print(\"어린이\")",
  "hints": [
   "else: 는 조건이 틀렸을 때 실행돼요. else 뒤에는 조건을 안 써요.",
   "age = 12\nif age >= 20:\n    print(\"어른\")\n____:\n    print(\"어린이\")"
  ],
  "check": {
   "type": "output",
   "expect": [
    "어린이"
   ]
  },
  "inputs": []
 },
 {
  "id": "1-20",
  "world": 1,
  "no": 20,
  "title": "if / elif / else",
  "tag": "elif",
  "concept": "조건이 여러 개면 elif 를 이어 붙여요.\n위에서부터 확인하고, 처음 맞는 하나만 실행돼요.",
  "syntax": "score = 85\nif score >= 90:\n    print(\"A\")\nelif score >= 80:\n    print(\"B\")\nelse:\n    print(\"C\")",
  "task": "score 85일 때 90 이상 \"A\", 80 이상 \"B\", 그 밖에는 \"C\" 를 출력하세요.",
  "goal": "\"B\" 가 출력되면 성공!",
  "starter": "score = 85\n# A / B / C 로 나누어 출력하세요\n",
  "answer": "score = 85\nif score >= 90:\n    print(\"A\")\nelif score >= 80:\n    print(\"B\")\nelse:\n    print(\"C\")",
  "hints": [
   "if → elif → else 순서로 잇고, 각 줄을 4칸 들여써요.",
   "score = 85\nif score >= 90:\n    print(\"A\")\n____ score >= 80:\n    print(\"B\")\nelse:\n    print(\"C\")"
  ],
  "check": {
   "type": "output",
   "expect": [
    "B"
   ]
  },
  "inputs": []
 },
 {
  "id": "1-21",
  "world": 1,
  "no": 21,
  "title": "중첩 if",
  "tag": "중첩",
  "concept": "if 안에 또 if 를 넣을 수 있어요(중첩).\n바깥 조건이 맞은 다음에 안쪽 조건을 확인해요.",
  "syntax": "coin = 3\nif coin > 0:\n    if coin >= 3:\n        print(\"보너스 목숨!\")",
  "task": "coin 이 0보다 크고, 그중 3 이상이면 \"보너스 목숨!\" 을 출력하세요. (coin = 3)",
  "goal": "coin = 3 이므로 \"보너스 목숨!\" 이 출력되면 성공!",
  "starter": "coin = 3\n# 바깥 if(coin > 0) 안에 또 if(coin >= 3)를 넣어 보세요\n",
  "answer": "coin = 3\nif coin > 0:\n    if coin >= 3:\n        print(\"보너스 목숨!\")\n    else:\n        print(\"코인 부족\")",
  "hints": [
   "바깥 if 안에서 한 번 더 들여쓰기(총 8칸) 하고 if coin >= 3: 을 넣어요.",
   "coin = 3\nif coin > 0:\n    if coin >= 3:\n        print(\"____________\")"
  ],
  "check": {
   "type": "output",
   "expect": [
    "보너스 목숨!"
   ]
  },
  "inputs": []
 },
 {
  "id": "1-22",
  "world": 1,
  "no": 22,
  "title": "for 반복문",
  "tag": "for",
  "concept": "for i in range(5): 는 0,1,2,3,4 를 넣으며 5번 반복해요.\nrange(5) 는 0부터 세고, 5는 포함하지 않아요!",
  "syntax": "for i in range(5):\n    print(i)",
  "task": "for 와 range(5) 로 0부터 4까지 한 줄에 하나씩 출력하세요.",
  "goal": "0 1 2 3 4 가 한 줄씩 나오면 성공!",
  "starter": "# for 문으로 0~4를 출력하세요\n",
  "answer": "for i in range(5):\n    print(i)",
  "hints": [
   "for i in range(5): 다음 줄을 4칸 들여쓰고 print(i) 를 써요.",
   "for i in ____(5):\n    print(____)"
  ],
  "check": {
   "type": "output",
   "expect": [
    "0",
    "1",
    "2",
    "3",
    "4"
   ]
  },
  "inputs": []
 },
 {
  "id": "1-23",
  "world": 1,
  "no": 23,
  "title": "range 시작과 끝",
  "tag": "range",
  "concept": "range(1, 6) 은 1부터 5까지예요.\n끝 숫자는 포함되지 않아요!",
  "syntax": "for i in range(1, 6):\n    print(i)",
  "task": "for 와 range(1, 6) 으로 1부터 5까지 출력하세요.",
  "goal": "1 2 3 4 5 가 한 줄씩 나오면 성공!",
  "starter": "# 1부터 5까지 출력하세요\n",
  "answer": "for i in range(1, 6):\n    print(i)",
  "hints": [
   "range(1, 6) 은 1부터 5까지 — 끝 숫자는 빼고 세요.",
   "for i in range(__, __):\n    print(i)"
  ],
  "check": {
   "type": "output",
   "expect": [
    "1",
    "2",
    "3",
    "4",
    "5"
   ]
  },
  "inputs": []
 },
 {
  "id": "1-24",
  "world": 1,
  "no": 24,
  "title": "누적해서 더하기",
  "tag": "누적",
  "concept": "total = 0 으로 빈 합계를 만들고, total += i 로 차곡차곡 더해요.\ntotal += i 는 total = total + i 와 같아요.",
  "syntax": "total = 0\nfor i in range(1, 4):\n    total += i\nprint(total)   # 6",
  "task": "1부터 10까지 더한 값을 출력하세요.",
  "goal": "55 가 출력되면 성공!",
  "starter": "total = 0\n# 1~10을 더해서 출력하세요\n",
  "answer": "total = 0\nfor i in range(1, 11):\n    total += i\nprint(total)",
  "hints": [
   "반복문 안에서 total += i 로 더하고, 반복문이 끝난 뒤 print(total) 해요.",
   "total = 0\nfor i in range(1, ____):\n    total ____ i\nprint(total)"
  ],
  "check": {
   "type": "output",
   "expect": [
    "55"
   ]
  },
  "inputs": []
 },
 {
  "id": "1-25",
  "world": 1,
  "no": 25,
  "title": "while 반복문",
  "tag": "while",
  "concept": "while 은 조건이 True 인 동안 계속 반복해요.\nn -= 1 처럼 조건을 바꿔 주지 않으면 영원히 돌아요!",
  "syntax": "n = 3\nwhile n > 0:\n    print(n)\n    n -= 1\nprint(\"발사!\")",
  "task": "n 이 5에서 0이 될 때까지 숫자를 출력하고, 마지막에 \"발사!\" 를 출력하세요.",
  "goal": "5 4 3 2 1 발사! 가 나오면 성공!",
  "starter": "n = 5\n# while 로 카운트다운 하고 \"발사!\"를 출력하세요\n",
  "answer": "n = 5\nwhile n > 0:\n    print(n)\n    n -= 1\nprint(\"발사!\")",
  "hints": [
   "while n > 0: 안에서 print(n) 후 n -= 1 로 숫자를 줄여요.",
   "n = 5\nwhile n ____ 0:\n    print(n)\n    n ____ 1\nprint(\"발사!\")"
  ],
  "check": {
   "type": "output",
   "expect": [
    "5",
    "4",
    "3",
    "2",
    "1",
    "발사!"
   ]
  },
  "inputs": []
 },
 {
  "id": "1-26",
  "world": 1,
  "no": 26,
  "title": "break / continue",
  "tag": "break",
  "concept": "break 는 반복을 완전히 멈추고, continue 는 이번 차례만 건너뛰어요.\n원하는 것만 골라 처리할 때 딱이에요.",
  "syntax": "for i in range(1, 10):\n    if i == 3:\n        break",
  "task": "1~10 중 홀수만 출력하다가 7을 넘으면 멈추세요. (결과: 1, 3, 5, 7)",
  "goal": "1 3 5 7 이 나오면 성공!",
  "starter": "for i in range(1, 11):\n    # 짝수는 건너뛰고, 7보다 크면 멈추세요\n",
  "answer": "for i in range(1, 11):\n    if i % 2 == 0:\n        continue\n    if i > 7:\n        break\n    print(i)",
  "hints": [
   "짝수는 continue 로 건너뛰고, 7보다 크면 break 로 멈춰요.",
   "for i in range(1, 11):\n    if i % 2 == 0:\n        ______\n    if i > 7:\n        ______\n    print(i)"
  ],
  "check": {
   "type": "output",
   "expect": [
    "1",
    "3",
    "5",
    "7"
   ]
  },
  "inputs": []
 },
 {
  "id": "1-27",
  "world": 1,
  "no": 27,
  "title": "중첩 반복",
  "tag": "중첩 for",
  "concept": "반복문 안에 반복문을 넣으면 줄과 칸을 함께 만들 수 있어요.\n바깥이 한 번 돌 때 안쪽이 전부 돌아요.",
  "syntax": "for i in range(1, 4):\n    print(\"*\" * i)",
  "task": "별을 1개, 2개, 3개 순서로 한 줄씩 출력하세요. (삼각형)",
  "goal": "* / ** / *** 세 줄이 나오면 성공!",
  "starter": "# 별을 1개부터 3개까지 늘려가며 출력하세요\n",
  "answer": "for i in range(1, 4):\n    print(\"*\" * i)",
  "hints": [
   "print(\"*\" * i) 를 쓰면 별이 i개 반복돼요.",
   "for i in range(1, ____):\n    print(\"____\" * i)"
  ],
  "check": {
   "type": "output",
   "expect": [
    "*",
    "**",
    "***"
   ]
  },
  "inputs": []
 },
 {
  "id": "1-28",
  "world": 1,
  "no": 28,
  "title": "구구단 한 단",
  "tag": "for + f-string",
  "concept": "반복문 + f-string 이면 표가 뚝딱 만들어져요.\n숫자가 바뀌면서 문장이 완성돼요.",
  "syntax": "for i in range(1, 4):\n    print(f\"2 x {i} = {2 * i}\")",
  "task": "2단을 \"2 x 1 = 2\" 형식으로 1부터 9까지 출력하세요.",
  "goal": "2 x 1 = 2 부터 2 x 9 = 18 까지 나오면 성공!",
  "starter": "for i in range(1, 10):\n    # \"2 x i = 2*i\" 형식으로 출력하세요\n",
  "answer": "for i in range(1, 10):\n    print(f\"2 x {i} = {2 * i}\")",
  "hints": [
   "f\"2 x {i} = {2 * i}\" 처럼 계산식도 { } 안에 넣을 수 있어요.",
   "for i in range(1, 10):\n    print(f\"2 x ____ = ____\")"
  ],
  "check": {
   "type": "output",
   "expect": [
    "2 x 1 = 2",
    "2 x 2 = 4",
    "2 x 3 = 6",
    "2 x 4 = 8",
    "2 x 5 = 10",
    "2 x 6 = 12",
    "2 x 7 = 14",
    "2 x 8 = 16",
    "2 x 9 = 18"
   ]
  },
  "inputs": []
 },
 {
  "id": "1-29",
  "world": 1,
  "no": 29,
  "title": "조건 + 반복",
  "tag": "if + for",
  "concept": "반복문 안에서 if 로 걸러 내면 원하는 값만 골라 셀 수 있어요.\n개수는 count += 1, 합계는 total += i 로 모아요.",
  "syntax": "total = 0\nfor i in range(1, 11):\n    if i % 2 == 0:\n        total += i",
  "task": "1~30 중 짝수의 개수와 합계를 출력하세요. (\"짝수 개수: 15\" / \"짝수 합: 240\")",
  "goal": "개수 15, 합 240 이 나오면 성공!",
  "starter": "count = 0\ntotal = 0\n# 1~30 중 짝수를 세고 더하세요\n",
  "answer": "count = 0\ntotal = 0\nfor i in range(1, 31):\n    if i % 2 == 0:\n        count += 1\n        total += i\nprint(\"짝수 개수:\", count)\nprint(\"짝수 합:\", total)",
  "hints": [
   "if i % 2 == 0: 안에서 count 와 total 을 각각 늘려요.",
   "count = 0\ntotal = 0\nfor i in range(1, ____):\n    if i % 2 == 0:\n        count ____ 1\n        total ____ i\nprint(\"짝수 개수:\", count)\nprint(\"짝수 합:\", total)"
  ],
  "check": {
   "type": "output",
   "expect": [
    "짝수 개수: 15",
    "짝수 합: 240"
   ]
  },
  "inputs": []
 },
 {
  "id": "1-30",
  "world": 1,
  "no": 30,
  "title": "보스: 3의 배수 퀘스트",
  "tag": "종합",
  "concept": "변수·for·if·누적을 모두 합쳐 봐요!\n조건이 두 개면 and 로 함께 확인해요.",
  "syntax": "for i in range(1, 21):\n    if i % 3 == 0 and i % 5 != 0:\n        print(i)",
  "task": "1~100 중 \"3의 배수이지만 5의 배수는 아닌 수\" 의 개수와 합을 출력하세요. (\"개수: 27\" / \"합: 1368\")",
  "goal": "개수 27, 합 1368 이 나오면 월드 1 클리어!",
  "starter": "count = 0\ntotal = 0\n# 1~100 중 3의 배수이면서 5의 배수가 아닌 수를 모으세요\n",
  "answer": "count = 0\ntotal = 0\nfor i in range(1, 101):\n    if i % 3 == 0 and i % 5 != 0:\n        count += 1\n        total += i\nprint(\"개수:\", count)\nprint(\"합:\", total)",
  "hints": [
   "`if i % 3 == 0 and i % 5 != 0:` 처럼 and 로 두 조건을 함께 써요.",
   "count = 0\ntotal = 0\nfor i in range(1, 101):\n    if i % 3 == 0 ____ i % 5 != 0:\n        count += 1\n        total += i\nprint(\"개수:\", count)\nprint(\"합:\", total)"
  ],
  "check": {
   "type": "output",
   "expect": [
    "개수: 27",
    "합: 1368"
   ]
  },
  "inputs": []
 },
 {
  "id": "2-1",
  "world": 2,
  "no": 1,
  "title": "거북이 첫걸음",
  "tag": "import · Turtle · forward",
  "concept": "🐢 준비: import turtle = 도구 상자 불러오기, t = turtle.Turtle() = 거북이 만들기.\nt.forward(100) = \"t야, 앞으로 100 걸어!\" (forward = 앞으로)\n거북이는 오른쪽을 보고 태어나서, 오른쪽으로 걸으며 선을 그어요.",
  "syntax": "import turtle\nt = turtle.Turtle()\nt.forward(100)",
  "task": "거북이를 만들고 t.forward(100) 으로 앞으로 걷게 하세요.",
  "goal": "가로로 긴 직선이 그려지면 성공!",
  "starter": "# 1) 거북이 그림 도구 상자를 꺼내 오세요 → import ...\n# 2) 거북이 한 마리를 불러와 t 라는 이름을 붙이세요 → t = ...\n# 3) t 거북이를 100만큼 앞으로 걷게 하세요 → t.forward(...)\n",
  "answer": "import turtle\nt = turtle.Turtle()\nt.shape(\"turtle\")   # 거북이 모양으로 (shape = 모양)\nt.speed(0)          # 가장 빠르게 (speed = 속도)\nt.forward(100)",
  "hints": [
   "세 줄이에요. ① import turtle ② t = turtle.Turtle() ③ t.forward(100). t. 를 빼먹지 마요!",
   "import turtle\nt = turtle.Turtle()\nt.forward(____)"
  ],
  "check": {
   "minSegments": 1,
   "minLength": 80,
   "maxSegments": 2,
   "type": "turtle"
  },
  "inputs": []
 },
 {
  "id": "2-2",
  "world": 2,
  "no": 2,
  "title": "ㄱ자로 꺾기",
  "tag": "right · left",
  "concept": "🐢 준비: import turtle → t = turtle.Turtle() (아래 기초 카드 참고)\nright = 오른쪽, left = 왼쪽! t.right(90) 은 제자리에서 오른쪽으로 90도.\n90도는 네 번이면 한 바퀴(360도)예요.",
  "syntax": "t.forward(100)\nt.right(90)\nt.forward(80)",
  "task": "100 가고 → 오른쪽 90도 → 80 가는 ㄱ자 모양을 그리세요.",
  "goal": "두 선이 직각으로 꺾인 모양이 나오면 성공!",
  "starter": "import turtle\nt = turtle.Turtle()\n\nt.forward(100)\n# 오른쪽으로 90도 돌고 다시 80 이동\n",
  "answer": "import turtle\nt = turtle.Turtle()\nt.forward(100)\nt.right(90)\nt.forward(80)",
  "hints": [
   "준비 두 줄은 그대로! t.forward(100) 다음에 t.right(90) 을 넣고 t.forward(80) 을 이어 써요.",
   "import turtle\nt = turtle.Turtle()\nt.forward(100)\nt.right(____)\nt.forward(80)"
  ],
  "check": {
   "minSegments": 2,
   "minWidth": 60,
   "minHeight": 60,
   "maxSegments": 3,
   "type": "turtle"
  },
  "inputs": []
 },
 {
  "id": "2-3",
  "world": 2,
  "no": 3,
  "title": "정사각형 (하드코딩)",
  "tag": "사각형",
  "concept": "🐢 준비: import turtle → t = turtle.Turtle() (아래 기초 카드 참고)\n정사각형은 같은 길이로 네 번 가고, 갈 때마다 90도씩 돌아요.\n90 × 4 = 360도, 딱 한 바퀴라서 처음 자리로 돌아와요!",
  "syntax": "t.forward(100)\nt.right(90)   # 네 번 반복",
  "task": "한 변이 100인 정사각형을 t.forward·t.right 로 그리세요. (네 번)",
  "goal": "네 변이 똑같은 정사각형이 그려지면 성공!",
  "starter": "import turtle\nt = turtle.Turtle()\n\n# 4번: t.forward(100) → t.right(90)\n",
  "answer": "import turtle\nt = turtle.Turtle()\nt.forward(100)\nt.right(90)\nt.forward(100)\nt.right(90)\nt.forward(100)\nt.right(90)\nt.forward(100)\nt.right(90)",
  "hints": [
   "t.forward(100) 과 t.right(90) 을 한 쌍으로 네 번! 두 줄이 벽 하나예요.",
   "import turtle\nt = turtle.Turtle()\nt.forward(100)\nt.right(90)\nt.forward(100)\nt.right(90)\nt.forward(____)\nt.right(____)\nt.forward(100)\nt.right(90)"
  ],
  "check": {
   "minSegments": 4,
   "maxSegments": 4,
   "closedStrokes": 1,
   "sides": 4,
   "minWidth": 80,
   "minHeight": 80,
   "type": "turtle"
  },
  "inputs": []
 },
 {
  "id": "2-4",
  "world": 2,
  "no": 4,
  "title": "점선 그리기",
  "tag": "penup · pendown",
  "concept": "🐢 준비: import turtle → t = turtle.Turtle() (아래 기초 카드 참고)\npenup() = 펜 들기(선이 안 그려져요), pendown() = 펜 내리기(다시 그려져요).\n긋고 → 띄우고 → 다시 긋기, 이걸 반복하면 점선!",
  "syntax": "t.forward(20)\nt.penup()\nt.forward(10)\nt.pendown()",
  "task": "20 긋고 10 띄우는 점선을 5번 그리세요.",
  "goal": "선 다섯 개가 같은 간격으로 나뉘어 있으면 성공!",
  "starter": "import turtle\nt = turtle.Turtle()\n\n# 긋고(20) - 띄우고(10) 를 5번 반복해요\n",
  "answer": "import turtle\nt = turtle.Turtle()\nfor i in range(5):\n    t.forward(20)\n    t.penup()\n    t.forward(10)\n    t.pendown()",
  "hints": [
   "t.penup() 으로 펜을 들고 t.forward(10), t.pendown() 으로 다시 내려요.",
   "import turtle\nt = turtle.Turtle()\nfor i in range(5):\n    t.forward(20)\n    t.penup()\n    t.forward(____)\n    t.pendown()"
  ],
  "check": {
   "minSegments": 5,
   "maxSegments": 5,
   "minWidth": 120,
   "type": "turtle"
  },
  "inputs": []
 },
 {
  "id": "2-5",
  "world": 2,
  "no": 5,
  "title": "정삼각형",
  "tag": "삼각형",
  "concept": "🐢 준비: import turtle → t = turtle.Turtle() (아래 기초 카드 참고)\n정삼각형은 바깥으로 180 - 60 = 120도씩 돌아요. (120 × 3 = 360)\nfor i in range(3): 은 \"3번 반복해!\" 라는 뜻이에요.",
  "syntax": "t.forward(120)\nt.right(120)   # 세 번",
  "task": "한 변이 120인 정삼각형을 그리세요.",
  "goal": "세 변이 같은 삼각형이 그려지면 성공!",
  "starter": "import turtle\nt = turtle.Turtle()\n\n# t.forward(120) → t.right(120) 을 3번\n",
  "answer": "import turtle\nt = turtle.Turtle()\nfor i in range(3):\n    t.forward(120)\n    t.right(120)",
  "hints": [
   "for i in range(3): 로 3번 반복하고, 180 - 60 = 120도씩 돌아요.",
   "import turtle\nt = turtle.Turtle()\nfor i in range(____):\n    t.forward(120)\n    t.right(____)"
  ],
  "check": {
   "minSegments": 3,
   "maxSegments": 3,
   "closedStrokes": 1,
   "sides": 3,
   "minWidth": 90,
   "minHeight": 70,
   "type": "turtle"
  },
  "inputs": []
 },
 {
  "id": "2-6",
  "world": 2,
  "no": 6,
  "title": "오각형",
  "tag": "오각형",
  "concept": "🐢 준비: import turtle → t = turtle.Turtle() (아래 기초 카드 참고)\n정다각형은 360 ÷ (변의 수) 만큼씩 돌면 그려져요.\n오각형은 360 ÷ 5 = 72도씩 5번!",
  "syntax": "for i in range(5):\n    t.forward(90)\n    t.right(72)",
  "task": "한 변이 90인 정오각형을 그리세요.",
  "goal": "다섯 변의 정오각형이 그려지면 성공!",
  "starter": "import turtle\nt = turtle.Turtle()\n\n# 오각형: 5번, 72도씩\n",
  "answer": "import turtle\nt = turtle.Turtle()\nfor i in range(5):\n    t.forward(90)\n    t.right(72)",
  "hints": [
   "반복은 5번, 도는 각도는 360 ÷ 5 = 72도예요.",
   "import turtle\nt = turtle.Turtle()\nfor i in range(____):\n    t.forward(90)\n    t.right(____)"
  ],
  "check": {
   "minSegments": 5,
   "maxSegments": 5,
   "closedStrokes": 1,
   "sides": 5,
   "minWidth": 60,
   "type": "turtle"
  },
  "inputs": []
 },
 {
  "id": "2-7",
  "world": 2,
  "no": 7,
  "title": "육각형 (for문)",
  "tag": "for + turtle",
  "concept": "🐢 준비: import turtle → t = turtle.Turtle() (아래 기초 카드 참고)\n육각형은 360 ÷ 6 = 60도씩 6번!\nfor 안쪽 줄은 4칸 들여쓰기 — 들여쓴 줄이 \"반복할 일\"이에요.",
  "syntax": "for i in range(6):\n    t.forward(70)\n    t.right(60)",
  "task": "for 로 한 변이 70인 정육각형을 그리세요.",
  "goal": "여섯 변의 육각형이 그려지면 성공!",
  "starter": "import turtle\nt = turtle.Turtle()\n\n# 육각형: 6번, 60도씩\n",
  "answer": "import turtle\nt = turtle.Turtle()\nfor i in range(6):\n    t.forward(70)\n    t.right(60)",
  "hints": [
   "반복은 6번, 각도는 60도! t. 붙인 채로 4칸 들여쓰기예요.",
   "import turtle\nt = turtle.Turtle()\nfor i in range(____):\n    t.forward(70)\n    t.right(____)"
  ],
  "check": {
   "minSegments": 6,
   "maxSegments": 6,
   "closedStrokes": 1,
   "sides": 6,
   "features": [
    "For"
   ],
   "type": "turtle"
  },
  "inputs": []
 },
 {
  "id": "2-8",
  "world": 2,
  "no": 8,
  "title": "for로 정사각형",
  "tag": "for + turtle",
  "concept": "🐢 준비: import turtle → t = turtle.Turtle() (아래 기초 카드 참고)\n앞에서 여덟 줄로 쓴 정사각형도 for 로는 세 줄이면 끝나요.\n같은 코드를 여러 번 쓰지 않는 게 좋은 코드의 시작!",
  "syntax": "for i in range(4):\n    t.forward(120)\n    t.right(90)",
  "task": "for 로 한 변이 120인 정사각형을 그리세요.",
  "goal": "정사각형이 그려지고 for 문을 사용했으면 성공!",
  "starter": "import turtle\nt = turtle.Turtle()\n\n# for 문으로 정사각형 그리기\n",
  "answer": "import turtle\nt = turtle.Turtle()\nfor i in range(4):\n    t.forward(120)\n    t.right(90)",
  "hints": [
   "4번 반복하며 120씩 가고 90도씩 돌아요.",
   "import turtle\nt = turtle.Turtle()\nfor i in range(____):\n    t.forward(120)\n    t.right(____)"
  ],
  "check": {
   "features": [
    "For"
   ],
   "closedStrokes": 1,
   "sides": 4,
   "minWidth": 100,
   "minHeight": 100,
   "type": "turtle"
  },
  "inputs": []
 },
 {
  "id": "2-9",
  "world": 2,
  "no": 9,
  "title": "색 바꾸기",
  "tag": "pencolor · goto",
  "concept": "🐢 준비: import turtle → t = turtle.Turtle() (아래 기초 카드 참고)\npencolor(\"blue\") 로 펜 색을 바꿔요 (pen = 펜, color = 색).\ngoto(x, y) = \"그 자리로 가\" (go to = ~로 가다) — 펜을 들고 가면 선이 안 생겨요.",
  "syntax": "t.pencolor(\"red\")\nt.forward(100)\nt.penup()\nt.goto(0, 40)\nt.pendown()",
  "task": "빨간 선 하나, 펜을 들어 이동한 뒤 파란 선 하나를 그으세요.",
  "goal": "빨강과 파랑, 두 가지 색 선이 그려지면 성공!",
  "starter": "import turtle\nt = turtle.Turtle()\n\nt.pencolor(\"red\")\nt.forward(100)\n# t.penup() 으로 이동한 뒤 파란 선을 그어 보세요\n",
  "answer": "import turtle\nt = turtle.Turtle()\nt.pencolor(\"red\")\nt.forward(100)\nt.penup()\nt.goto(0, 40)\nt.pendown()\nt.pencolor(\"blue\")\nt.forward(100)",
  "hints": [
   "색은 t.pencolor(\"blue\") 처럼 따옴표로 감싸요. 이동은 penup → goto → pendown 세 줄!",
   "import turtle\nt = turtle.Turtle()\nt.pencolor(\"red\")\nt.forward(100)\nt.penup()\nt.goto(0, 40)\nt.pendown()\nt.pencolor(\"____\")\nt.forward(100)"
  ],
  "check": {
   "minSegments": 2,
   "colorsMin": 2,
   "type": "turtle"
  },
  "inputs": []
 },
 {
  "id": "2-10",
  "world": 2,
  "no": 10,
  "title": "펜 굵기",
  "tag": "pensize",
  "concept": "🐢 준비: import turtle → t = turtle.Turtle() (아래 기초 카드 참고)\npensize(10) 은 펜 굵기예요 (pen = 펜, size = 크기).\n굵기를 바꾼 뒤부터 굵어져요. 이미 그린 선은 그대로!",
  "syntax": "t.pensize(10)\nt.forward(100)",
  "task": "굵기 10인 선과 굵기 2인 선을 하나씩 그으세요.",
  "goal": "굵은 선과 얇은 선이 나란히 보이면 성공!",
  "starter": "import turtle\nt = turtle.Turtle()\n\nt.pensize(10)\nt.forward(100)\n# t.penup() 으로 이동한 뒤 얇은 선도 그어 보세요\n",
  "answer": "import turtle\nt = turtle.Turtle()\nt.pensize(10)\nt.forward(100)\nt.penup()\nt.goto(0, 40)\nt.pendown()\nt.pensize(2)\nt.forward(100)",
  "hints": [
   "t.pensize(10) 으로 두껍게, t.pensize(2) 로 얇게. 사이는 penup·goto·pendown 으로 이동해요.",
   "import turtle\nt = turtle.Turtle()\nt.pensize(____)\nt.forward(100)\nt.penup()\nt.goto(0, 40)\nt.pendown()\nt.pensize(____)\nt.forward(100)"
  ],
  "check": {
   "minSegments": 2,
   "maxLineWidth": 8,
   "minLineWidth": 2,
   "type": "turtle"
  },
  "inputs": []
 },
 {
  "id": "2-11",
  "world": 2,
  "no": 11,
  "title": "원 그리기",
  "tag": "circle",
  "concept": "🐢 준비: import turtle → t = turtle.Turtle() (아래 기초 카드 참고)\ncircle(반지름) 은 동그란 원을 그려요 (circle = 원).\n반지름은 중심에서 가장자리까지 거리! 클수록 큰 원이에요.",
  "syntax": "t.circle(60)",
  "task": "반지름 60인 원을 그리세요.",
  "goal": "동그란 원이 그려지면 성공!",
  "starter": "import turtle\nt = turtle.Turtle()\n\n# 반지름 60인 원\n",
  "answer": "import turtle\nt = turtle.Turtle()\nt.circle(60)",
  "hints": [
   "t.circle(60) 처럼 괄호 안에 반지름 60을 넣어요.",
   "import turtle\nt = turtle.Turtle()\nt.circle(____)"
  ],
  "check": {
   "minSegments": 16,
   "minWidth": 100,
   "minHeight": 100,
   "closedStrokes": 1,
   "type": "turtle"
  },
  "inputs": []
 },
 {
  "id": "2-12",
  "world": 2,
  "no": 12,
  "title": "반원",
  "tag": "circle(반지름, 각도)",
  "concept": "🐢 준비: import turtle → t = turtle.Turtle() (아래 기초 카드 참고)\ncircle(반지름, 각도) 처럼 두 번째 값을 주면 그만큼만 둥글게 그려요.\n180 = 반원, 90 = 4분의 1 원!",
  "syntax": "t.circle(60, 180)",
  "task": "반지름 80인 반원을 그리세요.",
  "goal": "둥근 반달 모양이 그려지면 성공!",
  "starter": "import turtle\nt = turtle.Turtle()\n\n# 반지름 80, 180도만큼\n",
  "answer": "import turtle\nt = turtle.Turtle()\nt.circle(80, 180)",
  "hints": [
   "t.circle(80, 180) 처럼 두 번째 값에 180을 넣어요.",
   "import turtle\nt = turtle.Turtle()\nt.circle(80, ____)"
  ],
  "check": {
   "minSegments": 10,
   "minWidth": 60,
   "minHeight": 120,
   "type": "turtle"
  },
  "inputs": []
 },
 {
  "id": "2-13",
  "world": 2,
  "no": 13,
  "title": "점 찍기",
  "tag": "dot",
  "concept": "🐢 준비: import turtle → t = turtle.Turtle() (아래 기초 카드 참고)\ndot(크기) 는 지금 자리에 점을 콕! (dot = 점)\n선 없이 찍기만 해서 별·눈·꽃술 그릴 때 편해요.",
  "syntax": "t.dot(20)\nt.dot(30, \"red\")",
  "task": "서로 다른 위치에 색이 다른 점을 3개 이상 찍으세요.",
  "goal": "점이 3개 이상 찍히면 성공!",
  "starter": "import turtle\nt = turtle.Turtle()\n\nt.dot(20)\nt.penup()\nt.goto(60, 40)\nt.pendown()\n# 점을 두 개 더 찍어 보세요\n",
  "answer": "import turtle\nt = turtle.Turtle()\nt.dot(20)\nt.dot(30, \"red\")\nt.penup()\nt.goto(60, 40)\nt.pendown()\nt.dot(25, \"blue\")",
  "hints": [
   "점을 찍고 penup → goto 로 자리를 옮긴 뒤 또 찍어요.",
   "import turtle\nt = turtle.Turtle()\nt.dot(20)\nt.penup()\nt.goto(60, 40)\nt.pendown()\nt.dot(____, \"blue\")\nt.penup()\nt.goto(-60, 20)\nt.pendown()\nt.dot(25, \"gold\")"
  ],
  "check": {
   "dotsMin": 3,
   "type": "turtle"
  },
  "inputs": []
 },
 {
  "id": "2-14",
  "world": 2,
  "no": 14,
  "title": "색 채우기",
  "tag": "begin_fill · end_fill",
  "concept": "🐢 준비: import turtle → t = turtle.Turtle() (아래 기초 카드 참고)\nbegin_fill() = \"이제부터 색칠 시작\" (begin = 시작, fill = 채우다).\n도형을 다 그린 뒤 end_fill() 하면 안이 채워져요. 둘은 꼭 짝!",
  "syntax": "t.color(\"black\", \"yellow\")\nt.begin_fill()\nt.circle(50)\nt.end_fill()",
  "task": "한 변이 100인 정사각형을 노란색으로 채워 그리세요.",
  "goal": "노란색으로 채워진 사각형이 그려지면 성공!",
  "starter": "import turtle\nt = turtle.Turtle()\n\nt.color(\"black\", \"yellow\")\nt.begin_fill()\n# 정사각형을 그리고 t.end_fill()\n",
  "answer": "import turtle\nt = turtle.Turtle()\nt.color(\"black\", \"yellow\")\nt.begin_fill()\nfor i in range(4):\n    t.forward(100)\n    t.right(90)\nt.end_fill()",
  "hints": [
   "t.begin_fill() 다음에 도형, 마지막에 t.end_fill(). 둘은 꼭 짝이에요!",
   "import turtle\nt = turtle.Turtle()\nt.color(\"black\", \"yellow\")\nt.begin_fill()\nfor i in range(4):\n    t.forward(100)\n    t.right(90)\nt.________()"
  ],
  "check": {
   "fillsMin": 1,
   "closedStrokes": 1,
   "sides": 4,
   "type": "turtle"
  },
  "inputs": []
 },
 {
  "id": "2-15",
  "world": 2,
  "no": 15,
  "title": "별 그리기",
  "tag": "별",
  "concept": "🐢 준비: import turtle → t = turtle.Turtle() (아래 기초 카드 참고)\n별은 144도씩 돌면서 그려요. 정오각형 72도의 두 배!\n144 × 5 = 720도, 두 바퀴를 돌아서 뾰족한 별이 돼요.",
  "syntax": "for i in range(5):\n    t.forward(120)\n    t.right(144)",
  "task": "for 로 한 변이 120인 별을 그리세요.",
  "goal": "뾰족한 별 모양이 그려지면 성공!",
  "starter": "import turtle\nt = turtle.Turtle()\n\n# 별: 5번, 144도씩\n",
  "answer": "import turtle\nt = turtle.Turtle()\nfor i in range(5):\n    t.forward(120)\n    t.right(144)",
  "hints": [
   "정오각형 72도의 두 배, 144도예요!",
   "import turtle\nt = turtle.Turtle()\nfor i in range(____):\n    t.forward(120)\n    t.right(____)"
  ],
  "check": {
   "minSegments": 5,
   "maxSegments": 6,
   "sides": 5,
   "minWidth": 100,
   "features": [
    "For"
   ],
   "type": "turtle"
  },
  "inputs": []
 },
 {
  "id": "2-16",
  "world": 2,
  "no": 16,
  "title": "계단 그리기",
  "tag": "계단",
  "concept": "🐢 준비: import turtle → t = turtle.Turtle() (아래 기초 카드 참고)\n가로로 가고 → left(90) 로 위로 → 또 가로로. 이게 계단 한 칸!\nleft = 왼쪽(반시계), right = 오른쪽.",
  "syntax": "for i in range(4):\n    t.forward(30)\n    t.left(90)\n    t.forward(30)\n    t.right(90)",
  "task": "5칸짜리 계단을 그리세요.",
  "goal": "계단 모양이 그려지면 성공!",
  "starter": "import turtle\nt = turtle.Turtle()\n\n# 계단 한 칸 = 가로 30, 세로 30\n",
  "answer": "import turtle\nt = turtle.Turtle()\nfor i in range(5):\n    t.forward(30)\n    t.left(90)\n    t.forward(30)\n    t.right(90)",
  "hints": [
   "t.left(90) 으로 위로 올라가고, t.right(90) 으로 다시 앞을 봐요.",
   "import turtle\nt = turtle.Turtle()\nfor i in range(____):\n    t.forward(30)\n    t.left(____)\n    t.forward(30)\n    t.right(____)"
  ],
  "check": {
   "minSegments": 10,
   "minWidth": 100,
   "minHeight": 100,
   "type": "turtle"
  },
  "inputs": []
 },
 {
  "id": "2-17",
  "world": 2,
  "no": 17,
  "title": "격자 그리기",
  "tag": "격자",
  "concept": "🐢 준비: import turtle → t = turtle.Turtle() (아래 기초 카드 참고)\n가로선 여러 개 + 세로선 여러 개 = 격자!\npenup() 으로 옮기고 pendown() 으로 긋기를 반복해요.",
  "syntax": "for y in range(4):\n    t.penup()\n    t.goto(0, y * 40)\n    t.pendown()\n    t.forward(120)",
  "task": "가로선 4개 + 세로선 4개 격자를 그리세요. (선 길이 120, 간격 40)",
  "goal": "바둑판 같은 격자가 그려지면 성공!",
  "starter": "import turtle\nt = turtle.Turtle()\n\nfor y in range(4):\n    t.penup()\n    t.goto(0, y * 40)\n    t.pendown()\n    t.forward(120)\n# 세로선도 4개 그려 보세요\n",
  "answer": "import turtle\nt = turtle.Turtle()\nfor y in range(4):\n    t.penup()\n    t.goto(0, y * 40)\n    t.pendown()\n    t.forward(120)\nfor x in range(4):\n    t.penup()\n    t.goto(x * 40, 0)\n    t.pendown()\n    t.goto(x * 40, 120)",
  "hints": [
   "세로선은 penup → goto(x*40, 0) → pendown → goto(x*40, 120) 이에요.",
   "import turtle\nt = turtle.Turtle()\nfor y in range(4):\n    t.penup()\n    t.goto(0, y * 40)\n    t.pendown()\n    t.forward(120)\nfor x in range(4):\n    t.penup()\n    t.goto(x * 40, 0)\n    t.pendown()\n    t.goto(x * 40, ____)"
  ],
  "check": {
   "minSegments": 8,
   "strokeCountMin": 8,
   "minWidth": 100,
   "minHeight": 100,
   "type": "turtle"
  },
  "inputs": []
 },
 {
  "id": "2-18",
  "world": 2,
  "no": 18,
  "title": "사각 나선",
  "tag": "나선",
  "concept": "🐢 준비: import turtle → t = turtle.Turtle() (아래 기초 카드 참고)\n변 길이를 조금씩 늘리면 나선이 돼요.\nfor 의 i 를 써서 20 + i*10 → 20, 30, 40... 처럼!",
  "syntax": "for i in range(8):\n    t.forward(20 + i * 10)\n    t.right(90)",
  "task": "길이가 20 + i*10 으로 늘어나는 사각 나선을 10번 그리세요.",
  "goal": "빙글빙글 커지는 나선이 그려지면 성공!",
  "starter": "import turtle\nt = turtle.Turtle()\n\n# 10번 반복: t.forward(20 + i * 10) → t.right(90)\n",
  "answer": "import turtle\nt = turtle.Turtle()\nfor i in range(10):\n    t.forward(20 + i * 10)\n    t.right(90)",
  "hints": [
   "t.forward(20 + i * 10) 처럼 i 를 넣으면 반복할수록 길어져요.",
   "import turtle\nt = turtle.Turtle()\nfor i in range(____):\n    t.forward(20 + i * ____)\n    t.right(90)"
  ],
  "check": {
   "minSegments": 10,
   "minWidth": 80,
   "minHeight": 80,
   "type": "turtle"
  },
  "inputs": []
 },
 {
  "id": "2-19",
  "world": 2,
  "no": 19,
  "title": "무지개 나선",
  "tag": "색 + 나선",
  "concept": "🐢 준비: import turtle → t = turtle.Turtle() (아래 기초 카드 참고)\n리스트에 색을 담고 i % 개수 로 돌려 쓰면 색이 계속 바뀌어요.\n% 는 나머지! 0,1,2,3,4,5,0,1... 순서로 반복돼요.",
  "syntax": "colors = [\"red\", \"orange\", \"yellow\", \"green\", \"blue\"]\nfor i in range(10):\n    t.pencolor(colors[i % 5])",
  "task": "6가지 색이 번갈아 나오는 무지개 나선을 그리세요. (12번 이상)",
  "goal": "색이 계속 바뀌는 나선이 그려지면 성공!",
  "starter": "import turtle\nt = turtle.Turtle()\ncolors = [\"red\", \"orange\", \"yellow\", \"green\", \"blue\", \"purple\"]\n# i % 6 으로 색을 돌려 가며 나선을 그려요\n",
  "answer": "import turtle\nt = turtle.Turtle()\ncolors = [\"red\", \"orange\", \"yellow\", \"green\", \"blue\", \"purple\"]\nfor i in range(12):\n    t.pencolor(colors[i % 6])\n    t.forward(20 + i * 8)\n    t.right(90)",
  "hints": [
   "t.pencolor(colors[i % 6]) 로 색을 고르고, 다음 줄에서 나선을 그려요.",
   "import turtle\nt = turtle.Turtle()\ncolors = [\"red\", \"orange\", \"yellow\", \"green\", \"blue\", \"purple\"]\nfor i in range(12):\n    t.pencolor(colors[i ____ 6])\n    t.forward(20 + i * 8)\n    t.right(90)"
  ],
  "check": {
   "minSegments": 12,
   "colorsMin": 5,
   "minWidth": 80,
   "type": "turtle"
  },
  "inputs": []
 },
 {
  "id": "2-20",
  "world": 2,
  "no": 20,
  "title": "바람개비",
  "tag": "패턴",
  "concept": "🐢 준비: import turtle → t = turtle.Turtle() (아래 기초 카드 참고)\n같은 도형을 조금씩 돌려 반복하면 바람개비·꽃 무늬가 나와요.\nfd 는 forward 의 줄임말이에요 (bk = backward). 둘 다 같은 명령!",
  "syntax": "for i in range(4):\n    t.fd(90)\n    t.right(90)\n    t.fd(90)\n    t.goto(0, 0)\n    t.right(90)",
  "task": "중심으로 돌아오는 삼각형 4개로 바람개비를 그리세요. (한 변 90, 색 2가지 이상)",
  "goal": "네 갈래 바람개비가 그려지면 성공!",
  "starter": "import turtle\nt = turtle.Turtle()\ncolors = [\"orange\", \"blue\"]\nfor i in range(4):\n    t.pencolor(colors[i % 2])\n    # 삼각형을 그리고 중심으로 돌아오기\n",
  "answer": "import turtle\nt = turtle.Turtle()\ncolors = [\"orange\", \"blue\"]\nfor i in range(4):\n    t.pencolor(colors[i % 2])\n    t.fd(90)\n    t.right(90)\n    t.fd(90)\n    t.goto(0, 0)\n    t.right(90)",
  "hints": [
   "삼각형을 그린 뒤 t.goto(0, 0) 으로 중심에 돌아와요. fd = forward!",
   "import turtle\nt = turtle.Turtle()\ncolors = [\"orange\", \"blue\"]\nfor i in range(4):\n    t.pencolor(colors[i % 2])\n    t.fd(90)\n    t.right(90)\n    t.fd(90)\n    t.goto(0, 0)\n    t.right(____)"
  ],
  "check": {
   "minSegments": 12,
   "colorsMin": 2,
   "type": "turtle"
  },
  "inputs": []
 },
 {
  "id": "2-21",
  "world": 2,
  "no": 21,
  "title": "집 그리기",
  "tag": "조합",
  "concept": "🐢 준비: import turtle → t = turtle.Turtle() (아래 기초 카드 참고)\n네모 벽 + 삼각 지붕 = 집!\npenup() 으로 지붕 시작점으로 옮긴 뒤 goto 로 꼭짓점을 이어요.",
  "syntax": "for i in range(4):\n    t.fd(120)\n    t.left(90)\nt.penup()\nt.goto(0, 120)\nt.pendown()\nt.goto(60, 190)\nt.goto(120, 120)",
  "task": "한 변 120인 네모 벽 + 삼각 지붕 집을 그리세요.",
  "goal": "벽과 지붕이 있는 집이 그려지면 성공!",
  "starter": "import turtle\nt = turtle.Turtle()\n\nfor i in range(4):\n    t.fd(120)\n    t.left(90)\n# 지붕: (0,120) → (60,190) → (120,120)\n",
  "answer": "import turtle\nt = turtle.Turtle()\nfor i in range(4):\n    t.fd(120)\n    t.left(90)\nt.penup()\nt.goto(0, 120)\nt.pendown()\nt.goto(60, 190)\nt.goto(120, 120)",
  "hints": [
   "penup → goto(0, 120) → pendown 후, 두 번의 goto 로 지붕을 그려요.",
   "import turtle\nt = turtle.Turtle()\nfor i in range(4):\n    t.fd(120)\n    t.left(90)\nt.penup()\nt.goto(0, ____)\nt.pendown()\nt.goto(60, 190)\nt.goto(120, ____)"
  ],
  "check": {
   "minSegments": 6,
   "closedStrokes": 1,
   "minHeight": 170,
   "strokeCountMin": 2,
   "type": "turtle"
  },
  "inputs": []
 },
 {
  "id": "2-22",
  "world": 2,
  "no": 22,
  "title": "나무 그리기",
  "tag": "나무",
  "concept": "🐢 준비: import turtle → t = turtle.Turtle() (아래 기초 카드 참고)\n줄기는 굵은 갈색 선, 잎은 초록 원으로 그려요.\ncolor(\"brown\") 처럼 하나만 주면 선 색과 채움 색이 함께 바뀌어요.",
  "syntax": "t.color(\"brown\")\nt.pensize(8)\nt.fd(80)\nt.color(\"green\")\nt.begin_fill()\nt.circle(50)\nt.end_fill()",
  "task": "갈색 줄기와 초록 잎이 있는 나무를 그리세요.",
  "goal": "줄기와 잎이 있는 나무가 그려지면 성공!",
  "starter": "import turtle\nt = turtle.Turtle()\n\nt.color(\"brown\")\nt.pensize(8)\nt.fd(80)\n# 잎: 초록색 원을 채워 그려 보세요\n",
  "answer": "import turtle\nt = turtle.Turtle()\nt.color(\"brown\")\nt.pensize(8)\nt.fd(80)\nt.penup()\nt.goto(0, 90)\nt.pendown()\nt.color(\"green\")\nt.begin_fill()\nt.circle(50)\nt.end_fill()",
  "hints": [
   "잎은 goto(0, 90) 으로 올라가 begin_fill ~ end_fill 사이에 circle(50) 을 그려요.",
   "import turtle\nt = turtle.Turtle()\nt.color(\"brown\")\nt.pensize(8)\nt.fd(80)\nt.penup()\nt.goto(0, 90)\nt.pendown()\nt.color(\"____\")\nt.begin_fill()\nt.circle(____)\nt.end_fill()"
  ],
  "check": {
   "minSegments": 20,
   "colorsMin": 2,
   "fillsMin": 1,
   "minHeight": 100,
   "type": "turtle"
  },
  "inputs": []
 },
 {
  "id": "2-23",
  "world": 2,
  "no": 23,
  "title": "눈사람",
  "tag": "눈사람",
  "concept": "🐢 준비: import turtle → t = turtle.Turtle() (아래 기초 카드 참고)\n원 세 개를 위로 갈수록 작게 쌓으면 눈사람!\n원을 그린 뒤 goto(0, y) 로 살짝 올라가서 다음 원을 그려요.",
  "syntax": "t.circle(60)\nt.penup()\nt.goto(0, 110)\nt.pendown()\nt.circle(45)",
  "task": "반지름 60·45·30 원 세 개로 눈사람을 그리세요.",
  "goal": "세 개의 원이 쌓인 눈사람이 그려지면 성공!",
  "starter": "import turtle\nt = turtle.Turtle()\n\nt.circle(60)\nt.penup()\nt.goto(0, 110)\nt.pendown()\nt.circle(45)\n# 마지막 작은 원도 그려 보세요\n",
  "answer": "import turtle\nt = turtle.Turtle()\nt.circle(60)\nt.penup()\nt.goto(0, 110)\nt.pendown()\nt.circle(45)\nt.penup()\nt.goto(0, 190)\nt.pendown()\nt.circle(30)",
  "hints": [
   "원을 그린 뒤 goto(0, y) 로 살짝 올라가 다음 원을 그려요. 마지막은 반지름 30!",
   "import turtle\nt = turtle.Turtle()\nt.circle(60)\nt.penup()\nt.goto(0, 110)\nt.pendown()\nt.circle(45)\nt.penup()\nt.goto(0, ____)\nt.pendown()\nt.circle(____)"
  ],
  "check": {
   "minSegments": 60,
   "strokeCountMin": 3,
   "minHeight": 200,
   "type": "turtle"
  },
  "inputs": []
 },
 {
  "id": "2-24",
  "world": 2,
  "no": 24,
  "title": "꽃 그리기",
  "tag": "꽃",
  "concept": "🐢 준비: import turtle → t = turtle.Turtle() (아래 기초 카드 참고)\n중심에서 방향만 바꿔 작은 원을 여러 개 그리면 꽃잎!\nsetheading(각도) 는 거북이 방향 정하기 (0=오른쪽, 90=위).",
  "syntax": "for i in range(6):\n    t.penup()\n    t.goto(0, 0)\n    t.setheading(i * 60)\n    t.fd(50)\n    t.pendown()\n    t.circle(18)",
  "task": "꽃잎 6장 + 노란 꽃술(점)이 있는 꽃을 그리세요.",
  "goal": "꽃잎과 꽃술이 있는 꽃이 그려지면 성공!",
  "starter": "import turtle\nt = turtle.Turtle()\n\n# 6번 방향을 바꿔 가며 작은 원을 그려요\n",
  "answer": "import turtle\nt = turtle.Turtle()\nt.color(\"green\")\nt.fd(80)\nfor i in range(6):\n    t.penup()\n    t.goto(0, 80)\n    t.setheading(i * 60)\n    t.fd(50)\n    t.pendown()\n    t.color(\"magenta\")\n    t.circle(18)\nt.penup()\nt.goto(0, 80)\nt.pendown()\nt.dot(24, \"yellow\")",
  "hints": [
   "t.setheading(i * 60) 으로 방향을 60도씩 돌려 가며 원을 그려요.",
   "import turtle\nt = turtle.Turtle()\nfor i in range(6):\n    t.penup()\n    t.goto(0, 0)\n    t.setheading(i * ____)\n    t.fd(50)\n    t.pendown()\n    t.circle(18)\nt.penup()\nt.goto(0, 0)\nt.pendown()\nt.dot(24, \"yellow\")"
  ],
  "check": {
   "minSegments": 100,
   "dotsMin": 1,
   "colorsMin": 2,
   "type": "turtle"
  },
  "inputs": []
 },
 {
  "id": "2-25",
  "world": 2,
  "no": 25,
  "title": "만다라",
  "tag": "만다라",
  "concept": "🐢 준비: import turtle → t = turtle.Turtle() (아래 기초 카드 참고)\n같은 무늬를 조금씩 돌려 반복하면 만다라가 돼요.\nsetheading(i * 30) 으로 30도씩, circle(60, 90) 으로 4분원!",
  "syntax": "for i in range(12):\n    t.setheading(i * 30)\n    t.circle(60, 90)",
  "task": "30도씩 돌려 circle(60, 90) 을 12번 그려 만다라를 만드세요.",
  "goal": "꽃처럼 둥근 만다라 무늬가 그려지면 성공!",
  "starter": "import turtle\nt = turtle.Turtle()\ncolors = [\"red\", \"orange\", \"yellow\", \"green\", \"blue\", \"purple\"]\nfor i in range(12):\n    t.pencolor(colors[i % 6])\n    # 방향을 돌리고 t.circle(60, 90)\n",
  "answer": "import turtle\nt = turtle.Turtle()\ncolors = [\"red\", \"orange\", \"yellow\", \"green\", \"blue\", \"purple\"]\nfor i in range(12):\n    t.pencolor(colors[i % 6])\n    t.penup()\n    t.goto(0, 0)\n    t.pendown()\n    t.setheading(i * 30)\n    t.circle(60, 90)",
  "hints": [
   "t.setheading(i * 30) 으로 돌리고 t.circle(60, 90) 을 그려요.",
   "import turtle\nt = turtle.Turtle()\ncolors = [\"red\", \"orange\", \"yellow\", \"green\", \"blue\", \"purple\"]\nfor i in range(12):\n    t.pencolor(colors[i % 6])\n    t.penup()\n    t.goto(0, 0)\n    t.pendown()\n    t.setheading(i * ____)\n    t.circle(60, ____)"
  ],
  "check": {
   "minSegments": 80,
   "colorsMin": 4,
   "minWidth": 80,
   "type": "turtle"
  },
  "inputs": []
 },
 {
  "id": "2-26",
  "world": 2,
  "no": 26,
  "title": "별이 빛나는 밤",
  "tag": "배경색 + 이중 for",
  "concept": "🐢 준비: import turtle → t = turtle.Turtle() (아래 기초 카드 참고)\nturtle.bgcolor(\"navy\") 는 \"종이\" 색을 바꿔요 (background = 배경).\n이중 for 문은 가로(x)마다 세로(y)를 모두 도는 방법이에요.",
  "syntax": "for x in range(-80, 100, 40):\n    for y in range(0, 150, 40):\n        t.penup()\n        t.goto(x, y)\n        t.pendown()\n        t.dot(6, \"yellow\")",
  "task": "밤하늘(navy)에 노란 별을 8개 이상 찍으세요. 이중 for 문으로!",
  "goal": "별이 여러 개 찍힌 밤하늘이 나오면 성공!",
  "starter": "import turtle\nt = turtle.Turtle()\nturtle.bgcolor(\"navy\")\nfor x in range(-80, 100, 40):\n    for y in range(0, 150, 40):\n        t.penup()\n        t.goto(x, y)\n        t.pendown()\n        # 별을 찍어 보세요\n",
  "answer": "import turtle\nt = turtle.Turtle()\nturtle.bgcolor(\"navy\")\nfor x in range(-80, 100, 40):\n    for y in range(0, 150, 40):\n        t.penup()\n        t.goto(x, y)\n        t.pendown()\n        t.dot(8, \"yellow\")",
  "hints": [
   "goto(x, y) 로 옮긴 뒤 t.dot(8, \"yellow\"). 안쪽 for 는 4칸 더 들여써요.",
   "import turtle\nt = turtle.Turtle()\nturtle.bgcolor(\"navy\")\nfor x in range(-80, 100, 40):\n    for y in range(0, 150, 40):\n        t.penup()\n        t.goto(x, y)\n        t.pendown()\n        t.dot(____, \"yellow\")"
  ],
  "check": {
   "dotsMin": 8,
   "type": "turtle"
  },
  "inputs": []
 },
 {
  "id": "2-27",
  "world": 2,
  "no": 27,
  "title": "색 리스트 돌려 쓰기",
  "tag": "리스트 + turtle",
  "concept": "🐢 준비: import turtle → t = turtle.Turtle() (아래 기초 카드 참고)\n리스트에 색을 담고 for c in colors: 로 하나씩 꺼내 써요.\n색마다 goto(0,0) 으로 돌아와 right(72) 로 틀면 부채 모양!",
  "syntax": "colors = [\"red\", \"orange\", \"yellow\", \"green\"]\nfor c in colors:\n    t.pencolor(c)\n    t.forward(60)",
  "task": "색 5가지로 색이 다른 선 5개를 그리세요. (리스트 + for)",
  "goal": "다섯 가지 색 선이 그려지면 성공!",
  "starter": "import turtle\nt = turtle.Turtle()\ncolors = [\"red\", \"orange\", \"yellow\", \"green\", \"blue\"]\nfor c in colors:\n    # 색을 바꾸고 선을 긋고, 자리를 옮겨요\n",
  "answer": "import turtle\nt = turtle.Turtle()\ncolors = [\"red\", \"orange\", \"yellow\", \"green\", \"blue\"]\nfor c in colors:\n    t.pencolor(c)\n    t.forward(60)\n    t.penup()\n    t.goto(0, 0)\n    t.pendown()\n    t.right(72)",
  "hints": [
   "for c in colors: 로 하나씩 꺼내 t.pencolor(c) 로 적용해요.",
   "import turtle\nt = turtle.Turtle()\ncolors = [\"red\", \"orange\", \"yellow\", \"green\", \"blue\"]\nfor c in colors:\n    t.pencolor(____)\n    t.forward(60)\n    t.penup()\n    t.goto(0, 0)\n    t.pendown()\n    t.right(____)"
  ],
  "check": {
   "minSegments": 5,
   "colorsMin": 5,
   "type": "turtle"
  },
  "inputs": []
 },
 {
  "id": "2-28",
  "world": 2,
  "no": 28,
  "title": "함수로 도형 그리기",
  "tag": "def + turtle",
  "concept": "🐢 준비: import turtle → t = turtle.Turtle() (아래 기초 카드 참고)\ndef 는 함수 만들기예요 (define = 정의하다).\ndef square(size): 안에 도형 코드를 넣고 square(60) 으로 불러요. 들여쓰기 4칸!",
  "syntax": "def square(size):\n    for i in range(4):\n        t.fd(size)\n        t.right(90)\nsquare(50)",
  "task": "def square(size) 함수를 만들어 크기가 다른 사각형을 두 번 이상 그리세요.",
  "goal": "크기가 다른 사각형이 여러 개 그려지면 성공!",
  "starter": "import turtle\nt = turtle.Turtle()\n\ndef square(size):\n    # size 크기 사각형을 그리는 코드\n\nsquare(60)\n",
  "answer": "import turtle\nt = turtle.Turtle()\n\ndef square(size):\n    for i in range(4):\n        t.fd(size)\n        t.right(90)\n\nsquare(60)\nt.penup()\nt.goto(0, 120)\nt.pendown()\nsquare(100)",
  "hints": [
   "def square(size): 안에서 t.fd(size) 를 쓰고, square(60), square(100) 으로 불러요.",
   "import turtle\nt = turtle.Turtle()\n\ndef square(size):\n    for i in range(4):\n        t.fd(____)\n        t.right(90)\n\nsquare(60)\nt.penup()\nt.goto(0, 120)\nt.pendown()\nsquare(100)"
  ],
  "check": {
   "features": [
    "Def"
   ],
   "minSegments": 8,
   "closedStrokes": 1,
   "type": "turtle"
  },
  "inputs": []
 },
 {
  "id": "2-29",
  "world": 2,
  "no": 29,
  "title": "벽돌 타일",
  "tag": "중첩 for + 색",
  "concept": "🐢 준비: import turtle → t = turtle.Turtle() (아래 기초 카드 참고)\n이중 for 문 안에서 작은 사각형을 그리면 벽돌 벽!\n(row + col) % 2 가 0,1,0,1... 이라서 색이 번갈아 칠해져요.",
  "syntax": "colors = [\"#c0392b\", \"#e67e22\"]\nfor row in range(3):\n    for col in range(4):\n        t.color(colors[(row + col) % 2])",
  "task": "3줄 × 4칸 타일 벽을 두 색으로 번갈아 그리세요. (한 변 40)",
  "goal": "체크무늬 벽돌 벽이 그려지면 성공!",
  "starter": "import turtle\nt = turtle.Turtle()\ncolors = [\"#c0392b\", \"#e67e22\"]\nfor row in range(3):\n    for col in range(4):\n        t.penup()\n        t.goto(col * 40, row * 40)\n        t.pendown()\n        # 색을 고르고 사각형 그리기\n",
  "answer": "import turtle\nt = turtle.Turtle()\ncolors = [\"#c0392b\", \"#e67e22\"]\nfor row in range(3):\n    for col in range(4):\n        t.penup()\n        t.goto(col * 40, row * 40)\n        t.pendown()\n        t.color(colors[(row + col) % 2])\n        for k in range(4):\n            t.fd(40)\n            t.right(90)",
  "hints": [
   "t.color(colors[(row + col) % 2]) 로 칸마다 색을 번갈아 골라요.",
   "import turtle\nt = turtle.Turtle()\ncolors = [\"#c0392b\", \"#e67e22\"]\nfor row in range(3):\n    for col in range(4):\n        t.penup()\n        t.goto(col * 40, row * 40)\n        t.pendown()\n        t.color(colors[(row + col) ____ 2])\n        for k in range(4):\n            t.fd(40)\n            t.right(90)"
  ],
  "check": {
   "minSegments": 40,
   "colorsMin": 2,
   "strokeCountMin": 10,
   "type": "turtle"
  },
  "inputs": []
 },
 {
  "id": "2-30",
  "world": 2,
  "no": 30,
  "title": "보스: 나만의 그림",
  "tag": "자유 작품",
  "concept": "🐢 준비: import turtle → t = turtle.Turtle() (아래 기초 카드 참고)\nimport turtle, 반복문, 색, 채우기, 함수를 마음껏 조합해 봐요!\n선 20개 이상 + 색 3가지 이상이면 보스 클리어!",
  "syntax": "for i in range(8):\n    t.pencolor(\"gold\")\n    t.fd(40)\n    t.right(45)",
  "task": "거북이로 나만의 그림을 완성하세요! (선 20개 이상, 색 3가지 이상)",
  "goal": "화려한 그림이 완성되면 월드 2 클리어!",
  "starter": "import turtle\nt = turtle.Turtle()\n\n# 자유 작품: 무엇을 그릴지 먼저 생각해 보세요\n",
  "answer": "import turtle\nt = turtle.Turtle()\n# 해와 언덕과 별이 있는 풍경\nturtle.bgcolor(\"skyblue\")\nt.pensize(3)\n# 해\nt.color(\"gold\", \"gold\")\nt.penup()\nt.goto(100, 100)\nt.pendown()\nt.begin_fill()\nt.circle(30)\nt.end_fill()\n# 언덕\nt.color(\"green\", \"green\")\nt.penup()\nt.goto(-140, -60)\nt.pendown()\nt.begin_fill()\nfor i in range(18):\n    t.fd(16)\n    t.left(10)\nt.end_fill()\n# 별\nfor i in range(6):\n    t.color(\"white\")\n    t.penup()\n    t.goto(-120 + i * 45, 130)\n    t.pendown()\n    t.dot(6, \"white\")\n# 꽃\nfor i in range(5):\n    t.color(\"magenta\")\n    t.penup()\n    t.goto(-100 + i * 45, -10)\n    t.pendown()\n    for k in range(4):\n        t.fd(12)\n        t.right(90)",
  "hints": [
   "무엇을 그릴지 먼저 정하고, 색 바꾸기와 반복문을 조합해 봐요. 모든 명령 앞에는 t.!",
   "import turtle\nt = turtle.Turtle()\nturtle.bgcolor(\"skyblue\")\n# 해, 언덕, 별을 각각 다른 색으로 그려 보세요"
  ],
  "check": {
   "minSegments": 20,
   "colorsMin": 3,
   "type": "turtle"
  },
  "inputs": []
 },
 {
  "id": "3-1",
  "world": 3,
  "no": 1,
  "title": "리스트 만들기",
  "tag": "list",
  "concept": "리스트는 여러 값을 한 줄로 담는 상자예요. [ ] 안에 쉼표로 넣어요.\nlen() 으로 값의 개수를 세요.",
  "syntax": "fruits = [\"사과\", \"바나나\", \"포도\"]\nprint(fruits)     # ['사과', '바나나', '포도']\nprint(len(fruits))  # 3",
  "task": "과일 3개를 담은 리스트 fruits 를 만들고, 전체와 개수를 출력하세요.",
  "goal": "['사과', '바나나', '포도'] 와 3 이 나오면 성공!",
  "starter": "# 과일 리스트를 만들고 출력하세요\n",
  "answer": "fruits = [\"사과\", \"바나나\", \"포도\"]\nprint(fruits)\nprint(len(fruits))",
  "hints": [
   "fruits = [\"사과\", \"바나나\", \"포도\"] 처럼 대괄호 안에 값을 넣어요.",
   "fruits = [\"사과\", \"바나나\", \"____\"]\nprint(fruits)\nprint(____(fruits))"
  ],
  "check": {
   "type": "output",
   "expect": [
    "['사과', '바나나', '포도']",
    "3"
   ]
  },
  "inputs": []
 },
 {
  "id": "3-2",
  "world": 3,
  "no": 2,
  "title": "인덱스와 슬라이스",
  "tag": "인덱싱",
  "concept": "리스트는 0번부터 세요. nums[0] 은 첫 값, nums[-1] 은 마지막 값!\nnums[1:4] 는 1번부터 3번까지 잘라 와요 (4번은 빼고).",
  "syntax": "nums = [10, 20, 30, 40, 50]\nprint(nums[0])     # 10\nprint(nums[-1])    # 50\nprint(nums[1:4])   # [20, 30, 40]",
  "task": "nums = [10, 20, 30, 40, 50] 에서 첫 값, 마지막 값, 가운데 세 개를 출력하세요.",
  "goal": "10, 50, [20, 30, 40] 이 나오면 성공!",
  "starter": "nums = [10, 20, 30, 40, 50]\n# 첫 값, 마지막 값, 1~3번 값을 출력하세요\n",
  "answer": "nums = [10, 20, 30, 40, 50]\nprint(nums[0])\nprint(nums[-1])\nprint(nums[1:4])",
  "hints": [
   "마지막 값은 nums[-1], 가운데는 nums[1:4] 로 꺼내요.",
   "nums = [10, 20, 30, 40, 50]\nprint(nums[____])\nprint(nums[____])\nprint(nums[1:____])"
  ],
  "check": {
   "type": "output",
   "expect": [
    "10",
    "50",
    "[20, 30, 40]"
   ]
  },
  "inputs": []
 },
 {
  "id": "3-3",
  "world": 3,
  "no": 3,
  "title": "추가하고 세기",
  "tag": "append",
  "concept": "append(값) 은 리스트 맨 뒤에 값을 하나 붙여요.\n빈 리스트 [ ] 로 시작해서 하나씩 채워요.",
  "syntax": "cart = []\ncart.append(\"우유\")\nprint(cart)   # ['우유']",
  "task": "빈 리스트 cart 에 \"우유\", \"빵\", \"계란\" 을 차례로 넣고, 리스트와 개수를 출력하세요.",
  "goal": "['우유', '빵', '계란'] 과 3 이 나오면 성공!",
  "starter": "cart = []\n# 세 가지를 append 하고 출력하세요\n",
  "answer": "cart = []\ncart.append(\"우유\")\ncart.append(\"빵\")\ncart.append(\"계란\")\nprint(cart)\nprint(len(cart))",
  "hints": [
   "cart.append(\"빵\") 처럼 값을 하나씩 맨 뒤에 붙여요.",
   "cart = []\ncart.append(\"우유\")\ncart.____(\"빵\")\ncart.append(\"계란\")\nprint(cart)\nprint(len(cart))"
  ],
  "check": {
   "type": "output",
   "expect": [
    "['우유', '빵', '계란']",
    "3"
   ]
  },
  "inputs": []
 },
 {
  "id": "3-4",
  "world": 3,
  "no": 4,
  "title": "리스트 합계",
  "tag": "for + list",
  "concept": "for 문으로 리스트 값을 하나씩 꺼내 더하면 합계가 나와요.\nfor price in prices: 면 값이 하나씩 price 에 들어와요.",
  "syntax": "prices = [1000, 2000]\ntotal = 0\nfor p in prices:\n    total += p",
  "task": "prices = [1200, 3500, 800, 2000] 의 합계를 \"총합: 7500\" 으로 출력하세요.",
  "goal": "총합: 7500 이 나오면 성공!",
  "starter": "prices = [1200, 3500, 800, 2000]\ntotal = 0\n# for 문으로 합계를 구하세요\n",
  "answer": "prices = [1200, 3500, 800, 2000]\ntotal = 0\nfor p in prices:\n    total += p\nprint(\"총합:\", total)",
  "hints": [
   "for p in prices: 안에서 total += p 로 더해요.",
   "prices = [1200, 3500, 800, 2000]\ntotal = 0\nfor p in prices:\n    total ____ p\nprint(\"총합:\", total)"
  ],
  "check": {
   "type": "output",
   "expect": [
    "총합: 7500"
   ]
  },
  "inputs": []
 },
 {
  "id": "3-5",
  "world": 3,
  "no": 5,
  "title": "최고·최저·평균",
  "tag": "max, min, sum",
  "concept": "max() 최댓값, min() 최솟값, sum() 합계를 한 번에!\n평균은 sum(리스트) / len(리스트) 예요.",
  "syntax": "scores = [10, 20]\nprint(max(scores))\nprint(sum(scores) / len(scores))",
  "task": "scores = [88, 92, 75, 96, 81] 의 최고점·최저점·평균(소수 첫째 자리)을 출력하세요.",
  "goal": "최고 96, 최저 75, 평균 86.4 가 나오면 성공!",
  "starter": "scores = [88, 92, 75, 96, 81]\n# 최고, 최저, 평균을 출력하세요\n",
  "answer": "scores = [88, 92, 75, 96, 81]\nprint(\"최고:\", max(scores))\nprint(\"최저:\", min(scores))\nprint(\"평균:\", round(sum(scores) / len(scores), 1))",
  "hints": [
   "평균은 sum(scores) / len(scores), 반올림은 round(값, 1) 이에요.",
   "scores = [88, 92, 75, 96, 81]\nprint(\"최고:\", ____(scores))\nprint(\"최저:\", ____(scores))\nprint(\"평균:\", round(sum(scores) / ____(scores), 1))"
  ],
  "check": {
   "type": "output",
   "expect": [
    "최고: 96",
    "최저: 75",
    "평균: 86.4"
   ]
  },
  "inputs": []
 },
 {
  "id": "3-6",
  "world": 3,
  "no": 6,
  "title": "정렬하기",
  "tag": "sorted",
  "concept": "sorted() 는 정렬된 새 리스트를 만들어요. 원래 리스트는 그대로!\nreverse=True 를 더하면 큰 것부터 정렬해요.",
  "syntax": "print(sorted([3, 1, 2]))                 # [1, 2, 3]\nprint(sorted([3, 1, 2], reverse=True))   # [3, 2, 1]",
  "task": "names = [\"다현\", \"가온\", \"나래\"] 를 가나다순으로, [3, 1, 2] 를 큰 수부터 정렬해 출력하세요.",
  "goal": "['가온', '나래', '다현'] 과 [3, 2, 1] 이 나오면 성공!",
  "starter": "names = [\"다현\", \"가온\", \"나래\"]\n# 가나다순과 내림차순 정렬을 출력하세요\n",
  "answer": "names = [\"다현\", \"가온\", \"나래\"]\nprint(sorted(names))\nprint(sorted([3, 1, 2], reverse=True))",
  "hints": [
   "sorted(names) 는 오름차순, sorted(..., reverse=True) 는 내림차순이에요.",
   "names = [\"다현\", \"가온\", \"나래\"]\nprint(____(names))\nprint(sorted([3, 1, 2], ____=True))"
  ],
  "check": {
   "type": "output",
   "expect": [
    "['가온', '나래', '다현']",
    "[3, 2, 1]"
   ]
  },
  "inputs": []
 },
 {
  "id": "3-7",
  "world": 3,
  "no": 7,
  "title": "리스트 컴프리헨션",
  "tag": "컴프리헨션",
  "concept": "[식 for x in 리스트] 한 줄로 리스트가 만들어져요.\n뒤에 if 조건을 붙이면 맞는 값만 남아요.",
  "syntax": "sq = [x * x for x in range(1, 4)]\nprint(sq)   # [1, 4, 9]",
  "task": "1~5의 제곱 리스트와, 1~10 중 짝수 리스트를 출력하세요.",
  "goal": "[1, 4, 9, 16, 25] 와 [2, 4, 6, 8, 10] 이 나오면 성공!",
  "starter": "# 컴프리헨션 두 개를 만들어 출력하세요\n",
  "answer": "squares = [x * x for x in range(1, 6)]\nevens = [x for x in range(1, 11) if x % 2 == 0]\nprint(squares)\nprint(evens)",
  "hints": [
   "squares = [x * x for x in range(1, 6)] 처럼 대괄호 안에 for 를 넣어요.",
   "squares = [x * x for x in range(1, ____)]\nevens = [x for x in range(1, 11) ____ x % 2 == 0]\nprint(squares)\nprint(evens)"
  ],
  "check": {
   "type": "output",
   "expect": [
    "[1, 4, 9, 16, 25]",
    "[2, 4, 6, 8, 10]"
   ]
  },
  "inputs": []
 },
 {
  "id": "3-8",
  "world": 3,
  "no": 8,
  "title": "딕셔너리",
  "tag": "dict",
  "concept": "딕셔너리는 이름표(키)와 값의 짝을 담아요. {키: 값} 모양!\n꺼낼 때는 person[\"이름\"] 처럼 이름표를 대괄호에 넣어요.",
  "syntax": "person = {\"이름\": \"파이썬\", \"나이\": 30}\nprint(person[\"이름\"])",
  "task": "이름과 나이를 담은 person 을 만들고, 이름 값과 전체를 출력하세요.",
  "goal": "파이썬 과 {'이름': '파이썬', '나이': 30} 이 나오면 성공!",
  "starter": "# 딕셔너리를 만들고 값을 꺼내 출력하세요\n",
  "answer": "person = {\"이름\": \"파이썬\", \"나이\": 30}\nprint(person[\"이름\"])\nprint(person)",
  "hints": [
   "person = {\"이름\": \"파이썬\", \"나이\": 30} 처럼 키: 값 을 쉼표로 구분해요.",
   "person = {\"이름\": \"____\", \"나이\": 30}\nprint(person[\"이름\"])\nprint(person)"
  ],
  "check": {
   "type": "output",
   "expect": [
    "파이썬",
    "{'이름': '파이썬', '나이': 30}"
   ]
  },
  "inputs": []
 },
 {
  "id": "3-9",
  "world": 3,
  "no": 9,
  "title": "딕셔너리 순회",
  "tag": "for + dict",
  "concept": "for 로 딕셔너리를 돌면 키가 하나씩 나와요.\n값은 scores[키] 로 꺼내고, items() 면 키와 값을 함께 꺼내요.",
  "syntax": "for k in scores:\n    print(k, scores[k])",
  "task": "scores = {\"수학\": 90, \"영어\": 85} 를 돌면서 \"과목 점수\" 형태로 출력하세요.",
  "goal": "수학 90 / 영어 85 두 줄이 나오면 성공!",
  "starter": "scores = {\"수학\": 90, \"영어\": 85}\n# for 문으로 과목과 점수를 출력하세요\n",
  "answer": "scores = {\"수학\": 90, \"영어\": 85}\nfor subject in scores:\n    print(subject, scores[subject])",
  "hints": [
   "for subject in scores: 로 키를 꺼내고 scores[subject] 로 값을 써요.",
   "scores = {\"수학\": 90, \"영어\": 85}\nfor subject in scores:\n    print(subject, scores[____])"
  ],
  "check": {
   "type": "output",
   "expect": [
    "수학 90",
    "영어 85"
   ]
  },
  "inputs": []
 },
 {
  "id": "3-10",
  "world": 3,
  "no": 10,
  "title": "투표 집계",
  "tag": "dict 갱신",
  "concept": "없는 키를 쓰면 에러! get(키, 기본값) 을 쓰면 안전해요.\ncounts[v] = counts.get(v, 0) + 1 은 \"하나 늘리기\"의 정석!",
  "syntax": "counts = {}\ncounts[\"사과\"] = counts.get(\"사과\", 0) + 1",
  "task": "votes = [\"사과\", \"바나나\", \"사과\", \"포도\", \"사과\"] 를 세어 counts 를 출력하세요.",
  "goal": "{'사과': 3, '바나나': 1, '포도': 1} 이 나오면 성공!",
  "starter": "votes = [\"사과\", \"바나나\", \"사과\", \"포도\", \"사과\"]\ncounts = {}\n# 투표를 세어 보세요\n",
  "answer": "votes = [\"사과\", \"바나나\", \"사과\", \"포도\", \"사과\"]\ncounts = {}\nfor v in votes:\n    counts[v] = counts.get(v, 0) + 1\nprint(counts)",
  "hints": [
   "counts[v] = counts.get(v, 0) + 1 로 하나씩 늘려요.",
   "votes = [\"사과\", \"바나나\", \"사과\", \"포도\", \"사과\"]\ncounts = {}\nfor v in votes:\n    counts[v] = counts.get(v, ____) + 1\nprint(counts)"
  ],
  "check": {
   "type": "output",
   "expect": [
    "{'사과': 3, '바나나': 1, '포도': 1}"
   ]
  },
  "inputs": []
 },
 {
  "id": "3-11",
  "world": 3,
  "no": 11,
  "title": "함수 만들기",
  "tag": "def",
  "concept": "def 이름(매개변수): 아래 4칸 들여쓰기에 할 일을 적어요.\n만들기만 하면 실행 안 되고, 이름(값) 으로 불러야 실행돼요.",
  "syntax": "def greet(name):\n    print(\"안녕,\", name)\ngreet(\"파이썬\")",
  "task": "이름을 받아 \"안녕, ○○\" 을 출력하는 greet 함수를 만들고 \"파이썬\" 으로 불러 보세요.",
  "goal": "안녕, 파이썬 이 나오면 성공!",
  "starter": "def greet(name):\n    # 인사 출력\n\ngreet(\"파이썬\")\n",
  "answer": "def greet(name):\n    print(\"안녕,\", name)\n\ngreet(\"파이썬\")",
  "hints": [
   "def greet(name): 아래 print 를 4칸 들여쓰고, greet(\"파이썬\") 으로 불러요.",
   "def greet(name):\n    print(\"안녕,\", ____)\n\ngreet(\"파이썬\")"
  ],
  "check": {
   "type": "output",
   "expect": [
    "안녕, 파이썬"
   ]
  },
  "inputs": []
 },
 {
  "id": "3-12",
  "world": 3,
  "no": 12,
  "title": "값을 돌려주는 함수",
  "tag": "return",
  "concept": "return 은 함수가 계산 결과를 밖으로 돌려줘요.\n돌려받은 값은 변수에 담거나 print 안에서 바로 써요.",
  "syntax": "def add(a, b):\n    return a + b\nprint(add(3, 4))",
  "task": "두 수를 더해 돌려주는 add 를 만들고, add(3, 4) 와 add(10, 20) 을 출력하세요.",
  "goal": "7 과 30 이 나오면 성공!",
  "starter": "def add(a, b):\n    # 두 수를 더해 돌려주세요\n\n# 두 번 호출해 출력\n",
  "answer": "def add(a, b):\n    return a + b\n\nprint(add(3, 4))\nprint(add(10, 20))",
  "hints": [
   "def add(a, b): 안에서 return a + b 로 결과를 돌려줘요.",
   "def add(a, b):\n    return a ____ b\n\nprint(add(3, 4))\nprint(add(10, 20))"
  ],
  "check": {
   "type": "output",
   "expect": [
    "7",
    "30"
   ]
  },
  "inputs": []
 },
 {
  "id": "3-13",
  "world": 3,
  "no": 13,
  "title": "조건을 돌려주는 함수",
  "tag": "return + if",
  "concept": "함수 안에서 비교한 결과(True/False)를 그대로 돌려줄 수 있어요.\n이런 함수는 if 조건으로 쓰기 딱 좋아요.",
  "syntax": "def is_big(n):\n    return n > 10",
  "task": "60 이상이면 True 를 돌려주는 is_pass 를 만들고, 75와 50으로 확인하세요.",
  "goal": "True 와 False 가 나오면 성공!",
  "starter": "def is_pass(score):\n    # 60 이상인지 돌려주세요\n\nprint(is_pass(75))\nprint(is_pass(50))\n",
  "answer": "def is_pass(score):\n    return score >= 60\n\nprint(is_pass(75))\nprint(is_pass(50))",
  "hints": [
   "return score >= 60 처럼 비교 결과를 바로 돌려줘요.",
   "def is_pass(score):\n    return score ____ 60\n\nprint(is_pass(75))\nprint(is_pass(50))"
  ],
  "check": {
   "type": "output",
   "expect": [
    "True",
    "False"
   ]
  },
  "inputs": []
 },
 {
  "id": "3-14",
  "world": 3,
  "no": 14,
  "title": "문자열 메서드",
  "tag": "str 메서드",
  "concept": "문자열 뒤에 . 을 찍고 기능을 붙여요. upper() 대문자, split() 나누기, join() 붙이기.\n이런 기능을 메서드라고 해요.",
  "syntax": "text = \"hello\"\nprint(text.upper())\nprint(\"a-b\".split(\"-\"))",
  "task": "\"python is fun\" 을 대문자로, 단어 리스트로 나눠 출력하고, [\"a\",\"b\",\"c\"] 를 \"-\" 로 이어 출력하세요.",
  "goal": "PYTHON IS FUN / ['python', 'is', 'fun'] / a-b 가 나오면 성공!",
  "starter": "text = \"python is fun\"\n# 대문자, 나누기, 이어붙이기를 출력하세요\n",
  "answer": "text = \"python is fun\"\nprint(text.upper())\nprint(text.split())\nprint(\"-\".join([\"a\", \"b\", \"c\"]))",
  "hints": [
   "붙일 때는 \"-\".join(리스트) 처럼 구분자가 먼저 와요.",
   "text = \"python is fun\"\nprint(text.____())\nprint(text.____())\nprint(\"-\".____([\"a\", \"b\", \"c\"]))"
  ],
  "check": {
   "type": "output",
   "expect": [
    "PYTHON IS FUN",
    "['python', 'is', 'fun']",
    "a-b-c"
   ]
  },
  "inputs": []
 },
 {
  "id": "3-15",
  "world": 3,
  "no": 15,
  "title": "모음 세기",
  "tag": "문자열 순회",
  "concept": "문자열도 for 로 한 글자씩 돌 수 있어요.\nif ch in \"aeiou\" 로 모음인지 확인하고 세요.",
  "syntax": "count = 0\nfor ch in \"apple\":\n    if ch in \"aeiou\":\n        count += 1",
  "task": "word = \"programming\" 의 모음(a,e,i,o,u) 개수를 \"모음 개수: 3\" 으로 출력하세요.",
  "goal": "모음 개수: 3 이 나오면 성공!",
  "starter": "word = \"programming\"\ncount = 0\n# 모음을 세어 보세요\n",
  "answer": "word = \"programming\"\ncount = 0\nfor ch in word:\n    if ch in \"aeiou\":\n        count += 1\nprint(\"모음 개수:\", count)",
  "hints": [
   "if ch in \"aeiou\": 로 모음만 골라 count += 1 해요.",
   "word = \"programming\"\ncount = 0\nfor ch in word:\n    if ch ____ \"aeiou\":\n        count += 1\nprint(\"모음 개수:\", count)"
  ],
  "check": {
   "type": "output",
   "expect": [
    "모음 개수: 3"
   ]
  },
  "inputs": []
 },
 {
  "id": "3-16",
  "world": 3,
  "no": 16,
  "title": "회문 판별",
  "tag": "문자열 뒤집기",
  "concept": "회문은 거꾸로 읽어도 같은 단어예요 (level, 기러기).\n빈 문자열 rev = \"\" 에 글자를 앞에 붙이면 뒤집혀요.",
  "syntax": "rev = \"\"\nfor ch in \"abc\":\n    rev = ch + rev",
  "task": "회문이면 True 를 돌려주는 is_palindrome 을 만들고 \"level\" 과 \"python\" 으로 확인하세요.",
  "goal": "True 와 False 가 나오면 성공!",
  "starter": "def is_palindrome(word):\n    rev = \"\"\n    # 글자를 거꾸로 붙여 비교하세요\n\nprint(is_palindrome(\"level\"))\nprint(is_palindrome(\"python\"))\n",
  "answer": "def is_palindrome(word):\n    rev = \"\"\n    for ch in word:\n        rev = ch + rev\n    return rev == word\n\nprint(is_palindrome(\"level\"))\nprint(is_palindrome(\"python\"))",
  "hints": [
   "rev = ch + rev 로 앞에 붙이면 순서가 뒤집혀요.",
   "def is_palindrome(word):\n    rev = \"\"\n    for ch in word:\n        rev = ____ + rev\n    return rev ____ word\n\nprint(is_palindrome(\"level\"))\nprint(is_palindrome(\"python\"))"
  ],
  "check": {
   "type": "output",
   "expect": [
    "True",
    "False"
   ]
  },
  "inputs": []
 },
 {
  "id": "3-17",
  "world": 3,
  "no": 17,
  "title": "단어 수 세기",
  "tag": "split",
  "concept": "split() 은 띄어쓰기 기준으로 나눠 리스트를 만들어요.\n나눈 리스트의 길이가 곧 단어 수!",
  "syntax": "s = \"오늘은 좋다\"\nprint(len(s.split()))   # 2",
  "task": "\"오늘은 파이썬을 공부했다 정말 재밌다\" 의 단어 수와 첫 단어를 출력하세요.",
  "goal": "단어 수 5, 첫 단어 오늘은 이 나오면 성공!",
  "starter": "sentence = \"오늘은 파이썬을 공부했다 정말 재밌다\"\n# 나눈 리스트로 단어 수와 첫 단어를 출력하세요\n",
  "answer": "sentence = \"오늘은 파이썬을 공부했다 정말 재밌다\"\nwords = sentence.split()\nprint(\"단어 수:\", len(words))\nprint(\"첫 단어:\", words[0])",
  "hints": [
   "words = sentence.split() 로 나눈 뒤 len(words) 와 words[0] 을 써요.",
   "sentence = \"오늘은 파이썬을 공부했다 정말 재밌다\"\nwords = sentence.____()\nprint(\"단어 수:\", ____(words))\nprint(\"첫 단어:\", words[____])"
  ],
  "check": {
   "type": "output",
   "expect": [
    "단어 수: 5",
    "첫 단어: 오늘은"
   ]
  },
  "inputs": []
 },
 {
  "id": "3-18",
  "world": 3,
  "no": 18,
  "title": "짝수·홀수 판별기",
  "tag": "함수 + 조건",
  "concept": "나머지 % 로 짝수·홀수를 구분해요. n % 2 == 0 이면 짝수!\n함수 안에서 if 로 나누고 return 으로 답을 돌려줘요.",
  "syntax": "def even_odd(n):\n    if n % 2 == 0:\n        return \"짝수\"\n    else:\n        return \"홀수\"",
  "task": "\"짝수\"/\"홀수\" 를 돌려주는 even_odd 를 만들고 7과 10으로 확인하세요.",
  "goal": "홀수, 짝수 가 나오면 성공!",
  "starter": "def even_odd(n):\n    # 짝수/홀수를 돌려주세요\n\nprint(even_odd(7))\nprint(even_odd(10))\n",
  "answer": "def even_odd(n):\n    if n % 2 == 0:\n        return \"짝수\"\n    else:\n        return \"홀수\"\n\nprint(even_odd(7))\nprint(even_odd(10))",
  "hints": [
   "if n % 2 == 0: 이면 짝수, else 는 홀수예요.",
   "def even_odd(n):\n    if n ____ 2 == 0:\n        return \"짝수\"\n    else:\n        return \"홀수\"\n\nprint(even_odd(7))\nprint(even_odd(10))"
  ],
  "check": {
   "type": "output",
   "expect": [
    "홀수",
    "짝수"
   ]
  },
  "inputs": []
 },
 {
  "id": "3-19",
  "world": 3,
  "no": 19,
  "title": "학점 계산기",
  "tag": "elif 함수",
  "concept": "여러 기준으로 나눌 때는 elif 를 이어 써요. 90 이상 A, 80 이상 B...\n함수로 만들면 점수만 바꿔 여러 번 쓸 수 있어요.",
  "syntax": "def grade(score):\n    if score >= 90:\n        return \"A\"\n    elif score >= 80:\n        return \"B\"",
  "task": "90↑ A, 80↑ B, 70↑ C, 그 밖에는 F 를 돌려주는 grade 를 만들고 95·82·71·50 을 출력하세요.",
  "goal": "A B C F 가 한 줄에 나오면 성공!",
  "starter": "def grade(score):\n    # A / B / C / F 로 나누어 돌려주세요\n\nprint(grade(95), grade(82), grade(71), grade(50))\n",
  "answer": "def grade(score):\n    if score >= 90:\n        return \"A\"\n    elif score >= 80:\n        return \"B\"\n    elif score >= 70:\n        return \"C\"\n    else:\n        return \"F\"\n\nprint(grade(95), grade(82), grade(71), grade(50))",
  "hints": [
   "큰 기준부터 elif 로 잇고, 마지막은 else 로 처리해요.",
   "def grade(score):\n    if score >= 90:\n        return \"A\"\n    elif score >= ____:\n        return \"B\"\n    elif score >= 70:\n        return \"C\"\n    else:\n        return \"F\"\n\nprint(grade(95), grade(82), grade(71), grade(50))"
  ],
  "check": {
   "type": "output",
   "expect": [
    "A B C F"
   ]
  },
  "inputs": []
 },
 {
  "id": "3-20",
  "world": 3,
  "no": 20,
  "title": "BMI 계산기",
  "tag": "계산",
  "concept": "BMI = 몸무게 ÷ (키 × 키). 키는 미터로 넣어요 (175cm → 1.75).\n나눗셈 결과는 소수라서 round 로 정리해요.",
  "syntax": "bmi = 70 / (1.8 ** 2)\nprint(round(bmi, 1))",
  "task": "키 1.75m, 몸무게 68kg 의 BMI 를 소수 첫째 자리까지 \"BMI: 22.2\" 로 출력하세요.",
  "goal": "BMI: 22.2 가 나오면 성공!",
  "starter": "height = 1.75\nweight = 68\n# BMI 계산 후 출력\n",
  "answer": "height = 1.75\nweight = 68\nbmi = weight / (height ** 2)\nprint(\"BMI:\", round(bmi, 1))",
  "hints": [
   "bmi = weight / (height ** 2) 로 계산하고 round(bmi, 1) 로 반올림해요.",
   "height = 1.75\nweight = 68\nbmi = weight / (height ____ 2)\nprint(\"BMI:\", ____(bmi, 1))"
  ],
  "check": {
   "type": "output",
   "expect": [
    "BMI: 22.2"
   ]
  },
  "inputs": []
 },
 {
  "id": "3-21",
  "world": 3,
  "no": 21,
  "title": "할인 가격 함수",
  "tag": "함수 + 계산",
  "concept": "정가와 할인율로 최종 가격을 계산해요.\n가격 = 정가 × (1 - 할인율), 원 단위는 round 로 정리!",
  "syntax": "def sale_price(price, rate):\n    return round(price * (1 - rate))\nprint(sale_price(10000, 0.1))   # 9000",
  "task": "할인된 가격을 돌려주는 sale_price 함수를 만들고, 20000원 15% 와 15000원 30% 를 출력하세요.",
  "goal": "17000 과 10500 이 나오면 성공!",
  "starter": "def sale_price(price, rate):\n    # 할인된 가격을 돌려주세요\n\nprint(sale_price(20000, 0.15))\nprint(sale_price(15000, 0.3))\n",
  "answer": "def sale_price(price, rate):\n    return round(price * (1 - rate))\n\nprint(sale_price(20000, 0.15))\nprint(sale_price(15000, 0.3))",
  "hints": [
   "price * (1 - rate) 로 구하고 round 로 정리해요.",
   "def sale_price(price, rate):\n    return round(price * (1 - ____))\n\nprint(sale_price(20000, 0.15))\nprint(sale_price(15000, 0.3))"
  ],
  "check": {
   "type": "output",
   "expect": [
    "17000",
    "10500"
   ]
  },
  "inputs": []
 },
 {
  "id": "3-22",
  "world": 3,
  "no": 22,
  "title": "자판기 잔돈 계산",
  "tag": "// 와 %",
  "concept": "거스름돈은 큰 동전부터 나눠 담아요. // 로 개수, % 로 남은 금액!\n500원 → 100원 → 50원 순서로요.",
  "syntax": "change = 250\nprint(change // 100)\nchange = change % 100",
  "task": "1000원을 넣고 750원짜리를 사서 250원이 남았어요. 500·100·50원 동전 개수를 출력하세요.",
  "goal": "0개, 2개, 1개 가 나오면 성공!",
  "starter": "money = 1000\nprice = 750\nchange = money - price\n# 동전 개수를 계산하세요\n",
  "answer": "money = 1000\nprice = 750\nchange = money - price\nprint(f\"500원 동전: {change // 500}개\")\nchange = change % 500\nprint(f\"100원 동전: {change // 100}개\")\nchange = change % 100\nprint(f\"50원 동전: {change // 50}개\")",
  "hints": [
   "개수는 // 로, 남은 금액은 % 로 바꿔 가며 계산해요.",
   "money = 1000\nprice = 750\nchange = money - price\nprint(f\"500원 동전: {change // 500}개\")\nchange = change % 500\nprint(f\"100원 동전: {change // 100}개\")\nchange = change % 100\nprint(f\"50원 동전: {change // 50}개\")"
  ],
  "check": {
   "type": "output",
   "expect": [
    "500원 동전: 0개",
    "100원 동전: 2개",
    "50원 동전: 1개"
   ]
  },
  "inputs": []
 },
 {
  "id": "3-23",
  "world": 3,
  "no": 23,
  "title": "구구단 전체",
  "tag": "이중 for",
  "concept": "바깥 for 는 단(2~9), 안쪽 for 는 곱하는 수(1~9)를 돌아요.\n9×9 = 81줄이 만들어져요.",
  "syntax": "for dan in range(2, 10):\n    for n in range(1, 10):\n        print(dan, \"x\", n, \"=\", dan * n)",
  "task": "2단부터 9단까지 \"2 x 1 = 2\" 형식으로 모두 출력하세요. (72줄)",
  "goal": "81줄의 구구단 표가 나오면 성공!",
  "starter": "# 이중 for 문으로 구구단을 출력하세요\n",
  "answer": "for dan in range(2, 10):\n    for n in range(1, 10):\n        print(dan, \"x\", n, \"=\", dan * n)",
  "hints": [
   "바깥은 range(2, 10), 안쪽은 range(1, 10) 으로 돌려요.",
   "for dan in range(2, ____):\n    for n in range(1, 10):\n        print(dan, \"x\", n, \"=\", dan ____ n)"
  ],
  "check": {
   "type": "output",
   "expect": [
    "2 x 1 = 2",
    "2 x 2 = 4",
    "2 x 3 = 6",
    "2 x 4 = 8",
    "2 x 5 = 10",
    "2 x 6 = 12",
    "2 x 7 = 14",
    "2 x 8 = 16",
    "2 x 9 = 18",
    "3 x 1 = 3",
    "3 x 2 = 6",
    "3 x 3 = 9",
    "3 x 4 = 12",
    "3 x 5 = 15",
    "3 x 6 = 18",
    "3 x 7 = 21",
    "3 x 8 = 24",
    "3 x 9 = 27",
    "4 x 1 = 4",
    "4 x 2 = 8",
    "4 x 3 = 12",
    "4 x 4 = 16",
    "4 x 5 = 20",
    "4 x 6 = 24",
    "4 x 7 = 28",
    "4 x 8 = 32",
    "4 x 9 = 36",
    "5 x 1 = 5",
    "5 x 2 = 10",
    "5 x 3 = 15",
    "5 x 4 = 20",
    "5 x 5 = 25",
    "5 x 6 = 30",
    "5 x 7 = 35",
    "5 x 8 = 40",
    "5 x 9 = 45",
    "6 x 1 = 6",
    "6 x 2 = 12",
    "6 x 3 = 18",
    "6 x 4 = 24",
    "6 x 5 = 30",
    "6 x 6 = 36",
    "6 x 7 = 42",
    "6 x 8 = 48",
    "6 x 9 = 54",
    "7 x 1 = 7",
    "7 x 2 = 14",
    "7 x 3 = 21",
    "7 x 4 = 28",
    "7 x 5 = 35",
    "7 x 6 = 42",
    "7 x 7 = 49",
    "7 x 8 = 56",
    "7 x 9 = 63",
    "8 x 1 = 8",
    "8 x 2 = 16",
    "8 x 3 = 24",
    "8 x 4 = 32",
    "8 x 5 = 40",
    "8 x 6 = 48",
    "8 x 7 = 56",
    "8 x 8 = 64",
    "8 x 9 = 72",
    "9 x 1 = 9",
    "9 x 2 = 18",
    "9 x 3 = 27",
    "9 x 4 = 36",
    "9 x 5 = 45",
    "9 x 6 = 54",
    "9 x 7 = 63",
    "9 x 8 = 72",
    "9 x 9 = 81"
   ]
  },
  "inputs": []
 },
 {
  "id": "3-24",
  "world": 3,
  "no": 24,
  "title": "1~N 합과 평균",
  "tag": "함수 + for",
  "concept": "1부터 N까지 더하려면 total = 0 에 차곡차곡 더해요.\n평균은 합 ÷ N!",
  "syntax": "def total(n):\n    s = 0\n    for i in range(1, n + 1):\n        s += i\n    return s",
  "task": "1~N 합을 돌려주는 total(n) 을 만들고, 10까지의 합과 평균을 출력하세요.",
  "goal": "합 55, 평균 5.5 가 나오면 성공!",
  "starter": "def total(n):\n    s = 0\n    # 1~n을 더해 돌려주세요\n\n# 합과 평균을 출력\n",
  "answer": "def total(n):\n    s = 0\n    for i in range(1, n + 1):\n        s += i\n    return s\n\nprint(\"합:\", total(10))\nprint(\"평균:\", total(10) / 10)",
  "hints": [
   "range(1, n + 1) 로 돌면서 s 에 더해요.",
   "def total(n):\n    s = 0\n    for i in range(1, n ____ 1):\n        s += i\n    return s\n\nprint(\"합:\", total(10))\nprint(\"평균:\", total(10) / ____)"
  ],
  "check": {
   "type": "output",
   "expect": [
    "합: 55",
    "평균: 5.5"
   ]
  },
  "inputs": []
 },
 {
  "id": "3-25",
  "world": 3,
  "no": 25,
  "title": "소수 판별기",
  "tag": "알고리즘",
  "concept": "소수는 1과 자기 자신으로만 나누어지는 수예요 (2, 3, 5, 7...).\n2부터 n-1 중에 나누어 떨어지는 수가 있으면 소수가 아니에요.",
  "syntax": "def is_prime(n):\n    if n < 2:\n        return False\n    for i in range(2, n):\n        if n % i == 0:\n            return False\n    return True",
  "task": "소수이면 True 를 돌려주는 is_prime 을 만들고 7, 9, 13 으로 확인하세요.",
  "goal": "True False True 가 나오면 성공!",
  "starter": "def is_prime(n):\n    if n < 2:\n        return False\n    # 2 ~ n-1 로 나누어 보세요\n\nprint(is_prime(7), is_prime(9), is_prime(13))\n",
  "answer": "def is_prime(n):\n    if n < 2:\n        return False\n    for i in range(2, n):\n        if n % i == 0:\n            return False\n    return True\n\nprint(is_prime(7), is_prime(9), is_prime(13))",
  "hints": [
   "나누어 떨어지면 (n % i == 0) 바로 False 를 돌려줘요.",
   "def is_prime(n):\n    if n < 2:\n        return False\n    for i in range(2, ____):\n        if n ____ i == 0:\n            return False\n    return True\n\nprint(is_prime(7), is_prime(9), is_prime(13))"
  ],
  "check": {
   "type": "output",
   "expect": [
    "True False True"
   ]
  },
  "inputs": []
 },
 {
  "id": "3-26",
  "world": 3,
  "no": 26,
  "title": "소수 목록 만들기",
  "tag": "for + 함수",
  "concept": "판별 함수 + 반복문 = 소수 목록!\n조건에 맞는 값만 append 로 모아요.",
  "syntax": "primes = []\nfor n in range(2, 10):\n    primes.append(n)",
  "task": "1~30 중 소수만 모아 리스트로 출력하세요.",
  "goal": "[2, 3, 5, 7, 11, 13, 17, 19, 23, 29] 가 나오면 성공!",
  "starter": "primes = []\n# 2~30 중 소수를 모아 출력하세요\n",
  "answer": "def is_prime(n):\n    if n < 2:\n        return False\n    for i in range(2, n):\n        if n % i == 0:\n            return False\n    return True\n\nprimes = []\nfor n in range(1, 31):\n    if is_prime(n):\n        primes.append(n)\nprint(primes)",
  "hints": [
   "is_prime(n) 이 True 인 수만 primes.append(n) 로 모아요.",
   "def is_prime(n):\n    if n < 2:\n        return False\n    for i in range(2, n):\n        if n % i == 0:\n            return False\n    return True\n\nprimes = []\nfor n in range(1, ____):\n    if ____(n):\n        primes.append(n)\nprint(primes)"
  ],
  "check": {
   "type": "output",
   "expect": [
    "[2, 3, 5, 7, 11, 13, 17, 19, 23, 29]"
   ]
  },
  "inputs": []
 },
 {
  "id": "3-27",
  "world": 3,
  "no": 27,
  "title": "피보나치",
  "tag": "while + list",
  "concept": "피보나치는 앞의 두 수를 더한 수가 다음에 와요: 1, 1, 2, 3, 5...\n리스트의 마지막 두 값을 더해 append 하면 끝!",
  "syntax": "fib = [1, 1]\nfib.append(fib[-1] + fib[-2])",
  "task": "피보나치 수열 10개를 만들어 리스트로 출력하세요.",
  "goal": "[1, 1, 2, 3, 5, 8, 13, 21, 34, 55] 가 나오면 성공!",
  "starter": "fib = [1, 1]\n# while 로 10개가 될 때까지 이어 붙이세요\n",
  "answer": "fib = [1, 1]\nwhile len(fib) < 10:\n    fib.append(fib[-1] + fib[-2])\nprint(fib)",
  "hints": [
   "fib.append(fib[-1] + fib[-2]) 로 마지막 두 수를 더해 붙여요.",
   "fib = [1, 1]\nwhile ____(fib) < 10:\n    fib.____(fib[-1] + fib[-2])\nprint(fib)"
  ],
  "check": {
   "type": "output",
   "expect": [
    "[1, 1, 2, 3, 5, 8, 13, 21, 34, 55]"
   ]
  },
  "inputs": []
 },
 {
  "id": "3-28",
  "world": 3,
  "no": 28,
  "title": "최빈값 찾기",
  "tag": "dict + for",
  "concept": "가장 많이 나온 값이 최빈값이에요.\n딕셔너리로 개수를 센 뒤, 가장 큰 값을 가진 키를 찾아요.",
  "syntax": "counts = {}\nfor n in numbers:\n    counts[n] = counts.get(n, 0) + 1",
  "task": "numbers = [1, 3, 3, 7, 3, 1, 9] 에서 가장 자주 나온 값을 \"최빈값: 3\" 으로 출력하세요.",
  "goal": "최빈값: 3 이 나오면 성공!",
  "starter": "numbers = [1, 3, 3, 7, 3, 1, 9]\ncounts = {}\n# 개수를 세고 최빈값을 찾으세요\n",
  "answer": "numbers = [1, 3, 3, 7, 3, 1, 9]\ncounts = {}\nfor n in numbers:\n    counts[n] = counts.get(n, 0) + 1\nbest = numbers[0]\nfor n in counts:\n    if counts[n] > counts[best]:\n        best = n\nprint(\"최빈값:\", best)",
  "hints": [
   "counts[n] 이 counts[best] 보다 크면 best = n 으로 바꿔요.",
   "numbers = [1, 3, 3, 7, 3, 1, 9]\ncounts = {}\nfor n in numbers:\n    counts[n] = counts.get(n, 0) + 1\nbest = numbers[0]\nfor n in counts:\n    if counts[n] ____ counts[best]:\n        best = n\nprint(\"최빈값:\", best)"
  ],
  "check": {
   "type": "output",
   "expect": [
    "최빈값: 3"
   ]
  },
  "inputs": []
 },
 {
  "id": "3-29",
  "world": 3,
  "no": 29,
  "title": "카이사르 암호",
  "tag": "ord / chr",
  "concept": "카이사르 암호는 알파벳을 정한 수만큼 밀어서 만드는 암호예요.\nord(글자) 는 문자 번호, chr(번호) 는 다시 글자!",
  "syntax": "code = ord(\"a\")      # 97\nprint(chr(code + 3))  # d",
  "task": "\"hello world\" 를 3만큼 미는 caesar 함수를 만들고 출력하세요. (공백은 그대로)",
  "goal": "khoor zruog 가 나오면 성공!",
  "starter": "def caesar(text, shift):\n    result = \"\"\n    # a~z 글자만 밀어서 result 에 붙이세요\n\nprint(caesar(\"hello world\", 3))\n",
  "answer": "def caesar(text, shift):\n    result = \"\"\n    for ch in text:\n        if ch >= \"a\" and ch <= \"z\":\n            code = (ord(ch) - ord(\"a\") + shift) % 26\n            result = result + chr(ord(\"a\") + code)\n        else:\n            result = result + ch\n    return result\n\nprint(caesar(\"hello world\", 3))",
  "hints": [
   "(ord(ch) - ord(\"a\") + shift) % 26 으로 알파벳 안에서 돌려요.",
   "def caesar(text, shift):\n    result = \"\"\n    for ch in text:\n        if ch >= \"a\" and ch <= \"z\":\n            code = (ord(ch) - ord(\"a\") + shift) ____ 26\n            result = result + chr(ord(\"a\") + code)\n        else:\n            result = result + ch\n    return result\n\nprint(caesar(\"hello world\", 3))"
  ],
  "check": {
   "type": "output",
   "expect": [
    "khoor zruog"
   ]
  },
  "inputs": []
 },
 {
  "id": "3-30",
  "world": 3,
  "no": 30,
  "title": "보스: 숫자 맞히기 게임",
  "tag": "종합",
  "concept": "이진 탐색은 반씩 좁혀 가며 정답을 찾는 방법이에요.\nwhile 로 반복하고, 조건에 따라 low·high 를 바꿔요. 배운 것 총출동!",
  "syntax": "low, high = 1, 100\nguess = (low + high) // 2\nwhile guess != answer:\n    ...",
  "task": "1~100 에서 정답 37을 반씩 좁혀 찾는 게임을 만드세요. (크면 \"○○ 보다 작아요\", 작으면 \"○○ 보다 커요\", 맞히면 \"정답! 37 / 시도 3 번\")",
  "goal": "세 줄이 나오면 월드 3 클리어!",
  "starter": "answer = 37\nlow, high = 1, 100\ntries = 0\nguess = 50\n# while 로 반씩 좁혀 가며 찾아보세요\n",
  "answer": "answer = 37\nlow, high = 1, 100\ntries = 0\nguess = 50\nwhile guess != answer:\n    tries += 1\n    if guess > answer:\n        print(guess, \"보다 작아요\")\n        high = guess - 1\n    else:\n        print(guess, \"보다 커요\")\n        low = guess + 1\n    guess = (low + high) // 2\ntries += 1\nprint(\"정답!\", answer, \"/ 시도\", tries, \"번\")",
  "hints": [
   "high = guess - 1 또는 low = guess + 1 로 범위를 반으로 줄이고, 다시 가운데 값을 구해요.",
   "answer = 37\nlow, high = 1, 100\ntries = 0\nguess = 50\nwhile guess ____ answer:\n    tries += 1\n    if guess > answer:\n        print(guess, \"보다 작아요\")\n        high = guess ____ 1\n    else:\n        print(guess, \"보다 커요\")\n        low = guess + 1\n    guess = (low + high) ____ 2\ntries += 1\nprint(\"정답!\", answer, \"/ 시도\", tries, \"번\")"
  ],
  "check": {
   "type": "output",
   "expect": [
    "50 보다 작아요",
    "25 보다 커요",
    "정답! 37 / 시도 3 번"
   ]
  },
  "inputs": []
 }
];
