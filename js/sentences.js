/* ============================================================
   FUN PYTHON — ✍️ 문장 만들기 5종 데이터
   교과서 '내 성적은 몇 점?'처럼  input → 계산 → 문장 출력 을 한 번에 해 보는 문제예요.
   90 스테이지 · 도전 미션과 똑같은 실행·채점·3단계 힌트를 그대로 씁니다.
   check.type = "output", check.stripToColon = true  →  안내 문구(프롬프트)는 조금 달라도 되고
   숫자와 문장만 목표와 같으면 통과합니다.
   ============================================================ */
window.SENTENCES = [
 {
  "id": "S-1",
  "no": 1,
  "icon": "🎯",
  "title": "내 성적은 몇 점?",
  "tag": "map(float, · %.2f",
  "level": 3,
  "group": "sentence",
  "concept": "input('...') 은 물어보는 글자를 보여 주고, 손으로 친 값을 글자로 받아요.\n.split() 은 받은 글자를 띄어쓰기로 나눠요.  '95 0.25' → ['95', '0.25']\nmap(float, ...) 은 나뉜 값들을 하나씩 실수(float)로 바꿔 줘요. map(int, ...) 은 정수로!\n왼쪽에 fir_tst, fir_rat = 처럼 변수 두 개를 쓰면 앞에서부터 차례대로 담겨요(언패킹).",
  "syntax": "fir_tst, fir_rat = map(float, input('점수와 비율:').split())\nprint('점수는 %.2f' % (fir_tst * fir_rat))",
  "task": "1차·2차 지필평가와 수행평가의 점수와 반영비율을 입력받아 학기말 종합 점수를 계산하세요.\n(점수 × 반영비율)을 세 개 모두 더하면 종합 점수예요. 소수 둘째 자리까지 %.2f 로 보여 주세요.\n입력 예) 95 0.25 → 80 0.25 → 96 0.5",
  "goal": "종합 점수 91.75 — 안내 문구(프롬프트)는 조금 달라도 괜찮아요!",
  "starter": "print('======= 내 성적은 몇 점일까? =======')\n\n# map(float, input('...').split()) 로 점수와 비율을 한 번에 받아요.\n# 예) fir_tst, fir_rat = map(float, input('...').split())\nfir_tst, fir_rat = 0, 0\nsec_tst, sec_rat = 0, 0\nsu_tst, su_rat = 0, 0\n\njumsu = 0   # 점수*반영비율 세 개를 더하기\n\nprint('학기말 종합 점수는 %.2f' % jumsu, '입니다')\n",
  "answer": "print('======= 내 성적은 몇 점일까? =======')\nfir_tst, fir_rat = map(float, input('1차 지필평가 점수와 반영비율 입력(공백 구분):').split())\nsec_tst, sec_rat = map(float, input('2차 지필평가 점수와 반영비율 입력(공백 구분):').split())\nsu_tst, su_rat = map(float, input('수행평가 점수와 반영비율 입력(공백 구분):').split())\n\njumsu = fir_tst*fir_rat + sec_tst*sec_rat + su_tst*su_rat\n\nprint('학기말 종합 점수는 %.2f'%jumsu,'입니다')",
  "hints": [
   "map(float, input('...').split()) 한 줄이면 '점수 비율' 두 값을 실수 두 개로 한 번에 받아요. 왼쪽에 fir_tst, fir_rat 처럼 변수 두 개를 쓰면 앞에서부터 차례대로 담겨요. %.2f 는 '소수 둘째 자리까지' 라는 뜻이에요.",
   "fir_tst, fir_rat = map(float, input('1차 지필평가 점수와 반영비율 입력(공백 구분):').____())\nsec_tst, sec_rat = map(float, input('2차 지필평가 점수와 반영비율 입력(공백 구분):').____())\nsu_tst, su_rat = map(float, input('수행평가 점수와 반영비율 입력(공백 구분):').____())\n\njumsu = fir_tst*____ + sec_tst*____ + su_tst*____\n\nprint('학기말 종합 점수는 ____'%jumsu,'입니다')"
  ],
  "check": {
   "type": "output",
   "stripToColon": true,
   "expect": [
    "======= 내 성적은 몇 점일까? =======",
    "1차 지필평가 점수와 반영비율 입력(공백 구분):95 0.25",
    "2차 지필평가 점수와 반영비율 입력(공백 구분):80 0.25",
    "수행평가 점수와 반영비율 입력(공백 구분):96 0.5",
    "학기말 종합 점수는 91.75 입니다"
   ]
  },
  "mission": true,
  "world": 0,
  "inputs": [
   "95 0.25",
   "80 0.25",
   "96 0.5"
  ]
 },
 {
  "id": "S-2",
  "no": 2,
  "icon": "🏪",
  "title": "편의점 거스름돈 안내문",
  "tag": "map(int, · %d",
  "level": 2,
  "group": "sentence",
  "concept": "map(int, input('...').split()) 은 '숫자 숫자' 두 개를 한 번에 정수로 받아요. (int = 정수)\n'%d원' % 값 처럼 % 서식으로 숫자와 글자를 한 문장으로 만들 수 있어요. %d 자리에 값이 쏙 들어가요.\n값이 두 개면 '%d원 %d개' % (가격, 개수) 처럼 괄호 안에 순서대로 넣어요.",
  "syntax": "price, pay = map(int, input('가격과 낸 돈:').split())\nprint('거스름돈은 %d원입니다.' % (pay - price))",
  "task": "물건 가격과 낸 돈을 입력받아 두 줄로 안내하세요.\n① %d원짜리 물건을 사고 %d원을 냈어요.  ② 거스름돈은 %d원입니다.\n거스름돈 = 낸 돈 - 물건 가격 이에요. 입력 예) 3200 5000",
  "goal": "거스름돈 1800원 — 안내 문구는 조금 달라도 괜찮아요!",
  "starter": "price, pay = map(int, input('물건 가격과 낸 돈(공백 구분):').split())\n\nchange = 0   # 낸 돈 - 물건 가격\n\nprint('%d원짜리 물건을 사고 %d원을 냈어요.' % (price, pay))\nprint('거스름돈은 ____원입니다.' % change)\n",
  "answer": "price, pay = map(int, input('물건 가격과 낸 돈(공백 구분):').split())\nchange = pay - price\nprint('%d원짜리 물건을 사고 %d원을 냈어요.' % (price, pay))\nprint('거스름돈은 %d원입니다.' % change)",
  "hints": [
   "거스름돈은 pay - price 예요. print('%d원짜리 물건을 사고 %d원을 냈어요.' % (price, pay)) 처럼 %d 자리에 값을 차례대로 넣어요.",
   "price, pay = map(____, input('물건 가격과 낸 돈(공백 구분):').split())\nchange = ____ - ____\nprint('%d원짜리 물건을 사고 %d원을 냈어요.' % (price, pay))\nprint('거스름돈은 %d원입니다.' % ____)"
  ],
  "check": {
   "type": "output",
   "stripToColon": true,
   "expect": [
    "물건 가격과 낸 돈(공백 구분):3200 5000",
    "3200원짜리 물건을 사고 5000원을 냈어요.",
    "거스름돈은 1800원입니다."
   ]
  },
  "mission": true,
  "world": 0,
  "inputs": [
   "3200 5000"
  ]
 },
 {
  "id": "S-3",
  "no": 3,
  "icon": "🏃",
  "title": "운동 시간·칼로리 안내문",
  "tag": "int() · %.1f",
  "level": 2,
  "group": "sentence",
  "concept": "input() 으로 받은 값은 글자예요. 계산하려면 int()(정수) 나 float()(실수) 로 바꿔요.\n'%.1f' 는 소수 첫째 자리까지 보여 주라는 뜻이에요. (%.2f = 둘째 자리, %.0f = 소수점 없이)\n%.1f 자리에 숫자가 들어가요. 값이 두 개면 % (분, 칼로리) 처럼 괄호로 묶어요.",
  "syntax": "minute = int(input('운동한 시간(분):'))\nkcal = minute * 7.5\nprint('%d분이면 %.1f kcal' % (minute, kcal))",
  "task": "걷기 운동한 시간(분)을 입력받아 태운 칼로리를 안내하세요.\n걷기는 1분에 7.5kcal, 한 달(30일)은 30배예요. 소수 첫째 자리까지 %.1f 로 보여 주세요.\n입력 예) 40",
  "goal": "300.0 kcal · 한 달이면 9000.0 kcal — 안내 문구는 조금 달라도 괜찮아요!",
  "starter": "minute = int(input('오늘 운동한 시간(분):'))\n\nkcal = 0   # 1분에 7.5kcal\n\nprint('%d분 동안 걷기를 하면 %.1f kcal 를 태워요.' % (minute, kcal))\nprint('한 달(30일)이면 %.1f kcal!' % (kcal * 30))\n",
  "answer": "minute = int(input('오늘 운동한 시간(분):'))\nkcal = minute * 7.5\nprint('%d분 동안 걷기를 하면 %.1f kcal 를 태워요.' % (minute, kcal))\nprint('한 달(30일)이면 %.1f kcal!' % (kcal * 30))",
  "hints": [
   "kcal = minute * 7.5 로 계산해요. %.1f 는 '소수 첫째 자리까지' 라는 뜻이고, % (minute, kcal) 처럼 값을 순서대로 넣어요.",
   "minute = int(input('오늘 운동한 시간(분):'))\nkcal = minute * ____\nprint('%d분 동안 걷기를 하면 ____ kcal 를 태워요.' % (minute, kcal))\nprint('한 달(30일)이면 %.1f kcal!' % (kcal * ____))"
  ],
  "check": {
   "type": "output",
   "stripToColon": true,
   "expect": [
    "오늘 운동한 시간(분):40",
    "40분 동안 걷기를 하면 300.0 kcal 를 태워요.",
    "한 달(30일)이면 9000.0 kcal!"
   ]
  },
  "mission": true,
  "world": 0,
  "inputs": [
   "40"
  ]
 },
 {
  "id": "S-4",
  "no": 4,
  "icon": "🛍️",
  "title": "할인 가격 계산 안내문",
  "tag": "%% · %.0f",
  "level": 3,
  "group": "sentence",
  "concept": "이름은 input() 그대로, 정가는 int(), 할인율은 float() 로 받아요. 한 프로그램에서 섞어 써도 돼요.\n'20%%' 처럼 % 를 두 번 쓰면 화면에는 % 하나가 나와요. (% 하나만 쓰면 서식 기호로 읽어요)\n'%.0f' 는 소수점 없이 반올림해서 보여 줘요. 20000.0 → 20000",
  "syntax": "name = input('상품 이름:')\nrate = float(input('할인율(%):'))\nprint('%s 상품을 %d%% 할인' % (name, rate))",
  "task": "상품 이름·정가·할인율을 입력받아 할인가를 안내하세요.\n할인가 = 정가 × (1 - 할인율/100) 이고, 소수점 없이 %.0f 로 보여 주세요.\n입력 예) 텀블러 → 25000 → 20",
  "goal": "정가 25000원 → 할인가 20000원 — 안내 문구는 조금 달라도 괜찮아요!",
  "starter": "name = input('상품 이름:')\nprice = int(input('정가(원):'))\nrate = float(input('할인율(%):'))\n\nsale = 0   # 정가 * (1 - 할인율/100)\n\nprint('%s 상품을 %d%% 할인했어요.' % (name, rate))\nprint('정가 %d원 → 할인가 ____원' % (price, sale))\n",
  "answer": "name = input('상품 이름:')\nprice = int(input('정가(원):'))\nrate = float(input('할인율(%):'))\nsale = price * (1 - rate / 100)\nprint('%s 상품을 %d%% 할인했어요.' % (name, rate))\nprint('정가 %d원 → 할인가 %.0f원' % (price, sale))",
  "hints": [
   "sale = price * (1 - rate / 100) 으로 계산해요. 할인율은 20 이렇게 들어오니까 100으로 나눠 0.2 로 만들어요. 화면에 % 를 쓰려면 %% 처럼 두 번!",
   "name = input('상품 이름:')\nprice = int(input('정가(원):'))\nrate = float(input('할인율(%):'))\nsale = price * (1 - ____ / 100)\nprint('%s 상품을 %d%% 할인했어요.' % (name, rate))\nprint('정가 %d원 → 할인가 ____원' % (price, sale))"
  ],
  "check": {
   "type": "output",
   "stripToColon": true,
   "expect": [
    "상품 이름:텀블러",
    "정가(원):25000",
    "할인율(%):20",
    "텀블러 상품을 20% 할인했어요.",
    "정가 25000원 → 할인가 20000원"
   ]
  },
  "mission": true,
  "world": 0,
  "inputs": [
   "텀블러",
   "25000",
   "20"
  ]
 },
 {
  "id": "S-5",
  "no": 5,
  "icon": "📐",
  "title": "직사각형 넓이·둘레 안내문",
  "tag": "map(int, · 두 값",
  "level": 2,
  "group": "sentence",
  "concept": "map(int, input('...').split()) 로 가로·세로 두 값을 한 번에 정수로 받아요.\n넓이 = 가로 × 세로, 둘레 = (가로 + 세로) × 2 예요.\n값이 여러 개인 문장은 '%dcm %dcm' % (가로, 세로) 처럼 괄호로 묶어 순서대로 넣어요.",
  "syntax": "w, h = map(int, input('가로 세로:').split())\nprint('넓이 %d㎠' % (w * h))",
  "task": "가로·세로 길이(cm)를 입력받아 직사각형의 넓이와 둘레를 안내하세요.\n입력 예) 12 8 → 넓이 96㎠, 둘레 40cm",
  "goal": "넓이 96㎠, 둘레 40cm — 안내 문구는 조금 달라도 괜찮아요!",
  "starter": "w, h = map(int, input('가로와 세로 길이(cm, 공백 구분):').split())\n\narea = 0   # 가로 * 세로\nperi = 0   # (가로 + 세로) * 2\n\nprint('가로 %dcm, 세로 %dcm 직사각형' % (w, h))\nprint('넓이는 ____㎠, 둘레는 ____cm 입니다.' % (area, peri))\n",
  "answer": "w, h = map(int, input('가로와 세로 길이(cm, 공백 구분):').split())\narea = w * h\nperi = (w + h) * 2\nprint('가로 %dcm, 세로 %dcm 직사각형' % (w, h))\nprint('넓이는 %d㎠, 둘레는 %dcm 입니다.' % (area, peri))",
  "hints": [
   "area = w * h, peri = (w + h) * 2 로 계산해요. print('넓이는 %d㎠, 둘레는 %dcm 입니다.' % (area, peri)) 처럼 %d 자리에 값을 차례대로 넣어요.",
   "w, h = map(____, input('가로와 세로 길이(cm, 공백 구분):').split())\narea = w * ____\nperi = (w + h) * ____\nprint('가로 %dcm, 세로 %dcm 직사각형' % (w, h))\nprint('넓이는 %d㎠, 둘레는 %dcm 입니다.' % (area, peri))"
  ],
  "check": {
   "type": "output",
   "stripToColon": true,
   "expect": [
    "가로와 세로 길이(cm, 공백 구분):12 8",
    "가로 12cm, 세로 8cm 직사각형",
    "넓이는 96㎠, 둘레는 40cm 입니다."
   ]
  },
  "mission": true,
  "world": 0,
  "inputs": [
   "12 8"
  ]
 }
];
