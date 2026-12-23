window.LESSONS = [
  {
    "section": "Основы",
    "title": "Первая программа на JavaScript",
    "url": "https://code.mu/ru/javascript/book/prime/basis/first-program/",
    "tasks": [
      {
        "n": 1,
        "code": "alert('Привет! Это моя первая программа.');",
        "mode": "solution"
      }
    ],
    "id": 3
  },
  {
    "section": "Основы",
    "title": "Файлы со скриптами",
    "url": "https://code.mu/ru/javascript/book/prime/basis/files-script/",
    "tasks": [
      {
        "n": 1,
        "code": "alert('Внешний файл подключён');",
        "mode": "solution",
        "html": "<p>Подключение внешнего файла: см. папку examples/05.</p>"
      }
    ],
    "id": 6
  },
  {
    "section": "Основы",
    "title": "Несколько файлов",
    "url": "https://code.mu/ru/javascript/book/prime/basis/files-script-multiple/",
    "tasks": [
      {
        "n": 1,
        "code": "alert('Первый файл');\nalert('Второй файл');\nalert('Третий файл');",
        "mode": "solution",
        "html": "<p>Подключение трёх файлов: см. папку examples/06.</p>"
      }
    ],
    "id": 7
  },
  {
    "section": "Основы",
    "title": "Кеширование файлов",
    "url": "https://code.mu/ru/javascript/book/prime/basis/files-caching/",
    "tasks": [
      {
        "n": 1,
        "code": "alert('Скрипт версии 2 загружен');",
        "mode": "solution",
        "html": "<p>Использование версии в URL: см. папку examples/08.</p>"
      }
    ],
    "id": 9
  },
  {
    "section": "Основы",
    "title": "Строгий режим",
    "url": "https://code.mu/ru/javascript/book/prime/basis/strict-mode/",
    "tasks": [
      {
        "n": 1,
        "code": "'use strict';\nlet num = 10;\nconsole.log(num);",
        "mode": "solution"
      }
    ],
    "id": 10
  },
  {
    "section": "Основы",
    "title": "Комментарии",
    "url": "https://code.mu/ru/javascript/book/prime/basis/comments/",
    "tasks": [
      {
        "n": 1,
        "code": "// Однострочный комментарий\n/* Многострочный комментарий */\nconsole.log('Готово');",
        "mode": "solution"
      }
    ],
    "id": 11
  },
  {
    "section": "Основы",
    "title": "Использование переменных",
    "url": "https://code.mu/ru/javascript/book/prime/basis/variables-using/",
    "tasks": [
      {
        "n": 1,
        "code": "let num = 123;\nalert(num);",
        "mode": "solution"
      }
    ],
    "id": 13
  },
  {
    "section": "Основы",
    "title": "Объявление нескольких переменных",
    "url": "https://code.mu/ru/javascript/book/prime/basis/variables-multiple/",
    "tasks": [
      {
        "n": 1,
        "code": "let a = 1;\nlet b = 2;\nlet c = 3,\n  d = 4;\nlet e, f;\ne = 5;\nf = 6;\nconsole.log(a, b, c, d, e, f);",
        "mode": "solution"
      }
    ],
    "id": 14
  },
  {
    "section": "Основы",
    "title": "Изменения значений переменных",
    "url": "https://code.mu/ru/javascript/book/prime/basis/variables-changes/",
    "tasks": [
      {
        "n": 1,
        "code": "let a = 10;\nalert(a);\na = 20;\nalert(a);",
        "mode": "solution"
      }
    ],
    "id": 15
  },
  {
    "section": "Основы",
    "title": "Математические операции с числами",
    "url": "https://code.mu/ru/javascript/book/prime/basis/math-operations-numbers/",
    "tasks": [
      {
        "n": 1,
        "code": "let a = 1 + 2 + 3;\nalert(a);",
        "mode": "solution"
      }
    ],
    "id": 17
  },
  {
    "section": "Основы",
    "title": "Математические операции с переменными",
    "url": "https://code.mu/ru/javascript/book/prime/basis/math-operations-variables/",
    "tasks": [
      {
        "n": 1,
        "code": "let a = 10,\n  b = 2;\nalert(a + b);\nalert(a - b);\nalert(a * b);\nalert(a / b);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let c = 10,\n  d = 5,\n  result = c + d;\nalert(result);",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "let a = 1,\n  b = 2,\n  c = 3;\nalert(a + b + c);",
        "mode": "solution"
      },
      {
        "n": 4,
        "code": "let a = 10,\n  b = 5,\n  c = a - b,\n  d = 7,\n  result = c + d;\nalert(result);",
        "mode": "solution"
      }
    ],
    "id": 18
  },
  {
    "section": "Основы",
    "title": "Дроби",
    "url": "https://code.mu/ru/javascript/book/prime/basis/fractions/",
    "tasks": [
      {
        "n": 1,
        "code": "let a = 1.5,\n  b = 0.75;\nalert(a + b);",
        "mode": "solution"
      }
    ],
    "id": 22
  },
  {
    "section": "Основы",
    "title": "Отрицательные числа",
    "url": "https://code.mu/ru/javascript/book/prime/basis/negative-numbers/",
    "tasks": [
      {
        "n": 1,
        "code": "let a = -100;\nalert(a);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let a = 12;\nalert(-a);",
        "mode": "solution"
      }
    ],
    "id": 23
  },
  {
    "section": "Основы",
    "title": "Остаток от деления",
    "url": "https://code.mu/ru/javascript/book/prime/basis/division-remainder/",
    "tasks": [
      {
        "n": 1,
        "code": "let a = 13,\n  b = 5;\nalert(a % b);",
        "mode": "solution"
      }
    ],
    "id": 25
  },
  {
    "section": "Основы",
    "title": "Возведение в степень",
    "url": "https://code.mu/ru/javascript/book/prime/basis/numbers-powering/",
    "tasks": [
      {
        "n": 1,
        "code": "alert(2 ** 10);",
        "mode": "solution"
      }
    ],
    "id": 26
  },
  {
    "section": "Основы",
    "title": "Строки",
    "url": "https://code.mu/ru/javascript/book/prime/basis/strings/",
    "tasks": [
      {
        "n": 1,
        "code": "let name = 'Иван',\n  surname = 'Иванов';\nalert(name + ' ' + surname);",
        "mode": "solution"
      }
    ],
    "id": 28
  },
  {
    "section": "Основы",
    "title": "Сложение строк",
    "url": "https://code.mu/ru/javascript/book/prime/basis/strings-concatenation/",
    "tasks": [
      {
        "n": 1,
        "code": "let str = '!!!';\nalert(str);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let a = 'java',\n  b = 'script';\nalert(a + b);",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "let a = 'hello',\n  b = 'world';\nalert(a + ' ' + b);",
        "mode": "solution"
      }
    ],
    "id": 29
  },
  {
    "section": "Основы",
    "title": "Длина строки",
    "url": "https://code.mu/ru/javascript/book/prime/basis/strings-length/",
    "tasks": [
      {
        "n": 1,
        "code": "let str = 'JavaScript';\nalert(str.length);",
        "mode": "solution"
      }
    ],
    "id": 30
  },
  {
    "section": "Основы",
    "title": "Шаблонные строки",
    "url": "https://code.mu/ru/javascript/book/prime/basis/template-strings/",
    "tasks": [
      {
        "n": 1,
        "code": "let str1 = 'xxx',\n  str2 = 'yyy';\nlet txt = `aaa ${str1} bbb ${str2} ccc`;\nconsole.log(txt);",
        "mode": "solution"
      }
    ],
    "id": 31
  },
  {
    "section": "Основы",
    "title": "Многострочность",
    "url": "https://code.mu/ru/javascript/book/prime/basis/template-strings-multiline/",
    "tasks": [
      {
        "n": 1,
        "code": "let str = `a\nb\nc`;\nconsole.log(str);",
        "mode": "solution"
      }
    ],
    "id": 32
  },
  {
    "section": "Основы",
    "title": "Значение undefined",
    "url": "https://code.mu/ru/javascript/book/prime/basis/undefined/",
    "tasks": [
      {
        "n": 1,
        "code": "let a;\nalert(a);",
        "mode": "solution"
      }
    ],
    "id": 34
  },
  {
    "section": "Основы",
    "title": "Значение null",
    "url": "https://code.mu/ru/javascript/book/prime/basis/null/",
    "tasks": [
      {
        "n": 1,
        "code": "let a = null;\nalert(a);",
        "mode": "solution"
      }
    ],
    "id": 35
  },
  {
    "section": "Основы",
    "title": "Значения true и false",
    "url": "https://code.mu/ru/javascript/book/prime/basis/boolean/",
    "tasks": [
      {
        "n": 1,
        "code": "let a = true;\nalert(a);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let a = false;\nalert(a);",
        "mode": "solution"
      }
    ],
    "id": 36
  },
  {
    "section": "Основы",
    "title": "Значение NaN",
    "url": "https://code.mu/ru/javascript/book/prime/basis/NaN/",
    "tasks": [
      {
        "n": 1,
        "code": "let a = 'hello',\n  b = 'world';\nalert(a * b);",
        "mode": "solution"
      }
    ],
    "id": 37
  },
  {
    "section": "Основы",
    "title": "Infinity и -Infinity",
    "url": "https://code.mu/ru/javascript/book/prime/basis/infinity/",
    "tasks": [
      {
        "n": 1,
        "code": "alert(10 / 0);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "alert(-10 / 0);",
        "mode": "solution"
      }
    ],
    "id": 38
  },
  {
    "section": "Основы",
    "title": "Консоль",
    "url": "https://code.mu/ru/javascript/book/prime/basis/console/",
    "tasks": [
      {
        "n": 1,
        "code": "let a = 10;\nconsole.log(a);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let a = 1,\n  b = 2,\n  c = 3;\nconsole.log(a, b, c);",
        "mode": "solution"
      }
    ],
    "id": 39
  },
  {
    "section": "Основы",
    "title": "Тип данных в консоли",
    "url": "https://code.mu/ru/javascript/book/prime/basis/console-data/",
    "tasks": [
      {
        "n": 1,
        "code": "console.log(42, 'текст', true, undefined, null, NaN, Infinity, {}, [], 123n, Symbol('a'));",
        "mode": "solution"
      }
    ],
    "id": 40
  },
  {
    "section": "Основы",
    "title": "Ошибки в консоли",
    "url": "https://code.mu/ru/javascript/book/prime/basis/console-error/",
    "tasks": [
      {
        "n": 1,
        "code": "console.log(undeclaredVariable);",
        "mode": "solution"
      }
    ],
    "id": 41
  },
  {
    "section": "Основы",
    "title": "Константы",
    "url": "https://code.mu/ru/javascript/book/prime/basis/constants/",
    "tasks": [
      {
        "n": 1,
        "code": "const PI = 3.141592653589793;\nlet r = 5;\nalert(2 * PI * r);",
        "mode": "solution"
      }
    ],
    "id": 42
  },
  {
    "section": "Основы",
    "title": "Преобразование к числу",
    "url": "https://code.mu/ru/javascript/book/prime/basis/conversion-to-number/",
    "tasks": [
      {
        "n": 1,
        "code": "let a = '10',\n  b = '20';\nalert(Number(a) + Number(b));",
        "mode": "solution"
      }
    ],
    "id": 44
  },
  {
    "section": "Основы",
    "title": "Короткое преобразование к числу",
    "url": "https://code.mu/ru/javascript/book/prime/basis/short-number-conversion/",
    "tasks": [
      {
        "n": 1,
        "code": "let a = +'2',\n  b = +'3';\nalert(a + b);",
        "mode": "solution"
      }
    ],
    "id": 45
  },
  {
    "section": "Основы",
    "title": "Выделение чисел",
    "url": "https://code.mu/ru/javascript/book/prime/basis/numbers-extraction/",
    "tasks": [
      {
        "n": 1,
        "code": "let a = '5px',\n  b = '6px';\nalert(parseInt(a) + parseInt(b));",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let a = '5.5px',\n  b = '6.25px';\nalert(parseFloat(a) + parseFloat(b));",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "let a = '5.5px',\n  b = '6.25px';\nalert(parseFloat(a) + parseFloat(b) + 'px');",
        "mode": "solution"
      }
    ],
    "id": 47
  },
  {
    "section": "Основы",
    "title": "Преобразование к строке",
    "url": "https://code.mu/ru/javascript/book/prime/basis/conversion-to-string/",
    "tasks": [
      {
        "n": 1,
        "code": "let a = 12,\n  b = 34;\nalert(String(a) + String(b));",
        "mode": "solution"
      }
    ],
    "id": 48
  },
  {
    "section": "Основы",
    "title": "Применение преобразования к строке",
    "url": "https://code.mu/ru/javascript/book/prime/basis/string-conversion-applying/",
    "tasks": [
      {
        "n": 1,
        "code": "let a = 12345;\nalert(String(a).length);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let a = 123,\n  b = 4567;\nalert(String(a).length + String(b).length);",
        "mode": "solution"
      }
    ],
    "id": 49
  },
  {
    "section": "Основы",
    "title": "Символы строки",
    "url": "https://code.mu/ru/javascript/book/prime/basis/string-characters/",
    "tasks": [
      {
        "n": 1,
        "code": "let str = 'abcde';\nalert(str[0]);\nalert(str[2]);\nalert(str[4]);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let str = 'abcde',\n  rev = str[4] + str[3] + str[2] + str[1] + str[0];\nalert(rev);",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "let str = 'abcde',\n  num = 2;\nalert(str[num]);",
        "mode": "solution"
      }
    ],
    "id": 52
  },
  {
    "section": "Основы",
    "title": "Последний символ строки",
    "url": "https://code.mu/ru/javascript/book/prime/basis/last-string-character/",
    "tasks": [
      {
        "n": 1,
        "code": "let str = 'abcde';\nalert(str[str.length - 1]);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let str = 'abcde';\nalert(str[str.length - 2]);",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "let str = 'abcde';\nalert(str[str.length - 3]);",
        "mode": "solution"
      }
    ],
    "id": 54
  },
  {
    "section": "Основы",
    "title": "Строки с цифрами",
    "url": "https://code.mu/ru/javascript/book/prime/basis/digits-strings/",
    "tasks": [
      {
        "n": 1,
        "code": "let str = '12345';\nalert(+str[0] + +str[1] + +str[2] + +str[3] + +str[4]);",
        "mode": "solution"
      }
    ],
    "id": 55
  },
  {
    "section": "Основы",
    "title": "Обращение к цифрам числа",
    "url": "https://code.mu/ru/javascript/book/prime/basis/strings-accessing/",
    "tasks": [
      {
        "n": 1,
        "code": "let s = String(12345);\nalert(+s[0] + +s[1] + +s[2] + +s[3] + +s[4]);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let s = String(12345);\nalert(s[0] * s[1] * s[2] * s[3] * s[4]);",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "let s = String(12345);\nalert(Number(s[4] + s[3] + s[2] + s[1] + s[0]));",
        "mode": "solution"
      }
    ],
    "id": 56
  },
  {
    "section": "Основы",
    "title": "Сокращенные операции в JavaScript",
    "url": "https://code.mu/ru/javascript/book/prime/basis/operations-variable-shorthand/",
    "tasks": [
      {
        "n": 1,
        "code": "let num = 47;\nnum += 7;\nnum -= 18;\nnum *= 10;\nnum /= 15;\nalert(num);",
        "mode": "solution"
      }
    ],
    "id": 58
  },
  {
    "section": "Основы",
    "title": "Инкрементация",
    "url": "https://code.mu/ru/javascript/book/prime/basis/incrementation/",
    "tasks": [
      {
        "n": 1,
        "code": "let num = 10;\nnum++;\nnum++;\nnum--;\nalert(num);",
        "mode": "solution"
      }
    ],
    "id": 59
  },
  {
    "section": "Основы",
    "title": "Функция prompt",
    "url": "https://code.mu/ru/javascript/book/prime/basis/prompt/",
    "tasks": [
      {
        "n": 1,
        "code": "let age = prompt('Ваш возраст?', '18');\nalert(age);",
        "mode": "solution"
      }
    ],
    "id": 62
  },
  {
    "section": "Основы",
    "title": "Проблема с типами в prompt",
    "url": "https://code.mu/ru/javascript/book/prime/basis/prompt-types-problem/",
    "tasks": [
      {
        "n": 1,
        "code": "let a = Number(prompt('Первое число', '2')),\n  b = Number(prompt('Второе число', '3'));\nalert(a + b);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let a = Number(prompt('Сторона квадрата', '5'));\nalert(a * a);",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "let a = Number(prompt('Первая сторона', '4')),\n  b = Number(prompt('Вторая сторона', '6'));\nalert(2 * (a + b));",
        "mode": "solution"
      }
    ],
    "id": 63
  },
  {
    "section": "Основы",
    "title": "Вывод в документ",
    "url": "https://code.mu/ru/javascript/book/prime/basis/document-write/",
    "tasks": [
      {
        "n": 1,
        "code": "document.write('Привет!');",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "document.write('<i>Привет!</i>');",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "let str = 'text';\ndocument.write('<i>' + str + '</i>');",
        "mode": "solution"
      },
      {
        "n": 4,
        "code": "document.write('1<br>2<br>3<br>4<br>5');",
        "mode": "solution"
      }
    ],
    "id": 64
  },
  {
    "section": "Основы",
    "title": "Практика на поиск ошибок",
    "url": "https://code.mu/ru/javascript/book/prime/basis/mistakes/",
    "tasks": [
      {
        "n": 1,
        "code": "let num1 = 1,\n  num2 = 2;\nconsole.log('сумма: ' + (num1 + num2));",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let a = 1,\n  b = 2,\n  c = 3;\nconsole.log(a + b + c);",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "let num = '123';\nconsole.log(+num[0] + +num[1] + +num[2]);",
        "mode": "solution"
      },
      {
        "n": 4,
        "code": "let num = 123;\nconsole.log(String(num)[0]);",
        "mode": "solution"
      },
      {
        "n": 5,
        "code": "let a = 0;\nconsole.log(++a);",
        "mode": "solution"
      },
      {
        "n": 6,
        "code": "let num = 123;\nconsole.log(String(num).length);",
        "mode": "solution"
      },
      {
        "n": 7,
        "code": "let a = 24 * 60 * 60;\nconsole.log(a);",
        "mode": "solution"
      },
      {
        "n": 8,
        "code": "let num = 123,\n  str = String(num);\nconsole.log(str.length);",
        "mode": "solution"
      },
      {
        "n": 9,
        "code": "let num = 123,\n  str = String(num);\nconsole.log(str[str.length - 1]);",
        "mode": "solution"
      },
      {
        "n": 10,
        "code": "let num = 123,\n  str = String(num);\nconsole.log(str.length);",
        "mode": "solution"
      },
      {
        "n": 11,
        "code": "let num = 123,\n  str = String(num);\nconsole.log(str[str.length - 1]);",
        "mode": "solution"
      },
      {
        "n": 12,
        "code": "let a = '123',\n  b = '456';\nconsole.log(Number(a) + Number(b));",
        "mode": "solution"
      }
    ],
    "id": 65
  },
  {
    "section": "Основы",
    "title": "Практика на операции",
    "url": "https://code.mu/ru/javascript/book/prime/basis/practicum/operations/",
    "tasks": [
      {
        "n": 1,
        "code": "alert(24 * 60 * 60);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "alert(30 * 24 * 60 * 60);",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "alert(365 * 24 * 60 * 60);",
        "mode": "solution"
      },
      {
        "n": 4,
        "code": "alert(24 * 60);",
        "mode": "solution"
      },
      {
        "n": 5,
        "code": "alert(365 * 24 * 60);",
        "mode": "solution"
      },
      {
        "n": 6,
        "code": "alert(1024 ** 2);",
        "mode": "solution"
      },
      {
        "n": 7,
        "code": "alert(1024 ** 3);",
        "mode": "solution"
      },
      {
        "n": 8,
        "code": "alert(10 * 1024 ** 3);",
        "mode": "solution"
      },
      {
        "n": 9,
        "code": "alert(1024 ** 4);",
        "mode": "solution"
      },
      {
        "n": 10,
        "code": "alert(1024 ** 3);",
        "mode": "solution"
      }
    ],
    "id": 66
  },
  {
    "section": "Основы",
    "title": "Практика на формулы",
    "url": "https://code.mu/ru/javascript/book/prime/basis/practicum/formulas/",
    "tasks": [
      {
        "n": 1,
        "code": "let r = 5,\n  s = Math.PI * r * r;\nalert(s);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let a = 5,\n  s = a * a;\nalert(s);",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "let a = 4,\n  b = 6,\n  s = a * b;\nalert(s);",
        "mode": "solution"
      },
      {
        "n": 4,
        "code": "let a = 4,\n  b = 6,\n  p = 2 * (a + b);\nalert(p);",
        "mode": "solution"
      },
      {
        "n": 5,
        "code": "let tc = 25;\nalert((tc * 9) / 5 + 32);",
        "mode": "solution"
      },
      {
        "n": 6,
        "code": "let tf = 77;\nalert(((tf - 32) * 5) / 9);",
        "mode": "solution"
      }
    ],
    "id": 67
  },
  {
    "section": "Массивы",
    "title": "Введение в массивы",
    "url": "https://code.mu/ru/javascript/book/prime/arrays/intro/",
    "tasks": [
      {
        "n": 1,
        "code": "let arr = [1, 2, 3];\nalert(arr);\nconsole.log(arr);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let arr = ['a', 'b', 'c'];\nalert(arr);\nconsole.log(arr);",
        "mode": "solution"
      }
    ],
    "id": 68
  },
  {
    "section": "Массивы",
    "title": "Получение элементов",
    "url": "https://code.mu/ru/javascript/book/prime/arrays/elements-getting/",
    "tasks": [
      {
        "n": 1,
        "code": "let arr = [1, 2, 3];\nalert(arr[0]);\nalert(arr[1]);\nalert(arr[2]);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let arr = [1, 2, 3];\nalert(arr[0]);\nalert(arr[1]);\nalert(arr[2]);",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "let arr = [1, 2, 3];\nalert(arr[0] + arr[1] + arr[2]);",
        "mode": "solution"
      },
      {
        "n": 4,
        "code": "let arr = ['a', 'b', 'c', 'd'];\nalert(arr[0] + '+' + arr[1] + '+' + arr[2] + '+' + arr[3]);",
        "mode": "solution"
      }
    ],
    "id": 69
  },
  {
    "section": "Массивы",
    "title": "Длина массива",
    "url": "https://code.mu/ru/javascript/book/prime/arrays/length/",
    "tasks": [
      {
        "n": 1,
        "code": "let arr = [5, 6, 7, 8];\nalert(arr.length);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let arr = [5, 6, 7, 8];\nalert(arr[arr.length - 1]);",
        "mode": "solution"
      }
    ],
    "id": 70
  },
  {
    "section": "Массивы",
    "title": "Изменение элементов",
    "url": "https://code.mu/ru/javascript/book/prime/arrays/elements-changing/",
    "tasks": [
      {
        "n": 1,
        "code": "let arr = ['a', 'b', 'c'];\narr[0] = 1;\narr[1] = 2;\narr[2] = 3;\nconsole.log(arr);",
        "mode": "solution"
      }
    ],
    "id": 71
  },
  {
    "section": "Массивы",
    "title": "Перезапись элементов массива",
    "url": "https://code.mu/ru/javascript/book/prime/arrays/elements-rewriting/",
    "tasks": [
      {
        "n": 1,
        "code": "let arr = [1, 2, 3];\narr[0] += 3;\narr[1] += 3;\narr[2] += 3;\nalert(arr);",
        "mode": "solution"
      }
    ],
    "id": 72
  },
  {
    "section": "Массивы",
    "title": "Инкрементация элементов",
    "url": "https://code.mu/ru/javascript/book/prime/arrays/elements-incrementation/",
    "tasks": [
      {
        "n": 1,
        "code": "let arr = [1, 2, 3];\narr[0]++;\narr[1]++;\narr[2]++;\nconsole.log(arr);",
        "mode": "solution"
      }
    ],
    "id": 73
  },
  {
    "section": "Массивы",
    "title": "Добавление элементов по ключам",
    "url": "https://code.mu/ru/javascript/book/prime/arrays/elements-keys-adding/",
    "tasks": [
      {
        "n": 1,
        "code": "let arr = [];\narr[0] = 1;\narr[1] = 2;\narr[2] = 3;\nconsole.log(arr);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let arr = [1, 2, 3];\narr[3] = 4;\narr[4] = 5;\nconsole.log(arr);",
        "mode": "solution"
      }
    ],
    "id": 74
  },
  {
    "section": "Массивы",
    "title": "Разреженные массивы",
    "url": "https://code.mu/ru/javascript/book/prime/arrays/sparse-arrays/",
    "tasks": [
      {
        "n": 1,
        "code": "let arr = [];\narr[3] = 'a';\narr[8] = 'b';\nconsole.log(arr.length);",
        "mode": "solution"
      }
    ],
    "id": 75
  },
  {
    "section": "Массивы",
    "title": "Добавление элементов через push",
    "url": "https://code.mu/ru/javascript/book/prime/arrays/elements-push-adding/",
    "tasks": [
      {
        "n": 1,
        "code": "let arr = [];\narr.push(1, 2, 3);\nconsole.log(arr);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let arr = [1, 2, 3];\narr.push(4, 5);\nconsole.log(arr);",
        "mode": "solution"
      }
    ],
    "id": 76
  },
  {
    "section": "Массивы",
    "title": "Ключи из переменных",
    "url": "https://code.mu/ru/javascript/book/prime/arrays/vars-keys/",
    "tasks": [
      {
        "n": 1,
        "code": "let arr = ['a', 'b', 'c'],\n  key = 2;\nalert(arr[key]);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let arr = [1, 2, 3, 4, 5],\n  key1 = 1,\n  key2 = 2;\nalert(arr[key1] + arr[key2]);",
        "mode": "solution"
      }
    ],
    "id": 77
  },
  {
    "section": "Массивы",
    "title": "Оператор delete",
    "url": "https://code.mu/ru/javascript/book/prime/arrays/operator-delete/",
    "tasks": [
      {
        "n": 1,
        "code": "let arr = ['a', 'b', 'c', 'd', 'e'];\ndelete arr[0];\ndelete arr[3];\nconsole.log(arr, arr.length);",
        "mode": "solution"
      }
    ],
    "id": 78
  },
  {
    "section": "Массивы",
    "title": "Практика на поиск ошибок",
    "url": "https://code.mu/ru/javascript/book/prime/arrays/mistakes/",
    "tasks": [
      {
        "n": 1,
        "code": "let arr = [1, 2, 3, 4, 5];\nconsole.log(arr[arr.length - 1]);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let arr = [1, 2, 3, 4, 5];\nconsole.log(arr[0] + arr[1] + arr[2] + arr[3] + arr[4]);",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "let arr = [1, 2, 3, 4, 5];\nconsole.log(arr.length);",
        "mode": "solution"
      },
      {
        "n": 4,
        "code": "let arr = [1, 2, 3, 4, 5];\nconsole.log(arr.length);",
        "mode": "solution"
      }
    ],
    "id": 79
  },
  {
    "section": "Объекты",
    "title": "Введение в объекты",
    "url": "https://code.mu/ru/javascript/book/prime/objects/intro/",
    "tasks": [
      {
        "n": 1,
        "code": "let obj = {\n  1: 'Понедельник',\n  2: 'Вторник',\n  3: 'Среда',\n  4: 'Четверг',\n  5: 'Пятница',\n  6: 'Суббота',\n  7: 'Воскресенье',\n};\nfor (let i = 1; i <= 7; i++) alert(obj[i]);",
        "mode": "solution"
      }
    ],
    "id": 80
  },
  {
    "section": "Объекты",
    "title": "Вывод всего объекта",
    "url": "https://code.mu/ru/javascript/book/prime/objects/entire-object-display/",
    "tasks": [
      {
        "n": 1,
        "code": "let obj = {\n  1: 'Январь',\n  2: 'Февраль',\n  3: 'Март',\n  4: 'Апрель',\n  5: 'Май',\n  6: 'Июнь',\n  7: 'Июль',\n  8: 'Август',\n  9: 'Сентябрь',\n  10: 'Октябрь',\n  11: 'Ноябрь',\n  12: 'Декабрь',\n};\nconsole.log(obj);",
        "mode": "solution"
      }
    ],
    "id": 81
  },
  {
    "section": "Объекты",
    "title": "Строковые ключи объектов",
    "url": "https://code.mu/ru/javascript/book/prime/objects/string-keys/",
    "tasks": [
      {
        "n": 1,
        "code": "let user = { name: 'Иван', surname: 'Иванов', patronymic: 'Иванович' };\nalert(user['surname'] + ' ' + user['name'] + ' ' + user['patronymic']);",
        "mode": "solution"
      }
    ],
    "id": 82
  },
  {
    "section": "Объекты",
    "title": "Свойства объектов",
    "url": "https://code.mu/ru/javascript/book/prime/objects/properties/",
    "tasks": [
      {
        "n": 1,
        "code": "let now = new Date(),\n  date = {\n    year: now.getFullYear(),\n    month: String(now.getMonth() + 1).padStart(2, '0'),\n    day: String(now.getDate()).padStart(2, '0'),\n  };\nalert(date.year + '-' + date.month + '-' + date.day);",
        "mode": "solution"
      }
    ],
    "id": 83
  },
  {
    "section": "Объекты",
    "title": "Ограничения на ключи объектов",
    "url": "https://code.mu/ru/javascript/book/prime/objects/keys-restrictions/",
    "tasks": [
      {
        "n": 1,
        "code": "console.log('Кавычки нужны: 1a, c-c, d 4. Не нужны: b2, e5.');",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let obj = { '1a': 1, b2: 2, 'c-c': 3, 'd 4': 4, e5: 5 };\nconsole.log(obj['1a'], obj.b2, obj['c-c'], obj['d 4'], obj.e5);",
        "mode": "solution"
      }
    ],
    "id": 84
  },
  {
    "section": "Объекты",
    "title": "Изменение элементов",
    "url": "https://code.mu/ru/javascript/book/prime/objects/elements-changing/",
    "tasks": [
      {
        "n": 1,
        "code": "let obj = { x: 1, y: 2, z: 3 };\nobj.x **= 2;\nobj.y **= 2;\nobj.z **= 2;\nconsole.log(obj);",
        "mode": "solution"
      }
    ],
    "id": 85
  },
  {
    "section": "Объекты",
    "title": "Добавление элементов",
    "url": "https://code.mu/ru/javascript/book/prime/objects/elements-adding/",
    "tasks": [
      {
        "n": 1,
        "code": "let obj = {};\nobj.x = 1;\nobj.y = 2;\nobj.z = 3;\nconsole.log(obj);",
        "mode": "solution"
      }
    ],
    "id": 86
  },
  {
    "section": "Объекты",
    "title": "Неупорядоченность объектов",
    "url": "https://code.mu/ru/javascript/book/prime/objects/disorder/",
    "tasks": [
      {
        "n": 1,
        "code": "let obj = { 3: 'c', 1: 'a', 2: 'b' };\nconsole.log(obj[1], obj[2], obj[3]);",
        "mode": "solution"
      }
    ],
    "id": 87
  },
  {
    "section": "Объекты",
    "title": "Массив ключей объекта",
    "url": "https://code.mu/ru/javascript/book/prime/objects/keys-array/",
    "tasks": [
      {
        "n": 1,
        "code": "let obj = { x: 1, y: 2, z: 3 };\nconsole.log(Object.keys(obj));",
        "mode": "solution"
      }
    ],
    "id": 88
  },
  {
    "section": "Объекты",
    "title": "Длина объекта",
    "url": "https://code.mu/ru/javascript/book/prime/objects/length/",
    "tasks": [
      {
        "n": 1,
        "code": "let obj = { x: 1, y: 2, z: 3 };\nconsole.log(Object.keys(obj).length);",
        "mode": "solution"
      }
    ],
    "id": 89
  },
  {
    "section": "Объекты",
    "title": "Ключи из переменных",
    "url": "https://code.mu/ru/javascript/book/prime/objects/vars-keys/",
    "tasks": [
      {
        "n": 1,
        "code": "let obj = { x: 1, y: 2, z: 3 },\n  key = 'y';\nconsole.log(obj[key]);",
        "mode": "solution"
      }
    ],
    "id": 90
  },
  {
    "section": "Объекты",
    "title": "Ошибка обращения к элементу",
    "url": "https://code.mu/ru/javascript/book/prime/objects/element-accessing-mistake/",
    "tasks": [
      {
        "n": 1,
        "code": "let obj = { x: 1, y: 2, z: 3 };\nconsole.log(obj['x']);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let obj = { x: 1, y: 2, z: 3 },\n  key = 'x';\nconsole.log(obj[key]);",
        "mode": "solution"
      }
    ],
    "id": 91
  },
  {
    "section": "Объекты",
    "title": "Ошибка обращения к свойству",
    "url": "https://code.mu/ru/javascript/book/prime/objects/property-accessing-mistake/",
    "tasks": [
      {
        "n": 1,
        "code": "let obj = { x: 1, y: 2, z: 3 },\n  prop = 'x';\nconsole.log(obj[prop]);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let obj = { x: 1, y: 2, z: 3 },\n  prop = 'x';\nconsole.log(obj[prop]);",
        "mode": "solution"
      }
    ],
    "id": 92
  },
  {
    "section": "Объекты",
    "title": "Вычисляемые свойства",
    "url": "https://code.mu/ru/javascript/book/prime/objects/computed-properties/",
    "tasks": [
      {
        "n": 1,
        "code": "let key = 'x',\n  obj = { [key]: 1, y: 2, z: 3 };\nconsole.log(obj);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let key1 = 'x',\n  key2 = 'y',\n  key3 = 'z',\n  obj = { [key1]: 1, [key2]: 2, [key3]: 3 };\nconsole.log(obj);",
        "mode": "solution"
      }
    ],
    "id": 93
  },
  {
    "section": "Объекты",
    "title": "Объекты и примитивы",
    "url": "https://code.mu/ru/javascript/book/prime/objects/objects-primitives/",
    "tasks": [
      {
        "n": 1,
        "code": "console.log('Объект');",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "console.log('Число, примитив');",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "console.log('Массив — объект');",
        "mode": "solution"
      },
      {
        "n": 4,
        "code": "console.log('Число, примитив');",
        "mode": "solution"
      },
      {
        "n": 5,
        "code": "console.log('Массив — объект');",
        "mode": "solution"
      },
      {
        "n": 6,
        "code": "console.log('Число, примитив');",
        "mode": "solution"
      },
      {
        "n": 7,
        "code": "console.log('string, number, bigint, boolean, symbol, undefined, null');",
        "mode": "solution"
      }
    ],
    "id": 99
  },
  {
    "section": "Объекты",
    "title": "Подход программирования через константы",
    "url": "https://code.mu/ru/javascript/book/prime/objects/constants-programming-way/",
    "tasks": [
      {
        "n": 1,
        "code": "const arr = [1, 2, 3, 4, 5],\n  res = arr[1] + arr[2];\nconsole.log(res);",
        "mode": "solution"
      }
    ],
    "id": 102
  },
  {
    "section": "Объекты",
    "title": "Практика на поиск ошибок",
    "url": "https://code.mu/ru/javascript/book/prime/objects/mistakes/",
    "tasks": [
      {
        "n": 1,
        "code": "let obj = { x: 1, y: 2, z: 3 };\nconsole.log(obj['x']);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let obj = { x: 1, y: 2, z: 3 },\n  key = 'x';\nconsole.log(obj[key]);",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "let obj = { x: 1, y: 2, z: 3 },\n  sum = obj.x + obj.y + obj.z;\nconsole.log(sum);",
        "mode": "solution"
      },
      {
        "n": 4,
        "code": "let obj = { x: 1, y: 2, z: 3 };\nconsole.log(Object.keys(obj).length);",
        "mode": "solution"
      }
    ],
    "id": 103
  },
  {
    "section": "Условия",
    "title": "Операторы больше и меньше",
    "url": "https://code.mu/ru/javascript/book/prime/conditions/less-more-operators/",
    "tasks": [
      {
        "n": 1,
        "code": "let test = 15;\nif (test > 10) console.log('Да');\nelse console.log('Нет');",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let test = 5;\nif (test < 10) console.log('Да');\nelse console.log('Нет');",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "let test = 10;\nif (test >= 10) console.log('Да');\nelse console.log('Нет');",
        "mode": "solution"
      },
      {
        "n": 4,
        "code": "let test = 10;\nif (test <= 10) console.log('Да');\nelse console.log('Нет');",
        "mode": "solution"
      }
    ],
    "id": 105
  },
  {
    "section": "Условия",
    "title": "Проверка на равенство",
    "url": "https://code.mu/ru/javascript/book/prime/conditions/equality-checking/",
    "tasks": [
      {
        "n": 1,
        "code": "let test = 10;\nif (test === 10) console.log('Да');\nelse console.log('Нет');",
        "mode": "solution"
      }
    ],
    "id": 106
  },
  {
    "section": "Условия",
    "title": "Проверка на неравенство",
    "url": "https://code.mu/ru/javascript/book/prime/conditions/inequality-checking/",
    "tasks": [
      {
        "n": 1,
        "code": "let test = 5;\nif (test !== 10) console.log('Да');\nelse console.log('Нет');",
        "mode": "solution"
      }
    ],
    "id": 107
  },
  {
    "section": "Условия",
    "title": "Сравнение переменных",
    "url": "https://code.mu/ru/javascript/book/prime/conditions/variables-comparison/",
    "tasks": [
      {
        "n": 1,
        "code": "let test1 = 5,\n  test2 = 8;\nif (test1 > test2) console.log('Первое больше');\nelse if (test2 > test1) console.log('Второе больше');\nelse console.log('Равны');",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let test1 = 5,\n  test2 = 5;\nif (test1 === test2) console.log('Равны');\nelse console.log('Не равны');",
        "mode": "solution"
      }
    ],
    "id": 108
  },
  {
    "section": "Условия",
    "title": "Равенство строк",
    "url": "https://code.mu/ru/javascript/book/prime/conditions/strings-equality/",
    "tasks": [
      {
        "n": 1,
        "code": "let test1 = 'abc',\n  test2 = 'abc';\nif (test1 === test2) console.log('Равны');\nelse console.log('Не равны');",
        "mode": "solution"
      }
    ],
    "id": 109
  },
  {
    "section": "Условия",
    "title": "Равенство строк и чисел",
    "url": "https://code.mu/ru/javascript/book/prime/conditions/strings-numbers-equality/",
    "tasks": [
      {
        "n": 1,
        "code": "let test1 = '123',\n  test2 = 123;\nif (test1 == test2) console.log('Равны');\nelse console.log('Не равны');",
        "mode": "solution"
      }
    ],
    "id": 110
  },
  {
    "section": "Условия",
    "title": "Логическое И",
    "url": "https://code.mu/ru/javascript/book/prime/conditions/logical-and/",
    "tasks": [
      {
        "n": 1,
        "code": "let num = 3;\nif (num > 0 && num < 5) console.log('Да');\nelse console.log('Нет');",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let num = 15;\nif (num >= 10 && num <= 20) console.log('Да');\nelse console.log('Нет');",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "let num1 = 1,\n  num2 = 3;\nif (num1 <= 1 && num2 >= 3) console.log('Да');\nelse console.log('Нет');",
        "mode": "solution"
      }
    ],
    "id": 113
  },
  {
    "section": "Условия",
    "title": "Приоритет логических операторов",
    "url": "https://code.mu/ru/javascript/book/prime/conditions/logical-operators-priority/",
    "tasks": [
      {
        "n": 1,
        "code": "let num = 3;\nconsole.log('Сначала сравнения, затем &&, затем ||');\nconsole.log(num === 0 || (num > 1 && num < 5));",
        "mode": "solution"
      }
    ],
    "id": 115
  },
  {
    "section": "Условия",
    "title": "Группировка условий",
    "url": "https://code.mu/ru/javascript/book/prime/conditions/conditions-grouping/",
    "tasks": [
      {
        "n": 1,
        "code": "let num = 3;\nif ((num > 5 && num < 10) || num === 20) console.log('+++');\nelse console.log('---');",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let num = 3;\nif (num > 5 || (num > 0 && num < 3)) console.log('+++');\nelse console.log('---');",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "let num = 3;\nif (num === 9 || (num > 10 && num < 20) || (num > 20 && num < 30)) console.log('+++');\nelse console.log('---');",
        "mode": "solution"
      }
    ],
    "id": 116
  },
  {
    "section": "Условия",
    "title": "Инвертирование логических выражений",
    "url": "https://code.mu/ru/javascript/book/prime/conditions/logical-statements-inverting/",
    "tasks": [
      {
        "n": 1,
        "code": "let num1 = -1,\n  num2 = 15;\nif (!(num1 >= 0 || num2 <= 10)) console.log('+++');\nelse console.log('---');",
        "mode": "solution"
      }
    ],
    "id": 117
  },
  {
    "section": "Условия",
    "title": "Условия с булевыми значениями",
    "url": "https://code.mu/ru/javascript/book/prime/conditions/boolean-values-conditions/",
    "tasks": [
      {
        "n": 1,
        "code": "let test = true;\nif (test === true) console.log('+++');\nelse console.log('---');",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let test = false;\nif (test === false) console.log('+++');\nelse console.log('---');",
        "mode": "solution"
      }
    ],
    "id": 118
  },
  {
    "section": "Условия",
    "title": "Сравнение значений с булевым типом",
    "url": "https://code.mu/ru/javascript/book/prime/conditions/comparison-with-boolean/",
    "tasks": [
      {
        "n": 1,
        "code": "console.log('false, 0, -0, 0n, пустая строка, undefined, null, NaN');",
        "mode": "solution"
      }
    ],
    "id": 119
  },
  {
    "section": "Условия",
    "title": "Сокращенная форма проверки на истину",
    "url": "https://code.mu/ru/javascript/book/prime/conditions/shorthand-true-checking/",
    "tasks": [
      {
        "n": 1,
        "code": "let test = true;\nif (test) console.log('+++');\nelse console.log('---');",
        "mode": "solution"
      }
    ],
    "id": 120
  },
  {
    "section": "Условия",
    "title": "Сокращенная форма проверки на ложь",
    "url": "https://code.mu/ru/javascript/book/prime/conditions/shorthand-false-checking/",
    "tasks": [
      {
        "n": 1,
        "code": "let test = true;\nif (!test) console.log('+++');\nelse console.log('---');",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let test = true;\nif (!test) console.log('+++');\nelse console.log('---');",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "let test = true;\nif (test) console.log('+++');\nelse console.log('---');",
        "mode": "solution"
      }
    ],
    "id": 121
  },
  {
    "section": "Условия",
    "title": "Сложные условия в сокращенной форме",
    "url": "https://code.mu/ru/javascript/book/prime/conditions/shorthand-compound-statements/",
    "tasks": [
      {
        "n": 1,
        "code": "let test1 = true,\n  test2 = true;\nif (test1 && test2) console.log('+++');\nelse console.log('---');",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let test1 = true,\n  test2 = true;\nif (test1 && !test2) console.log('+++');\nelse console.log('---');",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "let test1 = true,\n  test2 = true;\nif (!test1 && !test2) console.log('+++');\nelse console.log('---');",
        "mode": "solution"
      },
      {
        "n": 4,
        "code": "let test1 = true,\n  test2 = true;\nif (test1 && test2) console.log('+++');\nelse console.log('---');",
        "mode": "solution"
      },
      {
        "n": 5,
        "code": "let test1 = true,\n  test2 = true,\n  test3 = true;\nif (test1 && test2 && test3) console.log('+++');\nelse console.log('---');",
        "mode": "solution"
      },
      {
        "n": 6,
        "code": "let test1 = true,\n  test2 = true,\n  test3 = true;\nif (test1 || (test2 && test3)) console.log('+++');\nelse console.log('---');",
        "mode": "solution"
      },
      {
        "n": 7,
        "code": "let test1 = true,\n  test2 = true,\n  test3 = true;\nif (test1 || (!test2 && !test3)) console.log('+++');\nelse console.log('---');",
        "mode": "solution"
      }
    ],
    "id": 123
  },
  {
    "section": "Условия",
    "title": "Необязательность конструкции else",
    "url": "https://code.mu/ru/javascript/book/prime/conditions/else-optionality/",
    "tasks": [
      {
        "n": 1,
        "code": "let test = 10;\nif (test === 10) alert('yes');",
        "mode": "solution"
      }
    ],
    "id": 124
  },
  {
    "section": "Условия",
    "title": "Необязательность фигурных скобок",
    "url": "https://code.mu/ru/javascript/book/prime/conditions/braces-optionality/",
    "tasks": [
      {
        "n": 1,
        "code": "let test = 1;\nif (test > 0) console.log('+++');\nelse console.log('---');",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let test = 1;\nif (test > 0) console.log('+++');",
        "mode": "solution"
      }
    ],
    "id": 125
  },
  {
    "section": "Условия",
    "title": "Конструкция else if",
    "url": "https://code.mu/ru/javascript/book/prime/conditions/else-if/",
    "tasks": [
      {
        "n": 1,
        "code": "let day = 17;\nif (day <= 10) console.log('Первая');\nelse if (day <= 20) console.log('Вторая');\nelse console.log('Третья');",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let day = 17;\nif (!Number.isInteger(day) || day < 1 || day > 31) console.log('Ошибка');\nelse if (day <= 10) console.log('Первая');\nelse if (day <= 20) console.log('Вторая');\nelse console.log('Третья');",
        "mode": "solution"
      }
    ],
    "id": 127
  },
  {
    "section": "Условия",
    "title": "Вложенные конструкции if-else",
    "url": "https://code.mu/ru/javascript/book/prime/conditions/nested-if-else/",
    "tasks": [
      {
        "n": 1,
        "code": "let num = 56;\nif (num >= 10 && num <= 99) {\n  let s = String(num),\n    sum = +s[0] + +s[1];\n  if (sum <= 9) console.log('Однозначная');\n  else console.log('Двузначная');\n}",
        "mode": "solution"
      }
    ],
    "id": 128
  },
  {
    "section": "Условия",
    "title": "Конструкция switch-case",
    "url": "https://code.mu/ru/javascript/book/prime/conditions/switch-case/",
    "tasks": [
      {
        "n": 1,
        "code": "let lang = 'ru';\nswitch (lang) {\n  case 'ru':\n    console.log('rus');\n    break;\n  case 'en':\n    console.log('eng');\n    break;\n  case 'de':\n    console.log('deu');\n    break;\n  default:\n    console.log('language not supported');\n}",
        "mode": "solution"
      }
    ],
    "id": 129
  },
  {
    "section": "Условия",
    "title": "Тернарный оператор",
    "url": "https://code.mu/ru/javascript/book/prime/conditions/ternary-operator/",
    "tasks": [
      {
        "n": 1,
        "code": "let num = 1,\n  res = num >= 0 ? '1' : '2';\nconsole.log(res);",
        "mode": "solution"
      }
    ],
    "id": 131
  },
  {
    "section": "Условия",
    "title": "Логические операции",
    "url": "https://code.mu/ru/javascript/book/prime/conditions/logical-operations/",
    "tasks": [
      {
        "n": 1,
        "code": "let a = 2 * (3 - 1),\n  b = 6 - 2;\nconsole.log(a == b);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let a = 5 * (7 - 4),\n  b = 1 + 2 + 7;\nconsole.log(a > b);",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "let a = 2 ** 4,\n  b = 4 ** 2;\nconsole.log(a != b);",
        "mode": "solution"
      }
    ],
    "id": 132
  },
  {
    "section": "Условия",
    "title": "Функция confirm",
    "url": "https://code.mu/ru/javascript/book/prime/conditions/confirm/",
    "tasks": [
      {
        "n": 1,
        "code": "if (confirm('Вам уже есть 18 лет?')) alert('Доступ разрешён');\nelse alert('Доступ запрещён');",
        "mode": "solution"
      }
    ],
    "id": 133
  },
  {
    "section": "Условия",
    "title": "Область видимости",
    "url": "https://code.mu/ru/javascript/book/prime/conditions/scope/",
    "tasks": [
      {
        "n": 1,
        "code": "let age = 17,\n  adult;\nif (age >= 18) {\n  adult = true;\n} else {\n  adult = false;\n}\nconsole.log(adult);",
        "mode": "solution"
      }
    ],
    "id": 134
  },
  {
    "section": "Условия",
    "title": "Нюансы области видимости",
    "url": "https://code.mu/ru/javascript/book/prime/conditions/scope-nuances/",
    "tasks": [
      {
        "n": 1,
        "code": "let age = 17,\n  adult;\nif (age >= 18) {\n  adult = true;\n} else {\n  adult = false;\n}\nconsole.log(adult);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let age = 17,\n  adult;\nif (age >= 18) {\n  adult = true;\n} else {\n  adult = false;\n}\nconsole.log(adult);",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "let age = 17,\n  res;\nif (age >= 18) {\n  if (age <= 23) {\n    res = 'от 18 до 23';\n  } else {\n    res = 'больше 23';\n  }\n} else {\n  res = 'меньше 18';\n}\nconsole.log(res);",
        "mode": "solution"
      },
      {
        "n": 4,
        "code": "let age = 19,\n  res;\nif (age >= 18) {\n  if (age <= 23) {\n    res = 'от 18 до 23';\n  } else {\n    res = 'больше 23';\n  }\n} else {\n  res = 'меньше 18';\n}\nconsole.log(res);",
        "mode": "solution"
      }
    ],
    "id": 135
  },
  {
    "section": "Условия",
    "title": "Проверка частей часа",
    "url": "https://code.mu/ru/javascript/book/prime/conditions/examples/hours-parts/",
    "tasks": [
      {
        "n": 1,
        "code": "let min = 37;\nif (min < 20) console.log('Первая треть');\nelse if (min < 40) console.log('Вторая треть');\nelse console.log('Третья треть');",
        "mode": "solution"
      }
    ],
    "id": 136
  },
  {
    "section": "Условия",
    "title": "Проверка длины строк и массивов",
    "url": "https://code.mu/ru/javascript/book/prime/conditions/examples/strings-arrays-length/",
    "tasks": [
      {
        "n": 1,
        "code": "let arr = [1, 2, 3];\nif (arr.length === 3) alert(arr[0] + arr[1] + arr[2]);",
        "mode": "solution"
      }
    ],
    "id": 137
  },
  {
    "section": "Условия",
    "title": "Проверка символов строки",
    "url": "https://code.mu/ru/javascript/book/prime/conditions/examples/strings-characters/",
    "tasks": [
      {
        "n": 1,
        "code": "let str = 'abc';\nif (str[0] === 'a') console.log('Да');",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let str = 'box';\nif (str[str.length - 1] === 'x') console.log('Да');",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "let str = 'banana';\nif (str[0] === 'a' || str[0] === 'b') console.log('Да');",
        "mode": "solution"
      }
    ],
    "id": 138
  },
  {
    "section": "Условия",
    "title": "Проверка цифр числа",
    "url": "https://code.mu/ru/javascript/book/prime/conditions/examples/numbers-digits/",
    "tasks": [
      {
        "n": 1,
        "code": "let num = 120;\nif (String(num).slice(-1) === '0') console.log('Да');",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let num = 124,\n  last = String(num).slice(-1);\nif ('02468'.includes(last)) console.log('Чётное');\nelse console.log('Нечётное');",
        "mode": "solution"
      }
    ],
    "id": 139
  },
  {
    "section": "Условия",
    "title": "Проверка остатка от деления",
    "url": "https://code.mu/ru/javascript/book/prime/conditions/examples/division-remainders/",
    "tasks": [
      {
        "n": 1,
        "code": "let num = 12;\nif (num % 2 === 0) console.log('Чётное');\nelse console.log('Нечётное');",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let num = 12;\nif (num % 3 === 0) console.log('Делится');\nelse console.log('Не делится');",
        "mode": "solution"
      }
    ],
    "id": 140
  },
  {
    "section": "Условия",
    "title": "Практика на поиск ошибок",
    "url": "https://code.mu/ru/javascript/book/prime/conditions/mistakes/",
    "tasks": [
      {
        "n": 1,
        "code": "let num1 = 1,\n  num2 = 2;\nif (num1 + num2 === 3) console.log('+++');\nelse console.log('---');",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let num1 = '1',\n  num2 = '2';\nif (+num1 + +num2 === 3) console.log('+++');\nelse console.log('---');",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "let num1 = '1',\n  num2 = '2';\nif (Number(num1) + Number(num2) === 3) console.log('+++');\nelse console.log('---');",
        "mode": "solution"
      },
      {
        "n": 4,
        "code": "let num = 123;\nif (Number(String(num)[0]) === 1) console.log('+++');\nelse console.log('---');",
        "mode": "solution"
      },
      {
        "n": 5,
        "code": "let num = 123;\nif (String(num)[0] === '1') console.log('+++');\nelse console.log('---');",
        "mode": "solution"
      },
      {
        "n": 6,
        "code": "let num = 123;\nif (String(num)[0] === '1') console.log('+++');\nelse console.log('---');",
        "mode": "solution"
      },
      {
        "n": 7,
        "code": "let num = 123,\n  first = String(num)[0];\nif (first === '1') console.log('+++');\nelse console.log('---');",
        "mode": "solution"
      },
      {
        "n": 8,
        "code": "let num = 12;\nif (String(num).length === 2) console.log('+++');\nelse console.log('---');",
        "mode": "solution"
      },
      {
        "n": 9,
        "code": "let num = 12,\n  str = String(num);\nif (str.length === 2) console.log('+++');\nelse console.log('---');",
        "mode": "solution"
      },
      {
        "n": 10,
        "code": "let num = 12;\nif (String(num).length === 2) console.log('+++');\nelse console.log('---');",
        "mode": "solution"
      },
      {
        "n": 11,
        "code": "let num = 12;\nif (String(num).length === 2) console.log('+++');\nelse console.log('---');",
        "mode": "solution"
      },
      {
        "n": 12,
        "code": "let num = 12;\nif (String(num).length === 2) console.log('+++');\nelse console.log('---');",
        "mode": "solution"
      },
      {
        "n": 13,
        "code": "let num = '123033',\n  s1 = +num[0] + +num[1] + +num[2],\n  s2 = +num[3] + +num[4] + +num[5];\nconsole.log(s1 === s2 ? 'суммы равны' : 'суммы не равны');",
        "mode": "solution"
      }
    ],
    "id": 141
  },
  {
    "section": "Условия",
    "title": "Практика",
    "url": "https://code.mu/ru/javascript/book/prime/conditions/practicum/",
    "tasks": [
      {
        "n": 1,
        "code": "let month = 7;\nif (month === 12 || month <= 2) console.log('Зима');\nelse if (month <= 5) console.log('Весна');\nelse if (month <= 8) console.log('Лето');\nelse console.log('Осень');",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let str = 'abcde';\nif (str[0] === 'a') console.log('Да');",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "let num = 12345;\nif ('123'.includes(String(num)[0])) console.log('Да');",
        "mode": "solution"
      },
      {
        "n": 4,
        "code": "let num = 345,\n  s = String(num);\nalert(+s[0] + +s[1] + +s[2]);",
        "mode": "solution"
      },
      {
        "n": 5,
        "code": "let num = '123321',\n  s1 = +num[0] + +num[1] + +num[2],\n  s2 = +num[3] + +num[4] + +num[5];\nconsole.log(s1 === s2);",
        "mode": "solution"
      }
    ],
    "id": 142
  },
  {
    "section": "Циклы",
    "title": "Цикл for-of",
    "url": "https://code.mu/ru/javascript/book/prime/loops/for-of/",
    "tasks": [
      {
        "n": 1,
        "code": "let arr = ['a', 'b', 'c', 'd', 'e'];\nfor (let elem of arr) console.log(elem);",
        "mode": "solution"
      }
    ],
    "id": 144
  },
  {
    "section": "Циклы",
    "title": "Цикл for-in",
    "url": "https://code.mu/ru/javascript/book/prime/loops/for-in/",
    "tasks": [
      {
        "n": 1,
        "code": "let obj = { x: 1, y: 2, z: 3 };\nfor (let key in obj) console.log(key);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let obj = { x: 1, y: 2, z: 3 };\nfor (let key in obj) console.log(obj[key]);",
        "mode": "solution"
      }
    ],
    "id": 145
  },
  {
    "section": "Циклы",
    "title": "Цикл while",
    "url": "https://code.mu/ru/javascript/book/prime/loops/while/",
    "tasks": [
      {
        "n": 1,
        "code": "let i = 1;\nwhile (i <= 100) console.log(i++);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let i = 11;\nwhile (i <= 33) console.log(i++);",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "let i = 100;\nwhile (i >= 1) console.log(i--);",
        "mode": "solution"
      },
      {
        "n": 4,
        "code": "let num = 1,\n  count = 0;\nwhile (num <= 1000) {\n  num *= 3;\n  count++;\n}\nconsole.log(num, count);",
        "mode": "solution"
      }
    ],
    "id": 146
  },
  {
    "section": "Циклы",
    "title": "Цикл for",
    "url": "https://code.mu/ru/javascript/book/prime/loops/for/",
    "tasks": [
      {
        "n": 1,
        "code": "for (let i = 1; i <= 100; i++) console.log(i);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "for (let i = 11; i <= 33; i++) console.log(i);",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "for (let i = 0; i <= 100; i += 2) console.log(i);",
        "mode": "solution"
      },
      {
        "n": 4,
        "code": "for (let i = 1; i <= 99; i += 2) console.log(i);",
        "mode": "solution"
      },
      {
        "n": 5,
        "code": "for (let i = 100; i >= 0; i--) console.log(i);",
        "mode": "solution"
      }
    ],
    "id": 147
  },
  {
    "section": "Циклы",
    "title": "Цикл for для массивов",
    "url": "https://code.mu/ru/javascript/book/prime/loops/array-for/",
    "tasks": [
      {
        "n": 1,
        "code": "let arr = ['a', 'b', 'c', 'd', 'e'];\nfor (let i = 0; i < arr.length; i++) console.log(arr[i]);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let arr = ['a', 'b', 'c', 'd', 'e'];\nfor (let i = 1; i < arr.length - 1; i++) console.log(arr[i]);",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "let arr = ['a', 'b', 'c', 'd', 'e'];\nfor (let i = arr.length - 1; i >= 0; i--) console.log(arr[i]);",
        "mode": "solution"
      },
      {
        "n": 4,
        "code": "let arr = ['a', 'b', 'c', 'd', 'e'];\nfor (let i = 0; i < arr.length; i++) console.log(arr[i]);",
        "mode": "solution"
      }
    ],
    "id": 148
  },
  {
    "section": "Циклы",
    "title": "Условия в циклах",
    "url": "https://code.mu/ru/javascript/book/prime/loops/conditions/",
    "tasks": [
      {
        "n": 1,
        "code": "let arr = [2, 5, 9, 15, 1, 4];\nfor (let n of arr) if (n > 3 && n < 10) console.log(n);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let obj = { a: 1, b: 2, c: 3, d: 4, e: 5 };\nfor (let k in obj) if (obj[k] % 2 !== 0) console.log(obj[k]);",
        "mode": "solution"
      }
    ],
    "id": 149
  },
  {
    "section": "Циклы",
    "title": "Накопление суммы чисел",
    "url": "https://code.mu/ru/javascript/book/prime/loops/numbers-accumulation/",
    "tasks": [
      {
        "n": 1,
        "code": "let sum = 0;\nfor (let i = 2; i <= 100; i += 2) sum += i;\nconsole.log(sum);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let sum = 0;\nfor (let i = 1; i <= 99; i += 2) sum += i;\nconsole.log(sum);",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "let p = 1n;\nfor (let i = 1n; i <= 20n; i++) p *= i;\nconsole.log(p.toString());",
        "mode": "solution"
      }
    ],
    "id": 150
  },
  {
    "section": "Циклы",
    "title": "Накопление суммы элементов",
    "url": "https://code.mu/ru/javascript/book/prime/loops/array-elements-accumulation/",
    "tasks": [
      {
        "n": 1,
        "code": "let arr = [2, 5, 9, 3, 1, 4],\n  sum = 0;\nfor (let n of arr) sum += n;\nconsole.log(sum);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let arr = [2, 5, 9, 3, 1, 4],\n  sum = 0;\nfor (let n of arr) if (n % 2 === 0) sum += n;\nconsole.log(sum);",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "let arr = [2, 5, 9, 3, 1, 4],\n  sum = 0;\nfor (let n of arr) sum += n * n;\nconsole.log(sum);",
        "mode": "solution"
      },
      {
        "n": 4,
        "code": "let arr = [2, 5, 9, 3, 1, 4],\n  p = 1;\nfor (let n of arr) p *= n;\nconsole.log(p);",
        "mode": "solution"
      }
    ],
    "id": 151
  },
  {
    "section": "Циклы",
    "title": "Формирование строк",
    "url": "https://code.mu/ru/javascript/book/prime/loops/string-forming/",
    "tasks": [
      {
        "n": 1,
        "code": "let str = '';\nfor (let i = 0; i < 5; i++) str += '-';\nconsole.log(str);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let str = '';\nfor (let i = 1; i <= 9; i++) str += i;\nconsole.log(str);",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "let str = '';\nfor (let i = 9; i >= 1; i--) str += i;\nconsole.log(str);",
        "mode": "solution"
      },
      {
        "n": 4,
        "code": "let str = '-';\nfor (let i = 1; i <= 9; i++) str += i + '-';\nconsole.log(str);",
        "mode": "solution"
      }
    ],
    "id": 152
  },
  {
    "section": "Циклы",
    "title": "Цифры числа",
    "url": "https://code.mu/ru/javascript/book/prime/loops/numbers-digits/",
    "tasks": [
      {
        "n": 1,
        "code": "for (let i = 10; i <= 1000; i++) console.log(String(i)[0]);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "for (let i = 10; i <= 1000; i++) {\n  let s = String(i);\n  console.log(+s[0] + +s[1]);\n}",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "for (let i = 10; i <= 1000; i++) if (String(i)[0] === '1') console.log(i);",
        "mode": "solution"
      },
      {
        "n": 4,
        "code": "for (let i = 10; i <= 1000; i++) {\n  let s = String(i);\n  if (+s[0] + +s[1] === 5) console.log(i);\n}",
        "mode": "solution"
      }
    ],
    "id": 153
  },
  {
    "section": "Циклы",
    "title": "Необязательность фигурных скобок",
    "url": "https://code.mu/ru/javascript/book/prime/loops/braces-optionality/",
    "tasks": [
      {
        "n": 1,
        "code": "let arr = [1, 2, 3, 4, 5];\nfor (let elem of arr) console.log(elem);",
        "mode": "solution"
      }
    ],
    "id": 154
  },
  {
    "section": "Циклы",
    "title": "Проблема необязательности скобок",
    "url": "https://code.mu/ru/javascript/book/prime/loops/braces-optionality-problem/",
    "tasks": [
      {
        "n": 1,
        "code": "console.log(\n  'ReferenceError: переменная elem объявлена внутри цикла и недоступна снаружи.',\n);",
        "mode": "solution"
      }
    ],
    "id": 155
  },
  {
    "section": "Циклы",
    "title": "Инструкция break",
    "url": "https://code.mu/ru/javascript/book/prime/loops/break/",
    "tasks": [
      {
        "n": 1,
        "code": "let arr = [1, 4, 0, 6];\nfor (let n of arr) {\n  if (n === 0) break;\n  console.log(n);\n}",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let arr = [1, 4, 2, -1, 6],\n  sum = 0;\nfor (let n of arr) {\n  if (n < 0) break;\n  sum += n;\n}\nconsole.log(sum);",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "let arr = [1, 4, 3, 6];\nfor (let i = 0; i < arr.length; i++) {\n  if (arr[i] === 3) {\n    console.log(i);\n    break;\n  }\n}",
        "mode": "solution"
      },
      {
        "n": 4,
        "code": "let sum = 0,\n  i = 0;\nwhile (sum <= 100) sum += ++i;\nconsole.log(i, sum);",
        "mode": "solution"
      }
    ],
    "id": 156
  },
  {
    "section": "Циклы",
    "title": "Инструкция continue",
    "url": "https://code.mu/ru/javascript/book/prime/loops/continue/",
    "tasks": [
      {
        "n": 1,
        "code": "for (let i = 1; i <= 100; i++) {\n  if (i % 2 !== 0) continue;\n  console.log(i);\n}",
        "mode": "solution"
      }
    ],
    "id": 157
  },
  {
    "section": "Циклы",
    "title": "Вложенные циклы",
    "url": "https://code.mu/ru/javascript/book/prime/loops/nested/",
    "tasks": [
      {
        "n": 1,
        "code": "let str = '';\nfor (let i = 1; i <= 9; i++) for (let j = 0; j < 3; j++) str += i;\nconsole.log(str);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let str = '';\nfor (let i = 1; i <= 3; i++) for (let j = 1; j <= 3; j++) str += i + '' + j + ' ';\nconsole.log(str.trim());",
        "mode": "solution"
      }
    ],
    "id": 158
  },
  {
    "section": "Циклы",
    "title": "Заполнение массивов",
    "url": "https://code.mu/ru/javascript/book/prime/loops/arrays-filling/",
    "tasks": [
      {
        "n": 1,
        "code": "let arr = [];\nfor (let i = 1; i <= 10; i++) arr.push(i);\nconsole.log(arr);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let arr = [];\nfor (let i = 0; i < 10; i++) arr.push('x');\nconsole.log(arr);",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "let arr = [-2, 3, 0, 5, -4],\n  res = [];\nfor (let n of arr) if (n > 0) res.push(n);\nconsole.log(res);",
        "mode": "solution"
      }
    ],
    "id": 161
  },
  {
    "section": "Циклы",
    "title": "Изменение массивов",
    "url": "https://code.mu/ru/javascript/book/prime/loops/arrays-changing/",
    "tasks": [
      {
        "n": 1,
        "code": "let arr = [1, 2, 3];\nfor (let i = 0; i < arr.length; i++) arr[i] **= 2;\nconsole.log(arr);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let arr = [1, 2, 3];\nfor (let i = 0; i < arr.length; i++) arr[i]--;\nconsole.log(arr);",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "let arr = [1, 2, 3];\nfor (let i = 0; i < arr.length; i++) arr[i] += 10;\nconsole.log(arr);",
        "mode": "solution"
      }
    ],
    "id": 162
  },
  {
    "section": "Циклы",
    "title": "Заполнение объектов",
    "url": "https://code.mu/ru/javascript/book/prime/loops/objects-filling/",
    "tasks": [
      {
        "n": 1,
        "code": "let arr1 = ['a', 'b', 'c', 'd', 'e'],\n  arr2 = [1, 2, 3, 4, 5],\n  obj = {};\nfor (let i = 0; i < arr1.length; i++) obj[arr1[i]] = arr2[i];\nconsole.log(obj);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let obj = { a: 1, b: 2, c: 3, d: 4, e: 5 },\n  res = {};\nfor (let k in obj) if (obj[k] % 2 === 0) res[k] = obj[k];\nconsole.log(res);",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "let obj = { a: 1, b: 2, c: 3, d: 4, e: 5 },\n  res = {};\nfor (let k in obj) res[obj[k]] = k;\nconsole.log(res);",
        "mode": "solution"
      }
    ],
    "id": 163
  },
  {
    "section": "Циклы",
    "title": "Изменение объектов",
    "url": "https://code.mu/ru/javascript/book/prime/loops/objects-changing/",
    "tasks": [
      {
        "n": 1,
        "code": "let obj = { x: 1, y: 2, z: 3 };\nfor (let k in obj) obj[k] **= 2;\nconsole.log(obj);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let obj = { x: 1, y: 2, z: 3 };\nfor (let k in obj) obj[k]++;\nconsole.log(obj);",
        "mode": "solution"
      }
    ],
    "id": 164
  },
  {
    "section": "Циклы",
    "title": "Работа с флагами",
    "url": "https://code.mu/ru/javascript/book/prime/loops/flags/",
    "tasks": [
      {
        "n": 1,
        "code": "let arr = ['a', 'b', 'c', 'd', 'e'],\n  flag = false;\nfor (let n of arr)\n  if (n === 'c') {\n    flag = true;\n    break;\n  }\nconsole.log(flag ? '+++' : '---');",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let num = 17,\n  prime = num >= 2 && Number.isInteger(num);\nfor (let i = 2; i * i <= num; i++)\n  if (num % i === 0) {\n    prime = false;\n    break;\n  }\nconsole.log(prime ? 'Простое' : 'Не простое');",
        "mode": "solution"
      }
    ],
    "id": 165
  },
  {
    "section": "Циклы",
    "title": "Советы по написанию кода",
    "url": "https://code.mu/ru/javascript/book/prime/loops/coding/",
    "tasks": [
      {
        "n": 1,
        "code": "let arr = [10, 20, 30, 40, 21, 32, 51],\n  sum = 0;\nfor (let n of arr) if ('12'.includes(String(n)[0])) sum += n;\nconsole.log(sum);",
        "mode": "solution"
      }
    ],
    "id": 166
  },
  {
    "section": "Циклы",
    "title": "Советы по отладке кода",
    "url": "https://code.mu/ru/javascript/book/prime/loops/debugging/",
    "tasks": [
      {
        "n": 1,
        "code": "let obj = { a: 10, b: 20, c: 30, d: 40, e: 50 },\n  sum = 0;\nfor (let k in obj) {\n  let n = obj[k];\n  if ('12'.includes(String(n)[0])) sum += n;\n}\nconsole.log(sum);",
        "mode": "solution"
      }
    ],
    "id": 167
  },
  {
    "section": "Циклы",
    "title": "Практика на поиск ошибок",
    "url": "https://code.mu/ru/javascript/book/prime/loops/mistakes/",
    "tasks": [
      {
        "n": 1,
        "code": "for (let i = 0; i <= 10; i++) console.log(i);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "for (let i = 10; i >= 0; i--) console.log(i);",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "for (let i = 10; i >= 0; i--) console.log(i);",
        "mode": "solution"
      },
      {
        "n": 4,
        "code": "let i = 0;\nwhile (i <= 10) console.log(i++);",
        "mode": "solution"
      },
      {
        "n": 5,
        "code": "let res = 0;\nfor (let i = 1; i <= 10; i++) res += i;\nconsole.log(res);",
        "mode": "solution"
      },
      {
        "n": 6,
        "code": "let res = 1;\nfor (let i = 1; i <= 10; i++) res *= i;\nconsole.log(res);",
        "mode": "solution"
      },
      {
        "n": 7,
        "code": "let arr = ['1', '2', '3', '4', '5'],\n  sum = 0;\nfor (let elem of arr) sum += +elem;\nconsole.log(sum);",
        "mode": "solution"
      },
      {
        "n": 8,
        "code": "let arr = ['1', '2', '3', '4', '5'],\n  sum = 0;\nfor (let elem of arr) sum += +elem;\nconsole.log(sum);",
        "mode": "solution"
      },
      {
        "n": 9,
        "code": "let arr = ['1', '2', '3', '4', '5'],\n  sum = 0;\nfor (let elem of arr) sum += +elem;\nconsole.log(sum);",
        "mode": "solution"
      },
      {
        "n": 10,
        "code": "let arr = ['1', '2', '3', '4', '5'],\n  sum = 0;\nfor (let i = 0; i < arr.length; i++) sum += +arr[i];\nconsole.log(sum);",
        "mode": "solution"
      },
      {
        "n": 11,
        "code": "let arr = ['1', '2', '3', '4', '5'],\n  sum = 0;\nfor (let i = 0; i < arr.length; i++) sum += +arr[i];\nconsole.log(sum);",
        "mode": "solution"
      },
      {
        "n": 12,
        "code": "let arr = ['1', '2', '3', '4', '5'],\n  sum = 0;\nfor (let i = 0; i < arr.length; i++) sum += +arr[i];\nconsole.log(sum);",
        "mode": "solution"
      },
      {
        "n": 13,
        "code": "let arr = [1, 2, 3, 4, 5];\nfor (let i = 0; i < arr.length; i++) arr[i] **= 2;\nconsole.log(arr);",
        "mode": "solution"
      },
      {
        "n": 14,
        "code": "let arr = [];\nfor (let i = 1; i <= 5; i++) arr.push(i);\nconsole.log(arr);",
        "mode": "solution"
      },
      {
        "n": 15,
        "code": "let obj = { a: 1, b: 2, c: 3 },\n  sum = 0;\nfor (let k in obj) sum += obj[k];\nconsole.log(sum);",
        "mode": "solution"
      },
      {
        "n": 16,
        "code": "let obj = { a: 1, b: 2, c: 3 },\n  sum = 0;\nfor (let k in obj) sum += obj[k];\nconsole.log(sum);",
        "mode": "solution"
      },
      {
        "n": 17,
        "code": "let arr = [1, 2, 3, 4, 5],\n  res = '---';\nfor (let n of arr)\n  if (n === 3) {\n    res = '+++';\n    break;\n  }\nconsole.log(res);",
        "mode": "solution"
      },
      {
        "n": 18,
        "code": "let arr = [];\nfor (let i = 1; i <= 5; i++) arr.push(i);\nconsole.log(arr);",
        "mode": "solution"
      },
      {
        "n": 19,
        "code": "let arr = [1, 2, 3, 4, 5],\n  res = false;\nfor (let n of arr)\n  if (n === 3) {\n    res = true;\n    break;\n  }\nconsole.log(res);",
        "mode": "solution"
      },
      {
        "n": 20,
        "code": "let arr = [1, 2, 3, 4, 5];\nfor (let n of arr) if (n % 2 === 0) console.log(n);",
        "mode": "solution"
      },
      {
        "n": 21,
        "code": "let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9],\n  res = [];\nfor (let n of arr) if (n % 2 !== 0) res.push(n);\nconsole.log(res);",
        "mode": "solution"
      }
    ],
    "id": 168
  },
  {
    "section": "Циклы",
    "title": "Практика",
    "url": "https://code.mu/ru/javascript/book/prime/loops/practicum/",
    "tasks": [
      {
        "n": 1,
        "code": "for (let i = 1; i <= 100; i++) console.log(i);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "for (let i = 100; i >= 1; i--) console.log(i);",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "for (let i = 2; i <= 100; i += 2) console.log(i);",
        "mode": "solution"
      },
      {
        "n": 4,
        "code": "let arr = [];\nfor (let i = 0; i < 10; i++) arr.push('x');\nconsole.log(arr);",
        "mode": "solution"
      },
      {
        "n": 5,
        "code": "let arr = [];\nfor (let i = 1; i <= 10; i++) arr.push(i);\nconsole.log(arr);",
        "mode": "solution"
      },
      {
        "n": 6,
        "code": "let arr = [-4, 0, 2, 8, 12];\nfor (let n of arr) if (n > 0 && n < 10) console.log(n);",
        "mode": "solution"
      },
      {
        "n": 7,
        "code": "let arr = [1, 3, 5, 7],\n  flag = false;\nfor (let n of arr)\n  if (n === 5) {\n    flag = true;\n    break;\n  }\nconsole.log(flag);",
        "mode": "solution"
      },
      {
        "n": 8,
        "code": "let arr = [1, 2, 3],\n  sum = 0;\nfor (let n of arr) sum += n;\nconsole.log(sum);",
        "mode": "solution"
      },
      {
        "n": 9,
        "code": "let arr = [1, 2, 3],\n  sum = 0;\nfor (let n of arr) sum += n * n;\nconsole.log(sum);",
        "mode": "solution"
      },
      {
        "n": 10,
        "code": "let arr = [1, 2, 3],\n  sum = 0;\nfor (let n of arr) sum += n;\nconsole.log(sum / arr.length);",
        "mode": "solution"
      },
      {
        "n": 11,
        "code": "let num = 5,\n  p = 1;\nfor (let i = 1; i <= num; i++) p *= i;\nconsole.log(p);",
        "mode": "solution"
      },
      {
        "n": 12,
        "code": "let arr = [];\nfor (let i = 10; i >= 1; i--) arr.push(i);\nconsole.log(arr);",
        "mode": "solution"
      },
      {
        "n": 13,
        "code": "let arr = [-2, 5, -3, 6],\n  sum = 0;\nfor (let n of arr) if (n > 0) sum += n;\nconsole.log(sum);",
        "mode": "solution"
      },
      {
        "n": 14,
        "code": "let arr = [10, 20, 30, 50, 235, 3000];\nfor (let n of arr) if ('125'.includes(String(n)[0])) console.log(n);",
        "mode": "solution"
      },
      {
        "n": 15,
        "code": "let arr = [1, 2, 3];\nfor (let i = arr.length - 1; i >= 0; i--) console.log(arr[i]);",
        "mode": "solution"
      },
      {
        "n": 16,
        "code": "let arr = [0, 5, 2, 3, 9];\nfor (let i = 0; i < arr.length; i++) if (arr[i] === i) console.log(arr[i]);",
        "mode": "solution"
      },
      {
        "n": 17,
        "code": "let arr = [1, 2, 3];\nfor (let i = 0; i < arr.length; i++) document.write(arr[i] + '<br>');",
        "mode": "solution"
      },
      {
        "n": 18,
        "code": "let arr = [1, 2, 3];\nfor (let i = 0; i < arr.length; i++) document.write('<p>' + arr[i] + '</p>');",
        "mode": "solution"
      },
      {
        "n": 19,
        "code": "let days = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];\nfor (let i = 0; i < days.length; i++)\n  document.write(i >= 5 ? '<b>' + days[i] + '</b><br>' : days[i] + '<br>');",
        "mode": "solution"
      },
      {
        "n": 20,
        "code": "let days = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'],\n  day = (new Date().getDay() + 6) % 7;\nfor (let i = 0; i < days.length; i++)\n  document.write(i === day ? '<i>' + days[i] + '</i><br>' : days[i] + '<br>');",
        "mode": "solution"
      },
      {
        "n": 21,
        "code": "let obj = {\n  employee1: 100,\n  employee2: 200,\n  employee3: 300,\n  employee4: 400,\n  employee5: 500,\n  employee6: 600,\n  employee7: 700,\n};\nfor (let k in obj) obj[k] = Math.round(obj[k] * 1.1);\nconsole.log(obj);",
        "mode": "solution"
      },
      {
        "n": 22,
        "code": "let obj = {\n  employee1: 100,\n  employee2: 200,\n  employee3: 300,\n  employee4: 400,\n  employee5: 500,\n  employee6: 600,\n  employee7: 700,\n};\nfor (let k in obj) if (obj[k] <= 400) obj[k] = Math.round(obj[k] * 1.1);\nconsole.log(obj);",
        "mode": "solution"
      },
      {
        "n": 23,
        "code": "let a = [1, 2, 3, 4, 5],\n  b = [6, 7, 8, 9, 10],\n  obj = {};\nfor (let i = 0; i < a.length; i++) obj[a[i]] = b[i];\nconsole.log(obj);",
        "mode": "solution"
      },
      {
        "n": 24,
        "code": "let obj = { 1: 6, 2: 7, 3: 8, 4: 9, 5: 10 },\n  a = 0,\n  b = 0;\nfor (let k in obj) {\n  a += +k;\n  b += obj[k];\n}\nconsole.log(a / b);",
        "mode": "solution"
      },
      {
        "n": 25,
        "code": "let obj = { a: 1, b: 2, c: 3, d: 4, e: 5 },\n  keys = [],\n  values = [];\nfor (let k in obj) {\n  keys.push(k);\n  values.push(obj[k]);\n}\nconsole.log(keys, values);",
        "mode": "solution"
      },
      {
        "n": 26,
        "code": "let obj = { 1: 125, 2: 225, 3: 128, 4: 356, 5: 145, 6: 281, 7: 452 },\n  arr = [];\nfor (let k in obj) if ('12'.includes(String(obj[k])[0])) arr.push(obj[k]);\nconsole.log(arr);",
        "mode": "solution"
      },
      {
        "n": 27,
        "code": "let arr = ['a', 'b', 'c', 'd', 'e'],\n  obj = {};\nfor (let i = 0; i < arr.length; i++) obj[i + 1] = arr[i];\nconsole.log(obj);",
        "mode": "solution"
      },
      {
        "n": 28,
        "code": "let arr = ['a', 'b', 'c', 'd', 'e'],\n  obj = {};\nfor (let i = 0; i < arr.length; i++) obj[arr[i]] = i + 1;\nconsole.log(obj);",
        "mode": "solution"
      }
    ],
    "id": 169
  },
  {
    "section": "Многомерность",
    "title": "Многомерные массивы",
    "url": "https://code.mu/ru/javascript/book/prime/multi/arrays/",
    "tasks": [
      {
        "n": 1,
        "code": "let arr = [\n  ['a', 'b', 'c'],\n  ['d', 'e', 'f'],\n  ['g', 'h', 'i'],\n  ['j', 'k', 'l'],\n];\nconsole.log(arr[3][2], arr[1][1], arr[2][0], arr[0][0]);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let arr = [\n  [1, 2],\n  [3, 4],\n  [5, 6],\n];\nconsole.log(arr[0][0] + arr[0][1] + arr[1][0] + arr[1][1] + arr[2][0] + arr[2][1]);",
        "mode": "solution"
      }
    ],
    "id": 170
  },
  {
    "section": "Многомерность",
    "title": "Трехмерный массив",
    "url": "https://code.mu/ru/javascript/book/prime/multi/arrays-three-dimensional/",
    "tasks": [
      {
        "n": 1,
        "code": "let arr = [\n  [\n    [1, 2],\n    [3, 4],\n  ],\n  [\n    [5, 6],\n    [7, 8],\n  ],\n];\nconsole.log(\n  arr[0][0][0] +\n    arr[0][0][1] +\n    arr[0][1][0] +\n    arr[0][1][1] +\n    arr[1][0][0] +\n    arr[1][0][1] +\n    arr[1][1][0] +\n    arr[1][1][1],\n);",
        "mode": "solution"
      }
    ],
    "id": 171
  },
  {
    "section": "Многомерность",
    "title": "Произвольные массивы",
    "url": "https://code.mu/ru/javascript/book/prime/multi/arrays-arbitrary/",
    "tasks": [
      {
        "n": 1,
        "code": "let a = [\n  [1, 2, 3, [4, 5, [6, 7]]],\n  [8, [9, 10]],\n];\nconsole.log(\n  a[0][0] +\n    a[0][1] +\n    a[0][2] +\n    a[0][3][0] +\n    a[0][3][1] +\n    a[0][3][2][0] +\n    a[0][3][2][1] +\n    a[1][0] +\n    a[1][1][0] +\n    a[1][1][1],\n);",
        "mode": "solution"
      }
    ],
    "id": 172
  },
  {
    "section": "Многомерность",
    "title": "Перебор многомерных массивов",
    "url": "https://code.mu/ru/javascript/book/prime/multi/arrays-iteration/",
    "tasks": [
      {
        "n": 1,
        "code": "let a = [[1, 2, 3], [4, 5], [6]],\n  s = 0;\nfor (let row of a) for (let n of row) s += n;\nconsole.log(s);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let a = [\n    [\n      [1, 2],\n      [3, 4],\n    ],\n    [\n      [5, 6],\n      [7, 8],\n    ],\n  ],\n  s = 0;\nfor (let block of a) for (let row of block) for (let n of row) s += n;\nconsole.log(s);",
        "mode": "solution"
      }
    ],
    "id": 173
  },
  {
    "section": "Многомерность",
    "title": "Перебор через обычный for",
    "url": "https://code.mu/ru/javascript/book/prime/multi/arrays-iteration-for/",
    "tasks": [
      {
        "n": 1,
        "code": "let a = [[1, 2, 3], [4, 5], [6]],\n  b = [\n    [\n      [1, 2],\n      [3, 4],\n    ],\n    [\n      [5, 6],\n      [7, 8],\n    ],\n  ],\n  s = 0,\n  t = 0;\nfor (let i = 0; i < a.length; i++) for (let j = 0; j < a[i].length; j++) s += a[i][j];\nfor (let i = 0; i < b.length; i++)\n  for (let j = 0; j < b[i].length; j++)\n    for (let k = 0; k < b[i][j].length; k++) t += b[i][j][k];\nconsole.log(s, t);",
        "mode": "solution"
      }
    ],
    "id": 174
  },
  {
    "section": "Многомерность",
    "title": "Заполнение многомерных массивов",
    "url": "https://code.mu/ru/javascript/book/prime/multi/arrays-filling/",
    "tasks": [
      {
        "n": 1,
        "code": "let arr = [];\nfor (let i = 0; i < 3; i++) {\n  arr[i] = [];\n  for (let j = 0; j < 5; j++) arr[i].push(j + 1);\n}\nconsole.log(arr);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let arr = [];\nfor (let i = 0; i < 3; i++) {\n  arr[i] = [];\n  for (let j = 0; j < 4; j++) arr[i].push('x');\n}\nconsole.log(arr);",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "let arr = [];\nfor (let i = 0; i < 3; i++) {\n  arr[i] = [];\n  for (let j = 0; j < 2; j++) {\n    arr[i][j] = [];\n    for (let k = 1; k <= 5; k++) arr[i][j].push(k);\n  }\n}\nconsole.log(arr);",
        "mode": "solution"
      }
    ],
    "id": 175
  },
  {
    "section": "Многомерность",
    "title": "Проблемы при заполнении многомерных массивов",
    "url": "https://code.mu/ru/javascript/book/prime/multi/arrays-filling-ploblems/",
    "tasks": [
      {
        "n": 1,
        "code": "let arr = [];\nfor (let i = 0; i < 3; i++) {\n  arr[i] = [];\n  for (let j = 0; j < 5; j++) arr[i].push(j + 1);\n}\nconsole.log(arr);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let arr = [];\nfor (let i = 0; i < 3; i++) {\n  arr[i] = [];\n  for (let j = 0; j < 5; j++) arr[i].push(j + 1);\n}\nconsole.log(arr);",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "let arr = [];\nfor (let i = 0; i < 3; i++) {\n  arr[i] = [];\n  for (let j = 0; j < 5; j++) arr[i].push(j + 1);\n}\nconsole.log(arr);",
        "mode": "solution"
      },
      {
        "n": 4,
        "code": "let arr = [];\nfor (let i = 0; i < 3; i++) {\n  arr[i] = [];\n  for (let j = 0; j < 5; j++) arr[i].push(j + 1);\n}\nconsole.log(arr);",
        "mode": "solution"
      },
      {
        "n": 5,
        "code": "let arr = [];\nfor (let i = 0; i < 3; i++) {\n  arr[i] = [];\n  for (let j = 0; j < 5; j++) arr[i].push(j + 1);\n}\nconsole.log(arr);",
        "mode": "solution"
      },
      {
        "n": 6,
        "code": "let arr = [];\nfor (let i = 0; i < 3; i++) {\n  arr[i] = [];\n  for (let j = 0; j < 5; j++) arr[i].push(j + 1);\n}\nconsole.log(arr);",
        "mode": "solution"
      }
    ],
    "id": 176
  },
  {
    "section": "Многомерность",
    "title": "Заполнение многомерных массивов по порядку",
    "url": "https://code.mu/ru/javascript/book/prime/multi/arrays-filling-order/",
    "tasks": [
      {
        "n": 1,
        "code": "let arr = [],\n  k = 1;\nfor (let i = 0; i < 4; i++) {\n  arr[i] = [];\n  for (let j = 0; j < 2; j++) arr[i].push(k++);\n}\nconsole.log(arr);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let arr = [],\n  k = 1;\nfor (let i = 0; i < 4; i++) {\n  arr[i] = [];\n  for (let j = 0; j < 3; j++) arr[i].push(2 * k++);\n}\nconsole.log(arr);",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "let arr = [],\n  n = 1;\nfor (let i = 0; i < 2; i++) {\n  arr[i] = [];\n  for (let j = 0; j < 2; j++) {\n    arr[i][j] = [];\n    for (let k = 0; k < 2; k++) arr[i][j][k] = n++;\n  }\n}\nconsole.log(arr);",
        "mode": "solution"
      },
      {
        "n": 4,
        "code": "let arr = [],\n  k = 1;\nfor (let i = 0; i < 3; i++) {\n  arr[i] = [];\n  for (let j = 0; j < 3; j++) arr[i].push(k++);\n}\nconsole.log(arr);",
        "mode": "solution"
      },
      {
        "n": 5,
        "code": "let arr = [],\n  k = 1;\nfor (let i = 0; i < 3; i++) {\n  arr[i] = [];\n  for (let j = 0; j < 3; j++) arr[i].push(k++);\n}\nconsole.log(arr);",
        "mode": "solution"
      },
      {
        "n": 6,
        "code": "let arr = [],\n  k = 1;\nfor (let i = 0; i < 3; i++) {\n  arr[i] = [];\n  for (let j = 0; j < 3; j++) arr[i].push(k++);\n}\nconsole.log(arr);",
        "mode": "solution"
      },
      {
        "n": 7,
        "code": "let arr = [],\n  k = 1;\nfor (let i = 0; i < 3; i++) {\n  arr[i] = [];\n  for (let j = 0; j < 3; j++) arr[i].push(k++);\n}\nconsole.log(arr);",
        "mode": "solution"
      },
      {
        "n": 8,
        "code": "let arr = [],\n  k = 1;\nfor (let i = 0; i < 3; i++) {\n  arr[i] = [];\n  for (let j = 0; j < 3; j++) arr[i].push(k++);\n}\nconsole.log(arr);",
        "mode": "solution"
      },
      {
        "n": 9,
        "code": "let arr = [],\n  k = 1;\nfor (let i = 0; i < 3; i++) {\n  arr[i] = [];\n  for (let j = 0; j < 3; j++) arr[i].push(k++);\n}\nconsole.log(arr);",
        "mode": "solution"
      },
      {
        "n": 10,
        "code": "let arr = [],\n  k = 1;\nfor (let i = 0; i < 3; i++) {\n  arr[i] = [];\n  for (let j = 0; j < 3; j++) arr[i].push(k++);\n}\nconsole.log(arr);",
        "mode": "solution"
      },
      {
        "n": 11,
        "code": "let arr = [],\n  k = 1;\nfor (let i = 0; i < 3; i++) {\n  arr[i] = [];\n  for (let j = 0; j < 3; j++) arr[i].push(k++);\n}\nconsole.log(arr);",
        "mode": "solution"
      },
      {
        "n": 12,
        "code": "let arr = [],\n  k = 1;\nfor (let i = 0; i < 3; i++) {\n  arr[i] = [];\n  for (let j = 0; j < 3; j++) arr[i].push(k++);\n}\nconsole.log(arr);",
        "mode": "solution"
      },
      {
        "n": 13,
        "code": "let arr = [],\n  k = 1;\nfor (let i = 0; i < 3; i++) {\n  arr[i] = [];\n  for (let j = 0; j < 3; j++) arr[i].push(k++);\n}\nconsole.log(arr);",
        "mode": "solution"
      }
    ],
    "id": 177
  },
  {
    "section": "Многомерность",
    "title": "Многомерные объекты",
    "url": "https://code.mu/ru/javascript/book/prime/multi/objects/",
    "tasks": [
      {
        "n": 1,
        "code": "let obj = {\n  key1: { key1: 1, key2: 2, key3: 3 },\n  key2: { key1: 4, key2: 5, key3: 6 },\n  key3: { key1: 7, key2: 8, key3: 9 },\n};\nconsole.log(\n  obj.key1.key1 +\n    obj.key1.key2 +\n    obj.key1.key3 +\n    obj.key2.key1 +\n    obj.key2.key2 +\n    obj.key2.key3 +\n    obj.key3.key1 +\n    obj.key3.key2 +\n    obj.key3.key3,\n);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let obj = {\n  1: { 1: 'a1', 2: 'a2', 3: 'a3' },\n  2: { 1: 'b1', 2: 'b2', 3: 'b3' },\n  3: { 1: 'c1', 2: 'c2', 3: 'c3' },\n};\nconsole.log(obj[2][2], obj[3][1]);",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "let obj = { key1: { a: 1, b: 2, c: { d: 3, e: 4 }, f: 5 }, key2: { g: 6, h: 7 } };\nconsole.log(\n  obj.key1.a +\n    obj.key1.b +\n    obj.key1.c.d +\n    obj.key1.c.e +\n    obj.key1.f +\n    obj.key2.g +\n    obj.key2.h,\n);",
        "mode": "solution"
      }
    ],
    "id": 178
  },
  {
    "section": "Многомерность",
    "title": "Перебор многомерных объектов",
    "url": "https://code.mu/ru/javascript/book/prime/multi/objects-iteration/",
    "tasks": [
      {
        "n": 1,
        "code": "let obj = {\n    1: { 1: 11, 2: 12, 3: 13 },\n    2: { 1: 21, 2: 22, 3: 23 },\n    3: { 1: 24, 2: 25, 3: 26 },\n  },\n  sum = 0;\nfor (let i in obj) for (let j in obj[i]) sum += obj[i][j];\nconsole.log(sum);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let obj = {\n    1: { 1: { 1: 111, 2: 112, 3: 113 }, 2: { 1: 121, 2: 122, 3: 123 } },\n    2: { 1: { 1: 211, 2: 212, 3: 213 }, 2: { 1: 221, 2: 222, 3: 223 } },\n    3: { 1: { 1: 311, 2: 312, 3: 313 }, 2: { 1: 321, 2: 322, 3: 323 } },\n  },\n  sum = 0;\nfor (let i in obj) for (let j in obj[i]) for (let k in obj[i][j]) sum += obj[i][j][k];\nconsole.log(sum);",
        "mode": "solution"
      }
    ],
    "id": 179
  },
  {
    "section": "Многомерность",
    "title": "Многомерные структуры",
    "url": "https://code.mu/ru/javascript/book/prime/multi/structures/",
    "tasks": [
      {
        "n": 1,
        "code": "let students = {\n  group1: ['name11', 'name12', 'name13'],\n  group2: ['name21', 'name22', 'name23'],\n  group3: ['name31', 'name32', 'name33'],\n};\nconsole.log(students.group3[0]);",
        "mode": "solution"
      }
    ],
    "id": 180
  },
  {
    "section": "Многомерность",
    "title": "Перебор многомерных структур",
    "url": "https://code.mu/ru/javascript/book/prime/multi/structures-iteration/",
    "tasks": [
      {
        "n": 1,
        "code": "let data = {\n  1: ['data11', 'data12', 'data13'],\n  2: ['data21', 'data22', 'data23'],\n  3: ['data31', 'data32', 'data33'],\n  4: ['data41', 'data42', 'data43'],\n};\nfor (let k in data) for (let x of data[k]) console.log(x);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let data = [\n  { 1: 'data11', 2: 'data12', 3: 'data13' },\n  { 1: 'data21', 2: 'data22', 3: 'data33' },\n  { 1: 'data31', 2: 'data32', 3: 'data33' },\n];\nfor (let obj of data) for (let k in obj) console.log(obj[k]);",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "let data = [\n  { 1: ['data111', 'data112', 'data113'], 2: ['data121', 'data122', 'data123'] },\n  { 1: ['data211', 'data212', 'data213'], 2: ['data221', 'data222', 'data223'] },\n  { 1: ['data411', 'data412', 'data413'], 2: ['data421', 'data422', 'data423'] },\n];\nfor (let obj of data) for (let k in obj) for (let x of obj[k]) console.log(x);",
        "mode": "solution"
      }
    ],
    "id": 181
  },
  {
    "section": "Многомерность",
    "title": "Массив объектов",
    "url": "https://code.mu/ru/javascript/book/prime/multi/array-of-objects/",
    "tasks": [
      {
        "n": 1,
        "code": "let employees = [\n  { name: 'name1', salary: 300, age: 28 },\n  { name: 'name2', salary: 400, age: 29 },\n  { name: 'name3', salary: 500, age: 30 },\n];\nfor (let e of employees) console.log(e.name + ' - ' + e.salary);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let employees = [\n  { name: 'name1', salary: 300, age: 28 },\n  { name: 'name2', salary: 400, age: 29 },\n  { name: 'name3', salary: 500, age: 30 },\n];\nlet sum = 0;\nfor (let e of employees) sum += e.salary;\nconsole.log(sum);",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "let employees = [\n  { name: 'name1', salary: 300, age: 28 },\n  { name: 'name2', salary: 400, age: 29 },\n  { name: 'name3', salary: 500, age: 30 },\n  { name: 'name4', salary: 600, age: 31 },\n  { name: 'name5', salary: 700, age: 32 },\n];\nlet sum = 0;\nfor (let e of employees) if (e.age >= 30) sum += e.salary;\nconsole.log(sum);",
        "mode": "solution"
      }
    ],
    "id": 182
  },
  {
    "section": "Многомерность",
    "title": "Ключи из переменных",
    "url": "https://code.mu/ru/javascript/book/prime/multi/vars-keys/",
    "tasks": [
      {
        "n": 1,
        "code": "let affairs = {\n    2018: {\n      11: {\n        29: ['name111', 'name112', 'name113'],\n        30: ['name121', 'name122', 'name123'],\n      },\n      12: {\n        30: ['name211', 'name212', 'name213'],\n        31: ['name221', 'name222', 'name223'],\n      },\n    },\n    2019: {\n      12: {\n        29: ['name311', 'name312', 'name313'],\n        30: ['name321', 'name322', 'name323'],\n        31: ['name331', 'name332', 'name333'],\n      },\n    },\n  },\n  year = 2019,\n  month = 12,\n  day = 31;\nconsole.log(affairs[year][month][day]);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let obj = { key1: { key2: '12', key3: '13' }, key2: { key4: '24', key5: '25' } },\n  key1 = 'key2',\n  key2 = 'key4';\nconsole.log(obj[key1][key2]);",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "let obj = { key1: { key2: '12', key3: '13' }, key2: { key4: '24', key5: '25' } },\n  key1 = 'key2',\n  key2 = 'key4';\nconsole.log(obj[key1][key2]);",
        "mode": "solution"
      },
      {
        "n": 4,
        "code": "let obj = { key1: { key2: '12', key3: '13' }, key2: { key4: '24', key5: '25' } },\n  key1 = 'key2',\n  key2 = 'key4';\nconsole.log(obj[key1][key2]);",
        "mode": "solution"
      },
      {
        "n": 5,
        "code": "let obj = { key1: { key2: '12', key3: '13' }, key2: { key4: '24', key5: '25' } },\n  key1 = 'key2',\n  key2 = 'key4';\nconsole.log(obj[key1][key2]);",
        "mode": "solution"
      }
    ],
    "id": 183
  },
  {
    "section": "Многомерность",
    "title": "Добавление элементов в массивы",
    "url": "https://code.mu/ru/javascript/book/prime/multi/arrays-elements-adding/",
    "tasks": [
      {
        "n": 1,
        "code": "let employees = [\n  { name: 'name1', salary: 300, age: 28 },\n  { name: 'name2', salary: 400, age: 29 },\n  { name: 'name3', salary: 500, age: 30 },\n];\nemployees.push({ name: 'name4', salary: 600, age: 31 });\nconsole.log(employees);",
        "mode": "solution"
      }
    ],
    "id": 184
  },
  {
    "section": "Многомерность",
    "title": "Добавление элементов в объекты",
    "url": "https://code.mu/ru/javascript/book/prime/multi/objects-elements-adding/",
    "tasks": [
      {
        "n": 1,
        "code": "let affairs = {\n  '2019-12-28': ['data11', 'data12', 'data13'],\n  '2019-12-29': ['data21', 'data22', 'data23'],\n  '2019-12-30': ['data31', 'data32', 'data33'],\n};\nconsole.log(affairs);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let affairs = {\n  '2019-12-28': ['data11', 'data12', 'data13'],\n  '2019-12-29': ['data21', 'data22', 'data23'],\n  '2019-12-30': ['data31', 'data32', 'data33'],\n};\naffairs['2019-12-29'].push('data24');\nconsole.log(affairs);",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "let affairs = {\n  '2019-12-28': ['data11', 'data12', 'data13'],\n  '2019-12-29': ['data21', 'data22', 'data23'],\n  '2019-12-30': ['data31', 'data32', 'data33'],\n};\naffairs['2019-12-31'] = ['data41', 'data42'];\nconsole.log(affairs);",
        "mode": "solution"
      },
      {
        "n": 4,
        "code": "let students = {\n  group1: {\n    subgroup11: ['student111', 'student112', 'student113'],\n    subgroup12: ['student121', 'student122', 'student123'],\n  },\n  group2: {\n    subgroup21: ['student211', 'student212', 'student213'],\n    subgroup22: ['student221', 'student222', 'student223'],\n  },\n  group3: {\n    subgroup31: ['student311', 'student312', 'student313'],\n    subgroup32: ['student321', 'student322', 'student323'],\n  },\n};\nconsole.log(students);",
        "mode": "solution"
      },
      {
        "n": 5,
        "code": "let students = {\n  group1: {\n    subgroup11: ['student111', 'student112', 'student113'],\n    subgroup12: ['student121', 'student122', 'student123'],\n  },\n  group2: {\n    subgroup21: ['student211', 'student212', 'student213'],\n    subgroup22: ['student221', 'student222', 'student223'],\n  },\n  group3: {\n    subgroup31: ['student311', 'student312', 'student313'],\n    subgroup32: ['student321', 'student322', 'student323'],\n  },\n};\nstudents.group1.subgroup11.push('student114');\nconsole.log(students);",
        "mode": "solution"
      },
      {
        "n": 6,
        "code": "let students = {\n  group1: {\n    subgroup11: ['student111', 'student112', 'student113'],\n    subgroup12: ['student121', 'student122', 'student123'],\n  },\n  group2: {\n    subgroup21: ['student211', 'student212', 'student213'],\n    subgroup22: ['student221', 'student222', 'student223'],\n  },\n  group3: {\n    subgroup31: ['student311', 'student312', 'student313'],\n    subgroup32: ['student321', 'student322', 'student323'],\n  },\n};\nstudents.group1.subgroup13 = [];\nconsole.log(students);",
        "mode": "solution"
      },
      {
        "n": 7,
        "code": "let students = {\n  group1: {\n    subgroup11: ['student111', 'student112', 'student113'],\n    subgroup12: ['student121', 'student122', 'student123'],\n  },\n  group2: {\n    subgroup21: ['student211', 'student212', 'student213'],\n    subgroup22: ['student221', 'student222', 'student223'],\n  },\n  group3: {\n    subgroup31: ['student311', 'student312', 'student313'],\n    subgroup32: ['student321', 'student322', 'student323'],\n  },\n};\nstudents.group4 = { subgroup41: ['student411', 'student412'] };\nconsole.log(students);",
        "mode": "solution"
      }
    ],
    "id": 185
  },
  {
    "section": "Стандартные методы",
    "title": "Степени",
    "url": "https://code.mu/ru/javascript/book/prime/inbuilt/math/powering/",
    "tasks": [
      {
        "n": 1,
        "code": "console.log(Math.pow(2, 10));",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "console.log(Math.sqrt(245));",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "let arr = [4, 2, 5, 19, 13, 0, 10],\n  s = 0;\nfor (let i = 0; i < arr.length; i++) s += arr[i] ** 3;\nconsole.log(Math.sqrt(s));",
        "mode": "solution"
      }
    ],
    "id": 186
  },
  {
    "section": "Стандартные методы",
    "title": "Функции округления",
    "url": "https://code.mu/ru/javascript/book/prime/inbuilt/math/rounding/",
    "tasks": [
      {
        "n": 1,
        "code": "let n = Math.sqrt(379);\nconsole.log(Math.round(n), n.toFixed(1), n.toFixed(2));",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let n = Math.sqrt(587);\nconsole.log({ floor: Math.floor(n), ceil: Math.ceil(n) });",
        "mode": "solution"
      }
    ],
    "id": 187
  },
  {
    "section": "Стандартные методы",
    "title": "Экстремумы",
    "url": "https://code.mu/ru/javascript/book/prime/inbuilt/math/extremum/",
    "tasks": [
      {
        "n": 1,
        "code": "let arr = [4, -2, 5, 19, -130, 0, 10];\nconsole.log(Math.min(...arr), Math.max(...arr));",
        "mode": "solution"
      }
    ],
    "id": 188
  },
  {
    "section": "Стандартные методы",
    "title": "Рандом",
    "url": "https://code.mu/ru/javascript/book/prime/inbuilt/math/random/",
    "tasks": [
      {
        "n": 1,
        "code": "console.log(Math.floor(Math.random() * 100) + 1);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let arr = [];\nfor (let i = 0; i < 10; i++) arr.push(Math.floor(Math.random() * 100) + 1);\nconsole.log(arr);",
        "mode": "solution"
      }
    ],
    "id": 189
  },
  {
    "section": "Стандартные методы",
    "title": "Модули",
    "url": "https://code.mu/ru/javascript/book/prime/inbuilt/math/abs/",
    "tasks": [
      {
        "n": 1,
        "code": "let a = 3,\n  b = 15;\nconsole.log(Math.abs(a - b));",
        "mode": "solution"
      }
    ],
    "id": 190
  },
  {
    "section": "Стандартные методы",
    "title": "Регистр символов",
    "url": "https://code.mu/ru/javascript/book/prime/inbuilt/string/case/",
    "tasks": [
      {
        "n": 1,
        "code": "console.log('js'.toUpperCase());",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "console.log('JS'.toLowerCase());",
        "mode": "solution"
      }
    ],
    "id": 191
  },
  {
    "section": "Стандартные методы",
    "title": "Вырезание строк",
    "url": "https://code.mu/ru/javascript/book/prime/inbuilt/string/cutting/",
    "tasks": [
      {
        "n": 1,
        "code": "let str = 'i study javascript';\nconsole.log(\n  str.substr(2, 5),\n  str.substr(8),\n  str.substring(2, 7),\n  str.substring(8),\n  str.slice(2, 7),\n  str.slice(8),\n);",
        "mode": "solution"
      }
    ],
    "id": 192
  },
  {
    "section": "Стандартные методы",
    "title": "Поиск по строкам",
    "url": "https://code.mu/ru/javascript/book/prime/inbuilt/string/searching/",
    "tasks": [
      {
        "n": 1,
        "code": "let str = 'http://example.com';\nconsole.log(str.startsWith('http://'));",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let str = 'page.html';\nconsole.log(str.endsWith('.html'));",
        "mode": "solution"
      }
    ],
    "id": 193
  },
  {
    "section": "Стандартные методы",
    "title": "Замена в строках",
    "url": "https://code.mu/ru/javascript/book/prime/inbuilt/string/replacing/",
    "tasks": [
      {
        "n": 1,
        "code": "console.log('1-2-3-4-5'.replace(/-/g, '.'));",
        "mode": "solution"
      }
    ],
    "id": 194
  },
  {
    "section": "Стандартные методы",
    "title": "Разбиение строк",
    "url": "https://code.mu/ru/javascript/book/prime/inbuilt/string/splitting/",
    "tasks": [
      {
        "n": 1,
        "code": "console.log('1-2-3-4-5'.split('-'));",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "console.log('12345'.split(''));",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "console.log([1, 2, 3, 4, 5].join('-'));",
        "mode": "solution"
      }
    ],
    "id": 195
  },
  {
    "section": "Стандартные методы",
    "title": "Концевые элементы",
    "url": "https://code.mu/ru/javascript/book/prime/inbuilt/array/boundary-elements/",
    "tasks": [
      {
        "n": 1,
        "code": "let arr = [1, 2, 3];\nconsole.log(arr.shift());",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let arr = [1, 2, 3];\nconsole.log(arr.pop());",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "let arr = [1, 2, 3];\narr.push(4, 5, 6);\nconsole.log(arr);",
        "mode": "solution"
      },
      {
        "n": 4,
        "code": "let arr = [1, 2, 3];\narr.unshift(4, 5, 6);\nconsole.log(arr);",
        "mode": "solution"
      }
    ],
    "id": 196
  },
  {
    "section": "Стандартные методы",
    "title": "Части массивов",
    "url": "https://code.mu/ru/javascript/book/prime/inbuilt/array/parts/",
    "tasks": [
      {
        "n": 1,
        "code": "let arr = [1, 2, 3, 4, 5];\narr = arr.slice(0, 3);\nconsole.log(arr);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let arr = [1, 2, 3, 4, 5],\n  res = arr.slice(3);\nconsole.log(res);",
        "mode": "solution"
      }
    ],
    "id": 197
  },
  {
    "section": "Стандартные методы",
    "title": "Вырезание массивов",
    "url": "https://code.mu/ru/javascript/book/prime/inbuilt/array/cutting/",
    "tasks": [
      {
        "n": 1,
        "code": "let arr = [1, 2, 3, 4, 5];\narr.splice(1, 2);\nconsole.log(arr);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let arr = [1, 2, 3, 4, 5];\narr.splice(3, 0, 'a', 'b', 'c');\nconsole.log(arr);",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "let arr = [1, 2, 3, 4, 5];\narr.splice(1, 0, 'a', 'b');\narr.splice(6, 0, 'c');\narr.splice(8, 0, 'e');\nconsole.log(arr);",
        "mode": "solution"
      }
    ],
    "id": 198
  },
  {
    "section": "Стандартные методы",
    "title": "Поиск по массивам",
    "url": "https://code.mu/ru/javascript/book/prime/inbuilt/array/searching/",
    "tasks": [
      {
        "n": 1,
        "code": "console.log([1, 2, 3, 4, 5].includes(3));",
        "mode": "solution"
      }
    ],
    "id": 199
  },
  {
    "section": "Стандартные методы",
    "title": "Ключи объектов",
    "url": "https://code.mu/ru/javascript/book/prime/inbuilt/object/Object.keys/",
    "tasks": [
      {
        "n": 1,
        "code": "console.log(Object.keys({ a: 1, b: 2, c: 3 }));",
        "mode": "solution"
      }
    ],
    "id": 200
  },
  {
    "section": "Стандартные методы",
    "title": "Практика на поиск ошибок",
    "url": "https://code.mu/ru/javascript/book/prime/inbuilt/mistakes/",
    "tasks": [
      {
        "n": 1,
        "code": "let num = 12345,\n  arr = String(num).split(''),\n  sum = 0;\nfor (let digit of arr) sum += Number(digit);\nconsole.log(sum);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let num = 12345,\n  arr = String(num).split(''),\n  sum = 0;\nfor (let digit of arr) sum += Number(digit);\nconsole.log(sum);",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "let num = 12345,\n  arr = String(num).split(''),\n  sum = 0;\nfor (let digit of arr) sum += Number(digit);\nconsole.log(sum);",
        "mode": "solution"
      },
      {
        "n": 4,
        "code": "let num = 12345,\n  arr = String(num).split(''),\n  sum = 0;\nfor (let digit of arr) sum += Number(digit);\nconsole.log(sum);",
        "mode": "solution"
      },
      {
        "n": 5,
        "code": "let num = 12345,\n  arr = String(num).split(''),\n  prod = 1;\nfor (let digit of arr) prod *= Number(digit);\nconsole.log(prod);",
        "mode": "solution"
      }
    ],
    "id": 201
  },
  {
    "section": "Пользовательские функции",
    "title": "Введение",
    "url": "https://code.mu/ru/javascript/book/prime/functions/basis/intro/",
    "tasks": [
      {
        "n": 1,
        "code": "function func() {\n  console.log('Иван');\n}\nfunc();",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "function func() {\n  let sum = 0;\n  for (let i = 1; i <= 100; i++) sum += i;\n  console.log(sum);\n}\nfunc();",
        "mode": "solution"
      }
    ],
    "id": 202
  },
  {
    "section": "Пользовательские функции",
    "title": "Параметры функции",
    "url": "https://code.mu/ru/javascript/book/prime/functions/basis/parameters/",
    "tasks": [
      {
        "n": 1,
        "code": "function func(n) {\n  console.log(n ** 3);\n}\nfunc(3);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "function func(n) {\n  console.log(n > 0 ? '+++' : n < 0 ? '---' : '0');\n}\nfunc(-4);",
        "mode": "solution"
      }
    ],
    "id": 203
  },
  {
    "section": "Пользовательские функции",
    "title": "Несколько параметров",
    "url": "https://code.mu/ru/javascript/book/prime/functions/basis/several-parameters/",
    "tasks": [
      {
        "n": 1,
        "code": "function func(a, b, c) {\n  console.log(a + b + c);\n}\nfunc(1, 2, 3);",
        "mode": "solution"
      }
    ],
    "id": 204
  },
  {
    "section": "Пользовательские функции",
    "title": "Параметры-переменные",
    "url": "https://code.mu/ru/javascript/book/prime/functions/basis/parameters-variables/",
    "tasks": [
      {
        "n": 1,
        "code": "function func(a, b, c) {\n  console.log(a + b + c);\n}\nlet param1 = 1,\n  param2 = 2,\n  param3 = 3;\nfunc(param1, param2, param3);",
        "mode": "solution"
      }
    ],
    "id": 205
  },
  {
    "section": "Пользовательские функции",
    "title": "Инструкция return",
    "url": "https://code.mu/ru/javascript/book/prime/functions/basis/return/",
    "tasks": [
      {
        "n": 1,
        "code": "function cube(n) {\n  return n ** 3;\n}\nlet res = cube(3);\nconsole.log(res);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "function sqrt(n) {\n  return Math.sqrt(n);\n}\nconsole.log(sqrt(3) + sqrt(4));",
        "mode": "solution"
      }
    ],
    "id": 207
  },
  {
    "section": "Пользовательские функции",
    "title": "Последовательный вызов функций",
    "url": "https://code.mu/ru/javascript/book/prime/functions/basis/sequential-calling/",
    "tasks": [
      {
        "n": 1,
        "code": "function sqrt(n) {\n  return Math.sqrt(n);\n}\nfunction round(n) {\n  return n.toFixed(3);\n}\nconsole.log(round(sqrt(2)));",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "function sqrt(n) {\n  return Math.sqrt(n);\n}\nfunction sum(a, b, c) {\n  return a + b + c;\n}\nlet res = sum(sqrt(2), sqrt(3), sqrt(4));\nconsole.log(res);",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "function sqrt(n) {\n  return Math.sqrt(n);\n}\nfunction sum(a, b, c) {\n  return a + b + c;\n}\nfunction round(n) {\n  return n.toFixed(3);\n}\nlet res = round(sum(sqrt(2), sqrt(3), sqrt(4)));\nconsole.log(res);",
        "mode": "solution"
      }
    ],
    "id": 208
  },
  {
    "section": "Пользовательские функции",
    "title": "Toнкое место return",
    "url": "https://code.mu/ru/javascript/book/prime/functions/basis/return-nuance/",
    "tasks": [
      {
        "n": 1,
        "code": "function func(n) {\n  return n;\n}\nconsole.log(func(3));\nconsole.log('После return функция завершается.');",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "function func(n) {\n  return n <= 0 ? Math.abs(n) : n ** 2;\n}\nconsole.log(func(10), func(-5));\nconsole.log('Выполняется одна из ветвей.');",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "function func(n) {\n  if (n <= 0) return Math.abs(n);\n  return n ** 2;\n}\nconsole.log(func(10), func(-5));\nconsole.log('Первый return завершает функцию для отрицательных чисел.');",
        "mode": "solution"
      }
    ],
    "id": 209
  },
  {
    "section": "Пользовательские функции",
    "title": "Цикл и return",
    "url": "https://code.mu/ru/javascript/book/prime/functions/basis/return-loop/",
    "tasks": [
      {
        "n": 1,
        "code": "console.log('Исходный результат: 1 — return внутри цикла.');\nfunction func(n) {\n  let s = 0;\n  for (let i = 1; i <= n; i++) s += i;\n  return s;\n}\nconsole.log(func(5));",
        "mode": "solution"
      }
    ],
    "id": 210
  },
  {
    "section": "Пользовательские функции",
    "title": "Применение return в циклах",
    "url": "https://code.mu/ru/javascript/book/prime/functions/basis/return-loop-applying/",
    "tasks": [
      {
        "n": 1,
        "code": "function divide(n) {\n  let i = 0;\n  while (n >= 10) {\n    n /= 2;\n    i++;\n  }\n  return i;\n}\nconsole.log(divide(100));",
        "mode": "solution"
      }
    ],
    "id": 211
  },
  {
    "section": "Пользовательские функции",
    "title": "Прием работы с return",
    "url": "https://code.mu/ru/javascript/book/prime/functions/basis/return-trick/",
    "tasks": [
      {
        "n": 1,
        "code": "function func(a, b) {\n  if (a > 0 && b > 0) return a * b;\n  return a - b;\n}\nconsole.log(func(3, 4));",
        "mode": "solution"
      }
    ],
    "id": 212
  },
  {
    "section": "Пользовательские функции",
    "title": "Флаги в функциях",
    "url": "https://code.mu/ru/javascript/book/prime/functions/basis/flags/",
    "tasks": [
      {
        "n": 1,
        "code": "function allEven(arr) {\n  for (let n of arr) if (n % 2 !== 0) return false;\n  return true;\n}\nconsole.log(allEven([2, 4, 6]));",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "function oddDigits(n) {\n  for (let d of String(Math.abs(n))) if (Number(d) % 2 === 0) return false;\n  return true;\n}\nconsole.log(oddDigits(135));",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "function pair(arr) {\n  for (let i = 1; i < arr.length; i++) if (arr[i] === arr[i - 1]) return true;\n  return false;\n}\nconsole.log(pair([1, 2, 2, 3]));",
        "mode": "solution"
      }
    ],
    "id": 213
  },
  {
    "section": "Пользовательские функции",
    "title": "Логические операторы в функциях",
    "url": "https://code.mu/ru/javascript/book/prime/functions/basis/logical-operators/",
    "tasks": [
      {
        "n": 1,
        "code": "function func(a, b) {\n  return a == b;\n}\nconsole.log(func(2, 2));",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "function func(a, b) {\n  return a != b;\n}\nconsole.log(func(2, 3));",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "function func(a, b) {\n  return a + b >= 10;\n}\nconsole.log(func(4, 7));",
        "mode": "solution"
      },
      {
        "n": 4,
        "code": "function func(num) {\n  return num >= 0;\n}\nconsole.log(func(2));",
        "mode": "solution"
      }
    ],
    "id": 214
  },
  {
    "section": "Пользовательские функции",
    "title": "Советы по функциям \n\tпоработать еще",
    "url": "https://code.mu/ru/javascript/book/prime/functions/basis/advices/",
    "tasks": [
      {
        "n": 1,
        "code": "function average(arr) {\n  let res = 0;\n  for (let elem of arr) res += elem;\n  return res / arr.length;\n}\nconsole.log(average([2, 4, 6]));\nconsole.log('Название отражает среднее, а не сумму.');",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "function sum(arr) {\n  let s = 0;\n  for (let n of arr) s += n;\n  return s;\n}\nfunction ratio(a, b) {\n  return sum(a) / sum(b);\n}\nconsole.log(ratio([2, 4], [1, 2]));",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "function getProduct(arr) {\n  let res = 1;\n  for (let n of arr) res *= n;\n  return res;\n}\nconsole.log(getProduct([2, 3, 4]));",
        "mode": "solution"
      }
    ],
    "id": 215
  },
  {
    "section": "Пользовательские функции",
    "title": "Практика на поиск ошибок",
    "url": "https://code.mu/ru/javascript/book/prime/functions/basis/mistakes/",
    "tasks": [
      {
        "n": 1,
        "code": "function func1() {\n  return 3;\n}\nfunction func2() {\n  return 5;\n}\nconsole.log(func1() + func2());",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "function sum(arr) {\n  let res = 0;\n  for (let n of arr) res += n;\n  return res;\n}\nconsole.log(sum([1, 2, 3, 4, 5]));",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "let arr = [1, 2, 3, 4, 5];\nfunction func(arr) {\n  let res = 0;\n  for (let elem of arr) res += elem;\n  console.log(res);\n}\nfunc(arr);",
        "mode": "solution"
      },
      {
        "n": 4,
        "code": "function func1() {\n  return 3;\n}\nfunction func2() {\n  return 5;\n}\nconsole.log(func1() + func2());",
        "mode": "solution"
      },
      {
        "n": 5,
        "code": "function sum(arr) {\n  let res = 0;\n  for (let n of arr) res += n;\n  return res;\n}\nconsole.log(sum([1, 2, 3, 4, 5]));",
        "mode": "solution"
      },
      {
        "n": 6,
        "code": "function sum(arr) {\n  let res = 0;\n  for (let n of arr) res += n;\n  return res;\n}\nconsole.log(sum([1, 2, 3, 4, 5]));",
        "mode": "solution"
      },
      {
        "n": 7,
        "code": "function add(n) {\n  return n <= 9 ? '0' + n : n;\n}\nconsole.log(add(4), add(12));",
        "mode": "solution"
      },
      {
        "n": 8,
        "code": "function sum(arr) {\n  let res = 0;\n  for (let n of arr) res += n;\n  return res;\n}\nconsole.log(sum([1, 2, 3, 4, 5]));",
        "mode": "solution"
      },
      {
        "n": 9,
        "code": "function getDigitsSum(n) {\n  let sum = 0;\n  for (let digit of String(n)) sum += Number(digit);\n  return sum;\n}\nconsole.log(getDigitsSum(12345));",
        "mode": "solution"
      },
      {
        "n": 10,
        "code": "function isPrime(n) {\n  if (!Number.isInteger(n) || n < 2) return false;\n  for (let i = 2; i * i <= n; i++) if (n % i === 0) return false;\n  return true;\n}\nconsole.log(isPrime(13));",
        "mode": "solution"
      }
    ],
    "id": 216
  },
  {
    "section": "Пользовательские функции",
    "title": "Практика на функции",
    "url": "https://code.mu/ru/javascript/book/prime/functions/basis/practicum/",
    "tasks": [
      {
        "n": 1,
        "code": "function divisors(n) {\n  let res = [];\n  for (let i = 1; i <= n; i++) if (n % i === 0) res.push(i);\n  return res;\n}\nconsole.log(divisors(12));",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "function common(a, b) {\n  let res = [];\n  for (let i = 1; i <= Math.min(a, b); i++) if (a % i === 0 && b % i === 0) res.push(i);\n  return res;\n}\nconsole.log(common(12, 18));",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "function digitSum(n) {\n  let sum = 0;\n  for (let d of String(Math.abs(n))) sum += +d;\n  return sum;\n}\nconsole.log(digitSum(123));",
        "mode": "solution"
      },
      {
        "n": 4,
        "code": "function day() {\n  return new Date().toLocaleDateString('ru-RU', { weekday: 'long' });\n}\nconsole.log(day());",
        "mode": "solution"
      },
      {
        "n": 5,
        "code": "function day(date) {\n  return date.toLocaleDateString('ru-RU', { weekday: 'long' });\n}\nconsole.log(day(new Date(2024, 0, 1)));",
        "mode": "solution"
      },
      {
        "n": 6,
        "code": "function days(s) {\n  return s / 86400;\n}\nconsole.log(days(172800));",
        "mode": "solution"
      },
      {
        "n": 7,
        "code": "function leap(y) {\n  return y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0);\n}\nconsole.log(leap(2024));",
        "mode": "solution"
      },
      {
        "n": 8,
        "code": "function isPrime(n) {\n  if (!Number.isInteger(n) || n < 2) return false;\n  for (let i = 2; i * i <= n; i++) if (n % i === 0) return false;\n  return true;\n}\nconsole.log(isPrime(13));",
        "mode": "solution"
      }
    ],
    "id": 217
  },
  {
    "section": "Типы функций",
    "title": "Исходный код функции и результат",
    "url": "https://code.mu/ru/javascript/book/prime/functions/types/function-code-result/",
    "tasks": [
      {
        "n": 1,
        "code": "function func() {\n  return 'hello';\n}\nconsole.log(func);",
        "mode": "solution"
      }
    ],
    "id": 225
  },
  {
    "section": "Типы функций",
    "title": "Функция как переменная",
    "url": "https://code.mu/ru/javascript/book/prime/functions/types/function-as-variable/",
    "tasks": [
      {
        "n": 1,
        "code": "function func() {\n  return 'hello';\n}\nconsole.log(func());",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "function func() {\n  return 'hello';\n}\nconsole.log(func());",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "function func() {\n  return 'hello';\n}\nconsole.log(func);",
        "mode": "solution"
      },
      {
        "n": 4,
        "code": "let func = function () {\n  return 'hello';\n};\nfunc = 123;\nconsole.log(func);",
        "mode": "solution"
      }
    ],
    "id": 226
  },
  {
    "section": "Типы функций",
    "title": "Запись функции в другую переменную",
    "url": "https://code.mu/ru/javascript/book/prime/functions/types/function-to-variable/",
    "tasks": [
      {
        "n": 1,
        "code": "function func1() {\n  return 3;\n}\nconsole.log(func1());",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "function func1() {\n  return 3;\n}\nlet func2 = func1;\nconsole.log(func2);",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "function func1() {\n  return 3;\n}\nlet func2 = func1;\nconsole.log(func1() + func2());",
        "mode": "solution"
      }
    ],
    "id": 227
  },
  {
    "section": "Типы функций",
    "title": "Присваивание функций в переменные",
    "url": "https://code.mu/ru/javascript/book/prime/functions/types/function-variable-assigning/",
    "tasks": [
      {
        "n": 1,
        "code": "let func1 = function () {\n  return 1;\n};\nconsole.log(func1());",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let func2 = function () {\n  return 2;\n};\nconsole.log(func2());",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "let func1 = function () {\n    return 1;\n  },\n  func2 = function () {\n    return 2;\n  };\nconsole.log(func1() + func2());",
        "mode": "solution"
      }
    ],
    "id": 228
  },
  {
    "section": "Типы функций",
    "title": "Типы объявлений",
    "url": "https://code.mu/ru/javascript/book/prime/functions/types/declaration-types/",
    "tasks": [
      {
        "n": 1,
        "code": "console.log('Function Declaration');",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "console.log('Function Expression');",
        "mode": "solution"
      }
    ],
    "id": 230
  },
  {
    "section": "Типы функций",
    "title": "Разница объявлений функции",
    "url": "https://code.mu/ru/javascript/book/prime/functions/types/declaration-types-difference/",
    "tasks": [
      {
        "n": 1,
        "code": "func();\nfunction func() {\n  console.log('Доступна до объявления');\n}",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "try {\n  func();\n} catch (e) {\n  console.log(e.name);\n}\nlet func = function () {\n  console.log('Доступна после объявления');\n};\nfunc();",
        "mode": "solution"
      }
    ],
    "id": 231
  },
  {
    "section": "Типы функций",
    "title": "Toчка с запятой при объявлении функций",
    "url": "https://code.mu/ru/javascript/book/prime/functions/types/declaration-types-semicolon/",
    "tasks": [
      {
        "n": 1,
        "code": "let func1 = function () {\n  console.log('!');\n};\nlet func2 = function () {\n  console.log('!');\n};\nfunction func3() {\n  console.log('!');\n}\nfunc1();\nfunc2();\nfunc3();",
        "mode": "solution"
      }
    ],
    "id": 232
  },
  {
    "section": "Типы функций",
    "title": "Нюансы функциональных выражений",
    "url": "https://code.mu/ru/javascript/book/prime/functions/types/expressions-nuances/",
    "tasks": [
      {
        "n": 1,
        "code": "console.log('Function Declaration');",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "console.log('Function Expression');",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "console.log('Function Expression');",
        "mode": "solution"
      },
      {
        "n": 4,
        "code": "console.log('Function Expression');",
        "mode": "solution"
      },
      {
        "n": 5,
        "code": "console.log('Function Expression');",
        "mode": "solution"
      },
      {
        "n": 6,
        "code": "console.log('Function Expression');",
        "mode": "solution"
      },
      {
        "n": 7,
        "code": "console.log('Function Expression');",
        "mode": "solution"
      },
      {
        "n": 8,
        "code": "console.log('Function Expression');",
        "mode": "solution"
      }
    ],
    "id": 233
  },
  {
    "section": "Типы функций",
    "title": "Как проверить тип функции",
    "url": "https://code.mu/ru/javascript/book/prime/functions/types/declaration-type-check/",
    "tasks": [
      {
        "n": 1,
        "code": "console.log('Function Expression');",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "console.log('Function Expression');",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "console.log('Function Expression');",
        "mode": "solution"
      },
      {
        "n": 4,
        "code": "console.log('Function Declaration');",
        "mode": "solution"
      }
    ],
    "id": 236
  },
  {
    "section": "Типы функций",
    "title": "Выражение слева",
    "url": "https://code.mu/ru/javascript/book/prime/functions/types/left-expression/",
    "tasks": [
      {
        "n": 1,
        "code": "console.log('Function Expression');",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "console.log('Function Declaration');",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "console.log('SyntaxError');",
        "mode": "solution"
      },
      {
        "n": 4,
        "code": "console.log('SyntaxError');",
        "mode": "solution"
      },
      {
        "n": 5,
        "code": "console.log('Function Expression');",
        "mode": "solution"
      }
    ],
    "id": 237
  },
  {
    "section": "Типы функций",
    "title": "Выражение справа",
    "url": "https://code.mu/ru/javascript/book/prime/functions/types/right-expression/",
    "tasks": [
      {
        "n": 1,
        "code": "console.log('Function Declaration');",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "console.log('Function Declaration');",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "console.log('Function Expression');",
        "mode": "solution"
      },
      {
        "n": 4,
        "code": "console.log('Function Expression');",
        "mode": "solution"
      },
      {
        "n": 5,
        "code": "console.log('SyntaxError');",
        "mode": "solution"
      },
      {
        "n": 6,
        "code": "console.log('Function Declaration');",
        "mode": "solution"
      }
    ],
    "id": 238
  },
  {
    "section": "Типы функций",
    "title": "Массив с функциями",
    "url": "https://code.mu/ru/javascript/book/prime/functions/types/anonymous-functions-array/",
    "tasks": [
      {
        "n": 1,
        "code": "let arr = [\n  function () {\n    return 1;\n  },\n  function () {\n    return 2;\n  },\n  function () {\n    return 3;\n  },\n];\nconsole.log(arr);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let arr = [\n  function () {\n    return 1;\n  },\n  function () {\n    return 2;\n  },\n  function () {\n    return 3;\n  },\n];\nconsole.log(arr[2]());",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "let arr = [\n  function () {\n    return 1;\n  },\n  function () {\n    return 2;\n  },\n  function () {\n    return 3;\n  },\n];\nconsole.log(arr[0]() + arr[1]() + arr[2]());",
        "mode": "solution"
      },
      {
        "n": 4,
        "code": "let arr = [\n  function () {\n    return 1;\n  },\n  function () {\n    return 2;\n  },\n  function () {\n    return 3;\n  },\n];\nfor (let f of arr) console.log(f());",
        "mode": "solution"
      }
    ],
    "id": 239
  },
  {
    "section": "Типы функций",
    "title": "Объект с функциями",
    "url": "https://code.mu/ru/javascript/book/prime/functions/types/anonymous-functions-object/",
    "tasks": [
      {
        "n": 1,
        "code": "let obj = {\n  func1() {\n    return 1;\n  },\n  func2() {\n    return 2;\n  },\n  func3() {\n    return 3;\n  },\n};\nconsole.log(obj.func1() + obj.func2() + obj.func3());",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let obj = {\n  func1() {\n    return 1;\n  },\n  func2() {\n    return 2;\n  },\n  func3() {\n    return 3;\n  },\n};\nfor (let k in obj) console.log(obj[k]());",
        "mode": "solution"
      }
    ],
    "id": 240
  },
  {
    "section": "Типы функций",
    "title": "Применение объекта с функциями",
    "url": "https://code.mu/ru/javascript/book/prime/functions/types/anonymous-functions-object-applying/",
    "tasks": [
      {
        "n": 1,
        "code": "let obj = {\n  sum(a) {\n    return a.reduce((s, n) => s + n, 0);\n  },\n  squares(a) {\n    return a.reduce((s, n) => s + n * n, 0);\n  },\n  cubes(a) {\n    return a.reduce((s, n) => s + n ** 3, 0);\n  },\n};\nconsole.log(obj.sum([1, 2, 3]), obj.squares([1, 2, 3]), obj.cubes([1, 2, 3]));",
        "mode": "solution"
      }
    ],
    "id": 241
  },
  {
    "section": "Вложенные функции",
    "title": "Передача функций параметрами",
    "url": "https://code.mu/ru/javascript/book/prime/functions/nested/functions-as-parameters/",
    "tasks": [
      {
        "n": 1,
        "code": "function test(f1, f2, f3) {\n  return f1() + f2() + f3();\n}\nconsole.log(\n  test(\n    () => 1,\n    () => 2,\n    () => 3,\n  ),\n);",
        "mode": "solution"
      }
    ],
    "id": 242
  },
  {
    "section": "Вложенные функции",
    "title": "Именованные функции",
    "url": "https://code.mu/ru/javascript/book/prime/functions/nested/named-functions-parameters/",
    "tasks": [
      {
        "n": 1,
        "code": "function test(f1, f2, f3) {\n  return f1() + f2() + f3();\n}\nconsole.log(\n  test(\n    () => 1,\n    () => 2,\n    () => 3,\n  ),\n);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "function test(f1, f2, f3) {\n  return f1() + f2() + f3();\n}\nfunction func1() {\n  return 1;\n}\nfunction func2() {\n  return 2;\n}\nfunction func3() {\n  return 3;\n}\nconsole.log(test(func1, func2, func3));",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "function test(f1, f2, f3) {\n  return f1() + f2() + f3();\n}\nlet func1 = function () {\n    return 1;\n  },\n  func2 = function () {\n    return 2;\n  },\n  func3 = function () {\n    return 3;\n  };\nconsole.log(test(func1, func2, func3));",
        "mode": "solution"
      }
    ],
    "id": 243
  },
  {
    "section": "Вложенные функции",
    "title": "Параметры передаваемых функций",
    "url": "https://code.mu/ru/javascript/book/prime/functions/nested/passing-functions-parameters/",
    "tasks": [
      {
        "n": 1,
        "code": "function test(f) {\n  console.log(f(3));\n}\ntest(function (n) {\n  return n ** 3;\n});",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "function test(f) {\n  console.log(f(3));\n}\nfunction func(n) {\n  return n ** 3;\n}\ntest(func);",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "function test(f) {\n  console.log(f(3));\n}\nlet func = function (n) {\n  return n ** 3;\n};\ntest(func);",
        "mode": "solution"
      },
      {
        "n": 4,
        "code": "function test(f) {\n  console.log(f(2, 3));\n}\ntest(function (a, b) {\n  return a + b;\n});",
        "mode": "solution"
      }
    ],
    "id": 244
  },
  {
    "section": "Вложенные функции",
    "title": "Передача числа параметром",
    "url": "https://code.mu/ru/javascript/book/prime/functions/nested/number-as-parameter/",
    "tasks": [
      {
        "n": 1,
        "code": "function test(n, f, g) {\n  return f(n) + g(n);\n}\nconsole.log(\n  test(\n    3,\n    (n) => n * n,\n    (n) => n ** 3,\n  ),\n);",
        "mode": "solution"
      }
    ],
    "id": 245
  },
  {
    "section": "Вложенные функции",
    "title": "Применение",
    "url": "https://code.mu/ru/javascript/book/prime/functions/nested/passing-functions-applying/",
    "tasks": [
      {
        "n": 1,
        "code": "function test(arr, fn) {\n  let res = [];\n  for (let n of arr) res.push(fn(n));\n  return res;\n}\nconsole.log(test([1, 2, 3], (n) => n * n));",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "function test(arr, fn) {\n  let res = [];\n  for (let n of arr) res.push(fn(n));\n  return res;\n}\nconsole.log(test([1, 2, 3], (n) => n ** 3));",
        "mode": "solution"
      }
    ],
    "id": 246
  },
  {
    "section": "Вложенные функции",
    "title": "Внутренние функции",
    "url": "https://code.mu/ru/javascript/book/prime/functions/nested/inner-functions/",
    "tasks": [
      {
        "n": 1,
        "code": "function func(a, b) {\n  function square(n) {\n    return n * n;\n  }\n  function cube(n) {\n    return n ** 3;\n  }\n  return square(a) + cube(b);\n}\nconsole.log(func(2, 3));",
        "mode": "solution"
      }
    ],
    "id": 247
  },
  {
    "section": "Вложенные функции",
    "title": "Функция, возвращающая функцию",
    "url": "https://code.mu/ru/javascript/book/prime/functions/nested/function-returning-function/",
    "tasks": [
      {
        "n": 1,
        "code": "function func1() {\n  return () => 1;\n}\nfunction func2() {\n  return () => 2;\n}\nconsole.log(func1()() + func2()());",
        "mode": "solution"
      }
    ],
    "id": 252
  },
  {
    "section": "Вложенные функции",
    "title": "Любой уровень вложенности",
    "url": "https://code.mu/ru/javascript/book/prime/functions/nested/any-level-nesting/",
    "tasks": [
      {
        "n": 1,
        "code": "function func() {\n  return () => () => () => () => '!';\n}\nconsole.log(func()()()()());",
        "mode": "solution"
      }
    ],
    "id": 253
  },
  {
    "section": "Вложенные функции",
    "title": "Параметры возвращаемой функции",
    "url": "https://code.mu/ru/javascript/book/prime/functions/nested/returning-function-parameters/",
    "tasks": [
      {
        "n": 1,
        "code": "function func(a) {\n  return (b) => (c) => a + b + c;\n}\nconsole.log(func(2)(3)(4));",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "function func(a) {\n  return (b) => (c) => (d) => () => [a, b, c, d];\n}\nconsole.log(func(2)(3)(4)(5)());",
        "mode": "solution"
      }
    ],
    "id": 254
  },
  {
    "section": "Вложенные функции",
    "title": "Функции-коллбэки",
    "url": "https://code.mu/ru/javascript/book/prime/functions/nested/callbacks/",
    "tasks": [
      {
        "n": 1,
        "code": "function each(arr, fn) {\n  let res = [];\n  for (let elem of arr) res.push(fn(elem));\n  return res;\n}\nconsole.log(each([1, 2, 3], (n) => n * 2));",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "function each(arr, fn) {\n  let res = [];\n  for (let elem of arr) res.push(fn(elem));\n  return res;\n}\nconsole.log(each(['abc', 'def'], (str) => str.split('').reverse().join('')));",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "function each(arr, fn) {\n  let res = [];\n  for (let elem of arr) res.push(fn(elem));\n  return res;\n}\nconsole.log(each(['abc', 'def'], (str) => str[0].toUpperCase() + str.slice(1)));",
        "mode": "solution"
      }
    ],
    "id": 255
  },
  {
    "section": "Вложенные функции",
    "title": "Нюансы коллбэков",
    "url": "https://code.mu/ru/javascript/book/prime/functions/nested/callbacks-nuances/",
    "tasks": [
      {
        "n": 1,
        "code": "function each(arr, fn) {\n  let res = [];\n  for (let elem of arr) res.push(fn(elem));\n  return res;\n}\nfunction cube(n) {\n  return n ** 3;\n}\nconsole.log(each([1, 2, 3], cube));",
        "mode": "solution"
      }
    ],
    "id": 256
  },
  {
    "section": "Вложенные функции",
    "title": "Применение стрелочных функций\n\tсинх. с переводом",
    "url": "https://code.mu/ru/javascript/book/prime/functions/nested/arrow-functions-applying/",
    "tasks": [
      {
        "n": 1,
        "code": "function filter(arr, fn) {\n  let res = [];\n  for (let n of arr) if (fn(n)) res.push(n);\n  return res;\n}\nlet result = filter([1, 2, 3, 4, 5], (elem) => elem > 0);\nconsole.log(result);",
        "mode": "solution"
      }
    ],
    "id": 258
  },
  {
    "section": "Замыкания",
    "title": "Счетчик на замыканиях",
    "url": "https://code.mu/ru/javascript/book/prime/functions/closures/counter/",
    "tasks": [
      {
        "n": 1,
        "code": "function counter() {\n  let n = 0;\n  return () => console.log(++n);\n}\nlet f = counter();\nf();\nf();\nf();",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "function counter() {\n  let n = 10;\n  return () => console.log(--n);\n}\nlet f = counter();\nf();\nf();\nf();",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "function counter() {\n  let n = 10;\n  return () => console.log(n > 0 ? --n : 'Отсчёт окончен');\n}\nlet f = counter();\nfor (let i = 0; i < 12; i++) f();",
        "mode": "solution"
      }
    ],
    "id": 263
  },
  {
    "section": "IIFE",
    "title": "Множественные вызовы",
    "url": "https://code.mu/ru/javascript/book/prime/functions/IIFE/multiple-calling/",
    "tasks": [
      {
        "n": 1,
        "code": "(function () {\n  return () => () => console.log('!');\n})()()();",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "(function (a) {\n  return (b) => console.log(a + b);\n})(1)(2);",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "(function (a) {\n  return (b) => (c) => console.log(a + b + c);\n})(1)(2)(3);",
        "mode": "solution"
      }
    ],
    "id": 271
  },
  {
    "section": "IIFE",
    "title": "Замыкания и IIFE",
    "url": "https://code.mu/ru/javascript/book/prime/functions/IIFE/closures/",
    "tasks": [
      {
        "n": 1,
        "code": "let count = (function () {\n  let i = 0;\n  return () => console.log(++i);\n})();\ncount();\ncount();\ncount();",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let count = (function () {\n  let i = 0;\n  return () => {\n    i = (i % 5) + 1;\n    console.log(i);\n  };\n})();\nfor (let j = 0; j < 12; j++) count();",
        "mode": "solution"
      }
    ],
    "id": 274
  },
  {
    "section": "Рекурсия",
    "title": "Пример с параметром",
    "url": "https://code.mu/ru/javascript/book/prime/functions/recursion/example-parameter/",
    "tasks": [
      {
        "n": 1,
        "code": "function walk(arr, i = 0) {\n  if (i >= arr.length) return;\n  console.log(arr[i]);\n  walk(arr, i + 1);\n}\nwalk([1, 2, 3, 4, 5]);",
        "mode": "solution"
      }
    ],
    "id": 276
  },
  {
    "section": "Рекурсия",
    "title": "Сумма элементов массива при рекурсии",
    "url": "https://code.mu/ru/javascript/book/prime/functions/recursion/array-sum/",
    "tasks": [
      {
        "n": 1,
        "code": "function squares(arr, i = 0) {\n  return i === arr.length ? 0 : arr[i] ** 2 + squares(arr, i + 1);\n}\nconsole.log(squares([1, 2, 3, 4, 5]));",
        "mode": "solution"
      }
    ],
    "id": 277
  },
  {
    "section": "Рекурсия",
    "title": "Многомерные структуры",
    "url": "https://code.mu/ru/javascript/book/prime/functions/recursion/multi-structures/",
    "tasks": [
      {
        "n": 1,
        "code": "function walk(obj) {\n  for (let v of Object.values(obj)) {\n    if (v !== null && typeof v === 'object') walk(v);\n    else console.log(v);\n  }\n}\nwalk({\n  a: 1,\n  b: { c: 2, d: 3, e: 4 },\n  f: { g: 5, j: 6, k: { l: 7, m: { n: 8, o: 9 } } },\n});",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "function flat(a) {\n  let res = [];\n  for (let v of a)\n    if (Array.isArray(v)) res.push(...flat(v));\n    else res.push(v);\n  return res;\n}\nconsole.log(flat([1, [2, 7, 8], [3, 4, [5, [6, 7]]]]));",
        "mode": "solution"
      }
    ],
    "id": 278
  },
  {
    "section": "Рекурсия",
    "title": "Сумма элементов массива",
    "url": "https://code.mu/ru/javascript/book/prime/functions/recursion/structures-sum/",
    "tasks": [
      {
        "n": 1,
        "code": "function sum(obj) {\n  let s = 0;\n  for (let v of Object.values(obj)) s += typeof v === 'object' ? sum(v) : v;\n  return s;\n}\nconsole.log(\n  sum({\n    a: 1,\n    b: { c: 2, d: 3, e: 4 },\n    f: { g: 5, j: 6, k: { l: 7, m: { n: 8, o: 9 } } },\n  }),\n);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "function join(arr) {\n  let s = '';\n  for (let v of arr) s += Array.isArray(v) ? join(v) : v;\n  return s;\n}\nconsole.log(join(['a', ['b', 'c', 'd'], ['e', 'f', ['g', ['j', 'k']]]]));",
        "mode": "solution"
      }
    ],
    "id": 279
  },
  {
    "section": "Рекурсия",
    "title": "Манипуляции со структурами",
    "url": "https://code.mu/ru/javascript/book/prime/functions/recursion/structures-manipulations/",
    "tasks": [
      {
        "n": 1,
        "code": "function square(arr) {\n  return arr.map((v) => (Array.isArray(v) ? square(v) : v ** 2));\n}\nconsole.log(square([1, [2, 7, 8], [3, 4], [5, [6, 7]]]));",
        "mode": "solution"
      }
    ],
    "id": 280
  },
  {
    "section": "Перебирающие методы",
    "title": "Метод map",
    "url": "https://code.mu/ru/javascript/book/prime/enumeration/map/",
    "tasks": [
      {
        "n": 1,
        "code": "console.log([1, 4, 9].map((n) => Math.sqrt(n)));",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "console.log(['a', 'bc'].map((s) => s + '!'));",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "console.log(['abc', 'def'].map((s) => s.split('').reverse().join('')));",
        "mode": "solution"
      },
      {
        "n": 4,
        "code": "console.log(['123', '456', '789'].map((s) => s.split('').map(Number)));",
        "mode": "solution"
      },
      {
        "n": 5,
        "code": "console.log([1, 2, 3, 4].map((n, i) => n * i));",
        "mode": "solution"
      }
    ],
    "id": 281
  },
  {
    "section": "Перебирающие методы",
    "title": "Метод forEach",
    "url": "https://code.mu/ru/javascript/book/prime/enumeration/forEach/",
    "tasks": [
      {
        "n": 1,
        "code": "let sum = 0;\n[1, 2, 3].forEach((n) => (sum += n * n));\nconsole.log(sum);",
        "mode": "solution"
      }
    ],
    "id": 282
  },
  {
    "section": "Перебирающие методы",
    "title": "Метод filter",
    "url": "https://code.mu/ru/javascript/book/prime/enumeration/filter/",
    "tasks": [
      {
        "n": 1,
        "code": "console.log([-2, 0, 3, 5].filter((n) => n > 0));",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "console.log([-2, 0, 3, 5].filter((n) => n < 0));",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "console.log([-2, 0, 3, 5, 12].filter((n) => n > 0 && n < 10));",
        "mode": "solution"
      },
      {
        "n": 4,
        "code": "console.log(['abc', 'abcdef', 'javascript'].filter((s) => s.length > 5));",
        "mode": "solution"
      },
      {
        "n": 5,
        "code": "console.log([10, 20, 30, 40].filter((n, i) => n * i < 30));",
        "mode": "solution"
      },
      {
        "n": 6,
        "code": "console.log([1, 2, [3, 4], 5, [6, 7]].filter((v) => !Array.isArray(v)));",
        "mode": "solution"
      }
    ],
    "id": 283
  },
  {
    "section": "Перебирающие методы",
    "title": "Метод every",
    "url": "https://code.mu/ru/javascript/book/prime/enumeration/every/",
    "tasks": [
      {
        "n": 1,
        "code": "console.log([1, 2, 3].every((n) => n > 0));",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "console.log([1, 2, 3].every((n, i) => n * i < 30));",
        "mode": "solution"
      }
    ],
    "id": 284
  },
  {
    "section": "Перебирающие методы",
    "title": "Метод some",
    "url": "https://code.mu/ru/javascript/book/prime/enumeration/some/",
    "tasks": [
      {
        "n": 1,
        "code": "console.log([-2, 3, -4].some((n) => n > 0));",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "console.log([10, 20, 30].some((n, i) => n * i > 30));",
        "mode": "solution"
      }
    ],
    "id": 285
  },
  {
    "section": "Оператор spread",
    "title": "Введение",
    "url": "https://code.mu/ru/javascript/book/prime/spread/intro/",
    "tasks": [
      {
        "n": 1,
        "code": "let arr = [1, 2, 3, 4, 5];\nfunction func(a, b, c, d, e) {\n  return a + b + c + d + e;\n}\nconsole.log(func(...arr));",
        "mode": "solution"
      }
    ],
    "id": 288
  },
  {
    "section": "Оператор spread",
    "title": "Экстремальные значения массива",
    "url": "https://code.mu/ru/javascript/book/prime/spread/extreme-array-values/",
    "tasks": [
      {
        "n": 1,
        "code": "let arr = [5, 2, -1, 8];\nconsole.log(Math.min(...arr));",
        "mode": "solution"
      }
    ],
    "id": 290
  },
  {
    "section": "Оператор rest",
    "title": "Сумма цифр",
    "url": "https://code.mu/ru/javascript/book/prime/rest/digits-sum/",
    "tasks": [
      {
        "n": 1,
        "code": "function average(...arr) {\n  return arr.reduce((s, n) => s + n, 0) / arr.length;\n}\nconsole.log(average(1, 2, 3, 4));",
        "mode": "solution"
      }
    ],
    "id": 295
  },
  {
    "section": "Деструктуризация",
    "title": "Деструктуризация массивов",
    "url": "https://code.mu/ru/javascript/book/prime/destructuring/arrays/intro/",
    "tasks": [
      {
        "n": 1,
        "code": "let [name, surname, department, position, salary] = [\n  'John',\n  'Smit',\n  'development',\n  'programmer',\n  2000,\n];\nconsole.log(name, surname, department, position, salary);",
        "mode": "solution"
      }
    ],
    "id": 298
  },
  {
    "section": "Деструктуризация",
    "title": "Массив из функции",
    "url": "https://code.mu/ru/javascript/book/prime/destructuring/arrays/function-result/",
    "tasks": [
      {
        "n": 1,
        "code": "function func() {\n  return ['John', 'Smit', 'development', 'programmer', 2000];\n}\nlet [name, surname, department, position, salary] = func();\nconsole.log(name, surname, department, position, salary);",
        "mode": "solution"
      }
    ],
    "id": 299
  },
  {
    "section": "Деструктуризация",
    "title": "Пропуск элементов массива",
    "url": "https://code.mu/ru/javascript/book/prime/destructuring/arrays/skip-elements/",
    "tasks": [
      {
        "n": 1,
        "code": "let [, , department, position] = ['John', 'Smit', 'development', 'programmer', 2000];\nconsole.log(department, position);",
        "mode": "solution"
      }
    ],
    "id": 300
  },
  {
    "section": "Деструктуризация",
    "title": "Остаток массива",
    "url": "https://code.mu/ru/javascript/book/prime/destructuring/arrays/rest/",
    "tasks": [
      {
        "n": 1,
        "code": "let [name, surname, ...info] = ['John', 'Smit', 'development', 'programmer', 2000];\nconsole.log(name, surname, info);",
        "mode": "solution"
      }
    ],
    "id": 302
  },
  {
    "section": "Деструктуризация",
    "title": "Значения по умолчанию для массивов",
    "url": "https://code.mu/ru/javascript/book/prime/destructuring/arrays/default-values/",
    "tasks": [
      {
        "n": 1,
        "code": "let [name, surname, department, position = 'trainee'] = [\n  'John',\n  'Smit',\n  'development',\n  'programmer',\n];\nconsole.log(name, surname, department, position);",
        "mode": "solution"
      }
    ],
    "id": 303
  },
  {
    "section": "Деструктуризация",
    "title": "Функции по умолчанию для массивов",
    "url": "https://code.mu/ru/javascript/book/prime/destructuring/arrays/functions-default-values/",
    "tasks": [
      {
        "n": 1,
        "code": "let [\n  year = new Date().getFullYear(),\n  month = new Date().getMonth() + 1,\n  day = new Date().getDate(),\n] = [];\nconsole.log(year, month, day);",
        "mode": "solution"
      }
    ],
    "id": 304
  },
  {
    "section": "Деструктуризация",
    "title": "Деструктуризация объектов",
    "url": "https://code.mu/ru/javascript/book/prime/destructuring/objects/intro/",
    "tasks": [
      {
        "n": 1,
        "code": "let { color, width, height } = { color: 'red', width: 400, height: 500 };\nconsole.log(color, width, height);",
        "mode": "solution"
      }
    ],
    "id": 306
  },
  {
    "section": "Деструктуризация",
    "title": "Имена переменных для объектов",
    "url": "https://code.mu/ru/javascript/book/prime/destructuring/objects/variables-names/",
    "tasks": [
      {
        "n": 1,
        "code": "let { color: c, width: w, height: h } = { color: 'red', width: 400, height: 500 };\nconsole.log(c, w, h);",
        "mode": "solution"
      }
    ],
    "id": 307
  },
  {
    "section": "Деструктуризация",
    "title": "Значения по умолчанию для объектов",
    "url": "https://code.mu/ru/javascript/book/prime/destructuring/objects/default-values/",
    "tasks": [
      {
        "n": 1,
        "code": "let { color = 'black', width, height } = { width: 400, height: 500 };\nconsole.log(color, width, height);",
        "mode": "solution"
      }
    ],
    "id": 308
  },
  {
    "section": "Деструктуризация",
    "title": "Переменные и значения по умолчанию для объектов",
    "url": "https://code.mu/ru/javascript/book/prime/destructuring/objects/variables-default-values/",
    "tasks": [
      {
        "n": 1,
        "code": "let { color: c = 'black', width: w, height: h } = { width: 400, height: 500 };\nconsole.log(c, w, h);",
        "mode": "solution"
      }
    ],
    "id": 309
  },
  {
    "section": "Деструктуризация",
    "title": "Параметры функций",
    "url": "https://code.mu/ru/javascript/book/prime/destructuring/function-parameters/",
    "tasks": [
      {
        "n": 1,
        "code": "function func([name, surname, department, position, salary]) {\n  console.log(name, surname, department, position, salary);\n}\nfunc(['John', 'Smit', 'development', 'programmer', 2000]);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "function func([name, surname, info]) {\n  console.log(name, surname, info);\n}\nfunc(['John', 'Smit', 'development', 'programmer', 2000]);",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "function func([name, surname, department, position = 'junior']) {\n  console.log(name, surname, department, position);\n}\nfunc(['John', 'Smit', 'development']);",
        "mode": "solution"
      },
      {
        "n": 4,
        "code": "function func(department, [name, surname], [year, month, day]) {\n  console.log(department, name, surname, year, month, day);\n}\nfunc('development', ['John', 'Smit'], [2018, 12, 31]);",
        "mode": "solution"
      }
    ],
    "id": 311
  },
  {
    "section": "Деструктуризация",
    "title": "Деструктуризация oбъектов параметров функций",
    "url": "https://code.mu/ru/javascript/book/prime/destructuring/function-parameters-objects/",
    "tasks": [
      {
        "n": 1,
        "code": "function func({ color, width, height }) {\n  console.log(color, width, height);\n}\nfunc({ color: 'red', width: 400, height: 500 });",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "function func({ color = 'black', width, height }) {\n  console.log(color, width, height);\n}\nfunc({ color: 'red', width: 400, height: 500 });",
        "mode": "solution"
      }
    ],
    "id": 312
  },
  {
    "section": "Время",
    "title": "Работа с объектом Date",
    "url": "https://code.mu/ru/javascript/book/prime/time/object-Date/",
    "tasks": [
      {
        "n": 1,
        "code": "console.log(new Date().getDate());",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "console.log(new Date().getMonth() + 1);",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "console.log(new Date().getFullYear());",
        "mode": "solution"
      }
    ],
    "id": 313
  },
  {
    "section": "Время",
    "title": "Форматирование",
    "url": "https://code.mu/ru/javascript/book/prime/time/formatting/",
    "tasks": [
      {
        "n": 1,
        "code": "let d = new Date();\nfunction pad(n) {\n  return String(n).padStart(2, '0');\n}\nconsole.log(\n  pad(d.getHours()) +\n    ':' +\n    pad(d.getMinutes()) +\n    ':' +\n    pad(d.getSeconds()) +\n    ' ' +\n    pad(d.getDate()) +\n    '.' +\n    pad(d.getMonth() + 1) +\n    '.' +\n    d.getFullYear(),\n);",
        "mode": "solution"
      }
    ],
    "id": 314
  },
  {
    "section": "Время",
    "title": "Смена формата даты",
    "url": "https://code.mu/ru/javascript/book/prime/time/format-changing/",
    "tasks": [
      {
        "n": 1,
        "code": "let date = '2025-01-20';\nconsole.log(date.split('-').reverse().join('.'));",
        "mode": "solution"
      }
    ],
    "id": 315
  },
  {
    "section": "Время",
    "title": "Получение дня недели",
    "url": "https://code.mu/ru/javascript/book/prime/time/weekday-getting/",
    "tasks": [
      {
        "n": 1,
        "code": "console.log(new Date().getDay());",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let n = new Date().getDay();\nconsole.log(n === 0 || n === 6 ? 'Выходной' : 'Рабочий');",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "console.log((7 - new Date().getDay()) % 7);",
        "mode": "solution"
      }
    ],
    "id": 316
  },
  {
    "section": "Время",
    "title": "Вывод даты словом",
    "url": "https://code.mu/ru/javascript/book/prime/time/word-output/",
    "tasks": [
      {
        "n": 1,
        "code": "let months = [\n  'янв',\n  'фев',\n  'мар',\n  'апр',\n  'май',\n  'июн',\n  'июл',\n  'авг',\n  'сен',\n  'окт',\n  'ноя',\n  'дек',\n];\nconsole.log(months[new Date().getMonth()]);",
        "mode": "solution"
      }
    ],
    "id": 317
  },
  {
    "section": "Время",
    "title": "Установка времени",
    "url": "https://code.mu/ru/javascript/book/prime/time/time-setting/",
    "tasks": [
      {
        "n": 1,
        "code": "let date = prompt('Дата рождения (ГГГГ-ММ-ДД)', '2005-01-01');\nlet [y, m, d] = date.split('-').map(Number);\nconsole.log(new Date(y, m - 1, d).toLocaleDateString('ru-RU', { weekday: 'long' }));",
        "mode": "solution"
      }
    ],
    "id": 318
  },
  {
    "section": "Время",
    "title": "Формат timestamp",
    "url": "https://code.mu/ru/javascript/book/prime/time/timestamp-format/",
    "tasks": [
      {
        "n": 1,
        "code": "console.log(new Date(2025, 0, 1).getTime());",
        "mode": "solution"
      }
    ],
    "id": 319
  },
  {
    "section": "Время",
    "title": "Разность между timestamp",
    "url": "https://code.mu/ru/javascript/book/prime/time/timestamp-difference/",
    "tasks": [
      {
        "n": 1,
        "code": "console.log((Date.UTC(2000, 0, 10) - Date.UTC(1988, 2, 1)) / 86400000);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let birth = new Date(prompt('Дата рождения', '2005-01-01')),\n  now = new Date();\nlet months =\n  (now.getFullYear() - birth.getFullYear()) * 12 +\n  now.getMonth() -\n  birth.getMonth() -\n  (now.getDate() < birth.getDate() ? 1 : 0);\nconsole.log(months);",
        "mode": "solution"
      }
    ],
    "id": 320
  },
  {
    "section": "Время",
    "title": "Разность объектов с датами",
    "url": "https://code.mu/ru/javascript/book/prime/time/objects-difference/",
    "tasks": [
      {
        "n": 1,
        "code": "let a = new Date(2000, 8, 1),\n  b = new Date(2010, 1, 15);\nconsole.log(b - a);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let a = new Date(2000, 8, 1),\n  b = new Date(2010, 1, 15);\nconsole.log((b - a) / 86400000);",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "let a = new Date(2000, 8, 1),\n  b = new Date(2010, 1, 15);\nconsole.log((b.getFullYear() - a.getFullYear()) * 12 + b.getMonth() - a.getMonth());",
        "mode": "solution"
      },
      {
        "n": 4,
        "code": "let a = new Date(2000, 8, 1),\n  b = new Date(2010, 1, 15);\nconsole.log((b - a) / (365.2425 * 86400000));",
        "mode": "solution"
      }
    ],
    "id": 321
  },
  {
    "section": "Время",
    "title": "Автоматическая корректировка дат",
    "url": "https://code.mu/ru/javascript/book/prime/time/auto-adjustment/",
    "tasks": [
      {
        "n": 1,
        "code": "let date = new Date(2018, 1, 35);\nconsole.log(date.toLocaleString('ru-RU'));",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let date = new Date(2018, 15, 1);\nconsole.log(date.toLocaleString('ru-RU'));",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "let date = new Date(2018, 3, 31);\nconsole.log(date.toLocaleString('ru-RU'));",
        "mode": "solution"
      },
      {
        "n": 4,
        "code": "let date = new Date(2018, 1, 31);\nconsole.log(date.toLocaleString('ru-RU'));",
        "mode": "solution"
      },
      {
        "n": 5,
        "code": "let date = new Date(2018, 12, 33);\nconsole.log(date.toLocaleString('ru-RU'));",
        "mode": "solution"
      },
      {
        "n": 6,
        "code": "let date = new Date(2018, 33, 33);\nconsole.log(date.toLocaleString('ru-RU'));",
        "mode": "solution"
      },
      {
        "n": 7,
        "code": "let date = new Date(2018, 5, 0);\nconsole.log(date.toLocaleString('ru-RU'));",
        "mode": "solution"
      },
      {
        "n": 8,
        "code": "let date = new Date(2018, 0, 0);\nconsole.log(date.toLocaleString('ru-RU'));",
        "mode": "solution"
      },
      {
        "n": 9,
        "code": "let date = new Date(2018, -12, -33);\nconsole.log(date.toLocaleString('ru-RU'));",
        "mode": "solution"
      },
      {
        "n": 10,
        "code": "let date = new Date(2018, 0, 1, 23, 0, 60);\nconsole.log(date.toLocaleString('ru-RU'));",
        "mode": "solution"
      },
      {
        "n": 11,
        "code": "let date = new Date(2018, 0, 1, 23, 60, 0);\nconsole.log(date.toLocaleString('ru-RU'));",
        "mode": "solution"
      },
      {
        "n": 12,
        "code": "let date = new Date(2018, 0, 1, 100, 100, 100);\nconsole.log(date.toLocaleString('ru-RU'));",
        "mode": "solution"
      }
    ],
    "id": 322
  },
  {
    "section": "Время",
    "title": "Нахождение последнего дня месяца",
    "url": "https://code.mu/ru/javascript/book/prime/time/month-last-day/",
    "tasks": [
      {
        "n": 1,
        "code": "function lastDay(month, year) {\n  return new Date(year, month, 0).getDate();\n}\nconsole.log(lastDay(5, 2025));",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "console.log(new Date(2025, 5, 0).toLocaleDateString('ru-RU', { weekday: 'long' }));",
        "mode": "solution"
      }
    ],
    "id": 323
  },
  {
    "section": "Время",
    "title": "Определение високосного года",
    "url": "https://code.mu/ru/javascript/book/prime/time/leap-year/",
    "tasks": [
      {
        "n": 1,
        "code": "function isLeap(y) {\n  return y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0);\n}\nconsole.log(isLeap(2024), isLeap(2025));",
        "mode": "solution"
      }
    ],
    "id": 324
  },
  {
    "section": "Время",
    "title": "Проверка корректности",
    "url": "https://code.mu/ru/javascript/book/prime/time/correctness/",
    "tasks": [
      {
        "n": 1,
        "code": "function checkDate(y, m, d) {\n  let date = new Date(y, m, d);\n  return date.getFullYear() === y && date.getMonth() === m && date.getDate() === d;\n}\nconsole.log(checkDate(2025, 0, 31), checkDate(2025, 0, 32));",
        "mode": "solution"
      }
    ],
    "id": 325
  },
  {
    "section": "Время",
    "title": "Получение дня текущего года",
    "url": "https://code.mu/ru/javascript/book/prime/time/moments/day-current-year/",
    "tasks": [
      {
        "n": 1,
        "code": "console.log(\n  new Date(new Date().getFullYear(), 11, 31).toLocaleDateString('ru-RU', {\n    weekday: 'long',\n  }),\n);",
        "mode": "solution"
      }
    ],
    "id": 326
  },
  {
    "section": "Время",
    "title": "День следующего или предыдущего месяца",
    "url": "https://code.mu/ru/javascript/book/prime/time/moments/day-current-month/",
    "tasks": [
      {
        "n": 1,
        "code": "console.log(new Date(2025, -1, 1).toLocaleDateString('ru-RU'));\nconsole.log('Месяц автоматически перейдёт в декабрь прошлого года.');",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let d = new Date();\nconsole.log(\n  new Date(d.getFullYear(), d.getMonth() - 1, d.getDate()).toLocaleDateString('ru-RU', {\n    weekday: 'long',\n  }),\n);",
        "mode": "solution"
      }
    ],
    "id": 327
  },
  {
    "section": "Время",
    "title": "День следующего или предыдущего года",
    "url": "https://code.mu/ru/javascript/book/prime/time/moments/day-sibling-year/",
    "tasks": [
      {
        "n": 1,
        "code": "let d = new Date();\nconsole.log(\n  new Date(d.getFullYear() + 1, 11, 31).toLocaleDateString('ru-RU', { weekday: 'long' }),\n);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let d = new Date();\nconsole.log(\n  new Date(d.getFullYear() + 1, d.getMonth(), d.getDate()).toLocaleDateString('ru-RU', {\n    weekday: 'long',\n  }),\n);",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "let d = new Date();\nconsole.log(\n  new Date(d.getFullYear() - 1, d.getMonth(), d.getDate()).toLocaleDateString('ru-RU', {\n    weekday: 'long',\n  }),\n);",
        "mode": "solution"
      }
    ],
    "id": 328
  },
  {
    "section": "Время",
    "title": "Разность моментов",
    "url": "https://code.mu/ru/javascript/book/prime/time/moments/difference-points/",
    "tasks": [
      {
        "n": 1,
        "code": "let y = new Date().getFullYear();\nconsole.log((Date.UTC(y, 8, 10) - Date.UTC(y, 0, 1)) / 86400000);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let d = new Date(),\n  y = d.getFullYear(),\n  m = d.getMonth();\nconsole.log((Date.UTC(y, m + 1, 10) - Date.UTC(y, m, 20)) / 86400000);",
        "mode": "solution"
      }
    ],
    "id": 329
  },
  {
    "section": "Время",
    "title": "Момент времени дня",
    "url": "https://code.mu/ru/javascript/book/prime/time/moments/points-day/",
    "tasks": [
      {
        "n": 1,
        "code": "let d = new Date(),\n  a = new Date(d.getFullYear(), d.getMonth(), d.getDate() - 1, 12);\nconsole.log((d - a) / 3600000);",
        "mode": "solution"
      }
    ],
    "id": 330
  },
  {
    "section": "Время",
    "title": "Начало дня",
    "url": "https://code.mu/ru/javascript/book/prime/time/moments/day-beginning/",
    "tasks": [
      {
        "n": 1,
        "code": "let d = new Date(),\n  a = new Date(d.getFullYear(), d.getMonth(), d.getDate());\nconsole.log((d - a) / 3600000);",
        "mode": "solution"
      }
    ],
    "id": 331
  },
  {
    "section": "Время",
    "title": "Конец дня",
    "url": "https://code.mu/ru/javascript/book/prime/time/moments/day-end/",
    "tasks": [
      {
        "n": 1,
        "code": "let d = new Date(),\n  a = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1);\nconsole.log((a - d) / 3600000);",
        "mode": "solution"
      }
    ],
    "id": 332
  },
  {
    "section": "Время",
    "title": "Циклическая проверка моментов времени",
    "url": "https://code.mu/ru/javascript/book/prime/time/moments/loop-check/",
    "tasks": [
      {
        "n": 1,
        "code": "let count = 0;\nfor (let y = 2000; y <= new Date().getFullYear(); y++) {\n  let day = new Date(y, 0, 1).getDay();\n  if (day === 0 || day === 6) count++;\n}\nconsole.log(count);",
        "mode": "solution"
      }
    ],
    "id": 333
  },
  {
    "section": "Время",
    "title": "Практика на получение моментов времени",
    "url": "https://code.mu/ru/javascript/book/prime/time/moments/practucum/",
    "tasks": [
      {
        "n": 1,
        "code": "let d = new Date(),\n  a = new Date(d.getFullYear(), d.getMonth(), d.getDate());\nconsole.log(Math.floor((d - a) / 1000));",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let d = new Date(),\n  a = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1);\nconsole.log(Math.floor((a - d) / 1000));",
        "mode": "solution"
      },
      {
        "n": 3,
        "code": "let d = new Date(),\n  a = new Date(d.getFullYear() + 1, 0, 1);\nconsole.log(Math.ceil((a - d) / 86400000));",
        "mode": "solution"
      },
      {
        "n": 4,
        "code": "let y = new Date().getFullYear(),\n  n = 0;\nfor (let m = 0; m < 12; m++) if (new Date(y, m, 13).getDay() === 5) n++;\nconsole.log(n);",
        "mode": "solution"
      },
      {
        "n": 5,
        "code": "let d = new Date();\nd.setMonth(d.getMonth() - 3);\nconsole.log(d.getFullYear());",
        "mode": "solution"
      },
      {
        "n": 6,
        "code": "let d = new Date();\nconsole.log(\n  new Date(d.getFullYear(), d.getMonth() + 1, 0).toLocaleDateString('ru-RU', {\n    weekday: 'long',\n  }),\n);",
        "mode": "solution"
      },
      {
        "n": 7,
        "code": "function isLeap(y) {\n  return y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0);\n}\nconsole.log(isLeap(new Date().getFullYear()));",
        "mode": "solution"
      },
      {
        "n": 8,
        "code": "function isLeap(y) {\n  return y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0);\n}\nlet y = new Date().getFullYear() - 1;\nwhile (!isLeap(y)) y--;\nconsole.log(y);",
        "mode": "solution"
      },
      {
        "n": 9,
        "code": "function isLeap(y) {\n  return y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0);\n}\nlet y = new Date().getFullYear() + 1;\nwhile (!isLeap(y)) y++;\nconsole.log(y);",
        "mode": "solution"
      }
    ],
    "id": 334
  },
  {
    "section": "Время",
    "title": "Строковое сравнение",
    "url": "https://code.mu/ru/javascript/book/prime/time/string-comparison/",
    "tasks": [
      {
        "n": 1,
        "code": "let date1 = '2020-11-30',\n  date2 = '2020-12-01';\nconsole.log(date1 > date2 ? date1 : date1 < date2 ? date2 : 'Равны');",
        "mode": "solution"
      }
    ],
    "id": 335
  },
  {
    "section": "Время",
    "title": "Сравнение даты без года",
    "url": "https://code.mu/ru/javascript/book/prime/time/comparison-without-year/",
    "tasks": [
      {
        "n": 1,
        "code": "let date1 = '09-21',\n  date2 = '09-23';\nconsole.log(date1 > date2 ? date1 : date1 < date2 ? date2 : 'Равны');",
        "mode": "solution"
      }
    ],
    "id": 336
  },
  {
    "section": "Время",
    "title": "Попадание даты в промежуток",
    "url": "https://code.mu/ru/javascript/book/prime/time/interval-hitting/",
    "tasks": [
      {
        "n": 1,
        "code": "let date = '04-15',\n  limits = [\n    ['01-20', 'Водолей'],\n    ['02-19', 'Рыбы'],\n    ['03-21', 'Овен'],\n    ['04-20', 'Телец'],\n    ['05-21', 'Близнецы'],\n    ['06-22', 'Рак'],\n    ['07-23', 'Лев'],\n    ['08-23', 'Дева'],\n    ['09-23', 'Весы'],\n    ['10-23', 'Скорпион'],\n    ['11-22', 'Стрелец'],\n    ['12-22', 'Козерог'],\n  ];\nlet sign = 'Козерог';\nfor (let [start, name] of limits) if (date >= start) sign = name;\nconsole.log(sign);",
        "mode": "solution"
      }
    ],
    "id": 337
  },
  {
    "section": "Время",
    "title": "Сравнение объектов с датой",
    "url": "https://code.mu/ru/javascript/book/prime/time/objects-comparing/",
    "tasks": [
      {
        "n": 1,
        "code": "let d = new Date(),\n  noon = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 12);\nconsole.log(d >= noon ? 'Полдень уже наступил' : 'Полдень ещё не наступил');",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "let d = new Date(),\n  mid = new Date(d.getFullYear(), d.getMonth(), 15);\nconsole.log(d >= mid ? '15-е число наступило' : 'Ещё не 15-е');",
        "mode": "solution"
      }
    ],
    "id": 338
  },
  {
    "section": "Введение в DOM",
    "title": "Введение",
    "url": "https://code.mu/ru/javascript/book/prime/dom/basis/intro/",
    "tasks": [
      {
        "n": 1,
        "code": "console.log('Скрипт загружен');",
        "mode": "solution",
        "html": "<p>Первый HTML-документ с JavaScript.</p>"
      }
    ],
    "id": 339
  },
  {
    "section": "Введение в DOM",
    "title": "Получение DOM элементов",
    "url": "https://code.mu/ru/javascript/book/prime/dom/basis/element-getting/",
    "tasks": [
      {
        "n": 1,
        "code": "let elem1 = document.querySelector('#elem1'),\n  elem2 = document.querySelector('#elem2'),\n  elem3 = document.querySelector('#elem3');\nconsole.log(elem1.textContent, elem2.textContent, elem3.textContent);",
        "mode": "solution",
        "html": "<p id=\"elem1\">1</p><p id=\"elem2\">2</p><p id=\"elem3\">3</p>"
      }
    ],
    "id": 341
  },
  {
    "section": "Введение в DOM",
    "title": "Сложные селекторы DOM элемента",
    "url": "https://code.mu/ru/javascript/book/prime/dom/basis/element-getting-advanced-selectors/",
    "tasks": [
      {
        "n": 1,
        "code": "console.log(document.querySelector('#block p').textContent);",
        "mode": "solution",
        "html": "<div id=\"block\"><p>1</p><p>2</p></div>"
      },
      {
        "n": 2,
        "code": "console.log(document.querySelector('.block p').textContent);",
        "mode": "solution",
        "html": "<div class=\"block\"><p>1</p><p>2</p></div>"
      },
      {
        "n": 3,
        "code": "console.log(document.querySelector('p.www').textContent);",
        "mode": "solution",
        "html": "<p class=\"www\">text</p><p class=\"www\">text</p>"
      }
    ],
    "id": 342
  },
  {
    "section": "Введение в DOM",
    "title": "Привязывание обработчиков",
    "url": "https://code.mu/ru/javascript/book/prime/dom/basis/events-handlers-binding/",
    "tasks": [
      {
        "n": 1,
        "code": "for (let i = 1; i <= 3; i++)\n  document.querySelector('#button' + i).onclick = () => alert(i);",
        "mode": "solution",
        "html": "<input type=\"button\" id=\"button1\" value=\"Кнопка 1\"><input type=\"button\" id=\"button2\" value=\"Кнопка 2\"><input type=\"button\" id=\"button3\" value=\"Кнопка 3\">"
      }
    ],
    "id": 343
  },
  {
    "section": "Введение в DOM",
    "title": "Именованные обработчики",
    "url": "https://code.mu/ru/javascript/book/prime/dom/basis/named-event-handlers/",
    "tasks": [
      {
        "n": 1,
        "code": "function func1() {\n  console.log(1);\n}\nfunction func2() {\n  console.log(2);\n}\ndocument.querySelector('#button1').addEventListener('click', func1);\ndocument.querySelector('#button2').addEventListener('click', func2);",
        "mode": "solution",
        "html": "<input type=\"button\" id=\"button1\" value=\"Кнопка 1\"><input type=\"button\" id=\"button2\" value=\"Кнопка 2\"><input type=\"button\" id=\"button3\" value=\"Кнопка 3\">"
      }
    ],
    "id": 344
  },
  {
    "section": "Введение в DOM",
    "title": "Один обработчик к элементам",
    "url": "https://code.mu/ru/javascript/book/prime/dom/basis/many-elements-handler/",
    "tasks": [
      {
        "n": 1,
        "code": "function func() {\n  console.log('message');\n}\nfor (let p of document.querySelectorAll('p')) p.addEventListener('click', func);",
        "mode": "solution",
        "html": "<p id=\"elem1\">1</p><p id=\"elem2\">2</p><p id=\"elem3\">3</p><p id=\"elem4\">4</p><p id=\"elem5\">5</p>"
      }
    ],
    "id": 345
  },
  {
    "section": "Введение в DOM",
    "title": "Обработчики одного события",
    "url": "https://code.mu/ru/javascript/book/prime/dom/basis/several-handlers/",
    "tasks": [
      {
        "n": 1,
        "code": "function func1() {\n  console.log(1);\n}\nfunction func2() {\n  console.log(2);\n}\nfunction func3() {\n  console.log(3);\n}\nfor (let f of [func1, func2, func3])\n  document.querySelector('#elem').addEventListener('click', f);",
        "mode": "solution",
        "html": "<p id=\"elem\">Нажмите текст</p>"
      }
    ],
    "id": 346
  },
  {
    "section": "Введение в DOM",
    "title": "Обработчики разных событий",
    "url": "https://code.mu/ru/javascript/book/prime/dom/basis/different-events-handlers/",
    "tasks": [
      {
        "n": 1,
        "code": "document.querySelector('#btn').addEventListener('dblclick', function () {\n  console.log('Двойной клик');\n});",
        "mode": "solution",
        "html": "<button id=\"btn\">Выполнить</button>"
      },
      {
        "n": 2,
        "code": "document.querySelector('#btn').addEventListener('mouseenter', function () {\n  console.log('Курсор наведён');\n});",
        "mode": "solution",
        "html": "<button id=\"btn\">Выполнить</button>"
      },
      {
        "n": 3,
        "code": "document.querySelector('#btn').addEventListener('mouseleave', function () {\n  console.log('Курсор ушёл');\n});",
        "mode": "solution",
        "html": "<button id=\"btn\">Выполнить</button>"
      },
      {
        "n": 4,
        "code": "document.querySelector('#btn').onmouseenter = () => console.log('Наведение');\ndocument.querySelector('#btn').onmouseleave = () => console.log('Уход');",
        "mode": "solution",
        "html": "<button id=\"btn\">Выполнить</button>"
      }
    ],
    "id": 347
  },
  {
    "section": "Введение в DOM",
    "title": "Текст элемента",
    "url": "https://code.mu/ru/javascript/book/prime/dom/basis/element-text/",
    "tasks": [
      {
        "n": 1,
        "code": "document.querySelector('#btn').onclick = () => {\n  console.log(document.querySelector('#elem').textContent);\n};",
        "mode": "solution",
        "html": "<p id=\"elem\">Привет</p><button id=\"btn\">Выполнить</button>"
      },
      {
        "n": 2,
        "code": "document.querySelector('#btn').onclick = () => {\n  document.querySelector('#elem').textContent = 'Новый текст';\n};",
        "mode": "solution",
        "html": "<p id=\"elem\">Старый текст</p><button id=\"btn\">Выполнить</button>"
      },
      {
        "n": 3,
        "code": "document.querySelector('#btn').onclick = () => {\n  alert(\n    +document.querySelector('#elem1').textContent +\n      +document.querySelector('#elem2').textContent,\n  );\n};",
        "mode": "solution",
        "html": "<p id=\"elem1\">1</p><p id=\"elem2\">2</p><button id=\"btn\">Выполнить</button>"
      },
      {
        "n": 4,
        "code": "document.querySelector('#btn').onclick = () => {\n  document.querySelector('#result').textContent = [\n    ...document.querySelectorAll('p'),\n  ].reduce((s, p) => s + Number(p.textContent), 0);\n};",
        "mode": "solution",
        "html": "<p id=\"elem1\">1</p><p id=\"elem2\">2</p><p id=\"elem3\">3</p><div id=\"result\"></div><button id=\"btn\">Выполнить</button>"
      },
      {
        "n": 5,
        "code": "document.querySelector('#btn').onclick = () => {\n  document.querySelector('#elem').textContent =\n    Number(document.querySelector('#elem').textContent) + 1;\n};",
        "mode": "solution",
        "html": "<p id=\"elem\">5</p><button id=\"btn\">Выполнить</button>"
      },
      {
        "n": 6,
        "code": "document.querySelector('#btn').onclick = () => {\n  document.querySelector('#elem').textContent += '!';\n};",
        "mode": "solution",
        "html": "<p id=\"elem\">Текст</p><button id=\"btn\">Выполнить</button>"
      }
    ],
    "id": 348
  },
  {
    "section": "Введение в DOM",
    "title": "HTML код элемента",
    "url": "https://code.mu/ru/javascript/book/prime/dom/basis/element-html/",
    "tasks": [
      {
        "n": 1,
        "code": "document.querySelector('#btn').onclick = () => {\n  console.log(document.querySelector('#elem').innerHTML);\n};",
        "mode": "solution",
        "html": "<p id=\"elem\"><i>HTML текст</i></p><button id=\"btn\">Выполнить</button>"
      },
      {
        "n": 2,
        "code": "document.querySelector('#btn').onclick = () => {\n  document.querySelector('#elem').innerHTML = '<b>Новый текст</b>';\n};",
        "mode": "solution",
        "html": "<p id=\"elem\">Текст</p><button id=\"btn\">Выполнить</button>"
      }
    ],
    "id": 349
  },
  {
    "section": "Введение в DOM",
    "title": "Атрибуты тегов как свойства",
    "url": "https://code.mu/ru/javascript/book/prime/dom/basis/attributes-via-properties/",
    "tasks": [
      {
        "n": 1,
        "code": "document.querySelector('#btn').onclick = () => {\n  alert(document.querySelector('#elem').type);\n};",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"email\" value=\"\" ><button id=\"btn\">Выполнить</button>"
      },
      {
        "n": 2,
        "code": "document.querySelector('#btn').onclick = () => {\n  document.querySelector('#elem').type = 'submit';\n};",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"email\" value=\"\" ><button id=\"btn\">Выполнить</button>"
      },
      {
        "n": 3,
        "code": "document.querySelector('#btn').onclick = () => {\n  document.querySelector('#elem').textContent = document.querySelector('#link').href;\n};",
        "mode": "solution",
        "html": "<a id=\"link\" href=\"https://example.com\">Ссылка</a><p id=\"elem\"></p><button id=\"btn\">Выполнить</button>"
      },
      {
        "n": 4,
        "code": "document.querySelector('#btn').onclick = () => {\n  document.querySelector('#link').textContent +=\n    ' (' + document.querySelector('#link').href + ')';\n};",
        "mode": "solution",
        "html": "<a id=\"link\" href=\"https://example.com\">Ссылка</a><button id=\"btn\">Выполнить</button>"
      },
      {
        "n": 5,
        "code": "document.querySelector('#btn').onclick = () => {\n  document.querySelector('#elem').textContent = document.querySelector('#image').src;\n};",
        "mode": "solution",
        "html": "<img id=\"image\" width=\"100\" alt=\"Пример\" src=\"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRr8AAAAASUVORK5CYII=\"><p id=\"elem\"></p><button id=\"btn\">Выполнить</button>"
      },
      {
        "n": 6,
        "code": "document.querySelector('#btn').onclick = () => {\n  document.querySelector('#image').width = 300;\n};",
        "mode": "solution",
        "html": "<img id=\"image\" width=\"100\" alt=\"Пример\" src=\"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRr8AAAAASUVORK5CYII=\"><button id=\"btn\">Выполнить</button>"
      },
      {
        "n": 7,
        "code": "document.querySelector('#btn').onclick = () => {\n  document.querySelector('#image').width *= 2;\n};",
        "mode": "solution",
        "html": "<img id=\"image\" width=\"100\" alt=\"Пример\" src=\"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRr8AAAAASUVORK5CYII=\"><button id=\"btn\">Выполнить</button>"
      },
      {
        "n": 8,
        "code": "function picture(color) {\n  let c = document.createElement('canvas');\n  c.width = 120;\n  c.height = 80;\n  let ctx = c.getContext('2d');\n  ctx.fillStyle = color;\n  ctx.fillRect(0, 0, 120, 80);\n  return c.toDataURL();\n}\ndocument.querySelector('#a').onclick = () =>\n  (document.querySelector('#image').src = picture('#116b60'));\ndocument.querySelector('#b').onclick = () =>\n  (document.querySelector('#image').src = picture('#ffd54f'));\ndocument.querySelector('#a').click();",
        "mode": "solution",
        "html": "<img id=\"image\" width=\"100\" alt=\"Пример\" src=\"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRr8AAAAASUVORK5CYII=\"><button id=\"a\">Первая</button><button id=\"b\">Вторая</button>"
      }
    ],
    "id": 350
  },
  {
    "section": "Введение в DOM",
    "title": "Работа с текстовыми полями",
    "url": "https://code.mu/ru/javascript/book/prime/dom/basis/text-fields/",
    "tasks": [
      {
        "n": 1,
        "code": "document.querySelector('#btn').onclick = () => {\n  document.querySelector('#elem').value = 'Привет';\n};",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"text\" value=\"\" ><button id=\"btn\">Выполнить</button>"
      },
      {
        "n": 2,
        "code": "document.querySelector('#btn').onclick = () => {\n  document.querySelector('#out').textContent = document.querySelector('#elem').value;\n};",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"text\" value=\"Текст\" ><p id=\"out\"></p><button id=\"btn\">Выполнить</button>"
      },
      {
        "n": 3,
        "code": "document.querySelector('#btn').onclick = () => {\n  document.querySelector('#in2').value =\n    Number(document.querySelector('#in1').value) ** 2;\n};",
        "mode": "solution",
        "html": "<input id=\"in1\" type=\"text\" value=\"1\" ><input id=\"in2\" type=\"text\" value=\"2\" ><button id=\"btn\">Выполнить</button>"
      },
      {
        "n": 4,
        "code": "document.querySelector('#btn').onclick = () => {\n  let temp = document.querySelector('#in1').value;\n  document.querySelector('#in1').value = document.querySelector('#in2').value;\n  document.querySelector('#in2').value = temp;\n};",
        "mode": "solution",
        "html": "<input id=\"in1\" type=\"text\" value=\"1\" ><input id=\"in2\" type=\"text\" value=\"2\" ><button id=\"btn\">Выполнить</button>"
      },
      {
        "n": 5,
        "code": "document.querySelector('#btn').onclick = () => {\n  document.querySelector('#elem').textContent =\n    [...document.querySelectorAll('input')].reduce((s, i) => s + Number(i.value), 0) / 5;\n};",
        "mode": "solution",
        "html": "<input id=\"in1\" type=\"text\" value=\"1\" ><input id=\"in2\" type=\"text\" value=\"2\" ><input id=\"in3\" type=\"text\" value=\"3\" ><input id=\"in4\" type=\"text\" value=\"4\" ><input id=\"in5\" type=\"text\" value=\"5\" ><p id=\"elem\"></p><button id=\"btn\">Выполнить</button>"
      }
    ],
    "id": 351
  },
  {
    "section": "Введение в DOM",
    "title": "Фокус текстовых полей",
    "url": "https://code.mu/ru/javascript/book/prime/dom/basis/text-fields-focus/",
    "tasks": [
      {
        "n": 1,
        "code": "document.querySelector('#elem').onfocus = () =>\n  (document.querySelector('#elem').value = 1);\ndocument.querySelector('#elem').onblur = () =>\n  (document.querySelector('#elem').value = 2);",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"text\" value=\"\" >"
      },
      {
        "n": 2,
        "code": "document.querySelector('#elem').addEventListener('blur', function () {\n  alert(Number(this.value) ** 2);\n});",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"text\" value=\"5\" >"
      },
      {
        "n": 3,
        "code": "document.querySelector('#elem').addEventListener('focus', function () {\n  this.value = '';\n});",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"text\" value=\"Текст\" >"
      }
    ],
    "id": 352
  },
  {
    "section": "Введение в DOM",
    "title": "Атрибуты-исключения",
    "url": "https://code.mu/ru/javascript/book/prime/dom/basis/exception-attributes/",
    "tasks": [
      {
        "n": 1,
        "code": "document.querySelector('#btn').onclick = () => {\n  alert(document.querySelector('#elem').className);\n};",
        "mode": "solution",
        "html": "<div id=\"elem\" class=\"content no-gap\">Пример</div><button id=\"btn\">Выполнить</button>"
      },
      {
        "n": 2,
        "code": "document.querySelector('#btn').onclick = () => {\n  document.querySelector('#elem').className = 'active';\n};",
        "mode": "solution",
        "html": "<div id=\"elem\">Пример</div><button id=\"btn\">Выполнить</button>"
      },
      {
        "n": 3,
        "code": "document.querySelector('#btn').onclick = () => {\n  alert(document.querySelector('#elem').className.split(' '));\n};",
        "mode": "solution",
        "html": "<div id=\"elem\" class=\"aaa bbb ccc\">Пример</div><button id=\"btn\">Выполнить</button>"
      }
    ],
    "id": 353
  },
  {
    "section": "Введение в DOM",
    "title": "Цепочки методов и свойств",
    "url": "https://code.mu/ru/javascript/book/prime/dom/basis/chaining/",
    "tasks": [
      {
        "n": 1,
        "code": "console.log(document.querySelector('#image').src);",
        "mode": "solution",
        "html": "<img id=\"image\" width=\"100\" alt=\"Пример\" src=\"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRr8AAAAASUVORK5CYII=\">"
      }
    ],
    "id": 354
  },
  {
    "section": "Введение в DOM",
    "title": "Преимущества и недостатки цепочек",
    "url": "https://code.mu/ru/javascript/book/prime/dom/basis/chaining-advantages/",
    "tasks": [
      {
        "n": 1,
        "code": "let image = document.querySelector('#image');\nconsole.log(image.src, image.width, image.height);\nconsole.log('Один поиск вместо трёх.');",
        "mode": "solution",
        "html": "<img id=\"image\" width=\"100\" alt=\"Пример\" src=\"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRr8AAAAASUVORK5CYII=\">"
      }
    ],
    "id": 355
  },
  {
    "section": "Введение в DOM",
    "title": "Объект this",
    "url": "https://code.mu/ru/javascript/book/prime/dom/basis/this/",
    "tasks": [
      {
        "n": 1,
        "code": "document.querySelector('#elem').addEventListener('focus', function () {\n  this.value = 1;\n});\ndocument.querySelector('#elem').addEventListener('blur', function () {\n  this.value = 2;\n});",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"text\" value=\"\" >"
      },
      {
        "n": 2,
        "code": "document.querySelector('#elem').addEventListener('click', function () {\n  this.value = Number(this.value) + 1;\n});",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"button\" value=\"1\" >"
      }
    ],
    "id": 356
  },
  {
    "section": "Введение в DOM",
    "title": "Преимущество this",
    "url": "https://code.mu/ru/javascript/book/prime/dom/basis/this-advantage/",
    "tasks": [
      {
        "n": 1,
        "code": "for (let e of document.querySelectorAll('p'))\n  e.addEventListener('click', function () {\n    this.textContent += '!';\n  });",
        "mode": "solution",
        "html": "<p id=\"elem1\">1</p><p id=\"elem2\">2</p><p id=\"elem3\">3</p><p id=\"elem4\">4</p><p id=\"elem5\">5</p>"
      },
      {
        "n": 2,
        "code": "for (let i of document.querySelectorAll('input'))\n  i.addEventListener('blur', function () {\n    this.value = Number(this.value) ** 2;\n  });",
        "mode": "solution",
        "html": "<input id=\"in1\" type=\"text\" value=\"1\" ><input id=\"in2\" type=\"text\" value=\"2\" ><input id=\"in3\" type=\"text\" value=\"3\" >"
      }
    ],
    "id": 357
  },
  {
    "section": "Введение в DOM",
    "title": "Получение группы элементов",
    "url": "https://code.mu/ru/javascript/book/prime/dom/basis/elements-group-getting/",
    "tasks": [
      {
        "n": 1,
        "code": "document.querySelector('#btn').onclick = () => {\n  for (let e of document.querySelectorAll('p')) e.textContent = 'text';\n};",
        "mode": "solution",
        "html": "<p id=\"elem1\">1</p><p id=\"elem2\">2</p><p id=\"elem3\">3</p><p id=\"elem4\">4</p><p id=\"elem5\">5</p><button id=\"btn\">Выполнить</button>"
      },
      {
        "n": 2,
        "code": "document.querySelector('#btn').onclick = () => {\n  document.querySelectorAll('p').forEach((p, i) => (p.textContent += i + 1));\n};",
        "mode": "solution",
        "html": "<p id=\"elem1\">1</p><p id=\"elem2\">2</p><p id=\"elem3\">3</p><p id=\"elem4\">4</p><p id=\"elem5\">5</p><button id=\"btn\">Выполнить</button>"
      },
      {
        "n": 3,
        "code": "document.querySelector('#btn').onclick = () => {\n  document.querySelector('#elem').textContent = [\n    ...document.querySelectorAll('input'),\n  ].reduce((s, i) => s + Number(i.value), 0);\n};",
        "mode": "solution",
        "html": "<input id=\"in1\" type=\"text\" value=\"1\" ><input id=\"in2\" type=\"text\" value=\"2\" ><input id=\"in3\" type=\"text\" value=\"3\" ><p id=\"elem\"></p><button id=\"btn\">Выполнить</button>"
      }
    ],
    "id": 358
  },
  {
    "section": "Введение в DOM",
    "title": "Именованные обработчики в цикле",
    "url": "https://code.mu/ru/javascript/book/prime/dom/basis/loop-named-handlers/",
    "tasks": [
      {
        "n": 1,
        "code": "function func() {\n  this.value = Number(this.value) + 1;\n}\nfor (let i of document.querySelectorAll('input')) i.addEventListener('blur', func);",
        "mode": "solution",
        "html": "<input id=\"in1\" type=\"text\" value=\"1\" ><input id=\"in2\" type=\"text\" value=\"2\" ><input id=\"in3\" type=\"text\" value=\"3\" >"
      },
      {
        "n": 2,
        "code": "function square() {\n  this.textContent = Number(this.textContent) ** 2;\n}\nfor (let p of document.querySelectorAll('p')) p.addEventListener('click', square);",
        "mode": "solution",
        "html": "<p id=\"elem1\">1</p><p id=\"elem2\">2</p><p id=\"elem3\">3</p><p id=\"elem4\">4</p><p id=\"elem5\">5</p>"
      }
    ],
    "id": 359
  },
  {
    "section": "Введение в DOM",
    "title": "Анонимные обработчики в цикле",
    "url": "https://code.mu/ru/javascript/book/prime/dom/basis/loop-anonymous-handlers/",
    "tasks": [
      {
        "n": 1,
        "code": "const root = document.getElementById('demo');\nfor (let div of root.querySelectorAll('div'))\n  div.addEventListener('click', function () {\n    this.textContent++;\n  });",
        "mode": "solution",
        "html": "<div>1</div><div>2</div><div>3</div><div>4</div><div>5</div>"
      }
    ],
    "id": 360
  },
  {
    "section": "Введение в DOM",
    "title": "Отвязывание обработчиков событий",
    "url": "https://code.mu/ru/javascript/book/prime/dom/basis/handlers-unbinding/",
    "tasks": [
      {
        "n": 1,
        "code": "function func() {\n  document.querySelector('#link').textContent +=\n    ' (' + document.querySelector('#link').href + ')';\n  this.removeEventListener('click', func);\n}\ndocument.querySelector('#btn').addEventListener('click', func);",
        "mode": "solution",
        "html": "<a id=\"link\" href=\"https://example.com\">Ссылка</a><button id=\"btn\">Выполнить</button>"
      },
      {
        "n": 2,
        "code": "function func() {\n  this.value = Number(this.value) + 1;\n  if (+this.value >= 10) this.removeEventListener('click', func);\n}\ndocument.querySelector('#elem').addEventListener('click', func);",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"button\" value=\"1\" >"
      }
    ],
    "id": 361
  },
  {
    "section": "Введение в DOM",
    "title": "Отвязывание обработчиков в цикле",
    "url": "https://code.mu/ru/javascript/book/prime/dom/basis/loop-handlers-unbinding/",
    "tasks": [
      {
        "n": 1,
        "code": "for (let e of document.querySelectorAll('p'))\n  e.addEventListener('click', function func() {\n    this.textContent += '!';\n    this.removeEventListener('click', func);\n  });",
        "mode": "solution",
        "html": "<p id=\"elem1\">1</p><p id=\"elem2\">2</p><p id=\"elem3\">3</p><p id=\"elem4\">4</p><p id=\"elem5\">5</p>"
      }
    ],
    "id": 362
  },
  {
    "section": "Введение в DOM",
    "title": "Отвязывание анонимных обработчиков",
    "url": "https://code.mu/ru/javascript/book/prime/dom/basis/anonymous-handlers-unbinding/",
    "tasks": [
      {
        "n": 1,
        "code": "for (let li of document.querySelectorAll('li'))\n  li.addEventListener('click', function () {\n    this.textContent++;\n  });",
        "mode": "solution",
        "html": "<ul><li>1</li><li>5</li><li>9</li></ul>"
      },
      {
        "n": 2,
        "code": "for (let li of document.querySelectorAll('li'))\n  li.addEventListener('click', function func() {\n    this.textContent++;\n    this.removeEventListener('click', func);\n  });",
        "mode": "solution",
        "html": "<ul><li>1</li><li>5</li><li>9</li></ul>"
      },
      {
        "n": 3,
        "code": "for (let li of document.querySelectorAll('li'))\n  li.addEventListener('click', function () {\n    if (+this.textContent < 10) this.textContent++;\n  });",
        "mode": "solution",
        "html": "<ul><li>1</li><li>5</li><li>9</li></ul>"
      }
    ],
    "id": 363
  },
  {
    "section": "Введение в DOM",
    "title": "Советы по написанию кода",
    "url": "https://code.mu/ru/javascript/book/prime/dom/basis/coding/",
    "tasks": [
      {
        "n": 1,
        "code": "let sum = 0;\nfor (let li of document.querySelectorAll('li')) {\n  let year = li.textContent;\n  let digits = [...year].reduce((s, n) => s + Number(n), 0);\n  if (digits === 6) sum += +year;\n}\nconsole.log(sum);",
        "mode": "solution",
        "html": "<ul><li>2000</li><li>2004</li><li>2021</li><li>2022</li><li>2025</li><li>2031</li></ul>"
      }
    ],
    "id": 364
  },
  {
    "section": "Введение в DOM",
    "title": "Практика на поиск ошибок",
    "url": "https://code.mu/ru/javascript/book/prime/dom/basis/mistakes/",
    "tasks": [
      {
        "n": 1,
        "code": "for (let p of document.querySelectorAll('p')) p.textContent += '!';",
        "mode": "solution",
        "html": "<p id=\"elem1\">1</p><p id=\"elem2\">2</p><p id=\"elem3\">3</p>"
      },
      {
        "n": 2,
        "code": "for (let p of document.querySelectorAll('p'))\n  p.onclick = function () {\n    this.textContent = +this.textContent + 1;\n  };",
        "mode": "solution",
        "html": "<p id=\"elem1\">1</p><p id=\"elem2\">2</p><p id=\"elem3\">3</p>"
      },
      {
        "n": 3,
        "code": "document.querySelector('#btn').onclick = () => {\n  document.querySelector('#elem').innerHTML =\n    '<b>' + document.querySelector('#elem').innerHTML + '</b>';\n};",
        "mode": "solution",
        "html": "<p id=\"elem\">text</p><button id=\"btn\">Выполнить</button>"
      },
      {
        "n": 4,
        "code": "document.querySelector('#btn').onclick = () => {\n  console.log(\n    [...document.querySelectorAll('p')].reduce((s, e) => s + Number(e.textContent), 0),\n  );\n};",
        "mode": "solution",
        "html": "<p id=\"elem1\">1</p><p id=\"elem2\">2</p><p id=\"elem3\">3</p><button id=\"btn\">Выполнить</button>"
      },
      {
        "n": 5,
        "code": "for (let p of document.querySelectorAll('p'))\n  p.onclick = function () {\n    this.textContent += '!';\n  };",
        "mode": "solution",
        "html": "<p id=\"elem1\">1</p><p id=\"elem2\">2</p><p id=\"elem3\">3</p>"
      },
      {
        "n": 6,
        "code": "document.querySelector('#btn').onclick = () => {\n  for (let p of document.querySelectorAll('p'))\n    p.innerHTML = '<b>' + p.innerHTML + '</b>';\n};",
        "mode": "solution",
        "html": "<p id=\"elem1\">1</p><p id=\"elem2\">2</p><p id=\"elem3\">3</p><button id=\"btn\">Выполнить</button>"
      },
      {
        "n": 7,
        "code": "document.querySelector('#btn').onclick = () => {\n  console.log(\n    [...document.querySelectorAll('p')].reduce((s, e) => s + Number(e.textContent), 0),\n  );\n};",
        "mode": "solution",
        "html": "<p id=\"elem1\">1</p><p id=\"elem2\">2</p><p id=\"elem3\">3</p><button id=\"btn\">Выполнить</button>"
      },
      {
        "n": 8,
        "code": "document.querySelector('#btn').onclick = () => {\n  console.log(\n    [...document.querySelectorAll('input')].reduce((s, e) => s + Number(e.value), 0),\n  );\n};",
        "mode": "solution",
        "html": "<input id=\"in1\" type=\"text\" value=\"1\" ><input id=\"in2\" type=\"text\" value=\"2\" ><input id=\"in3\" type=\"text\" value=\"3\" ><button id=\"btn\">Выполнить</button>"
      },
      {
        "n": 9,
        "code": "document.querySelector('#btn').onclick = () => {\n  document.querySelector('#in3').value =\n    +document.querySelector('#in1').value + +document.querySelector('#in2').value;\n};",
        "mode": "solution",
        "html": "<input id=\"in1\" type=\"text\" value=\"1\" ><input id=\"in2\" type=\"text\" value=\"2\" ><input id=\"in3\" type=\"text\" value=\"3\" ><button id=\"btn\">Выполнить</button>"
      },
      {
        "n": 10,
        "code": "document.querySelector('#btn').onclick = () => {\n  document.querySelector('#res').textContent =\n    +document.querySelector('#in1').value + +document.querySelector('#in2').value;\n};",
        "mode": "solution",
        "html": "<input id=\"in1\" type=\"text\" value=\"1\" ><input id=\"in2\" type=\"text\" value=\"2\" ><p id=\"res\"></p><button id=\"btn\">Выполнить</button>"
      },
      {
        "n": 11,
        "code": "document.querySelector('#btn').onclick = () => {\n  for (let e of document.querySelectorAll('input'))\n    console.log(e.value === e.dataset.text);\n};",
        "mode": "solution",
        "html": "<input id=\"in1\" type=\"text\" value=\"text1\" data-text=\"text1\"><input id=\"in2\" type=\"text\" value=\"text2\" data-text=\"text2\"><input id=\"in3\" type=\"text\" value=\"text3\" data-text=\"text3\"><button id=\"btn\">Выполнить</button>"
      },
      {
        "n": 12,
        "code": "document.querySelector('#btn').onclick = () => {\n  let texts = ['text1', 'text2', 'text3'];\n  document.querySelectorAll('input').forEach((e, i) => console.log(e.value === texts[i]));\n};",
        "mode": "solution",
        "html": "<input id=\"in1\" type=\"text\" value=\"1\" ><input id=\"in2\" type=\"text\" value=\"2\" ><input id=\"in3\" type=\"text\" value=\"3\" ><button id=\"btn\">Выполнить</button>"
      },
      {
        "n": 13,
        "code": "document.querySelector('#btn').onclick = () => {\n  console.log(\n    [...document.querySelectorAll('input')].reduce((s, e) => s + Number(e.value), 0),\n  );\n};",
        "mode": "solution",
        "html": "<input id=\"in1\" type=\"text\" value=\"1\" ><input id=\"in2\" type=\"text\" value=\"2\" ><input id=\"in3\" type=\"text\" value=\"3\" ><button id=\"btn\">Выполнить</button>"
      },
      {
        "n": 14,
        "code": "document.querySelector('#btn').onclick = () => {\n  document.querySelector('#in3').value =\n    +document.querySelector('#in1').value + +document.querySelector('#in2').value;\n};",
        "mode": "solution",
        "html": "<input id=\"in1\" type=\"text\" value=\"1\" ><input id=\"in2\" type=\"text\" value=\"2\" ><input id=\"in3\" type=\"text\" value=\"3\" ><button id=\"btn\">Выполнить</button>"
      },
      {
        "n": 15,
        "code": "document.querySelector('#elem').addEventListener('blur', function () {\n  console.log([...this.value].reduce((s, d) => s + Number(d), 0));\n});",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"text\" value=\"123\" >"
      }
    ],
    "id": 365
  },
  {
    "section": "Введение в DOM",
    "title": "Практикум",
    "url": "https://code.mu/ru/javascript/book/prime/dom/basis/practicum/",
    "tasks": [
      {
        "n": 1,
        "code": "document.querySelector('#elem').addEventListener('blur', function () {\n  document.querySelector('#out').textContent += this.value;\n});",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"text\" value=\"Привет\" ><p id=\"out\">Текст</p>"
      },
      {
        "n": 2,
        "code": "document.querySelector('#btn').onclick = () => {\n  document.querySelector('#elem').textContent = [\n    ...document.querySelectorAll('input'),\n  ].reduce((s, e) => s + Number(e.value), 0);\n};",
        "mode": "solution",
        "html": "<input id=\"in1\" type=\"text\" value=\"1\" ><input id=\"in2\" type=\"text\" value=\"2\" ><input id=\"in3\" type=\"text\" value=\"3\" ><p id=\"elem\"></p><button id=\"btn\">Выполнить</button>"
      },
      {
        "n": 3,
        "code": "document.querySelector('#elem').addEventListener('blur', function () {\n  console.log([...this.value].reduce((s, d) => s + Number(d), 0));\n});",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"text\" value=\"123\" >"
      },
      {
        "n": 4,
        "code": "document.querySelector('#elem').addEventListener('blur', function () {\n  let arr = this.value.split(',').map(Number);\n  console.log(arr.reduce((s, n) => s + n, 0) / arr.length);\n});",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"text\" value=\"1, 2, 3\" >"
      },
      {
        "n": 5,
        "code": "document.querySelector('#elem').addEventListener('blur', function () {\n  let a = this.value.trim().split(/\\s+/);\n  for (let i = 1; i <= 3; i++) document.querySelector('#in' + i).value = a[i - 1] || '';\n});",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"text\" value=\"Иванов Иван Иванович\" ><input id=\"in1\" type=\"text\" value=\"1\" ><input id=\"in2\" type=\"text\" value=\"2\" ><input id=\"in3\" type=\"text\" value=\"3\" >"
      },
      {
        "n": 6,
        "code": "document.querySelector('#elem').addEventListener('blur', function () {\n  this.value = this.value\n    .trim()\n    .split(/\\s+/)\n    .map((s) => s[0].toUpperCase() + s.slice(1).toLowerCase())\n    .join(' ');\n});",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"text\" value=\"иванов иван иванович\" >"
      },
      {
        "n": 7,
        "code": "document.querySelector('#elem').addEventListener('blur', function () {\n  console.log(this.value.trim().split(/\\s+/).filter(Boolean).length);\n});",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"text\" value=\"JavaScript это язык\" >"
      },
      {
        "n": 8,
        "code": "document.querySelector('#elem').addEventListener('blur', function () {\n  this.value = this.value.split('.').reverse().join('-');\n});",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"text\" value=\"31.12.2016\" >"
      },
      {
        "n": 9,
        "code": "document.querySelector('#btn').onclick = () => {\n  let s = document.querySelector('#elem').value.toLowerCase();\n  alert(s === [...s].reverse().join(''));\n};",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"text\" value=\"мадам\" ><button id=\"btn\">Выполнить</button>"
      },
      {
        "n": 10,
        "code": "document.querySelector('#elem').addEventListener('blur', function () {\n  console.log(this.value.includes('3'));\n});",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"text\" value=\"1234\" >"
      },
      {
        "n": 11,
        "code": "document.querySelector('#btn').onclick = () => {\n  document.querySelectorAll('p').forEach((p, i) => (p.textContent += i + 1));\n};",
        "mode": "solution",
        "html": "<p id=\"elem1\">1</p><p id=\"elem2\">2</p><p id=\"elem3\">3</p><button id=\"btn\">Выполнить</button>"
      },
      {
        "n": 12,
        "code": "for (let a of document.querySelectorAll('a')) a.textContent += ' (' + a.href + ')';",
        "mode": "solution",
        "html": "<a id=\"link\" href=\"https://example.com\">Ссылка</a> <a href=\"http://example.org\">Другая ссылка</a>"
      },
      {
        "n": 13,
        "code": "for (let a of document.querySelectorAll('a'))\n  if (a.href.startsWith('http://')) a.textContent += ' →';",
        "mode": "solution",
        "html": "<a id=\"link\" href=\"https://example.com\">Ссылка</a> <a href=\"http://example.org\">Другая ссылка</a>"
      },
      {
        "n": 14,
        "code": "for (let p of document.querySelectorAll('p'))\n  p.onclick = function () {\n    this.textContent = Number(this.textContent) ** 2;\n  };",
        "mode": "solution",
        "html": "<p id=\"elem1\">1</p><p id=\"elem2\">2</p><p id=\"elem3\">3</p>"
      },
      {
        "n": 15,
        "code": "document.querySelector('#elem').addEventListener('blur', function () {\n  let [d, m, y] = this.value.split('.').map(Number);\n  console.log(new Date(y, m - 1, d).toLocaleDateString('ru-RU', { weekday: 'long' }));\n});",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"text\" value=\"31.12.2016\" >"
      },
      {
        "n": 16,
        "code": "document.querySelector('#plus').onclick = () =>\n  (document.querySelector('#elem').value =\n    Number(document.querySelector('#elem').value) + 1);\ndocument.querySelector('#minus').onclick = () =>\n  (document.querySelector('#elem').value = Math.max(\n    0,\n    +document.querySelector('#elem').value - 1,\n  ));",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"text\" value=\"0\" ><button id=\"plus\">+1</button><button id=\"minus\">−1</button>"
      },
      {
        "n": 17,
        "code": "for (let p of document.querySelectorAll('p'))\n  p.onclick = () =>\n    (document.querySelector('#elem').value =\n      Number(document.querySelector('#elem').value) + 1);",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"text\" value=\"0\" ><p id=\"elem1\">1</p><p id=\"elem2\">2</p><p id=\"elem3\">3</p>"
      },
      {
        "n": 18,
        "code": "const root = document.getElementById('demo');\nfor (let div of root.querySelectorAll('div'))\n  if (div.textContent.length > 10) div.textContent = div.textContent.slice(0, 10) + '...';",
        "mode": "solution",
        "html": "<div>Длинный текст для примера</div><div>Ещё один длинный текст</div>"
      },
      {
        "n": 19,
        "code": "document.querySelector('#btn').onclick = () => {\n  let abc = 'abcdefghijklmnopqrstuvwxyz0123456789',\n    s = '';\n  for (let i = 0; i < 8; i++) s += abc[Math.floor(Math.random() * abc.length)];\n  document.querySelector('#elem').value = s;\n};",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"text\" value=\"\" ><button id=\"btn\">Выполнить</button>"
      },
      {
        "n": 20,
        "code": "document.querySelector('#btn').onclick = () => {\n  let a = [...document.querySelector('#elem').value];\n  for (let i = a.length - 1; i > 0; i--) {\n    let j = Math.floor(Math.random() * (i + 1));\n    [a[i], a[j]] = [a[j], a[i]];\n  }\n  document.querySelector('#elem').value = a.join('');\n};",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"text\" value=\"javascript\" ><button id=\"btn\">Выполнить</button>"
      },
      {
        "n": 21,
        "code": "document.querySelector('#btn').onclick = () => {\n  document.querySelector('#out').textContent =\n    ((+document.querySelector('#elem').value - 32) * 5) / 9;\n};",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"text\" value=\"77\" ><p id=\"out\"></p><button id=\"btn\">Выполнить</button>"
      },
      {
        "n": 22,
        "code": "document.querySelector('#btn').onclick = () => {\n  let n = +document.querySelector('#elem').value;\n  if (!Number.isInteger(n) || n < 0 || n > 170) {\n    document.querySelector('#out').textContent = 'Введите целое число от 0 до 170';\n    return;\n  }\n  let f = 1;\n  for (let i = 1; i <= n; i++) f *= i;\n  document.querySelector('#out').textContent = f;\n};",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"text\" value=\"5\" ><p id=\"out\"></p><button id=\"btn\">Выполнить</button>"
      },
      {
        "n": 23,
        "code": "document.querySelector('#btn').onclick = () => {\n  let a = +document.querySelector('#in1').value,\n    b = +document.querySelector('#in2').value,\n    c = +document.querySelector('#in3').value,\n    d = b * b - 4 * a * c;\n  document.querySelector('#elem').textContent =\n    a === 0\n      ? b === 0\n        ? c === 0\n          ? 'Любое x'\n          : 'Нет корней'\n        : 'x = ' + -c / b\n      : d < 0\n        ? 'Нет действительных корней'\n        : d === 0\n          ? 'x = ' + -b / (2 * a)\n          : 'x₁ = ' +\n            (-b + Math.sqrt(d)) / (2 * a) +\n            ', x₂ = ' +\n            (-b - Math.sqrt(d)) / (2 * a);\n};",
        "mode": "solution",
        "html": "<input id=\"in1\" type=\"text\" value=\"1\" ><input id=\"in2\" type=\"text\" value=\"2\" ><input id=\"in3\" type=\"text\" value=\"3\" ><p id=\"elem\"></p><button id=\"btn\">Выполнить</button>"
      }
    ],
    "id": 366
  },
  {
    "section": "Атрибуты",
    "title": "Метод получения атрибутов",
    "url": "https://code.mu/ru/javascript/book/prime/dom/attributes/getting-method/",
    "tasks": [
      {
        "n": 1,
        "code": "console.log(document.querySelector('#elem').getAttribute('value'));",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"text\" value=\"text\" >"
      },
      {
        "n": 2,
        "code": "console.log(document.querySelector('#elem').getAttribute('class'));",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"text\" value=\"\" class=\"www zzz\">"
      }
    ],
    "id": 367
  },
  {
    "section": "Атрибуты",
    "title": "Метод установки атрибутов",
    "url": "https://code.mu/ru/javascript/book/prime/dom/attributes/setting-method/",
    "tasks": [
      {
        "n": 1,
        "code": "document.querySelector('#elem').setAttribute('value', 'text');\nconsole.log(document.querySelector('#elem').value);",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"text\" value=\"\" >"
      },
      {
        "n": 2,
        "code": "document.querySelector('#elem').setAttribute('class', 'valid');\nconsole.log(document.querySelector('#elem').className);",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"text\" value=\"\" >"
      }
    ],
    "id": 368
  },
  {
    "section": "Атрибуты",
    "title": "Метод удаления атрибутов",
    "url": "https://code.mu/ru/javascript/book/prime/dom/attributes/removing-method/",
    "tasks": [
      {
        "n": 1,
        "code": "document.querySelector('#elem').removeAttribute('value');\nconsole.log(document.querySelector('#elem').hasAttribute('value'));",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"text\" value=\"text\" >"
      }
    ],
    "id": 369
  },
  {
    "section": "Атрибуты",
    "title": "Метод проверки атрибутов",
    "url": "https://code.mu/ru/javascript/book/prime/dom/attributes/checking-method/",
    "tasks": [
      {
        "n": 1,
        "code": "console.log(document.querySelector('#elem').hasAttribute('value'));",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"text\" value=\"text\" >"
      }
    ],
    "id": 370
  },
  {
    "section": "Атрибуты",
    "title": "Пользовательские атрибуты",
    "url": "https://code.mu/ru/javascript/book/prime/dom/attributes/data/",
    "tasks": [
      {
        "n": 1,
        "code": "document.querySelector('#elem').addEventListener('click', function () {\n  this.textContent += this.dataset.text;\n});",
        "mode": "solution",
        "html": "<div id=\"elem\" data-text=\"str\">Нажмите</div>"
      },
      {
        "n": 2,
        "code": "const root = document.getElementById('demo');\nfor (let div of root.querySelectorAll('div'))\n  div.onclick = function () {\n    this.textContent += this.dataset.num;\n  };",
        "mode": "solution",
        "html": "<div data-num=\"1\">text</div><div data-num=\"2\">text</div><div data-num=\"3\">text</div><div data-num=\"4\">text</div><div data-num=\"5\">text</div>"
      },
      {
        "n": 3,
        "code": "document.querySelector('#counter').onclick = function () {\n  this.dataset.clicks = +this.dataset.clicks + 1;\n};\ndocument.querySelector('#show').onclick = () =>\n  alert(document.querySelector('#counter').dataset.clicks);",
        "mode": "solution",
        "html": "<button id=\"counter\" data-clicks=\"0\">Клик</button><button id=\"show\">Сколько?</button>"
      },
      {
        "n": 4,
        "code": "document.querySelector('#elem').addEventListener('blur', function () {\n  alert(this.value.length === +this.dataset.length ? 'Длина верна' : 'Неверная длина');\n});",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"text\" value=\"\" data-length=\"5\">"
      },
      {
        "n": 5,
        "code": "document.querySelector('#elem').addEventListener('blur', function () {\n  alert(\n    this.value.length >= +this.dataset.min && this.value.length <= +this.dataset.max\n      ? 'Длина верна'\n      : 'Неверная длина',\n  );\n});",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"text\" value=\"\" data-min=\"5\" data-max=\"10\">"
      }
    ],
    "id": 371
  },
  {
    "section": "Атрибуты",
    "title": "Имена атрибутов с дефисами",
    "url": "https://code.mu/ru/javascript/book/prime/dom/attributes/data-hyphenated-names/",
    "tasks": [
      {
        "n": 1,
        "code": "document.querySelector('#elem').addEventListener('click', function () {\n  this.textContent += ' ' + this.dataset.productPrice * this.dataset.productAmount;\n});",
        "mode": "solution",
        "html": "<div id=\"elem\" data-product-price=\"1000\" data-product-amount=\"5\">Яблоки</div>"
      }
    ],
    "id": 372
  },
  {
    "section": "Атрибуты",
    "title": "Обращение к атрибутам через методы",
    "url": "https://code.mu/ru/javascript/book/prime/dom/attributes/data-methods/",
    "tasks": [
      {
        "n": 1,
        "code": "document.querySelectorAll('p').forEach((p, i) => p.setAttribute('data-num', i + 1));\nconsole.log([...document.querySelectorAll('p')].map((p) => p.dataset.num));",
        "mode": "solution",
        "html": "<p id=\"elem1\">1</p><p id=\"elem2\">2</p><p id=\"elem3\">3</p><p id=\"elem4\">4</p><p id=\"elem5\">5</p>"
      }
    ],
    "id": 373
  },
  {
    "section": "Атрибуты",
    "title": "Масссив CSS классов",
    "url": "https://code.mu/ru/javascript/book/prime/dom/attributes/classes-array/",
    "tasks": [
      {
        "n": 1,
        "code": "console.log(document.querySelector('#elem').classList.length);",
        "mode": "solution",
        "html": "<p id=\"elem\" class=\"www ggg zzz\">Текст</p>"
      },
      {
        "n": 2,
        "code": "for (let c of document.querySelector('#elem').classList) console.log(c);",
        "mode": "solution",
        "html": "<p id=\"elem\" class=\"www ggg zzz\">Текст</p>"
      }
    ],
    "id": 374
  },
  {
    "section": "Атрибуты",
    "title": "Добавление CSS классов",
    "url": "https://code.mu/ru/javascript/book/prime/dom/attributes/classes-adding/",
    "tasks": [
      {
        "n": 1,
        "code": "document.querySelector('#elem').classList.add('xxx');\nconsole.log(document.querySelector('#elem').className);",
        "mode": "solution",
        "html": "<p id=\"elem\" class=\"www ggg zzz\">Текст</p>"
      }
    ],
    "id": 375
  },
  {
    "section": "Атрибуты",
    "title": "Удаление CSS классов",
    "url": "https://code.mu/ru/javascript/book/prime/dom/attributes/classes-removing/",
    "tasks": [
      {
        "n": 1,
        "code": "document.querySelector('#elem').classList.remove('www', 'zzz');\nconsole.log(document.querySelector('#elem').className);",
        "mode": "solution",
        "html": "<p id=\"elem\" class=\"www ggg zzz\">Текст</p>"
      }
    ],
    "id": 376
  },
  {
    "section": "Атрибуты",
    "title": "Проверка CSS классов",
    "url": "https://code.mu/ru/javascript/book/prime/dom/attributes/classes-checking/",
    "tasks": [
      {
        "n": 1,
        "code": "console.log(document.querySelector('#elem').classList.contains('ggg'));",
        "mode": "solution",
        "html": "<p id=\"elem\" class=\"www ggg zzz\">Текст</p>"
      }
    ],
    "id": 377
  },
  {
    "section": "Атрибуты",
    "title": "Toгглинг CSS классов",
    "url": "https://code.mu/ru/javascript/book/prime/dom/attributes/classes-toggling/",
    "tasks": [
      {
        "n": 1,
        "code": "document.querySelector('#btn').onclick = () => {\n  document.querySelector('#elem').classList.toggle('www');\n  console.log(document.querySelector('#elem').className);\n};",
        "mode": "solution",
        "html": "<p id=\"elem\" class=\"www ggg zzz\">Текст</p><button id=\"btn\">Выполнить</button>"
      }
    ],
    "id": 378
  },
  {
    "section": "Стилизация",
    "title": "Стилизация через атрибут style",
    "url": "https://code.mu/ru/javascript/book/prime/dom/stylization/style-attribute/",
    "tasks": [
      {
        "n": 1,
        "code": "document.querySelector('#btn').onclick = () => {\n  Object.assign(document.querySelector('#elem').style, {\n    width: '160px',\n    height: '100px',\n    border: '2px solid #116b60',\n  });\n};",
        "mode": "solution",
        "html": "<div id=\"elem\">Блок</div><button id=\"btn\">Выполнить</button>"
      }
    ],
    "id": 379
  },
  {
    "section": "Стилизация",
    "title": "Стилизация свойств с дефисом",
    "url": "https://code.mu/ru/javascript/book/prime/dom/stylization/hyphenated-properties/",
    "tasks": [
      {
        "n": 1,
        "code": "document.querySelector('#btn').onclick = () => {\n  Object.assign(document.querySelector('#elem').style, {\n    fontSize: '20px',\n    borderTop: '2px solid black',\n    backgroundColor: '#def4e9',\n  });\n};",
        "mode": "solution",
        "html": "<div id=\"elem\">Текст</div><button id=\"btn\">Выполнить</button>"
      }
    ],
    "id": 380
  },
  {
    "section": "Стилизация",
    "title": "Исключение при стилизации элементов",
    "url": "https://code.mu/ru/javascript/book/prime/dom/stylization/exception/",
    "tasks": [
      {
        "n": 1,
        "code": "document.querySelector('#btn').onclick = () => {\n  for (let li of document.querySelectorAll('li')) {\n    li.style.cssFloat = 'left';\n    li.style.marginRight = '30px';\n  }\n};",
        "mode": "solution",
        "html": "<ul id=\"list\"><li>text1</li><li>text2</li><li>text3</li><li>text4</li><li>text5</li></ul><button id=\"btn\">Выполнить</button>"
      }
    ],
    "id": 381
  },
  {
    "section": "Стилизация",
    "title": "Стилизация через CSS классы",
    "url": "https://code.mu/ru/javascript/book/prime/dom/stylization/classes/",
    "tasks": [
      {
        "n": 1,
        "code": "console.log(\n  'Класс описывает роль, а цвет можно изменить в CSS без переименования класса.',\n);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "for (let b of document.querySelectorAll('button'))\n  b.onclick = () => document.querySelector('#elem').classList.add(b.dataset.class);",
        "mode": "solution",
        "html": "<style>.strike{text-decoration:line-through}.bold{font-weight:bold}.colored{color:red}</style><p id=\"elem\">Изменяемый текст</p><button data-class=\"strike\">Перечеркнуть</button><button data-class=\"bold\">Жирный</button><button data-class=\"colored\">Красный</button>"
      }
    ],
    "id": 382
  },
  {
    "section": "Стилизация",
    "title": "Преимущество стилизации с помощью CSS классов",
    "url": "https://code.mu/ru/javascript/book/prime/dom/stylization/classes-advantages/",
    "tasks": [
      {
        "n": 1,
        "code": "for (let b of document.querySelectorAll('button'))\n  b.onclick = () => document.querySelector('#elem').classList.toggle(b.dataset.class);",
        "mode": "solution",
        "html": "<style>.strike{text-decoration:line-through}.bold{font-weight:bold}.colored{color:red}</style><p id=\"elem\">Изменяемый текст</p><button data-class=\"strike\">Перечеркнуть</button><button data-class=\"bold\">Жирный</button><button data-class=\"colored\">Красный</button>"
      }
    ],
    "id": 383
  },
  {
    "section": "Поиск",
    "title": "Нахождение потомков элементов",
    "url": "https://code.mu/ru/javascript/book/prime/dom/searching/elements-descendants/",
    "tasks": [
      {
        "n": 1,
        "code": "document.querySelector('#list').firstElementChild.style.color = 'red';",
        "mode": "solution",
        "html": "<ul id=\"list\"><li>text1</li><li>text2</li><li>text3</li><li>text4</li><li>text5</li></ul>"
      },
      {
        "n": 2,
        "code": "document.querySelector('#list').lastElementChild.style.color = 'red';",
        "mode": "solution",
        "html": "<ul id=\"list\"><li>text1</li><li>text2</li><li>text3</li><li>text4</li><li>text5</li></ul>"
      },
      {
        "n": 3,
        "code": "for (let e of document.querySelector('#list').children) e.textContent += '!';",
        "mode": "solution",
        "html": "<ul id=\"list\"><li>text1</li><li>text2</li><li>text3</li><li>text4</li><li>text5</li></ul>"
      }
    ],
    "id": 385
  },
  {
    "section": "Поиск",
    "title": "Нахождение родителей элементов",
    "url": "https://code.mu/ru/javascript/book/prime/dom/searching/elements-parents/",
    "tasks": [
      {
        "n": 1,
        "code": "document.querySelector('#elem').parentElement.style.border = '2px solid red';",
        "mode": "solution",
        "html": "<ul id=\"list\"><li>text1</li><li>text2</li><li id=\"elem\">text3</li><li>text4</li><li>text5</li></ul>"
      }
    ],
    "id": 386
  },
  {
    "section": "Поиск",
    "title": "Поиск всех родителей элементов",
    "url": "https://code.mu/ru/javascript/book/prime/dom/searching/all-parents/",
    "tasks": [
      {
        "n": 1,
        "code": "console.log(document.querySelector('#elem').closest('div').outerHTML);",
        "mode": "solution",
        "html": "<header><div class=\"www\"><p class=\"www\"><span id=\"elem\">Текст</span></p></div></header>"
      },
      {
        "n": 2,
        "code": "console.log(document.querySelector('#elem').closest('.www').outerHTML);",
        "mode": "solution",
        "html": "<header><div class=\"www\"><p class=\"www\"><span id=\"elem\">Текст</span></p></div></header>"
      }
    ],
    "id": 387
  },
  {
    "section": "Поиск",
    "title": "Поиск соседей элементов",
    "url": "https://code.mu/ru/javascript/book/prime/dom/searching/siblings/",
    "tasks": [
      {
        "n": 1,
        "code": "document.querySelector('#elem').previousElementSibling.textContent += '!';",
        "mode": "solution",
        "html": "<ul id=\"list\"><li>text1</li><li>text2</li><li id=\"elem\">text3</li><li>text4</li><li>text5</li></ul>"
      },
      {
        "n": 2,
        "code": "document.querySelector('#elem').nextElementSibling.textContent += '!';",
        "mode": "solution",
        "html": "<ul id=\"list\"><li>text1</li><li>text2</li><li id=\"elem\">text3</li><li>text4</li><li>text5</li></ul>"
      },
      {
        "n": 3,
        "code": "document.querySelector('#elem').nextElementSibling.nextElementSibling.textContent += '!';",
        "mode": "solution",
        "html": "<ul id=\"list\"><li>text1</li><li>text2</li><li id=\"elem\">text3</li><li>text4</li><li>text5</li></ul>"
      },
      {
        "n": 4,
        "code": "let a = document.querySelector('#elem').previousElementSibling,\n  b = document.querySelector('#elem').nextElementSibling,\n  temp = a.textContent;\na.textContent = b.textContent;\nb.textContent = temp;",
        "mode": "solution",
        "html": "<ul id=\"list\"><li>text1</li><li>text2</li><li id=\"elem\">text3</li><li>text4</li><li>text5</li></ul>"
      }
    ],
    "id": 388
  },
  {
    "section": "Поиск",
    "title": "Поиск элемента по id",
    "url": "https://code.mu/ru/javascript/book/prime/dom/searching/by-id/",
    "tasks": [
      {
        "n": 1,
        "code": "document.getElementById('elem').textContent = 'Привет';",
        "mode": "solution",
        "html": "<div id=\"elem\"></div>"
      }
    ],
    "id": 389
  },
  {
    "section": "Поиск",
    "title": "Поиск элемента по имени тега",
    "url": "https://code.mu/ru/javascript/book/prime/dom/searching/by-tag/",
    "tasks": [
      {
        "n": 1,
        "code": "for (let e of document.getElementsByTagName('li')) e.style.color = 'red';",
        "mode": "solution",
        "html": "<ul id=\"list\"><li>text1</li><li>text2</li><li>text3</li><li>text4</li><li>text5</li></ul>"
      }
    ],
    "id": 390
  },
  {
    "section": "Поиск",
    "title": "Поиск элемента по имени класса",
    "url": "https://code.mu/ru/javascript/book/prime/dom/searching/by-class/",
    "tasks": [
      {
        "n": 1,
        "code": "for (let e of document.getElementsByClassName('www')) e.style.color = 'red';",
        "mode": "solution",
        "html": "<p class=\"www\">elem 1</p><p class=\"www\">elem 2</p><p class=\"www\">elem 3</p>"
      }
    ],
    "id": 391
  },
  {
    "section": "Поиск",
    "title": "Поиск внутри элемента",
    "url": "https://code.mu/ru/javascript/book/prime/dom/searching/inside-element/",
    "tasks": [
      {
        "n": 1,
        "code": "let parent = document.querySelector('#parent');\nfor (let e of parent.querySelectorAll('.www')) e.textContent = 'Новый текст';",
        "mode": "solution",
        "html": "<div id=\"parent\"><p class=\"www\">text</p><p class=\"www\">text</p><p class=\"ggg\">text</p></div>"
      }
    ],
    "id": 392
  },
  {
    "section": "Узлы",
    "title": "Введение",
    "url": "https://code.mu/ru/javascript/book/prime/dom/nodes/intro/",
    "tasks": [
      {
        "n": 1,
        "code": "console.log(\n  document.querySelector('#elem').lastChild.nodeName,\n  document.querySelector('#elem').lastElementChild.tagName,\n);",
        "mode": "solution",
        "html": "<div id=\"elem\">txt<b>tag</b><!--com-->txt<b>tag</b><!--com--></div>"
      },
      {
        "n": 2,
        "code": "console.log(\n  document.querySelector('#elem').nextSibling.nodeName,\n  document.querySelector('#elem').nextElementSibling.tagName,\n);",
        "mode": "solution",
        "html": "<div><b id=\"elem\">A</b> текст <b>B</b></div>"
      },
      {
        "n": 3,
        "code": "console.log(\n  document.querySelector('#elem').previousSibling.nodeName,\n  document.querySelector('#elem').previousElementSibling.tagName,\n);",
        "mode": "solution",
        "html": "<div><b>A</b> текст <b id=\"elem\">B</b></div>"
      }
    ],
    "id": 393
  },
  {
    "section": "Узлы",
    "title": "Перебор узлов циклом",
    "url": "https://code.mu/ru/javascript/book/prime/dom/nodes/loop-iteration/",
    "tasks": [
      {
        "n": 1,
        "code": "for (let n of document.querySelector('#elem').childNodes)\n  console.log(n.nodeName, n.textContent);",
        "mode": "solution",
        "html": "<div id=\"elem\">txt<b>tag</b><!--com-->txt<b>tag</b><!--com--></div>"
      }
    ],
    "id": 394
  },
  {
    "section": "Узлы",
    "title": "Название узлов",
    "url": "https://code.mu/ru/javascript/book/prime/dom/nodes/name/",
    "tasks": [
      {
        "n": 1,
        "code": "for (let n of document.querySelector('#elem').childNodes) console.log(n.nodeName);",
        "mode": "solution",
        "html": "<div id=\"elem\">txt<b>tag</b><!--com-->txt<b>tag</b><!--com--></div>"
      }
    ],
    "id": 395
  },
  {
    "section": "Узлы",
    "title": "Тип узлов",
    "url": "https://code.mu/ru/javascript/book/prime/dom/nodes/type/",
    "tasks": [
      {
        "n": 1,
        "code": "for (let n of document.querySelector('#elem').childNodes)\n  if (n.nodeType === 1 || n.nodeType === 3) console.log(n.nodeName, n.textContent);",
        "mode": "solution",
        "html": "<div id=\"elem\">txt<b>tag</b><!--com-->txt<b>tag</b><!--com--></div>"
      }
    ],
    "id": 396
  },
  {
    "section": "Узлы",
    "title": "Текст узлов",
    "url": "https://code.mu/ru/javascript/book/prime/dom/nodes/text/",
    "tasks": [
      {
        "n": 1,
        "code": "for (let n of document.querySelector('#elem').childNodes) console.log(n.textContent);",
        "mode": "solution",
        "html": "<div id=\"elem\">txt<b>tag</b><!--com-->txt<b>tag</b><!--com--></div>"
      },
      {
        "n": 2,
        "code": "for (let n of document.querySelector('#elem').childNodes)\n  if (n.nodeType === 8 || n.nodeType === 3) console.log(n.textContent);",
        "mode": "solution",
        "html": "<div id=\"elem\">txt<b>tag</b><!--com-->txt<b>tag</b><!--com--></div>"
      },
      {
        "n": 3,
        "code": "for (let n of document.querySelector('#elem').childNodes)\n  if (n.nodeType === 1 || n.nodeType === 3) console.log(n.textContent);",
        "mode": "solution",
        "html": "<div id=\"elem\">txt<b>tag</b><!--com-->txt<b>tag</b><!--com--></div>"
      },
      {
        "n": 4,
        "code": "for (let n of document.querySelector('#elem').childNodes)\n  n.textContent += ' ' + n.nodeType;",
        "mode": "solution",
        "html": "<div id=\"elem\">txt<b>tag</b><!--com-->txt<b>tag</b><!--com--></div>"
      }
    ],
    "id": 397
  },
  {
    "section": "Формы",
    "title": "Работа с текстареа",
    "url": "https://code.mu/ru/javascript/book/prime/dom/form/textarea/",
    "tasks": [
      {
        "n": 1,
        "code": "document.querySelector('#text').addEventListener('blur', function () {\n  document.querySelector('#elem').textContent = this.value;\n});",
        "mode": "solution",
        "html": "<textarea id=\"text\">Введите текст</textarea><p id=\"elem\"></p>"
      }
    ],
    "id": 398
  },
  {
    "section": "Формы",
    "title": "Блокировка элементов",
    "url": "https://code.mu/ru/javascript/book/prime/dom/form/disabled/",
    "tasks": [
      {
        "n": 1,
        "code": "document.querySelector('#btn').onclick = () => {\n  document.querySelector('#elem').disabled = true;\n};",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"text\" value=\"\" ><button id=\"btn\">Выполнить</button>"
      },
      {
        "n": 2,
        "code": "document.querySelector('#off').onclick = () =>\n  (document.querySelector('#elem').disabled = true);\ndocument.querySelector('#on').onclick = () =>\n  (document.querySelector('#elem').disabled = false);",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"text\" value=\"\" ><button id=\"off\">Блокировать</button><button id=\"on\">Разблокировать</button>"
      },
      {
        "n": 3,
        "code": "document.querySelector('#btn').onclick = () => {\n  alert(document.querySelector('#elem').disabled);\n};",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"text\" value=\"\" ><button id=\"btn\">Выполнить</button>"
      }
    ],
    "id": 399
  },
  {
    "section": "Формы",
    "title": "Работа с чекбоксами",
    "url": "https://code.mu/ru/javascript/book/prime/dom/form/checkbox/",
    "tasks": [
      {
        "n": 1,
        "code": "document.querySelector('#on').onclick = () =>\n  (document.querySelector('#elem').checked = true);\ndocument.querySelector('#off').onclick = () =>\n  (document.querySelector('#elem').checked = false);",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"checkbox\"><button id=\"on\">Отметить</button><button id=\"off\">Снять</button>"
      },
      {
        "n": 2,
        "code": "document.querySelector('#btn').onclick = () => {\n  document.querySelector('#out').textContent = document.querySelector('#elem').checked\n    ? 'привет'\n    : 'пока';\n};",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"checkbox\"><p id=\"out\"></p><button id=\"btn\">Выполнить</button>"
      }
    ],
    "id": 400
  },
  {
    "section": "Формы",
    "title": "Чередование атрибутов без значений",
    "url": "https://code.mu/ru/javascript/book/prime/dom/form/attributes-without-values-alternation/",
    "tasks": [
      {
        "n": 1,
        "code": "console.log(\n  'Оператор ! инвертирует логическое значение, true становится false и наоборот.',\n);",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "document.querySelector('#btn').onclick = () => {\n  document.querySelector('#elem').checked = !document.querySelector('#elem').checked;\n};",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"checkbox\"><button id=\"btn\">Выполнить</button>"
      }
    ],
    "id": 401
  },
  {
    "section": "Формы",
    "title": "Работа с радиокнопками",
    "url": "https://code.mu/ru/javascript/book/prime/dom/form/radio/",
    "tasks": [
      {
        "n": 1,
        "code": "document.querySelector('#btn').onclick = () => {\n  document.querySelector('#elem').textContent =\n    document.querySelector('input:checked')?.value || 'Не выбрано';\n};",
        "mode": "solution",
        "html": "<label><input type=\"radio\" name=\"r\" value=\"1\">1</label><label><input type=\"radio\" name=\"r\" value=\"2\">2</label><label><input type=\"radio\" name=\"r\" value=\"3\">3</label><p id=\"elem\"></p><button id=\"btn\">Выполнить</button>"
      }
    ],
    "id": 402
  },
  {
    "section": "Формы",
    "title": "Событие change",
    "url": "https://code.mu/ru/javascript/book/prime/dom/form/onchange/",
    "tasks": [
      {
        "n": 1,
        "code": "document.querySelector('#elem').addEventListener('change', function () {\n  document.querySelector('#out').textContent = this.value;\n});",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"text\" value=\"\" ><p id=\"out\"></p>"
      },
      {
        "n": 2,
        "code": "document.querySelector('#elem').addEventListener('change', function () {\n  alert(this.checked);\n});",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"checkbox\">"
      },
      {
        "n": 3,
        "code": "console.log(\n  'blur срабатывает при уходе фокуса, change — при подтверждённом изменении значения.',\n);",
        "mode": "solution"
      },
      {
        "n": 4,
        "code": "document.querySelector('#elem').addEventListener('change', function () {\n  this.style.borderColor = this.value.length < 5 ? 'green' : 'red';\n});",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"text\" value=\"\" >"
      }
    ],
    "id": 403
  },
  {
    "section": "Формы",
    "title": "Событие input",
    "url": "https://code.mu/ru/javascript/book/prime/dom/form/oninput/",
    "tasks": [
      {
        "n": 1,
        "code": "document.querySelector('#elem').addEventListener('input', function () {\n  if (this.value.length === 5) alert('Введено пять символов');\n});",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"text\" value=\"\" >"
      },
      {
        "n": 2,
        "code": "document.querySelector('#elem').addEventListener('input', function () {\n  let n = 5 - this.value.length;\n  document.querySelector('#out').textContent =\n    n >= 0 ? 'Осталось: ' + n : 'Лишних: ' + -n;\n});",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"text\" value=\"\" ><p id=\"out\"></p>"
      }
    ],
    "id": 404
  },
  {
    "section": "Формы",
    "title": "Методы focus и blur",
    "url": "https://code.mu/ru/javascript/book/prime/dom/form/focus-blur/",
    "tasks": [
      {
        "n": 1,
        "code": "document.querySelector('#in1').oninput = function () {\n  if (this.value.length >= 2) document.querySelector('#in2').focus();\n};\ndocument.querySelector('#in2').oninput = function () {\n  if (this.value.length >= 2) this.blur();\n};",
        "mode": "solution",
        "html": "<input id=\"in1\" type=\"text\" value=\"1\" ><input id=\"in2\" type=\"text\" value=\"2\" >"
      }
    ],
    "id": 405
  },
  {
    "section": "Формы",
    "title": "Практика на поиск ошибок",
    "url": "https://code.mu/ru/javascript/book/prime/dom/form/mistakes/",
    "tasks": [
      {
        "n": 1,
        "code": "document.querySelector('#text').addEventListener('blur', function () {\n  document.querySelector('#out').textContent = this.value;\n});",
        "mode": "solution",
        "html": "<textarea id=\"text\">Текст</textarea><div id=\"out\"></div>"
      },
      {
        "n": 2,
        "code": "document.querySelector('#btn').onclick = () => {\n  document.querySelector('#out').textContent = document.querySelector('#elem').checked\n    ? '111'\n    : '222';\n};",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"checkbox\"><div id=\"out\"></div><button id=\"btn\">Выполнить</button>"
      },
      {
        "n": 3,
        "code": "document.querySelector('#btn').onclick = () => {\n  console.log(document.querySelector('#elem').checked ? '+++' : '---');\n};",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"checkbox\"><button id=\"btn\">Выполнить</button>"
      }
    ],
    "id": 406
  },
  {
    "section": "Выпадающие списки",
    "title": "Работа с выпадающими списками",
    "url": "https://code.mu/ru/javascript/book/prime/dom/form/select/intro/",
    "tasks": [
      {
        "n": 1,
        "code": "document.querySelector('#btn').onclick = () => {\n  document.querySelector('#elem').textContent =\n    document.querySelector('#select').selectedOptions[0].textContent;\n};",
        "mode": "solution",
        "html": "<select id=\"select\"><option value=\"1\">Первый</option><option value=\"2\">Второй</option><option value=\"3\">Третий</option></select><p id=\"elem\"></p><button id=\"btn\">Выполнить</button>"
      },
      {
        "n": 2,
        "code": "function isLeap(y) {\n  return y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0);\n}\ndocument.querySelector('#select').onchange = function () {\n  alert(isLeap(+this.value) ? 'Високосный' : 'Не високосный');\n};",
        "mode": "solution",
        "html": "<select id=\"select\"><option>2020</option><option>2021</option><option>2022</option><option>2023</option><option>2024</option><option>2025</option><option>2026</option><option>2027</option><option>2028</option><option>2029</option><option>2030</option></select>"
      }
    ],
    "id": 407
  },
  {
    "section": "Выпадающие списки",
    "title": "Атрибут value в выпадающих списках",
    "url": "https://code.mu/ru/javascript/book/prime/dom/form/select/value-attribute/",
    "tasks": [
      {
        "n": 1,
        "code": "document.querySelector('#select').addEventListener('change', function () {\n  alert(+this.value >= 6 ? 'Выходной' : 'Рабочий');\n});",
        "mode": "solution",
        "html": "<select id=\"select\"><option value=\"1\">Понедельник</option><option value=\"2\">Вторник</option><option value=\"3\">Среда</option><option value=\"4\">Четверг</option><option value=\"5\">Пятница</option><option value=\"6\">Суббота</option><option value=\"7\">Воскресенье</option></select>"
      }
    ],
    "id": 408
  },
  {
    "section": "Выпадающие списки",
    "title": "Изменение выбранного пункта списка",
    "url": "https://code.mu/ru/javascript/book/prime/dom/form/select/selected-item-changing/",
    "tasks": [
      {
        "n": 1,
        "code": "document.querySelector('#select').selectedIndex = new Date().getMonth();",
        "mode": "solution",
        "html": "<select id=\"select\"><option value=\"1\">Январь</option><option value=\"2\">Февраль</option><option value=\"3\">Март</option><option value=\"4\">Апрель</option><option value=\"5\">Май</option><option value=\"6\">Июнь</option><option value=\"7\">Июль</option><option value=\"8\">Август</option><option value=\"9\">Сентябрь</option><option value=\"10\">Октябрь</option><option value=\"11\">Ноябрь</option><option value=\"12\">Декабрь</option></select>"
      }
    ],
    "id": 409
  },
  {
    "section": "Выпадающие списки",
    "title": "Номер выбранного пункта списка",
    "url": "https://code.mu/ru/javascript/book/prime/dom/form/select/selected-item-number/",
    "tasks": [
      {
        "n": 1,
        "code": "document.querySelector('#elem').addEventListener('blur', function () {\n  document.querySelector('#select').selectedIndex = Number(this.value);\n});",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"text\" value=\"1\" ><select id=\"select\"><option value=\"1\">Первый</option><option value=\"2\">Второй</option><option value=\"3\">Третий</option></select>"
      },
      {
        "n": 2,
        "code": "document.querySelector('#select').selectedIndex = (new Date().getDay() + 6) % 7;",
        "mode": "solution",
        "html": "<select id=\"select\"><option value=\"1\">Понедельник</option><option value=\"2\">Вторник</option><option value=\"3\">Среда</option><option value=\"4\">Четверг</option><option value=\"5\">Пятница</option><option value=\"6\">Суббота</option><option value=\"7\">Воскресенье</option></select>"
      }
    ],
    "id": 410
  },
  {
    "section": "Выпадающие списки",
    "title": "Пункты как массив",
    "url": "https://code.mu/ru/javascript/book/prime/dom/form/select/items-as-array/",
    "tasks": [
      {
        "n": 1,
        "code": "for (let o of document.querySelector('#select').options) o.textContent += ' ' + o.value;",
        "mode": "solution",
        "html": "<select id=\"select\"><option value=\"1\">Первый</option><option value=\"2\">Второй</option><option value=\"3\">Третий</option></select>"
      }
    ],
    "id": 412
  },
  {
    "section": "Выпадающие списки",
    "title": "Работа с пунктами выпадающего списка",
    "url": "https://code.mu/ru/javascript/book/prime/dom/form/select/options/",
    "tasks": [
      {
        "n": 1,
        "code": "for (let o of document.querySelector('#select').options)\n  o.textContent += o.selected ? '!' : '?';",
        "mode": "solution",
        "html": "<select id=\"select\"><option value=\"1\">Первый</option><option value=\"2\">Второй</option><option value=\"3\">Третий</option></select>"
      }
    ],
    "id": 413
  },
  {
    "section": "Выпадающие списки",
    "title": "Выбор пункта списка",
    "url": "https://code.mu/ru/javascript/book/prime/dom/form/select/options-selecting/",
    "tasks": [
      {
        "n": 1,
        "code": "document.querySelector('#btn').onclick = () => {\n  let s = document.querySelector('#select');\n  s.selectedIndex = s.options.length - 1;\n};",
        "mode": "solution",
        "html": "<select id=\"select\"><option value=\"1\">Первый</option><option value=\"2\">Второй</option><option value=\"3\">Третий</option></select><button id=\"btn\">Выполнить</button>"
      }
    ],
    "id": 414
  },
  {
    "section": "Выпадающие списки",
    "title": "Получение выбранного пункта",
    "url": "https://code.mu/ru/javascript/book/prime/dom/form/select/selected-options-getting/",
    "tasks": [
      {
        "n": 1,
        "code": "document.querySelector('#btn').onclick = () => {\n  alert(document.querySelector('#select').selectedOptions[0].textContent);\n};",
        "mode": "solution",
        "html": "<select id=\"select\"><option value=\"1\">Первый</option><option value=\"2\">Второй</option><option value=\"3\">Третий</option></select><button id=\"btn\">Выполнить</button>"
      },
      {
        "n": 2,
        "code": "document.querySelector('#btn').onclick = () => {\n  document.querySelector('#select').selectedOptions[0].textContent += '!';\n};",
        "mode": "solution",
        "html": "<select id=\"select\"><option value=\"1\">Первый</option><option value=\"2\">Второй</option><option value=\"3\">Третий</option></select><button id=\"btn\">Выполнить</button>"
      }
    ],
    "id": 415
  },
  {
    "section": "Объект Event",
    "title": "Основы работы с объектом Event",
    "url": "https://code.mu/ru/javascript/book/prime/dom/object-Event/intro/",
    "tasks": [
      {
        "n": 1,
        "code": "document.querySelector('#btn').onclick = (e) =>\n  console.log({ type: e.type, target: e.target.tagName, x: e.clientX, y: e.clientY });",
        "mode": "solution",
        "html": "<button id=\"btn\">Выполнить</button>"
      }
    ],
    "id": 416
  },
  {
    "section": "Объект Event",
    "title": "Координаты события",
    "url": "https://code.mu/ru/javascript/book/prime/dom/object-Event/event-coordinates/",
    "tasks": [
      {
        "n": 1,
        "code": "document.addEventListener(\n  'mousemove',\n  (e) => (document.querySelector('#coords').textContent = e.clientX + ':' + e.clientY),\n);",
        "mode": "solution",
        "html": "<div style=\"height:200px;background:#def4e9\">Двигайте мышь <span id=\"coords\"></span></div>"
      }
    ],
    "id": 417
  },
  {
    "section": "Объект Event",
    "title": "Тип события",
    "url": "https://code.mu/ru/javascript/book/prime/dom/object-Event/event-type/",
    "tasks": [
      {
        "n": 1,
        "code": "function func(e) {\n  this.style.backgroundColor = e.type === 'dblclick' ? 'red' : 'green';\n}\ndocument.querySelector('#btn').addEventListener('click', func);\ndocument.querySelector('#btn').addEventListener('dblclick', func);",
        "mode": "solution",
        "html": "<button id=\"btn\">Выполнить</button>"
      }
    ],
    "id": 418
  },
  {
    "section": "Объект Event",
    "title": "Элемент события",
    "url": "https://code.mu/ru/javascript/book/prime/dom/object-Event/event-element/",
    "tasks": [
      {
        "n": 1,
        "code": "document.querySelector('#list').onclick = (e) => {\n  if (e.target.tagName === 'LI') e.target.textContent += '!';\n  else if (e.target.tagName === 'UL') console.log('Нажат UL');\n};",
        "mode": "solution",
        "html": "<ul id=\"list\"><li>text1</li><li>text2</li><li>text3</li><li>text4</li><li>text5</li></ul>"
      }
    ],
    "id": 419
  },
  {
    "section": "Объект Event",
    "title": "Получение нажатых клавиш",
    "url": "https://code.mu/ru/javascript/book/prime/dom/object-Event/pressed-keys-getting/",
    "tasks": [
      {
        "n": 1,
        "code": "document.querySelector('#elem').onkeydown = (e) => console.log(e.key, e.code, e.keyCode);",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"text\" value=\"\" >"
      },
      {
        "n": 2,
        "code": "document.querySelector('#elem').onkeydown = (e) => console.log(e.key, e.code, e.keyCode);",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"text\" value=\"\" >"
      },
      {
        "n": 3,
        "code": "document.querySelector('#elem').onkeydown = (e) => console.log(e.key, e.code, e.keyCode);\nconsole.log('Enter: keyCode 13');",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"text\" value=\"\" >"
      },
      {
        "n": 4,
        "code": "document.querySelector('#elem').onkeydown = (e) => console.log(e.key, e.code, e.keyCode);\nconsole.log('Backspace: keyCode 8');",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"text\" value=\"\" >"
      },
      {
        "n": 5,
        "code": "document.querySelector('#elem').onkeydown = function (e) {\n  if (e.key === 'Enter') {\n    document.querySelector('#out').textContent = this.value;\n    this.value = '';\n  }\n};",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"text\" value=\"\" ><p id=\"out\"></p>"
      }
    ],
    "id": 420
  },
  {
    "section": "Объект Event",
    "title": "Отслеживание клавиш-модификаторов",
    "url": "https://code.mu/ru/javascript/book/prime/dom/object-Event/keys-modifiers/",
    "tasks": [
      {
        "n": 1,
        "code": "document.querySelector('#elem').onclick = (e) => {\n  if (e.altKey) e.target.style.color = 'red';\n};",
        "mode": "solution",
        "html": "<p id=\"elem\">Alt + клик</p>"
      },
      {
        "n": 2,
        "code": "document.querySelector('#list').onclick = (e) => {\n  if (e.target.tagName === 'LI') {\n    if (e.ctrlKey) e.target.textContent += '1';\n    if (e.shiftKey) e.target.textContent += '2';\n  }\n};",
        "mode": "solution",
        "html": "<ul id=\"list\"><li>text1</li><li>text2</li><li>text3</li><li>text4</li><li>text5</li></ul>"
      }
    ],
    "id": 421
  },
  {
    "section": "Объект Event",
    "title": "Отмена действия по умолчанию",
    "url": "https://code.mu/ru/javascript/book/prime/dom/object-Event/cancel-default-action/",
    "tasks": [
      {
        "n": 1,
        "code": "for (let a of document.querySelectorAll('a'))\n  a.onclick = function (e) {\n    e.preventDefault();\n    this.textContent += this.href;\n  };",
        "mode": "solution",
        "html": "<a id=\"link\" href=\"https://example.com\">Ссылка</a> <a href=\"https://example.org\">Другой сайт</a>"
      },
      {
        "n": 2,
        "code": "document.querySelector('#link').onclick = (e) => {\n  e.preventDefault();\n  document.querySelector('#elem').textContent =\n    +document.querySelector('#in1').value + +document.querySelector('#in2').value;\n};",
        "mode": "solution",
        "html": "<input id=\"in1\" type=\"text\" value=\"1\" ><input id=\"in2\" type=\"text\" value=\"2\" ><p id=\"elem\"></p><a id=\"link\" href=\"https://example.com\">Ссылка</a>"
      }
    ],
    "id": 422
  },
  {
    "section": "Объект Event",
    "title": "Всплытие событий",
    "url": "https://code.mu/ru/javascript/book/prime/dom/object-Event/events-bubbling/",
    "tasks": [
      {
        "n": 1,
        "code": "for (let e of [document.querySelector('#child'), document.querySelector('#parent')])\n  for (let t of ['click', 'dblclick', 'mouseover'])\n    e.addEventListener(t, () => console.log(e.id, t));",
        "mode": "solution",
        "html": "<div id=\"parent\" style=\"padding:20px;border:1px solid red\"><button id=\"child\">Клик</button></div>"
      },
      {
        "n": 2,
        "code": "document\n  .querySelector('#parent')\n  .addEventListener('focus', () => console.log('Родитель'));\ndocument\n  .querySelector('#child')\n  .addEventListener('focus', () =>\n    console.log('Инпут получил фокус; focus не всплывает'),\n  );",
        "mode": "solution",
        "html": "<div id=\"parent\"><input id=\"child\"></div>"
      }
    ],
    "id": 423
  },
  {
    "section": "Объект Event",
    "title": "Целевой элемент при всплытии",
    "url": "https://code.mu/ru/javascript/book/prime/dom/object-Event/bubbling-target-element/",
    "tasks": [
      {
        "n": 1,
        "code": "document.querySelector('#parent').onclick = (e) => console.log(e.target.tagName);",
        "mode": "solution",
        "html": "<div id=\"parent\" style=\"padding:20px;border:1px solid red\"><ul id=\"list\"><li>text1</li><li>text2</li><li>text3</li></ul></div>"
      },
      {
        "n": 2,
        "code": "document.querySelector('#parent').onclick = (e) => {\n  if (e.target.tagName === 'LI') e.target.textContent += '!';\n  else if (e.target.tagName === 'UL') console.log('Нажат список UL');\n};",
        "mode": "solution",
        "html": "<div id=\"parent\" style=\"padding:20px;border:1px solid red\"><ul id=\"list\"><li>text1</li><li>text2</li><li>text3</li></ul></div>"
      }
    ],
    "id": 424
  },
  {
    "section": "Объект Event",
    "title": "Применение прекращения всплытия событий",
    "url": "https://code.mu/ru/javascript/book/prime/dom/object-Event/bubbling/usage/",
    "tasks": [
      {
        "n": 1,
        "code": "document.querySelector('#btn').onclick = (e) => {\n  e.stopPropagation();\n  document.querySelector('#block').hidden = false;\n};\ndocument.querySelector('#parent').onclick = () =>\n  (document.querySelector('#block').hidden = true);",
        "mode": "solution",
        "html": "<div id=\"parent\" style=\"border:1px solid grey;padding:24px\"><button id=\"btn\">Выполнить</button><div id=\"block\" hidden>Текст блока</div></div>"
      }
    ],
    "id": 428
  },
  {
    "section": "Объект Event",
    "title": "Делегирование событий",
    "url": "https://code.mu/ru/javascript/book/prime/dom/object-Event/events-delegation/",
    "tasks": [
      {
        "n": 1,
        "code": "document.querySelector('#list').onclick = (e) => {\n  if (e.target.tagName === 'LI') e.target.textContent += '!';\n};\ndocument.querySelector('#btn').onclick = () => {\n  let li = document.createElement('li');\n  li.textContent = 'Новый';\n  document.querySelector('#list').append(li);\n};",
        "mode": "solution",
        "html": "<ul id=\"list\"><li>text1</li><li>text2</li><li>text3</li></ul><button id=\"btn\">Выполнить</button>"
      }
    ],
    "id": 431
  },
  {
    "section": "Объект Event",
    "title": "Универсальное делегирование событий",
    "url": "https://code.mu/ru/javascript/book/prime/dom/object-Event/universal-events-delegation/",
    "tasks": [
      {
        "n": 1,
        "code": "document.querySelector('#list').onclick = (e) => {\n  let li = e.target.closest('li');\n  if (li && document.querySelector('#list').contains(li)) li.append('!');\n};",
        "mode": "solution",
        "html": "<ul id=\"list\"><li><b>Нажмите текст</b></li><li>Пункт</li></ul>"
      }
    ],
    "id": 432
  },
  {
    "section": "Контекст",
    "title": "Потеря контекста",
    "url": "https://code.mu/ru/javascript/book/prime/context/context-losing/",
    "tasks": [
      {
        "n": 1,
        "code": "console.log(\n  'Во внешнем обработчике this.value — значение инпута. Во вложенной обычной функции при строгом режиме this равен undefined, поэтому обращение к value вызывает TypeError.',\n);",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"text\" value=\"text\" >"
      }
    ],
    "id": 435
  },
  {
    "section": "Контекст",
    "title": "Решение через переменную",
    "url": "https://code.mu/ru/javascript/book/prime/context/variable-solution/",
    "tasks": [
      {
        "n": 1,
        "code": "document.querySelector('#elem').addEventListener('blur', function () {\n  let self = this;\n  function square() {\n    return self.value * self.value;\n  }\n  alert(square());\n});",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"text\" value=\"3\" >"
      }
    ],
    "id": 437
  },
  {
    "section": "Контекст",
    "title": "Решение через параметр",
    "url": "https://code.mu/ru/javascript/book/prime/context/passing-parameter-solution/",
    "tasks": [
      {
        "n": 1,
        "code": "document.querySelector('#elem').addEventListener('blur', function () {\n  function square(elem) {\n    return elem.value * elem.value;\n  }\n  alert(square(this));\n});",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"text\" value=\"3\" >"
      }
    ],
    "id": 438
  },
  {
    "section": "Контекст",
    "title": "Решение через стрелочную функцию",
    "url": "https://code.mu/ru/javascript/book/prime/context/arrow-function-solution/",
    "tasks": [
      {
        "n": 1,
        "code": "document.querySelector('#elem').addEventListener('blur', function () {\n  const square = () => this.value * this.value;\n  alert(square());\n});",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"text\" value=\"3\" >"
      }
    ],
    "id": 439
  },
  {
    "section": "Контекст",
    "title": "Метод call",
    "url": "https://code.mu/ru/javascript/book/prime/context/call-method/",
    "tasks": [
      {
        "n": 1,
        "code": "function func() {\n  console.log(this.value);\n}\nfor (let e of document.querySelectorAll('input')) func.call(e);",
        "mode": "solution",
        "html": "<input id=\"in1\" type=\"text\" value=\"1\" ><input id=\"in2\" type=\"text\" value=\"2\" ><input id=\"in3\" type=\"text\" value=\"3\" >"
      }
    ],
    "id": 440
  },
  {
    "section": "Контекст",
    "title": "Метод call с параметрами",
    "url": "https://code.mu/ru/javascript/book/prime/context/call-method-parameters/",
    "tasks": [
      {
        "n": 1,
        "code": "function func(surname, name) {\n  console.log(this.value + ', ' + name + ' ' + surname);\n}\nfunc.call(document.querySelector('#elem'), 'Smit', 'John');",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"text\" value=\"hello\" >"
      }
    ],
    "id": 441
  },
  {
    "section": "Контекст",
    "title": "Метод apply",
    "url": "https://code.mu/ru/javascript/book/prime/context/apply-method/",
    "tasks": [
      {
        "n": 1,
        "code": "function func(surname, name) {\n  console.log(this.value + ', ' + surname + ' ' + name);\n}\nfunc.apply(document.querySelector('#elem'), ['John', 'Smit']);",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"text\" value=\"hello\" >"
      }
    ],
    "id": 442
  },
  {
    "section": "Контекст",
    "title": "Метод bind",
    "url": "https://code.mu/ru/javascript/book/prime/context/bind-method/",
    "tasks": [
      {
        "n": 1,
        "code": "function func(name, surname) {\n  console.log(this.value + ', ' + name + ' ' + surname);\n}\nfunc = func.bind(document.querySelector('#elem'));\nfunc('John', 'Smit');\nfunc('Eric', 'Luis');",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"text\" value=\"hello\" >"
      }
    ],
    "id": 443
  },
  {
    "section": "Таймеры",
    "title": "Запуск таймера",
    "url": "https://code.mu/ru/javascript/book/prime/timers/launching/",
    "tasks": [
      {
        "n": 1,
        "code": "setInterval(() => console.log('Три секунды'), 3000);",
        "mode": "solution"
      }
    ],
    "id": 444
  },
  {
    "section": "Таймеры",
    "title": "Счетчик на таймере",
    "url": "https://code.mu/ru/javascript/book/prime/timers/counter/",
    "tasks": [
      {
        "n": 1,
        "code": "let n = 100;\nsetInterval(() => console.log(--n), 1000);",
        "mode": "solution"
      }
    ],
    "id": 445
  },
  {
    "section": "Таймеры",
    "title": "Остановка таймера",
    "url": "https://code.mu/ru/javascript/book/prime/timers/timer-stopping/",
    "tasks": [
      {
        "n": 1,
        "code": "let n = 10,\n  id = setInterval(() => {\n    console.log(--n);\n    if (n === 0) clearInterval(id);\n  }, 1000);",
        "mode": "solution"
      }
    ],
    "id": 446
  },
  {
    "section": "Таймеры",
    "title": "Кнопки для запуска",
    "url": "https://code.mu/ru/javascript/book/prime/timers/launch-button/",
    "tasks": [
      {
        "n": 1,
        "code": "document.querySelector('#btn').onclick = () => {\n  let n = 100;\n  setInterval(() => console.log(--n), 1000);\n};",
        "mode": "solution",
        "html": "<button id=\"btn\">Выполнить</button>"
      }
    ],
    "id": 447
  },
  {
    "section": "Таймеры",
    "title": "Многократный запуск",
    "url": "https://code.mu/ru/javascript/book/prime/timers/multiple-launch/",
    "tasks": [
      {
        "n": 1,
        "code": "let timer = null;\ndocument.querySelector('#btn').onclick = () => {\n  if (timer !== null) return;\n  let n = 100;\n  timer = setInterval(() => {\n    console.log(--n);\n    if (n === 0) {\n      clearInterval(timer);\n      timer = null;\n    }\n  }, 1000);\n};",
        "mode": "solution",
        "html": "<button id=\"btn\">Выполнить</button>"
      }
    ],
    "id": 448
  },
  {
    "section": "Таймеры",
    "title": "Кнопки для остановки",
    "url": "https://code.mu/ru/javascript/book/prime/timers/stop-button/",
    "tasks": [
      {
        "n": 1,
        "code": "let n = 100,\n  timer = null;\nfunction stop() {\n  clearInterval(timer);\n  timer = null;\n}\ndocument.querySelector('#start').onclick = () => {\n  if (timer !== null || n <= 0) return;\n  timer = setInterval(() => {\n    console.log(--n);\n    if (n === 0) stop();\n  }, 1000);\n};\ndocument.querySelector('#stop').onclick = stop;",
        "mode": "solution",
        "html": "<button id=\"start\">Старт</button><button id=\"stop\">Стоп</button>"
      },
      {
        "n": 2,
        "code": "let timer = null;\nfunction stop() {\n  clearInterval(timer);\n  timer = null;\n}\ndocument.querySelector('#start').onclick = () => {\n  if (timer === null)\n    timer = setInterval(() => console.log(new Date().toLocaleTimeString()), 1000);\n};\ndocument.querySelector('#stop').onclick = stop;",
        "mode": "solution",
        "html": "<button id=\"start\">Старт</button><button id=\"stop\">Стоп</button>"
      },
      {
        "n": 3,
        "code": "let timer = null;\nfunction stop() {\n  clearInterval(timer);\n  timer = null;\n}\ndocument.querySelector('#start').onclick = () => {\n  if (timer === null)\n    timer = setInterval(() => console.log(new Date().toLocaleTimeString()), 1000);\n};\ndocument.querySelector('#stop').onclick = stop;",
        "mode": "solution",
        "html": "<button id=\"start\">Старт</button><button id=\"stop\">Стоп</button>"
      },
      {
        "n": 4,
        "code": "let timer = null;\nfunction stop() {\n  clearInterval(timer);\n  timer = null;\n}\ndocument.querySelector('#start').onclick = () => {\n  if (timer === null)\n    timer = setInterval(() => console.log(new Date().toLocaleTimeString()), 1000);\n};\ndocument.querySelector('#stop').onclick = stop;",
        "mode": "solution",
        "html": "<button id=\"start\">Старт</button><button id=\"stop\">Стоп</button>"
      },
      {
        "n": 5,
        "code": "let timer = null;\nfunction stop() {\n  clearInterval(timer);\n  timer = null;\n}\ndocument.querySelector('#start').onclick = () => {\n  if (timer === null)\n    timer = setInterval(() => console.log(new Date().toLocaleTimeString()), 1000);\n};\ndocument.querySelector('#stop').onclick = stop;",
        "mode": "solution",
        "html": "<button id=\"start\">Старт</button><button id=\"stop\">Стоп</button>"
      },
      {
        "n": 6,
        "code": "let timer;\nfunction start() {\n  document.querySelector('#start').removeEventListener('click', start);\n  timer = setInterval(() => console.log(new Date().toLocaleTimeString()), 1000);\n}\ndocument.querySelector('#start').addEventListener('click', start);\ndocument.querySelector('#stop').onclick = () => {\n  clearInterval(timer);\n  document.querySelector('#start').addEventListener('click', start);\n};",
        "mode": "solution",
        "html": "<button id=\"start\">Старт</button><button id=\"stop\">Стоп</button>"
      }
    ],
    "id": 449
  },
  {
    "section": "Таймеры",
    "title": "Работа с DOM",
    "url": "https://code.mu/ru/javascript/book/prime/timers/dom/",
    "tasks": [
      {
        "n": 1,
        "code": "console.log('value — строка; без Number оператор + склеит строки вместо сложения.');",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "setInterval(\n  () =>\n    (document.querySelector('#elem').value =\n      Number(document.querySelector('#elem').value) - 1),\n  1000,\n);",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"text\" value=\"10\" >"
      },
      {
        "n": 3,
        "code": "let timer = setInterval(() => {\n  let e = document.querySelector('#elem');\n  e.value = Number(e.value) - 1;\n  if (+e.value === 0) clearInterval(timer);\n}, 1000);",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"text\" value=\"10\" >"
      }
    ],
    "id": 450
  },
  {
    "section": "Таймеры",
    "title": "Таймеры и потеря контекста",
    "url": "https://code.mu/ru/javascript/book/prime/timers/timers-context-losing/",
    "tasks": [
      {
        "n": 1,
        "code": "document.querySelector('#elem').addEventListener(\n  'click',\n  function () {\n    setInterval(() => {\n      this.value = Number(this.value) + 1;\n    }, 1000);\n  },\n  { once: true },\n);",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"button\" value=\"1\" >"
      }
    ],
    "id": 451
  },
  {
    "section": "Таймеры",
    "title": "Практика на таймеры и DOM",
    "url": "https://code.mu/ru/javascript/book/prime/timers/practicum/",
    "tasks": [
      {
        "n": 1,
        "code": "document.querySelector('#btn').onclick = () => {\n  setInterval(\n    () =>\n      (document.querySelector('#elem').textContent =\n        +document.querySelector('#elem').textContent + 1),\n    1000,\n  );\n  document.querySelector('#btn').disabled = true;\n};",
        "mode": "solution",
        "html": "<p id=\"elem\">1</p><button id=\"btn\">Выполнить</button>"
      },
      {
        "n": 2,
        "code": "document.querySelector('#btn').onclick = () => {\n  let t = setInterval(() => {\n    let p = document.querySelector('#elem');\n    p.textContent = +p.textContent - 1;\n    if (+p.textContent === 0) clearInterval(t);\n  }, 1000);\n  document.querySelector('#btn').disabled = true;\n};",
        "mode": "solution",
        "html": "<p id=\"elem\">10</p><button id=\"btn\">Выполнить</button>"
      },
      {
        "n": 3,
        "code": "setInterval(\n  () =>\n    (document.querySelector('#elem').value =\n      Number(document.querySelector('#elem').value) ** 2),\n  1000,\n);",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"text\" value=\"2\" >"
      },
      {
        "n": 4,
        "code": "let id;\ndocument.querySelector('#elem').onblur = function () {\n  clearInterval(id);\n  let n = Math.max(0, Math.floor(+this.value) || 0);\n  document.querySelector('#out').textContent = n;\n  id = setInterval(() => {\n    document.querySelector('#out').textContent = Math.max(0, --n);\n    if (n <= 0) clearInterval(id);\n  }, 1000);\n};",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"text\" value=\"10\" ><p id=\"out\"></p>"
      },
      {
        "n": 5,
        "code": "let id;\ndocument.querySelector('#btn').onclick = () => {\n  clearInterval(id);\n  let n = Math.max(0, Math.floor(+document.querySelector('#elem').value) || 0);\n  document.querySelector('#out').textContent = n;\n  id = setInterval(() => {\n    document.querySelector('#out').textContent = Math.max(0, --n);\n    if (n <= 0) clearInterval(id);\n  }, 1000);\n};",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"text\" value=\"10\" ><p id=\"out\"></p><button id=\"btn\">Выполнить</button>"
      },
      {
        "n": 6,
        "code": "let id = null;\ndocument.querySelector('#start').onclick = () => {\n  if (id === null)\n    id = setInterval(\n      () =>\n        (document.querySelector('#elem').textContent =\n          +document.querySelector('#elem').textContent + 1),\n      1000,\n    );\n};\ndocument.querySelector('#stop').onclick = () => {\n  clearInterval(id);\n  id = null;\n};",
        "mode": "solution",
        "html": "<p id=\"elem\">0</p><button id=\"start\">Старт</button><button id=\"stop\">Стоп</button>"
      },
      {
        "n": 7,
        "code": "let red = true;\nsetInterval(() => {\n  document.querySelector('#elem').style.color = red ? 'red' : 'green';\n  red = !red;\n}, 1000);",
        "mode": "solution",
        "html": "<p id=\"elem\">Цвет меняется</p>"
      },
      {
        "n": 8,
        "code": "function tick() {\n  document.querySelector('#elem').textContent = new Date().toLocaleTimeString('ru-RU');\n}\ntick();\nsetInterval(tick, 1000);",
        "mode": "solution",
        "html": "<p id=\"elem\"></p>"
      }
    ],
    "id": 452
  },
  {
    "section": "Таймеры",
    "title": "Задержка перед выполнением",
    "url": "https://code.mu/ru/javascript/book/prime/timers/delay/",
    "tasks": [
      {
        "n": 1,
        "code": "setTimeout(() => (document.querySelector('#elem').textContent = 'Время вышло!'), 10000);",
        "mode": "solution",
        "html": "<p id=\"elem\">Подождите 10 секунд</p>"
      }
    ],
    "id": 453
  },
  {
    "section": "Таймеры",
    "title": "Таймер через задержку",
    "url": "https://code.mu/ru/javascript/book/prime/timers/delay-timer/",
    "tasks": [
      {
        "n": 1,
        "code": "let n = 0;\nfunction tick() {\n  console.log(n++);\n  setTimeout(tick, 1000);\n}\ntick();",
        "mode": "solution"
      }
    ],
    "id": 454
  },
  {
    "section": "Манипулирование элементами",
    "title": "Создание и вставка элементов",
    "url": "https://code.mu/ru/javascript/book/prime/dom/manipulation/creating-and-inserting-elements/",
    "tasks": [
      {
        "n": 1,
        "code": "let li = document.createElement('li');\nli.textContent = 'item';\ndocument.querySelector('#list').append(li);",
        "mode": "solution",
        "html": "<ol id=\"list\"></ol>"
      },
      {
        "n": 2,
        "code": "document.querySelector('#btn').onclick = () => {\n  let li = document.createElement('li');\n  li.textContent = 'item';\n  document.querySelector('#list').append(li);\n};",
        "mode": "solution",
        "html": "<ol id=\"list\"></ol><button id=\"btn\">Выполнить</button>"
      }
    ],
    "id": 455
  },
  {
    "section": "Манипулирование элементами",
    "title": "Навешивание событий при вставке",
    "url": "https://code.mu/ru/javascript/book/prime/dom/manipulation/insertion-binding-events/",
    "tasks": [
      {
        "n": 1,
        "code": "document.querySelector('#btn').onclick = () => {\n  let li = document.createElement('li');\n  li.textContent = 'item';\n  document.querySelector('#list').append(li);\n  li.onclick = () => (li.textContent += '!');\n};",
        "mode": "solution",
        "html": "<ol id=\"list\"></ol><button id=\"btn\">Выполнить</button>"
      }
    ],
    "id": 456
  },
  {
    "section": "Манипулирование элементами",
    "title": "Создание элементов в цикле",
    "url": "https://code.mu/ru/javascript/book/prime/dom/manipulation/loop-elements-creating/",
    "tasks": [
      {
        "n": 1,
        "code": "for (let i = 1; i <= 10; i++) {\n  let li = document.createElement('li');\n  li.textContent = i;\n  document.querySelector('#list').append(li);\n}",
        "mode": "solution",
        "html": "<ul id=\"list\"></ul>"
      }
    ],
    "id": 457
  },
  {
    "section": "Манипулирование элементами",
    "title": "Навешивание обработчиков в цикле",
    "url": "https://code.mu/ru/javascript/book/prime/dom/manipulation/loop-binding-handlers/",
    "tasks": [
      {
        "n": 1,
        "code": "for (let i = 0; i < 5; i++) {\n  let input = document.createElement('input');\n  document.querySelector('#parent').append(input);\n  input.onblur = () => (document.querySelector('#elem').textContent = input.value);\n}",
        "mode": "solution",
        "html": "<div id=\"parent\"></div><p id=\"elem\"></p>"
      }
    ],
    "id": 458
  },
  {
    "section": "Манипулирование элементами",
    "title": "Удаление элементов",
    "url": "https://code.mu/ru/javascript/book/prime/dom/manipulation/elements-removing/",
    "tasks": [
      {
        "n": 1,
        "code": "for (let li of document.querySelectorAll('li')) li.onclick = () => li.remove();",
        "mode": "solution",
        "html": "<ul id=\"list\"><li>text1</li><li>text2</li><li>text3</li></ul>"
      },
      {
        "n": 2,
        "code": "document.querySelector('#btn').onclick = () => {\n  document.querySelector('#list').lastElementChild?.remove();\n};",
        "mode": "solution",
        "html": "<ul id=\"list\"><li>text1</li><li>text2</li><li>text3</li></ul><button id=\"btn\">Выполнить</button>"
      }
    ],
    "id": 459
  },
  {
    "section": "Манипулирование элементами",
    "title": "Вставка с краю",
    "url": "https://code.mu/ru/javascript/book/prime/dom/manipulation/insertion-edge/",
    "tasks": [
      {
        "n": 1,
        "code": "let a = document.createElement('li'),\n  b = document.createElement('li');\na.textContent = 'start';\nb.textContent = 'finish';\ndocument.querySelector('#list').prepend(a);\ndocument.querySelector('#list').append(b);",
        "mode": "solution",
        "html": "<ul id=\"list\"><li>text1</li><li>text2</li><li>text3</li><li>text4</li><li>text5</li></ul>"
      }
    ],
    "id": 460
  },
  {
    "section": "Манипулирование элементами",
    "title": "Вставка перед",
    "url": "https://code.mu/ru/javascript/book/prime/dom/manipulation/insertion-before/",
    "tasks": [
      {
        "n": 1,
        "code": "let li = document.createElement('li');\nli.textContent = 'new';\ndocument.querySelector('#list').insertBefore(li, document.querySelector('#elem'));",
        "mode": "solution",
        "html": "<ul id=\"list\"><li>text1</li><li>text2</li><li id=\"elem\">text3</li><li>text4</li><li>text5</li></ul>"
      },
      {
        "n": 2,
        "code": "let li = document.createElement('li');\nli.textContent = 'new';\ndocument.querySelector('#list').insertBefore(li, document.querySelector('#elem'));\nli.onclick = () => (li.textContent += '!');",
        "mode": "solution",
        "html": "<ul id=\"list\"><li>text1</li><li>text2</li><li id=\"elem\">text3</li><li>text4</li><li>text5</li></ul>"
      }
    ],
    "id": 461
  },
  {
    "section": "Манипулирование элементами",
    "title": "Смежная вставка",
    "url": "https://code.mu/ru/javascript/book/prime/dom/manipulation/insertion-adjacently/",
    "tasks": [
      {
        "n": 1,
        "code": "let p = document.createElement('p');\np.textContent = '!!!';\ndocument.querySelector('#elem').insertAdjacentElement('beforebegin', p);",
        "mode": "solution",
        "html": "<div id=\"elem\" style=\"border:1px solid red\"><p>text</p><p>text</p><p>text</p></div>"
      },
      {
        "n": 2,
        "code": "let p = document.createElement('p');\np.textContent = '!!!';\ndocument.querySelector('#elem').insertAdjacentElement('afterend', p);",
        "mode": "solution",
        "html": "<div id=\"elem\" style=\"border:1px solid red\"><p>text</p><p>text</p><p>text</p></div>"
      },
      {
        "n": 3,
        "code": "let p = document.createElement('p');\np.textContent = '!!!';\ndocument.querySelector('#elem').insertAdjacentElement('afterbegin', p);",
        "mode": "solution",
        "html": "<div id=\"elem\" style=\"border:1px solid red\"><p>text</p><p>text</p><p>text</p></div>"
      },
      {
        "n": 4,
        "code": "let p = document.createElement('p');\np.textContent = '!!!';\ndocument.querySelector('#elem').insertAdjacentElement('beforeend', p);",
        "mode": "solution",
        "html": "<div id=\"elem\" style=\"border:1px solid red\"><p>text</p><p>text</p><p>text</p></div>"
      }
    ],
    "id": 462
  },
  {
    "section": "Манипулирование элементами",
    "title": "Смежная вставка тегов",
    "url": "https://code.mu/ru/javascript/book/prime/dom/manipulation/insertion-adjacent-tag/",
    "tasks": [
      {
        "n": 1,
        "code": "document\n  .querySelector('#elem')\n  .insertAdjacentHTML(\n    'beforebegin',\n    '<div class=www><p>text</p><p>text</p><input></div>',\n  );",
        "mode": "solution",
        "html": "<div id=\"elem\" style=\"border:1px solid red\"><p>text</p><p>text</p><p>text</p></div>"
      }
    ],
    "id": 463
  },
  {
    "section": "Манипулирование элементами",
    "title": "Клонирование элементов \n\tеще задач",
    "url": "https://code.mu/ru/javascript/book/prime/dom/manipulation/elements-cloning/",
    "tasks": [
      {
        "n": 1,
        "code": "const root = document.getElementById('demo');\ndocument.querySelector('#btn').onclick = () => {\n  let clone = document.querySelector('#elem').cloneNode(true);\n  clone.removeAttribute('id');\n  root.append(clone);\n};",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"text\" value=\"Текст\" ><button id=\"btn\">Выполнить</button>"
      }
    ],
    "id": 464
  },
  {
    "section": "Манипулирование элементами",
    "title": "Проверка элементов",
    "url": "https://code.mu/ru/javascript/book/prime/dom/manipulation/elements-checking/",
    "tasks": [
      {
        "n": 1,
        "code": "console.log(document.querySelector('#elem').matches('.www'));",
        "mode": "solution",
        "html": "<div id=\"elem\" class=\"www\">Текст</div>"
      },
      {
        "n": 2,
        "code": "console.log(document.querySelector('#elem').matches('p'));",
        "mode": "solution",
        "html": "<p id=\"elem\"></p>"
      },
      {
        "n": 3,
        "code": "console.log(document.querySelector('#elem1').contains(document.querySelector('#elem2')));",
        "mode": "solution",
        "html": "<div id=\"elem1\"><p id=\"elem2\">Текст</p></div>"
      }
    ],
    "id": 465
  },
  {
    "section": "Практика",
    "title": "Создание элементов из массива\n\tпрактика не разбита",
    "url": "https://code.mu/ru/javascript/book/prime/dom/practice/elements-creating-via-array/",
    "tasks": [
      {
        "n": 1,
        "code": "const root = document.getElementById('demo');\nlet arr = [1, 2, 3, 4, 5];\nfor (let n of arr) {\n  let p = document.createElement('p');\n  p.textContent = n;\n  p.onclick = () => (p.textContent = +p.textContent + 1);\n  root.append(p);\n}",
        "mode": "solution",
        "html": ""
      }
    ],
    "id": 466
  },
  {
    "section": "Практика",
    "title": "Практика на создание списков ul",
    "url": "https://code.mu/ru/javascript/book/prime/dom/practice/lists-creating/",
    "tasks": [
      {
        "n": 1,
        "code": "let arr = ['a', 'b', 'c', 'd'];\nfor (let n of arr) {\n  let li = document.createElement('li');\n  li.textContent = n;\n  document.querySelector('#list').append(li);\n}",
        "mode": "solution",
        "html": "<ul id=\"list\"></ul>"
      },
      {
        "n": 2,
        "code": "let arr = ['a', 'b', 'c', 'd'];\nfor (let n of arr) {\n  let li = document.createElement('li');\n  li.textContent = n;\n  li.onclick = () => alert(li.textContent);\n  document.querySelector('#list').append(li);\n}",
        "mode": "solution",
        "html": "<ul id=\"list\"></ul>"
      },
      {
        "n": 3,
        "code": "let arr = ['a', 'b', 'c', 'd'];\nfor (let n of arr) {\n  let li = document.createElement('li');\n  li.textContent = n;\n  li.onclick = () => (li.textContent += '!');\n  document.querySelector('#list').append(li);\n}",
        "mode": "solution",
        "html": "<ul id=\"list\"></ul>"
      },
      {
        "n": 4,
        "code": "let arr = ['a', 'b', 'c', 'd'];\nfor (let n of arr) {\n  let li = document.createElement('li');\n  li.textContent = n;\n  li.addEventListener('click', () => (li.textContent += '!'), { once: true });\n  document.querySelector('#list').append(li);\n}",
        "mode": "solution",
        "html": "<ul id=\"list\"></ul>"
      }
    ],
    "id": 467
  },
  {
    "section": "Практика",
    "title": "Создание таблиц",
    "url": "https://code.mu/ru/javascript/book/prime/dom/practice/tables-creating/",
    "tasks": [
      {
        "n": 1,
        "code": "let table = document.querySelector('#table');\nfor (let i = 0; i < 5; i++) {\n  let tr = table.insertRow();\n  for (let j = 0; j < 5; j++) {\n    let td = tr.insertCell();\n    td.textContent = '';\n  }\n}",
        "mode": "solution",
        "html": "<table id=\"table\"></table>"
      },
      {
        "n": 2,
        "code": "let table = document.querySelector('#table');\nfor (let i = 0; i < 10; i++) {\n  let tr = table.insertRow();\n  for (let j = 0; j < 5; j++) {\n    let td = tr.insertCell();\n    td.textContent = '';\n  }\n}",
        "mode": "solution",
        "html": "<table id=\"table\"></table>"
      },
      {
        "n": 3,
        "code": "let table = document.querySelector('#table');\nfor (let i = 0; i < 10; i++) {\n  let tr = table.insertRow();\n  for (let j = 0; j < 5; j++) {\n    let td = tr.insertCell();\n    td.textContent = 'x';\n  }\n}",
        "mode": "solution",
        "html": "<table id=\"table\"></table>"
      },
      {
        "n": 4,
        "code": "document.querySelector('#btn').onclick = () => {\n  let rows = Math.min(30, Math.max(1, +document.querySelector('#rows').value)),\n    cols = Math.min(30, Math.max(1, +document.querySelector('#cols').value));\n  document.querySelector('#table').replaceChildren();\n  let table = document.querySelector('#table');\n  for (let i = 0; i < rows; i++) {\n    let tr = table.insertRow();\n    for (let j = 0; j < cols; j++) {\n      let td = tr.insertCell();\n      td.textContent = 'x';\n    }\n  }\n};\ndocument.querySelector('#btn').click();",
        "mode": "solution",
        "html": "<label>Ряды<input id=\"rows\" type=\"number\" value=\"5\" min=\"1\" max=\"30\"></label><label>Колонки<input id=\"cols\" type=\"number\" value=\"5\" min=\"1\" max=\"30\"></label><button id=\"btn\">Выполнить</button><table id=\"table\"></table>"
      }
    ],
    "id": 468
  },
  {
    "section": "Практика",
    "title": "Последовательное заполнение таблиц",
    "url": "https://code.mu/ru/javascript/book/prime/dom/practice/tables-consistent-filling/",
    "tasks": [
      {
        "n": 1,
        "code": "let table = document.querySelector('#table');\nfor (let i = 0; i < 5; i++) {\n  let tr = table.insertRow();\n  for (let j = 0; j < 5; j++) {\n    let td = tr.insertCell();\n    td.textContent = i * 5 + j + 1;\n  }\n}",
        "mode": "solution",
        "html": "<table id=\"table\"></table>"
      },
      {
        "n": 2,
        "code": "let table = document.querySelector('#table');\nfor (let i = 0; i < 5; i++) {\n  let tr = table.insertRow();\n  for (let j = 0; j < 5; j++) {\n    let td = tr.insertCell();\n    td.textContent = 2 * (i * 5 + j + 1);\n  }\n}",
        "mode": "solution",
        "html": "<table id=\"table\"></table>"
      }
    ],
    "id": 469
  },
  {
    "section": "Практика",
    "title": "Создание таблицы из массива",
    "url": "https://code.mu/ru/javascript/book/prime/dom/practice/table-creating-via-array/",
    "tasks": [
      {
        "n": 1,
        "code": "let arr = [\n  [1, 2, 3],\n  [4, 5, 6],\n  [7, 8, 9],\n  [10, 11, 12],\n];\nfor (let row of arr) {\n  let tr = document.querySelector('#table').insertRow();\n  for (let n of row) tr.insertCell().textContent = n;\n}",
        "mode": "solution",
        "html": "<table id=\"table\"></table>"
      },
      {
        "n": 2,
        "code": "let arr = [\n  [1, 2, 3],\n  [4, 5, 6],\n  [7, 8, 9],\n  [10, 11, 12],\n];\nfor (let row of arr) {\n  let tr = document.querySelector('#table').insertRow();\n  for (let n of row) tr.insertCell().textContent = n * n;\n}",
        "mode": "solution",
        "html": "<table id=\"table\"></table>"
      }
    ],
    "id": 470
  },
  {
    "section": "Практика",
    "title": "Создание таблицы из массива объектов",
    "url": "https://code.mu/ru/javascript/book/prime/dom/practice/table-creating-via-objects-array/",
    "tasks": [
      {
        "n": 1,
        "code": "let employees = [\n  { name: 'employee1', age: 30, salary: 400 },\n  { name: 'employee2', age: 31, salary: 500 },\n  { name: 'employee3', age: 32, salary: 600 },\n];\nfor (let e of employees) {\n  let tr = document.querySelector('#table').insertRow();\n  tr.insertCell().textContent = e.name;\n  let age = tr.insertCell();\n  age.textContent = e.age;\n  let salary = tr.insertCell();\n  salary.textContent = e.salary;\n}",
        "mode": "solution",
        "html": "<table id=\"table\"></table>"
      },
      {
        "n": 2,
        "code": "let employees = [\n  { name: 'employee1', age: 30, salary: 400 },\n  { name: 'employee2', age: 31, salary: 500 },\n  { name: 'employee3', age: 32, salary: 600 },\n];\nfor (let e of employees) {\n  let tr = document.querySelector('#table').insertRow();\n  tr.insertCell().textContent = e.name;\n  let age = tr.insertCell();\n  age.textContent = e.age;\n  let salary = tr.insertCell();\n  salary.textContent = e.salary;\n  age.onclick = () => (age.textContent = +age.textContent + 1);\n}",
        "mode": "solution",
        "html": "<table id=\"table\"></table>"
      },
      {
        "n": 3,
        "code": "let employees = [\n  { name: 'employee1', age: 30, salary: 400 },\n  { name: 'employee2', age: 31, salary: 500 },\n  { name: 'employee3', age: 32, salary: 600 },\n];\nfor (let e of employees) {\n  let tr = document.querySelector('#table').insertRow();\n  tr.insertCell().textContent = e.name;\n  let age = tr.insertCell();\n  age.textContent = e.age;\n  let salary = tr.insertCell();\n  salary.textContent = e.salary;\n  salary.onclick = () => (salary.textContent = (+salary.textContent * 1.1).toFixed(2));\n}",
        "mode": "solution",
        "html": "<table id=\"table\"></table>"
      }
    ],
    "id": 471
  },
  {
    "section": "Практика",
    "title": "Добавление рядов и колонок в таблицу",
    "url": "https://code.mu/ru/javascript/book/prime/dom/practice/table-rows-cols-adding/",
    "tasks": [
      {
        "n": 1,
        "code": "document.querySelector('#btn').onclick = () => {\n  let t = document.querySelector('#table'),\n    cols = t.rows[0].cells.length,\n    tr = t.insertRow();\n  for (let i = 0; i < cols; i++) tr.insertCell().textContent = 'x';\n};",
        "mode": "solution",
        "html": "<table id=\"table\"><tr><td>1</td><td>2</td></tr><tr><td>3</td><td>4</td></tr></table><button id=\"btn\">Выполнить</button>"
      },
      {
        "n": 2,
        "code": "document.querySelector('#btn').onclick = () => {\n  let t = document.querySelector('#table'),\n    cols = t.rows[0].cells.length;\n  for (let tr of t.rows) tr.insertCell().textContent = '';\n  let row = t.insertRow();\n  for (let i = 0; i <= cols; i++) row.insertCell();\n};",
        "mode": "solution",
        "html": "<table id=\"table\"><tr><td>1</td><td>2</td></tr><tr><td>3</td><td>4</td></tr></table><button id=\"btn\">Выполнить</button>"
      }
    ],
    "id": 472
  },
  {
    "section": "Практика",
    "title": "Изменение ячеек таблицы",
    "url": "https://code.mu/ru/javascript/book/prime/dom/practice/tables-cells-modification/",
    "tasks": [
      {
        "n": 1,
        "code": "document.querySelector('#btn').onclick = () => {\n  for (let td of document.querySelectorAll('td'))\n    td.textContent = Number(td.textContent) * 2;\n};",
        "mode": "solution",
        "html": "<table id=\"table\"><tr><td>1</td><td>2</td></tr><tr><td>3</td><td>4</td></tr></table><button id=\"btn\">Выполнить</button>"
      }
    ],
    "id": 473
  },
  {
    "section": "Практика",
    "title": "Удаление новых элементов",
    "url": "https://code.mu/ru/javascript/book/prime/dom/practice/new-elements-removing/",
    "tasks": [
      {
        "n": 1,
        "code": "let list = document.querySelector('#list');\nlist.onclick = (e) => {\n  if (e.target.tagName === 'LI') e.target.remove();\n};\ndocument.querySelector('#btn').onclick = () => {\n  let li = document.createElement('li');\n  li.textContent = list.children.length + 1;\n  list.append(li);\n};",
        "mode": "solution",
        "html": "<ul id=\"list\"><li>text1</li><li>text2</li><li>text3</li></ul><button id=\"btn\">Выполнить</button>"
      }
    ],
    "id": 474
  },
  {
    "section": "Практика",
    "title": "Ссылка на удаление элемента",
    "url": "https://code.mu/ru/javascript/book/prime/dom/practice/removing-link/",
    "tasks": [
      {
        "n": 1,
        "code": "const root = document.getElementById('demo');\nfunction removeLink(el, parent) {\n  let a = document.createElement('a');\n  a.href = '#';\n  a.textContent = ' удалить';\n  a.onclick = (e) => {\n    e.preventDefault();\n    el.remove();\n  };\n  parent.append(a);\n}\nremoveLink(document.querySelector('#elem'), root);",
        "mode": "solution",
        "html": "<p id=\"elem\">Текст</p>"
      }
    ],
    "id": 475
  },
  {
    "section": "Практика",
    "title": "Создание ссылок на удаление",
    "url": "https://code.mu/ru/javascript/book/prime/dom/practice/creating-removing-links/",
    "tasks": [
      {
        "n": 1,
        "code": "function removeLink(el, parent) {\n  let a = document.createElement('a');\n  a.href = '#';\n  a.textContent = ' удалить';\n  a.onclick = (e) => {\n    e.preventDefault();\n    el.remove();\n  };\n  parent.append(a);\n}\nfor (let li of document.querySelectorAll('li')) removeLink(li, li);",
        "mode": "solution",
        "html": "<ul id=\"list\"><li>text1</li><li>text2</li><li>text3</li><li>text4</li><li>text5</li></ul>"
      },
      {
        "n": 2,
        "code": "function removeLink(el, parent) {\n  let a = document.createElement('a');\n  a.href = '#';\n  a.textContent = ' удалить';\n  a.onclick = (e) => {\n    e.preventDefault();\n    el.remove();\n  };\n  parent.append(a);\n}\nfor (let tr of document.querySelectorAll('tr')) removeLink(tr, tr.insertCell());",
        "mode": "solution",
        "html": "<table id=\"table\"><tr><td>1</td><td>2</td></tr><tr><td>3</td><td>4</td></tr></table>"
      }
    ],
    "id": 476
  },
  {
    "section": "Практика",
    "title": "Редактирование отдельного элемента",
    "url": "https://code.mu/ru/javascript/book/prime/dom/practice/single-element-editing/",
    "tasks": [
      {
        "n": 1,
        "code": "document.querySelector('#edit').oninput = function () {\n  document.querySelector('#elem').textContent = this.value;\n};",
        "mode": "solution",
        "html": "<p id=\"elem\">Текст</p><input id=\"edit\" type=\"text\" value=\"Текст\" >"
      },
      {
        "n": 2,
        "code": "const root = document.getElementById('demo');\ndocument.querySelector('#elem').onclick = () => {\n  if (document.querySelector('#edit')) return;\n  let i = document.createElement('input');\n  i.id = 'edit';\n  i.value = document.querySelector('#elem').textContent;\n  root.append(i);\n  i.focus();\n  i.onblur = () => {\n    document.querySelector('#elem').textContent = i.value;\n    i.remove();\n  };\n};",
        "mode": "solution",
        "html": "<p id=\"elem\">Нажмите для редактирования</p>"
      }
    ],
    "id": 477
  },
  {
    "section": "Практика",
    "title": "Прячем текст при редактировании",
    "url": "https://code.mu/ru/javascript/book/prime/dom/practice/edit-hiding-text/",
    "tasks": [
      {
        "n": 1,
        "code": "function editable(el) {\n  el.onclick = () => {\n    if (el.querySelector('input')) return;\n    let input = document.createElement('input');\n    input.value = el.textContent;\n    el.replaceChildren(input);\n    input.focus();\n    function save() {\n      el.textContent = input.value;\n    }\n    input.onblur = save;\n    input.onkeydown = (e) => {\n      if (e.key === 'Enter') input.blur();\n    };\n  };\n}\neditable(document.querySelector('#elem'));",
        "mode": "solution",
        "html": "<p id=\"elem\">Нажмите для редактирования</p>"
      }
    ],
    "id": 478
  },
  {
    "section": "Практика",
    "title": "Редактирование в наборе элементов",
    "url": "https://code.mu/ru/javascript/book/prime/dom/practice/elements-group-editing/",
    "tasks": [
      {
        "n": 1,
        "code": "function editable(el) {\n  el.onclick = () => {\n    if (el.querySelector('input')) return;\n    let input = document.createElement('input');\n    input.value = el.textContent;\n    el.replaceChildren(input);\n    input.focus();\n    function save() {\n      el.textContent = input.value;\n    }\n    input.onblur = save;\n    input.onkeydown = (e) => {\n      if (e.key === 'Enter') input.blur();\n    };\n  };\n}\nfor (let li of document.querySelectorAll('li')) editable(li);",
        "mode": "solution",
        "html": "<ul id=\"list\"><li>text1</li><li>text2</li><li>text3</li><li>text4</li><li>text5</li></ul>"
      },
      {
        "n": 2,
        "code": "function editable(el) {\n  el.onclick = () => {\n    if (el.querySelector('input')) return;\n    let input = document.createElement('input');\n    input.value = el.textContent;\n    el.replaceChildren(input);\n    input.focus();\n    function save() {\n      el.textContent = input.value;\n    }\n    input.onblur = save;\n    input.onkeydown = (e) => {\n      if (e.key === 'Enter') input.blur();\n    };\n  };\n}\nfor (let td of document.querySelectorAll('td')) editable(td);",
        "mode": "solution",
        "html": "<table id=\"table\"><tr><td>1</td><td>2</td></tr><tr><td>3</td><td>4</td></tr></table>"
      }
    ],
    "id": 479
  },
  {
    "section": "Практика",
    "title": "Удаление и редактирование",
    "url": "https://code.mu/ru/javascript/book/prime/dom/practice/removing-and-editing-together/",
    "tasks": [
      {
        "n": 1,
        "code": "function editable(el) {\n  el.onclick = () => {\n    if (el.querySelector('input')) return;\n    let input = document.createElement('input');\n    input.value = el.textContent;\n    el.replaceChildren(input);\n    input.focus();\n    function save() {\n      el.textContent = input.value;\n    }\n    input.onblur = save;\n    input.onkeydown = (e) => {\n      if (e.key === 'Enter') input.blur();\n    };\n  };\n}\nfunction removeLink(el, parent) {\n  let a = document.createElement('a');\n  a.href = '#';\n  a.textContent = ' удалить';\n  a.onclick = (e) => {\n    e.preventDefault();\n    el.remove();\n  };\n  parent.append(a);\n}\nfor (let p of document.querySelectorAll('p')) {\n  editable(p.querySelector('span'));\n  removeLink(p, p);\n}",
        "mode": "solution",
        "html": "<p><span>text1</span></p><p><span>text2</span></p><p><span>text3</span></p>"
      },
      {
        "n": 2,
        "code": "function editable(el) {\n  el.onclick = () => {\n    if (el.querySelector('input')) return;\n    let input = document.createElement('input');\n    input.value = el.textContent;\n    el.replaceChildren(input);\n    input.focus();\n    function save() {\n      el.textContent = input.value;\n    }\n    input.onblur = save;\n    input.onkeydown = (e) => {\n      if (e.key === 'Enter') input.blur();\n    };\n  };\n}\nfunction removeLink(el, parent) {\n  let a = document.createElement('a');\n  a.href = '#';\n  a.textContent = ' удалить';\n  a.onclick = (e) => {\n    e.preventDefault();\n    el.remove();\n  };\n  parent.append(a);\n}\nfunction wrap(el) {\n  let s = document.createElement('span');\n  s.textContent = el.textContent;\n  el.replaceChildren(s);\n  return s;\n}\nfor (let p of document.querySelectorAll('p')) {\n  editable(wrap(p));\n  removeLink(p, p);\n}",
        "mode": "solution",
        "html": "<p id=\"elem1\">1</p><p id=\"elem2\">2</p><p id=\"elem3\">3</p>"
      }
    ],
    "id": 480
  },
  {
    "section": "Практика",
    "title": "Стилизация элементов",
    "url": "https://code.mu/ru/javascript/book/prime/dom/practice/elements-stylization/",
    "tasks": [
      {
        "n": 1,
        "code": "function wrap(el) {\n  let s = document.createElement('span');\n  s.textContent = el.textContent;\n  el.replaceChildren(s);\n  return s;\n}\nfunction strikeLink(el, parent, once = false) {\n  let a = document.createElement('a');\n  a.href = '#';\n  a.textContent = ' перечеркнуть';\n  a.onclick = (e) => {\n    e.preventDefault();\n    el.style.textDecoration = 'line-through';\n    if (once) a.remove();\n  };\n  parent.append(a);\n}\nfor (let p of document.querySelectorAll('p')) strikeLink(wrap(p), p);",
        "mode": "solution",
        "html": "<p id=\"elem1\">1</p><p id=\"elem2\">2</p><p id=\"elem3\">3</p>"
      },
      {
        "n": 2,
        "code": "function wrap(el) {\n  let s = document.createElement('span');\n  s.textContent = el.textContent;\n  el.replaceChildren(s);\n  return s;\n}\nfunction strikeLink(el, parent, once = false) {\n  let a = document.createElement('a');\n  a.href = '#';\n  a.textContent = ' перечеркнуть';\n  a.onclick = (e) => {\n    e.preventDefault();\n    el.style.textDecoration = 'line-through';\n    if (once) a.remove();\n  };\n  parent.append(a);\n}\nfor (let p of document.querySelectorAll('p')) strikeLink(wrap(p), p, true);",
        "mode": "solution",
        "html": "<p id=\"elem1\">1</p><p id=\"elem2\">2</p><p id=\"elem3\">3</p>"
      },
      {
        "n": 3,
        "code": "for (let tr of document.querySelectorAll('tr')) {\n  let a = document.createElement('a');\n  a.href = '#';\n  a.textContent = 'Цвет';\n  a.onclick = (e) => {\n    e.preventDefault();\n    tr.classList.add('active');\n  };\n  tr.insertCell().append(a);\n}",
        "mode": "solution",
        "html": "<table id=\"table\"><tr><td>1</td><td>2</td></tr><tr><td>3</td><td>4</td></tr></table>"
      },
      {
        "n": 4,
        "code": "for (let tr of document.querySelectorAll('tr')) {\n  let a = document.createElement('a');\n  a.href = '#';\n  a.textContent = 'Цвет';\n  a.onclick = (e) => {\n    e.preventDefault();\n    tr.classList.toggle('active');\n  };\n  tr.insertCell().append(a);\n}",
        "mode": "solution",
        "html": "<table id=\"table\"><tr><td>1</td><td>2</td></tr><tr><td>3</td><td>4</td></tr></table>"
      }
    ],
    "id": 481
  },
  {
    "section": "Практика",
    "title": "Кнопки для скрытия и показа элемента",
    "url": "https://code.mu/ru/javascript/book/prime/dom/practice/hide-show-button/",
    "tasks": [
      {
        "n": 1,
        "code": "document.querySelector('#btn').onclick = () => {\n  document.querySelector('#elem').hidden = !document.querySelector('#elem').hidden;\n};",
        "mode": "solution",
        "html": "<p id=\"elem\" hidden>Текст</p><button id=\"btn\">Выполнить</button>"
      }
    ],
    "id": 482
  },
  {
    "section": "Практика",
    "title": "Много элементов с кнопками показа",
    "url": "https://code.mu/ru/javascript/book/prime/dom/practice/many-elements-with-showing-buttons/",
    "tasks": [
      {
        "n": 1,
        "code": "for (let b of document.querySelectorAll('button'))\n  b.onclick = () =>\n    (document.querySelector('#' + b.dataset.elem).hidden = !document.querySelector(\n      '#' + b.dataset.elem,\n    ).hidden);",
        "mode": "solution",
        "html": "<p id=\"elem1\">Абзац 1</p><button data-elem=\"elem1\">Показать / скрыть</button><p id=\"elem2\">Абзац 2</p><button data-elem=\"elem2\">Показать / скрыть</button><p id=\"elem3\">Абзац 3</p><button data-elem=\"elem3\">Показать / скрыть</button>"
      },
      {
        "n": 2,
        "code": "let p = document.querySelectorAll('p');\ndocument\n  .querySelectorAll('button')\n  .forEach((b, i) => (b.onclick = () => (p[i].hidden = !p[i].hidden)));",
        "mode": "solution",
        "html": "<p id=\"elem1\">Абзац 1</p><button data-elem=\"elem1\">Показать / скрыть</button><p id=\"elem2\">Абзац 2</p><button data-elem=\"elem2\">Показать / скрыть</button><p id=\"elem3\">Абзац 3</p><button data-elem=\"elem3\">Показать / скрыть</button>"
      },
      {
        "n": 3,
        "code": "for (let b of document.querySelectorAll('button'))\n  b.onclick = () => {\n    let p = b.previousElementSibling;\n    p.hidden = !p.hidden;\n  };",
        "mode": "solution",
        "html": "<p id=\"elem1\">Абзац 1</p><button data-elem=\"elem1\">Показать / скрыть</button><p id=\"elem2\">Абзац 2</p><button data-elem=\"elem2\">Показать / скрыть</button><p id=\"elem3\">Абзац 3</p><button data-elem=\"elem3\">Показать / скрыть</button>"
      }
    ],
    "id": 483
  },
  {
    "section": "Практика",
    "title": "Активация элементов",
    "url": "https://code.mu/ru/javascript/book/prime/dom/practice/elements-activations/",
    "tasks": [
      {
        "n": 1,
        "code": "for (let li of document.querySelectorAll('li'))\n  li.onclick = () => (li.style.backgroundColor = 'red');",
        "mode": "solution",
        "html": "<ul id=\"list\"><li>text1</li><li>text2</li><li>text3</li><li>text4</li><li>text5</li></ul>"
      },
      {
        "n": 2,
        "code": "for (let li of document.querySelectorAll('li'))\n  li.onclick = () =>\n    (li.style.backgroundColor = li.style.backgroundColor === 'red' ? '' : 'red');",
        "mode": "solution",
        "html": "<ul id=\"list\"><li>text1</li><li>text2</li><li>text3</li><li>text4</li><li>text5</li></ul>"
      }
    ],
    "id": 484
  },
  {
    "section": "Практика",
    "title": "Чередование стилей активации",
    "url": "https://code.mu/ru/javascript/book/prime/dom/practice/activation-styles-alternation/",
    "tasks": [
      {
        "n": 1,
        "code": "let colors = ['red', 'green'],\n  i = 0;\nfor (let td of document.querySelectorAll('td'))\n  td.onclick = () => {\n    td.style.backgroundColor = colors[i];\n    i = (i + 1) % colors.length;\n  };",
        "mode": "solution",
        "html": "<table id=\"table\"><tr><td>1</td><td>2</td></tr><tr><td>3</td><td>4</td></tr></table>"
      },
      {
        "n": 2,
        "code": "let colors = ['red', 'green', 'yellow'],\n  i = 0;\nfor (let td of document.querySelectorAll('td'))\n  td.onclick = () => {\n    td.style.backgroundColor = colors[i];\n    i = (i + 1) % colors.length;\n  };\nconsole.log(\n  'После каждого клика индекс сдвигается на 1, после последнего цвета возвращается к нулю.',\n);",
        "mode": "solution",
        "html": "<table id=\"table\"><tr><td>1</td><td>2</td></tr><tr><td>3</td><td>4</td></tr></table>"
      }
    ],
    "id": 485
  },
  {
    "section": "Практика",
    "title": "Практика на изменение элементов",
    "url": "https://code.mu/ru/javascript/book/prime/dom/practice/elements-changing-training/",
    "tasks": [
      {
        "n": 1,
        "code": "function editable(el) {\n  el.onclick = () => {\n    if (el.querySelector('input')) return;\n    let input = document.createElement('input');\n    input.value = el.textContent;\n    el.replaceChildren(input);\n    input.focus();\n    function save() {\n      el.textContent = input.value;\n    }\n    input.onblur = save;\n    input.onkeydown = (e) => {\n      if (e.key === 'Enter') input.blur();\n    };\n  };\n}\nfunction removeLink(el, parent) {\n  let a = document.createElement('a');\n  a.href = '#';\n  a.textContent = ' удалить';\n  a.onclick = (e) => {\n    e.preventDefault();\n    el.remove();\n  };\n  parent.append(a);\n}\nfunction strikeLink(el, parent, once = false) {\n  let a = document.createElement('a');\n  a.href = '#';\n  a.textContent = ' перечеркнуть';\n  a.onclick = (e) => {\n    e.preventDefault();\n    el.style.textDecoration = 'line-through';\n    if (once) a.remove();\n  };\n  parent.append(a);\n}\nfunction add(text) {\n  let li = document.createElement('li'),\n    span = document.createElement('span');\n  span.textContent = text;\n  li.append(span);\n  document.querySelector('#list').append(li);\n}\nfor (let text of ['a', 'b', 'c']) add(text);",
        "mode": "solution",
        "html": "<ul id=\"list\"></ul>"
      },
      {
        "n": 2,
        "code": "function editable(el) {\n  el.onclick = () => {\n    if (el.querySelector('input')) return;\n    let input = document.createElement('input');\n    input.value = el.textContent;\n    el.replaceChildren(input);\n    input.focus();\n    function save() {\n      el.textContent = input.value;\n    }\n    input.onblur = save;\n    input.onkeydown = (e) => {\n      if (e.key === 'Enter') input.blur();\n    };\n  };\n}\nfunction removeLink(el, parent) {\n  let a = document.createElement('a');\n  a.href = '#';\n  a.textContent = ' удалить';\n  a.onclick = (e) => {\n    e.preventDefault();\n    el.remove();\n  };\n  parent.append(a);\n}\nfunction strikeLink(el, parent, once = false) {\n  let a = document.createElement('a');\n  a.href = '#';\n  a.textContent = ' перечеркнуть';\n  a.onclick = (e) => {\n    e.preventDefault();\n    el.style.textDecoration = 'line-through';\n    if (once) a.remove();\n  };\n  parent.append(a);\n}\nfunction add(text) {\n  let li = document.createElement('li'),\n    span = document.createElement('span');\n  span.textContent = text;\n  li.append(span);\n  document.querySelector('#list').append(li);\n  editable(span);\n}\nfor (let text of ['a', 'b', 'c']) add(text);",
        "mode": "solution",
        "html": "<ul id=\"list\"></ul>"
      },
      {
        "n": 3,
        "code": "function editable(el) {\n  el.onclick = () => {\n    if (el.querySelector('input')) return;\n    let input = document.createElement('input');\n    input.value = el.textContent;\n    el.replaceChildren(input);\n    input.focus();\n    function save() {\n      el.textContent = input.value;\n    }\n    input.onblur = save;\n    input.onkeydown = (e) => {\n      if (e.key === 'Enter') input.blur();\n    };\n  };\n}\nfunction removeLink(el, parent) {\n  let a = document.createElement('a');\n  a.href = '#';\n  a.textContent = ' удалить';\n  a.onclick = (e) => {\n    e.preventDefault();\n    el.remove();\n  };\n  parent.append(a);\n}\nfunction strikeLink(el, parent, once = false) {\n  let a = document.createElement('a');\n  a.href = '#';\n  a.textContent = ' перечеркнуть';\n  a.onclick = (e) => {\n    e.preventDefault();\n    el.style.textDecoration = 'line-through';\n    if (once) a.remove();\n  };\n  parent.append(a);\n}\nfunction add(text) {\n  let li = document.createElement('li'),\n    span = document.createElement('span');\n  span.textContent = text;\n  li.append(span);\n  document.querySelector('#list').append(li);\n  editable(span);\n}\nfor (let text of ['a', 'b', 'c']) add(text);\ndocument.querySelector('#btn').onclick = () => {\n  let i = document.querySelector('#new');\n  if (i.value.trim()) {\n    add(i.value);\n    i.value = '';\n  }\n};",
        "mode": "solution",
        "html": "<ul id=\"list\"></ul><input id=\"new\" type=\"text\" value=\"\" ><button id=\"btn\">Выполнить</button>"
      },
      {
        "n": 4,
        "code": "function editable(el) {\n  el.onclick = () => {\n    if (el.querySelector('input')) return;\n    let input = document.createElement('input');\n    input.value = el.textContent;\n    el.replaceChildren(input);\n    input.focus();\n    function save() {\n      el.textContent = input.value;\n    }\n    input.onblur = save;\n    input.onkeydown = (e) => {\n      if (e.key === 'Enter') input.blur();\n    };\n  };\n}\nfunction removeLink(el, parent) {\n  let a = document.createElement('a');\n  a.href = '#';\n  a.textContent = ' удалить';\n  a.onclick = (e) => {\n    e.preventDefault();\n    el.remove();\n  };\n  parent.append(a);\n}\nfunction strikeLink(el, parent, once = false) {\n  let a = document.createElement('a');\n  a.href = '#';\n  a.textContent = ' перечеркнуть';\n  a.onclick = (e) => {\n    e.preventDefault();\n    el.style.textDecoration = 'line-through';\n    if (once) a.remove();\n  };\n  parent.append(a);\n}\nfunction add(text) {\n  let li = document.createElement('li'),\n    span = document.createElement('span');\n  span.textContent = text;\n  li.append(span);\n  document.querySelector('#list').append(li);\n  editable(span);\n  removeLink(li, li);\n}\nfor (let text of ['a', 'b', 'c']) add(text);\ndocument.querySelector('#btn').onclick = () => {\n  let i = document.querySelector('#new');\n  if (i.value.trim()) {\n    add(i.value);\n    i.value = '';\n  }\n};",
        "mode": "solution",
        "html": "<ul id=\"list\"></ul><input id=\"new\" type=\"text\" value=\"\" ><button id=\"btn\">Выполнить</button>"
      },
      {
        "n": 5,
        "code": "function editable(el) {\n  el.onclick = () => {\n    if (el.querySelector('input')) return;\n    let input = document.createElement('input');\n    input.value = el.textContent;\n    el.replaceChildren(input);\n    input.focus();\n    function save() {\n      el.textContent = input.value;\n    }\n    input.onblur = save;\n    input.onkeydown = (e) => {\n      if (e.key === 'Enter') input.blur();\n    };\n  };\n}\nfunction removeLink(el, parent) {\n  let a = document.createElement('a');\n  a.href = '#';\n  a.textContent = ' удалить';\n  a.onclick = (e) => {\n    e.preventDefault();\n    el.remove();\n  };\n  parent.append(a);\n}\nfunction strikeLink(el, parent, once = false) {\n  let a = document.createElement('a');\n  a.href = '#';\n  a.textContent = ' перечеркнуть';\n  a.onclick = (e) => {\n    e.preventDefault();\n    el.style.textDecoration = 'line-through';\n    if (once) a.remove();\n  };\n  parent.append(a);\n}\nfunction add(text) {\n  let li = document.createElement('li'),\n    span = document.createElement('span');\n  span.textContent = text;\n  li.append(span);\n  document.querySelector('#list').append(li);\n  editable(span);\n  removeLink(li, li);\n  strikeLink(span, li);\n}\nfor (let text of ['a', 'b', 'c']) add(text);\ndocument.querySelector('#btn').onclick = () => {\n  let i = document.querySelector('#new');\n  if (i.value.trim()) {\n    add(i.value);\n    i.value = '';\n  }\n};",
        "mode": "solution",
        "html": "<ul id=\"list\"></ul><input id=\"new\" type=\"text\" value=\"\" ><button id=\"btn\">Выполнить</button>"
      },
      {
        "n": 6,
        "code": "let employees = [\n  { name: 'employee1', age: 30, salary: 400 },\n  { name: 'employee2', age: 31, salary: 500 },\n  { name: 'employee3', age: 32, salary: 600 },\n];\nfunction editable(el) {\n  el.onclick = () => {\n    if (el.querySelector('input')) return;\n    let input = document.createElement('input');\n    input.value = el.textContent;\n    el.replaceChildren(input);\n    input.focus();\n    function save() {\n      el.textContent = input.value;\n    }\n    input.onblur = save;\n    input.onkeydown = (e) => {\n      if (e.key === 'Enter') input.blur();\n    };\n  };\n}\nfunction removeLink(el, parent) {\n  let a = document.createElement('a');\n  a.href = '#';\n  a.textContent = ' удалить';\n  a.onclick = (e) => {\n    e.preventDefault();\n    el.remove();\n  };\n  parent.append(a);\n}\nfunction add(e) {\n  let row = document.querySelector('#table').insertRow();\n  for (let key of ['name', 'age', 'salary']) {\n    let cell = row.insertCell();\n    cell.textContent = e[key];\n  }\n}\nfor (let e of employees) add(e);",
        "mode": "solution",
        "html": "<table id=\"table\"></table>"
      },
      {
        "n": 7,
        "code": "let employees = [\n  { name: 'employee1', age: 30, salary: 400 },\n  { name: 'employee2', age: 31, salary: 500 },\n  { name: 'employee3', age: 32, salary: 600 },\n];\nfunction editable(el) {\n  el.onclick = () => {\n    if (el.querySelector('input')) return;\n    let input = document.createElement('input');\n    input.value = el.textContent;\n    el.replaceChildren(input);\n    input.focus();\n    function save() {\n      el.textContent = input.value;\n    }\n    input.onblur = save;\n    input.onkeydown = (e) => {\n      if (e.key === 'Enter') input.blur();\n    };\n  };\n}\nfunction removeLink(el, parent) {\n  let a = document.createElement('a');\n  a.href = '#';\n  a.textContent = ' удалить';\n  a.onclick = (e) => {\n    e.preventDefault();\n    el.remove();\n  };\n  parent.append(a);\n}\nfunction add(e) {\n  let row = document.querySelector('#table').insertRow();\n  for (let key of ['name', 'age', 'salary']) {\n    let cell = row.insertCell();\n    cell.textContent = e[key];\n    editable(cell);\n  }\n}\nfor (let e of employees) add(e);",
        "mode": "solution",
        "html": "<table id=\"table\"></table>"
      },
      {
        "n": 8,
        "code": "let employees = [\n  { name: 'employee1', age: 30, salary: 400 },\n  { name: 'employee2', age: 31, salary: 500 },\n  { name: 'employee3', age: 32, salary: 600 },\n];\nfunction editable(el) {\n  el.onclick = () => {\n    if (el.querySelector('input')) return;\n    let input = document.createElement('input');\n    input.value = el.textContent;\n    el.replaceChildren(input);\n    input.focus();\n    function save() {\n      el.textContent = input.value;\n    }\n    input.onblur = save;\n    input.onkeydown = (e) => {\n      if (e.key === 'Enter') input.blur();\n    };\n  };\n}\nfunction removeLink(el, parent) {\n  let a = document.createElement('a');\n  a.href = '#';\n  a.textContent = ' удалить';\n  a.onclick = (e) => {\n    e.preventDefault();\n    el.remove();\n  };\n  parent.append(a);\n}\nfunction add(e) {\n  let row = document.querySelector('#table').insertRow();\n  for (let key of ['name', 'age', 'salary']) {\n    let cell = row.insertCell();\n    cell.textContent = e[key];\n    editable(cell);\n  }\n  removeLink(row, row.insertCell());\n}\nfor (let e of employees) add(e);",
        "mode": "solution",
        "html": "<table id=\"table\"></table>"
      },
      {
        "n": 9,
        "code": "let employees = [\n  { name: 'employee1', age: 30, salary: 400 },\n  { name: 'employee2', age: 31, salary: 500 },\n  { name: 'employee3', age: 32, salary: 600 },\n];\nfunction editable(el) {\n  el.onclick = () => {\n    if (el.querySelector('input')) return;\n    let input = document.createElement('input');\n    input.value = el.textContent;\n    el.replaceChildren(input);\n    input.focus();\n    function save() {\n      el.textContent = input.value;\n    }\n    input.onblur = save;\n    input.onkeydown = (e) => {\n      if (e.key === 'Enter') input.blur();\n    };\n  };\n}\nfunction removeLink(el, parent) {\n  let a = document.createElement('a');\n  a.href = '#';\n  a.textContent = ' удалить';\n  a.onclick = (e) => {\n    e.preventDefault();\n    el.remove();\n  };\n  parent.append(a);\n}\nfunction add(e) {\n  let row = document.querySelector('#table').insertRow();\n  for (let key of ['name', 'age', 'salary']) {\n    let cell = row.insertCell();\n    cell.textContent = e[key];\n    editable(cell);\n  }\n  removeLink(row, row.insertCell());\n}\nfor (let e of employees) add(e);\ndocument.querySelector('#btn').onclick = () => {\n  let e = {\n    name: document.querySelector('#name').value.trim(),\n    age: +document.querySelector('#age').value,\n    salary: +document.querySelector('#salary').value,\n  };\n  if (e.name) {\n    add(e);\n    for (let i of document.querySelectorAll('input')) i.value = '';\n  }\n};",
        "mode": "solution",
        "html": "<table id=\"table\"></table><input id=\"name\" placeholder=\"Имя\"><input id=\"age\" type=\"number\" placeholder=\"Возраст\"><input id=\"salary\" type=\"number\" placeholder=\"Зарплата\"><button id=\"btn\">Выполнить</button>"
      },
      {
        "n": 10,
        "code": "let employees = [\n  { name: 'employee1', age: 30, salary: 400 },\n  { name: 'employee2', age: 31, salary: 500 },\n  { name: 'employee3', age: 32, salary: 600 },\n];\nfunction editable(el) {\n  el.onclick = () => {\n    if (el.querySelector('input')) return;\n    let input = document.createElement('input');\n    input.value = el.textContent;\n    el.replaceChildren(input);\n    input.focus();\n    function save() {\n      el.textContent = input.value;\n    }\n    input.onblur = save;\n    input.onkeydown = (e) => {\n      if (e.key === 'Enter') input.blur();\n    };\n  };\n}\nfunction removeLink(el, parent) {\n  let a = document.createElement('a');\n  a.href = '#';\n  a.textContent = ' удалить';\n  a.onclick = (e) => {\n    e.preventDefault();\n    el.remove();\n  };\n  parent.append(a);\n}\nfunction add(e) {\n  let row = document.createElement('li');\n  document.querySelector('#list').append(row);\n  for (let key of ['name', 'age', 'salary']) {\n    let span = document.createElement('span');\n    span.textContent = e[key];\n    row.append(span, ' ');\n  }\n}\nfor (let e of employees) add(e);",
        "mode": "solution",
        "html": "<ul id=\"list\"></ul>"
      },
      {
        "n": 11,
        "code": "let employees = [\n  { name: 'employee1', age: 30, salary: 400 },\n  { name: 'employee2', age: 31, salary: 500 },\n  { name: 'employee3', age: 32, salary: 600 },\n];\nfunction editable(el) {\n  el.onclick = () => {\n    if (el.querySelector('input')) return;\n    let input = document.createElement('input');\n    input.value = el.textContent;\n    el.replaceChildren(input);\n    input.focus();\n    function save() {\n      el.textContent = input.value;\n    }\n    input.onblur = save;\n    input.onkeydown = (e) => {\n      if (e.key === 'Enter') input.blur();\n    };\n  };\n}\nfunction removeLink(el, parent) {\n  let a = document.createElement('a');\n  a.href = '#';\n  a.textContent = ' удалить';\n  a.onclick = (e) => {\n    e.preventDefault();\n    el.remove();\n  };\n  parent.append(a);\n}\nfunction add(e) {\n  let row = document.createElement('li');\n  document.querySelector('#list').append(row);\n  for (let key of ['name', 'age', 'salary']) {\n    let span = document.createElement('span');\n    span.textContent = e[key];\n    row.append(span, ' ');\n    editable(span);\n  }\n}\nfor (let e of employees) add(e);",
        "mode": "solution",
        "html": "<ul id=\"list\"></ul>"
      },
      {
        "n": 12,
        "code": "let employees = [\n  { name: 'employee1', age: 30, salary: 400 },\n  { name: 'employee2', age: 31, salary: 500 },\n  { name: 'employee3', age: 32, salary: 600 },\n];\nfunction editable(el) {\n  el.onclick = () => {\n    if (el.querySelector('input')) return;\n    let input = document.createElement('input');\n    input.value = el.textContent;\n    el.replaceChildren(input);\n    input.focus();\n    function save() {\n      el.textContent = input.value;\n    }\n    input.onblur = save;\n    input.onkeydown = (e) => {\n      if (e.key === 'Enter') input.blur();\n    };\n  };\n}\nfunction removeLink(el, parent) {\n  let a = document.createElement('a');\n  a.href = '#';\n  a.textContent = ' удалить';\n  a.onclick = (e) => {\n    e.preventDefault();\n    el.remove();\n  };\n  parent.append(a);\n}\nfunction add(e) {\n  let row = document.createElement('li');\n  document.querySelector('#list').append(row);\n  for (let key of ['name', 'age', 'salary']) {\n    let span = document.createElement('span');\n    span.textContent = e[key];\n    row.append(span, ' ');\n    editable(span);\n  }\n  removeLink(row, row);\n}\nfor (let e of employees) add(e);",
        "mode": "solution",
        "html": "<ul id=\"list\"></ul>"
      },
      {
        "n": 13,
        "code": "let employees = [\n  { name: 'employee1', age: 30, salary: 400 },\n  { name: 'employee2', age: 31, salary: 500 },\n  { name: 'employee3', age: 32, salary: 600 },\n];\nfunction editable(el) {\n  el.onclick = () => {\n    if (el.querySelector('input')) return;\n    let input = document.createElement('input');\n    input.value = el.textContent;\n    el.replaceChildren(input);\n    input.focus();\n    function save() {\n      el.textContent = input.value;\n    }\n    input.onblur = save;\n    input.onkeydown = (e) => {\n      if (e.key === 'Enter') input.blur();\n    };\n  };\n}\nfunction removeLink(el, parent) {\n  let a = document.createElement('a');\n  a.href = '#';\n  a.textContent = ' удалить';\n  a.onclick = (e) => {\n    e.preventDefault();\n    el.remove();\n  };\n  parent.append(a);\n}\nfunction add(e) {\n  let row = document.createElement('li');\n  document.querySelector('#list').append(row);\n  for (let key of ['name', 'age', 'salary']) {\n    let span = document.createElement('span');\n    span.textContent = e[key];\n    row.append(span, ' ');\n    editable(span);\n  }\n  removeLink(row, row);\n}\nfor (let e of employees) add(e);\ndocument.querySelector('#btn').onclick = () => {\n  let e = {\n    name: document.querySelector('#name').value.trim(),\n    age: +document.querySelector('#age').value,\n    salary: +document.querySelector('#salary').value,\n  };\n  if (e.name) {\n    add(e);\n    for (let i of document.querySelectorAll('input')) i.value = '';\n  }\n};",
        "mode": "solution",
        "html": "<ul id=\"list\"></ul><input id=\"name\" placeholder=\"Имя\"><input id=\"age\" type=\"number\" placeholder=\"Возраст\"><input id=\"salary\" type=\"number\" placeholder=\"Зарплата\"><button id=\"btn\">Выполнить</button>"
      }
    ],
    "id": 486
  },
  {
    "section": "Функции и DOM",
    "title": "Функции для работы с DOM элементом",
    "url": "https://code.mu/ru/javascript/book/prime/dom/functions/dom-element-functions/",
    "tasks": [
      {
        "n": 1,
        "code": "function setText(selector, text) {\n  document.querySelector(selector).textContent = text;\n}\nsetText('#elem1', 'text1');\nsetText('#elem2', 'text2');",
        "mode": "solution",
        "html": "<p id=\"elem1\">1</p><p id=\"elem2\">2</p>"
      },
      {
        "n": 2,
        "code": "function setAttr(selector, attr, value) {\n  document.querySelector(selector).setAttribute(attr, value);\n}\nsetAttr('#elem', 'value', 'text');",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"text\" value=\"\" >"
      }
    ],
    "id": 487
  },
  {
    "section": "Функции и DOM",
    "title": "Функции для работы с группой элементов",
    "url": "https://code.mu/ru/javascript/book/prime/dom/functions/elements-group-functions/",
    "tasks": [
      {
        "n": 1,
        "code": "function appendText(selector, text) {\n  for (let el of document.querySelectorAll(selector)) el.textContent += text;\n}\nappendText('p', '!');",
        "mode": "solution",
        "html": "<p id=\"elem1\">1</p><p id=\"elem2\">2</p><p id=\"elem3\">3</p>"
      }
    ],
    "id": 488
  },
  {
    "section": "Функции и DOM",
    "title": "Передача коллбэка для работы с DOM",
    "url": "https://code.mu/ru/javascript/book/prime/dom/functions/callback-passing/",
    "tasks": [
      {
        "n": 1,
        "code": "function forEach(selector, callback) {\n  for (let el of document.querySelectorAll(selector)) callback(el);\n}\nforEach('p', (p) => (p.textContent += '!'));",
        "mode": "solution",
        "html": "<p id=\"elem1\">1</p><p id=\"elem2\">2</p><p id=\"elem3\">3</p>"
      }
    ],
    "id": 489
  },
  {
    "section": "Функции и DOM",
    "title": "Передача порядкового номера в коллбэк",
    "url": "https://code.mu/ru/javascript/book/prime/dom/functions/callback-sequence-number-passing/",
    "tasks": [
      {
        "n": 1,
        "code": "function forEach(selector, callback) {\n  document.querySelectorAll(selector).forEach((el, i) => callback(el, i));\n}\nforEach('p', (p, i) => (p.textContent = i + 1 + ' ' + p.textContent));",
        "mode": "solution",
        "html": "<p id=\"elem1\">1</p><p id=\"elem2\">2</p><p id=\"elem3\">3</p>"
      }
    ],
    "id": 490
  },
  {
    "section": "Функции и DOM",
    "title": "Передача элемента параметром функции",
    "url": "https://code.mu/ru/javascript/book/prime/dom/functions/passing-element-as-parameter/",
    "tasks": [
      {
        "n": 1,
        "code": "function appendText(el, text) {\n  el.textContent += text;\n}\nappendText(document.querySelector('#elem'), '!');",
        "mode": "solution",
        "html": "<p id=\"elem\">Текст</p>"
      },
      {
        "n": 2,
        "code": "function appendText(el, text) {\n  el.textContent += text;\n}\nfor (let p of document.querySelectorAll('p')) appendText(p, '!');",
        "mode": "solution",
        "html": "<p id=\"elem1\">1</p><p id=\"elem2\">2</p><p id=\"elem3\">3</p>"
      },
      {
        "n": 3,
        "code": "function setValue(input, text) {\n  input.value = text;\n}\nsetValue(document.querySelector('#elem'), 'Текст');",
        "mode": "solution",
        "html": "<input id=\"elem\" type=\"text\" value=\"\" >"
      }
    ],
    "id": 491
  },
  {
    "section": "Функции и DOM",
    "title": "Передача группы элементов параметрами",
    "url": "https://code.mu/ru/javascript/book/prime/dom/functions/passing-group-as-parameter/",
    "tasks": [
      {
        "n": 1,
        "code": "function appendText(elems, text) {\n  for (let e of elems) e.textContent += text;\n}\nappendText(document.querySelectorAll('p'), '!');",
        "mode": "solution",
        "html": "<p id=\"elem1\">1</p><p id=\"elem2\">2</p><p id=\"elem3\">3</p>"
      },
      {
        "n": 2,
        "code": "function appendElem(ul, text) {\n  let li = document.createElement('li');\n  li.textContent = text;\n  ul.append(li);\n}\nappendElem(document.querySelector('#list'), 'Текст');",
        "mode": "solution",
        "html": "<ul id=\"list\"></ul>"
      },
      {
        "n": 3,
        "code": "function appendElem(ul, text) {\n  let li = document.createElement('li');\n  li.textContent = text;\n  ul.append(li);\n}\nfor (let n of [1, 2, 3]) appendElem(document.querySelector('#list'), n);",
        "mode": "solution",
        "html": "<ul id=\"list\"></ul>"
      }
    ],
    "id": 492
  },
  {
    "section": "Функции и DOM",
    "title": "Функция для создания HTML таблиц",
    "url": "https://code.mu/ru/javascript/book/prime/dom/functions/tables-creating-function/",
    "tasks": [
      {
        "n": 1,
        "code": "function createTable(rows, cols, parent) {\n  let table = document.createElement('table');\n  for (let i = 0; i < rows; i++) {\n    let tr = table.insertRow();\n    for (let j = 0; j < cols; j++) tr.insertCell().textContent = 'x';\n  }\n  parent.appendChild(table);\n}\ncreateTable(3, 4, document.querySelector('#elem'));",
        "mode": "solution",
        "html": "<div id=\"elem\"></div>"
      }
    ],
    "id": 493
  },
  {
    "section": "Функции и DOM",
    "title": "Возврат таблицы из функции",
    "url": "https://code.mu/ru/javascript/book/prime/dom/functions/returning-table/",
    "tasks": [
      {
        "n": 1,
        "code": "function createTable(rows, cols) {\n  let table = document.createElement('table');\n  for (let i = 0; i < rows; i++) {\n    let tr = table.insertRow();\n    for (let j = 0; j < cols; j++) tr.insertCell().textContent = 'x';\n  }\n  return table;\n}\ndocument.querySelector('#elem').append(createTable(3, 4));",
        "mode": "solution",
        "html": "<div id=\"elem\"></div>"
      },
      {
        "n": 2,
        "code": "function createTable(rows, cols) {\n  let table = document.createElement('table');\n  for (let i = 0; i < rows; i++) {\n    let tr = table.insertRow();\n    for (let j = 0; j < cols; j++) tr.insertCell().textContent = 'x';\n  }\n  return table;\n}\ndocument.querySelector('#elem').append(createTable(3, 4));",
        "mode": "solution",
        "html": "<div id=\"elem\"><p>1</p><p>2</p><p>3</p></div>"
      }
    ],
    "id": 494
  },
  {
    "section": "Функции и DOM",
    "title": "Функция для создания таблицы из массива",
    "url": "https://code.mu/ru/javascript/book/prime/dom/functions/tables-creating-function-array/",
    "tasks": [
      {
        "n": 1,
        "code": "function createTableByArr(arr) {\n  let table = document.createElement('table');\n  for (let row of arr) {\n    let tr = table.insertRow();\n    for (let n of row) tr.insertCell().textContent = n;\n  }\n  return table;\n}\ndocument.querySelector('#elem').append(\n  createTableByArr([\n    [1, 2, 3],\n    [4, 5, 6],\n    [7, 8, 9],\n  ]),\n);",
        "mode": "solution",
        "html": "<div id=\"elem\"></div>"
      }
    ],
    "id": 495
  },
  {
    "section": "Модули через замыкания",
    "title": "Передача параметров",
    "url": "https://code.mu/ru/javascript/book/prime/modules/passing-parameters/",
    "tasks": [
      {
        "n": 1,
        "code": "(function (button, inputs) {\n  button.addEventListener('click', () => {\n    let sum = 0;\n    for (let i of inputs) sum += +i.value;\n    console.log(sum);\n  });\n})(document.querySelector('#btn'), document.querySelectorAll('input'));",
        "mode": "solution",
        "html": "<input id=\"in1\" type=\"text\" value=\"1\" ><input id=\"in2\" type=\"text\" value=\"2\" ><input id=\"in3\" type=\"text\" value=\"3\" ><button id=\"btn\">Выполнить</button>"
      }
    ],
    "id": 499
  },
  {
    "section": "Модули через замыкания",
    "title": "Экспорт переменных и функций",
    "url": "https://code.mu/ru/javascript/book/prime/modules/variables-functions-export/",
    "tasks": [
      {
        "n": 1,
        "code": "(function () {\n  let str1 = 'переменная модуля',\n    str2 = 'скрыто',\n    str3 = 'скрыто';\n  function func1() {\n    alert('функция 1');\n  }\n  function func2() {\n    alert('функция 2');\n  }\n  function func3() {\n    alert('скрытая функция');\n  }\n  window.str1 = str1;\n  window.func1 = func1;\n  window.func2 = func2;\n})();\nconsole.log(window.str1);\nwindow.func1();\nwindow.func2();",
        "mode": "solution"
      }
    ],
    "id": 503
  },
  {
    "section": "Модули через замыкания",
    "title": "Экспорт объекта в модулях через замыкания",
    "url": "https://code.mu/ru/javascript/book/prime/modules/variables-functions-export-object/",
    "tasks": [
      {
        "n": 1,
        "code": "(function () {\n  let str1 = 'module variable 1',\n    str2 = 'module variable 2',\n    str3 = 'private';\n  function func1() {\n    alert('module function 1');\n  }\n  function func2() {\n    alert('module function 2');\n  }\n  function func3() {\n    alert('module function 3');\n  }\n  function func4() {\n    alert('module function 4');\n  }\n  function func5() {\n    alert('module function 5');\n  }\n  window.module = { str1, str2, func1, func2, func3, func4, func5 };\n})();\nconsole.log(window.module.str1, window.module.str2);\nwindow.module.func1();",
        "mode": "solution"
      }
    ],
    "id": 504
  },
  {
    "section": "Модули через замыкания",
    "title": "Библиотеки через замыкания",
    "url": "https://code.mu/ru/javascript/book/prime/modules/libraries/",
    "tasks": [
      {
        "n": 1,
        "code": "const avg = (function () {\n  function sum(arr, pow) {\n    let res = 0;\n    for (let n of arr) res += n ** pow;\n    return res;\n  }\n  return {\n    avg1: (arr) => sum(arr, 1) / arr.length,\n    avg2: (arr) => sum(arr, 2) / arr.length,\n    avg3: (arr) => sum(arr, 3) / arr.length,\n  };\n})();\nconsole.log(avg.avg1([1, 2, 3]), avg.avg2([1, 2, 3]), avg.avg3([1, 2, 3]));",
        "mode": "solution"
      },
      {
        "n": 2,
        "code": "const mini = (function () {\n  return {\n    map: (a, f) => a.map(f),\n    filter: (a, f) => a.filter(f),\n    reduce: (a, f, v) => a.reduce(f, v),\n    uniq: (a) => [...new Set(a)],\n    first: (a) => a[0],\n    last: (a) => a[a.length - 1],\n    compact: (a) => a.filter(Boolean),\n    intersection: (a, b) => a.filter((x) => b.includes(x)),\n  };\n})();\nconsole.log(\n  mini.uniq([1, 1, 2, 3]),\n  mini.map([1, 2], (n) => n * 2),\n  mini.intersection([1, 2], [2, 3]),\n);",
        "mode": "solution"
      }
    ],
    "id": 505
  }
];

