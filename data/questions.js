window.QUIZ_DATA = {
  "schemaVersion": 1,
  "buildId": "2026.08.29.2",
  "buildVersion": "2026.08.29.2",
  "meta": {
    "title": "嵌入式笔试知识点自测",
    "sourceCount": 11,
    "questionCount": 431
  },
  "documents": [
    {
      "id": "doc-f2a6599462",
      "source": "1.凌云笔试自查--C语言.pdf",
      "title": "凌云笔试自查--C语言",
      "topic": "C语言",
      "questionCount": 48
    },
    {
      "id": "doc-cbd1c7c349",
      "source": "1.凌云面试自查--C语言.pdf",
      "title": "凌云面试自查--C语言",
      "topic": "C语言",
      "questionCount": 47
    },
    {
      "id": "doc-01bca9e5db",
      "source": "2.凌云笔试自查--C++.pdf",
      "title": "凌云笔试自查--C++",
      "topic": "C++",
      "questionCount": 30
    },
    {
      "id": "doc-9ea467adf5",
      "source": "2.凌云面试自查--C++.pdf",
      "title": "凌云面试自查--C++",
      "topic": "C++",
      "questionCount": 66
    },
    {
      "id": "doc-2556563dae",
      "source": "3.凌云面试自查--操作系统.pdf",
      "title": "凌云面试自查--操作系统",
      "topic": "操作系统",
      "questionCount": 54
    },
    {
      "id": "doc-f763415fdc",
      "source": "3.凌云面试自查--算法.pdf",
      "title": "凌云面试自查--算法",
      "topic": "算法",
      "questionCount": 38
    },
    {
      "id": "doc-e08505ae48",
      "source": "4.凌云笔试自查--计算机网络.pdf",
      "title": "凌云笔试自查--计算机网络",
      "topic": "计算机网络",
      "questionCount": 30
    },
    {
      "id": "doc-3b77458a8d",
      "source": "4.凌云面试自查--计算机网络.pdf",
      "title": "凌云面试自查--计算机网络",
      "topic": "计算机网络",
      "questionCount": 25
    },
    {
      "id": "doc-b9ce6863c9",
      "source": "5.凌云笔试自查--操作系统.pdf",
      "title": "凌云笔试自查--操作系统",
      "topic": "操作系统",
      "questionCount": 43
    },
    {
      "id": "doc-fdb0b1a243",
      "source": "5.凌云面试自查--硬件接口.pdf",
      "title": "凌云面试自查--硬件接口",
      "topic": "硬件接口",
      "questionCount": 18
    },
    {
      "id": "doc-5d1de0886a",
      "source": "6.凌云面试自查--项目问题.pdf",
      "title": "凌云面试自查--项目问题",
      "topic": "项目问题",
      "questionCount": 32
    }
  ],
  "questions": [
    {
      "id": "q-448a6cf01052",
      "source": {
        "file": "1.凌云笔试自查--C语言.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "C语言",
      "section": "笔试选择与填空",
      "number": null,
      "title": "关于 sizeof(float), 下列说法不正确的是 ((3 分 )",
      "stem": "【不定项选择题】\n关于 sizeof(float), 下列说法不正确的是 ((3 分 )",
      "prompt": "【不定项选择题】\n关于 sizeof(float), 下列说法不正确的是 ((3 分 )\nA 运行阶段获得结果\nB. 是一种函数调用\nC. 是一个浮点数\nD. 是一个整型表达式",
      "choices": [
        {
          "key": "A",
          "text": "运行阶段获得结果"
        },
        {
          "key": "B",
          "text": "是一种函数调用"
        },
        {
          "key": "C",
          "text": "是一个浮点数"
        },
        {
          "key": "D",
          "text": "是一个整型表达式"
        }
      ],
      "answer": {
        "display": "A、B、C",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "sizeof 是编译期/运行期语义上的运算符，不是函数；sizeof(float) 的结果是 size_t 整数值，不是 float。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "A",
          "B",
          "C"
        ]
      },
      "route": "#/doc/doc-f2a6599462/section/b837f5a610/q/q-448a6cf01052",
      "parseWarnings": [],
      "searchText": "c语言 笔试选择与填空 关于 sizeof(float), 下列说法不正确的是 ((3 分 ) 【不定项选择题】 关于 sizeof(float), 下列说法不正确的是 ((3 分 ) a 运行阶段获得结果 b. 是一种函数调用 c. 是一个浮点数 d. 是一个整型表达式 a、b、c sizeof 是编译期/运行期语义上的运算符,不是函数;sizeof(float) 的结果是 size_t 整数值,不是 float。"
    },
    {
      "id": "q-fb538d0fa115",
      "source": {
        "file": "1.凌云笔试自查--C语言.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "C语言",
      "section": "笔试选择与填空",
      "number": null,
      "title": "应 C 语言表达式为 ()",
      "stem": "【不定项选择题】\n若 int 型变量 x 的最高有效字节全变 0 ,其余各位不变,则对\n应 C 语言表达式为 ()",
      "prompt": "【不定项选择题】\n若 int 型变量 x 的最高有效字节全变 0 ,其余各位不变,则对\n应 C 语言表达式为 ()\nA.X<<8) >>8\nB.(X>>8)<<8\nC.(unsigned)x <<8)>>8\nD. ((unsigned) x>>8) <<8",
      "choices": [
        {
          "key": "A",
          "text": "X<<8) >>8"
        },
        {
          "key": "B",
          "text": "(X>>8)<<8"
        },
        {
          "key": "C",
          "text": "(unsigned)x <<8)>>8"
        },
        {
          "key": "D",
          "text": "((unsigned) x>>8) <<8"
        }
      ],
      "answer": {
        "display": "C",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "先转 unsigned，左移 8 位丢掉最高字节，再逻辑右移 8 位补 0；假定 int 为 32 位。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "C"
        ]
      },
      "route": "#/doc/doc-f2a6599462/section/b837f5a610/q/q-fb538d0fa115",
      "parseWarnings": [],
      "searchText": "c语言 笔试选择与填空 应 c 语言表达式为 () 【不定项选择题】 若 int 型变量 x 的最高有效字节全变 0 ,其余各位不变,则对 应 c 语言表达式为 () a.x<<8) >>8 b.(x>>8)<<8 c.(unsigned)x <<8)>>8 d. ((unsigned) x>>8) <<8 c 先转 unsigned,左移 8 位丢掉最高字节,再逻辑右移 8 位补 0;假定 int 为 32 位。"
    },
    {
      "id": "q-042f139e0ff4",
      "source": {
        "file": "1.凌云笔试自查--C语言.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "C语言",
      "section": "笔试选择与填空",
      "number": null,
      "title": "【填空题】 某计算机的字长为 16bit, 它的存储容量为 128KByte, 若按双 字寻址 , 寻址范围是 请填写答案",
      "stem": "【填空题】\n某计算机的字长为 16bit, 它的存储容量为 128KByte, 若按双\n字寻址 , 寻址范围是\n请填写答案",
      "prompt": "【填空题】\n某计算机的字长为 16bit, 它的存储容量为 128KByte, 若按双\n字寻址 , 寻址范围是\n请填写答案",
      "choices": [],
      "answer": {
        "display": "32K 个双字地址，即 0x0000-0x7FFF",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "128KiB÷4B=32Ki 个可寻址双字。",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-f2a6599462/section/b837f5a610/q/q-042f139e0ff4",
      "parseWarnings": [],
      "searchText": "c语言 笔试选择与填空 【填空题】 某计算机的字长为 16bit, 它的存储容量为 128kbyte, 若按双 字寻址 , 寻址范围是 请填写答案 【填空题】 某计算机的字长为 16bit, 它的存储容量为 128kbyte, 若按双 字寻址 , 寻址范围是 请填写答案 32k 个双字地址,即 0x0000-0x7fff 128kib÷4b=32ki 个可寻址双字。"
    },
    {
      "id": "q-1242ba4429de",
      "source": {
        "file": "1.凌云笔试自查--C语言.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "C语言",
      "section": "笔试选择与填空",
      "number": null,
      "title": "的值是多少 0",
      "stem": "单选题\n在 C 语言稻中 , \"int n=3, int f=17, 则执行 n+=2*f%6+3 后 ,n\n的值是多少 0",
      "prompt": "单选题\n在 C 语言稻中 , \"int n=3, int f=17, 则执行 n+=2*f%6+3 后 ,n\n的值是多少 0\nA.10\nB.16\nC.13\nD.7",
      "choices": [
        {
          "key": "A",
          "text": "10"
        },
        {
          "key": "B",
          "text": "16"
        },
        {
          "key": "C",
          "text": "13"
        },
        {
          "key": "D",
          "text": "7"
        }
      ],
      "answer": {
        "display": "A（10）",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "2*17%6+3=4+3=7，n 从 3 增加到 10。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "A"
        ]
      },
      "route": "#/doc/doc-f2a6599462/section/b837f5a610/q/q-1242ba4429de",
      "parseWarnings": [],
      "searchText": "c语言 笔试选择与填空 的值是多少 0 单选题 在 c 语言稻中 , \"int n=3, int f=17, 则执行 n+=2*f%6+3 后 ,n 的值是多少 0 a.10 b.16 c.13 d.7 a(10) 2*17%6+3=4+3=7,n 从 3 增加到 10。"
    },
    {
      "id": "q-9c36247ada47",
      "source": {
        "file": "1.凌云笔试自查--C语言.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "C语言",
      "section": "笔试选择与填空",
      "number": null,
      "title": "调用 fopen 函数发生错误时 , 其返回值是 (",
      "stem": "单选题\n调用 fopen 函数发生错误时 , 其返回值是 (",
      "prompt": "单选题\n调用 fopen 函数发生错误时 , 其返回值是 (\nA.NULL\nB.-1\nC.EOF\nD.1",
      "choices": [
        {
          "key": "A",
          "text": "NULL"
        },
        {
          "key": "B",
          "text": "-1"
        },
        {
          "key": "C",
          "text": "EOF"
        },
        {
          "key": "D",
          "text": "1"
        }
      ],
      "answer": {
        "display": "A（NULL）",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "fopen 失败返回空指针，并设置 errno；EOF 是部分字符 I/O 函数的返回语义。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "A"
        ]
      },
      "route": "#/doc/doc-f2a6599462/section/b837f5a610/q/q-9c36247ada47",
      "parseWarnings": [],
      "searchText": "c语言 笔试选择与填空 调用 fopen 函数发生错误时 , 其返回值是 ( 单选题 调用 fopen 函数发生错误时 , 其返回值是 ( a.null b.-1 c.eof d.1 a(null) fopen 失败返回空指针,并设置 errno;eof 是部分字符 i/o 函数的返回语义。"
    },
    {
      "id": "q-c61409b24d9a",
      "source": {
        "file": "1.凌云笔试自查--C语言.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "C语言",
      "section": "笔试选择与填空",
      "number": null,
      "title": "以下关于汇编语言的描述 , 正确的是 ?",
      "stem": "多选题\n以下关于汇编语言的描述 , 正确的是 ?",
      "prompt": "多选题\n以下关于汇编语言的描述 , 正确的是 ?\nA 不需要编译\nB 和高级语言相比 , 平台可移楂性较差\nC 比高级语言更接近于机器语言,效率高\nDJAVA 属于汇编语言",
      "choices": [
        {
          "key": "A",
          "text": "不需要编译"
        },
        {
          "key": "B",
          "text": "和高级语言相比 , 平台可移楂性较差"
        },
        {
          "key": "C",
          "text": "比高级语言更接近于机器语言,效率高"
        },
        {
          "key": "D",
          "text": "JAVA 属于汇编语言"
        }
      ],
      "answer": {
        "display": "B、C",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "汇编源仍需汇编器转换成机器码；它平台相关且更接近机器指令，Java 不是汇编语言。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "B",
          "C"
        ]
      },
      "route": "#/doc/doc-f2a6599462/section/b837f5a610/q/q-c61409b24d9a",
      "parseWarnings": [],
      "searchText": "c语言 笔试选择与填空 以下关于汇编语言的描述 , 正确的是 ? 多选题 以下关于汇编语言的描述 , 正确的是 ? a 不需要编译 b 和高级语言相比 , 平台可移楂性较差 c 比高级语言更接近于机器语言,效率高 djava 属于汇编语言 b、c 汇编源仍需汇编器转换成机器码;它平台相关且更接近机器指令,java 不是汇编语言。"
    },
    {
      "id": "q-4ce4f269a371",
      "source": {
        "file": "1.凌云笔试自查--C语言.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "C语言",
      "section": "笔试选择与填空",
      "number": null,
      "title": "以下属于 C 语言基本数据类型的是",
      "stem": "多选题\n以下属于 C 语言基本数据类型的是",
      "prompt": "多选题\n以下属于 C 语言基本数据类型的是\nA. 共用体\nB. 空类型\nC. 短整型\nD. 浮点型",
      "choices": [
        {
          "key": "A",
          "text": "共用体"
        },
        {
          "key": "B",
          "text": "空类型"
        },
        {
          "key": "C",
          "text": "短整型"
        },
        {
          "key": "D",
          "text": "浮点型"
        }
      ],
      "answer": {
        "display": "B、C、D（按常见教材分类）",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "short int 和浮点类型属于基本类型；void 常被列入基本类型，union 属于构造类型。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "B",
          "C",
          "D"
        ]
      },
      "route": "#/doc/doc-f2a6599462/section/b837f5a610/q/q-4ce4f269a371",
      "parseWarnings": [],
      "searchText": "c语言 笔试选择与填空 以下属于 c 语言基本数据类型的是 多选题 以下属于 c 语言基本数据类型的是 a. 共用体 b. 空类型 c. 短整型 d. 浮点型 b、c、d(按常见教材分类) short int 和浮点类型属于基本类型;void 常被列入基本类型,union 属于构造类型。"
    },
    {
      "id": "q-539f5b23beb9",
      "source": {
        "file": "1.凌云笔试自查--C语言.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "C语言",
      "section": "笔试选择与填空",
      "number": null,
      "title": "如下语句定义正确的是 ( 〉",
      "stem": "多选题\n如下语句定义正确的是 ( 〉",
      "prompt": "多选题\n如下语句定义正确的是 ( 〉\nA.int a[2][3]={(3,4),{5,6};\nB.int *p= 0;\nC.char b[10] ={1,2,3};\nD.fioat c=2;",
      "choices": [
        {
          "key": "A",
          "text": "int a[2][3]={(3,4),{5,6};"
        },
        {
          "key": "B",
          "text": "int *p= 0;"
        },
        {
          "key": "C",
          "text": "char b[10] ={1,2,3};"
        },
        {
          "key": "D",
          "text": "fioat c=2;"
        }
      ],
      "answer": {
        "display": "B、C",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "空指针常量 0 可初始化 int*；字符数组其余元素会补 0。A 的初始化括号/花括号错误，D 把 float 拼错。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "B",
          "C"
        ]
      },
      "route": "#/doc/doc-f2a6599462/section/b837f5a610/q/q-539f5b23beb9",
      "parseWarnings": [],
      "searchText": "c语言 笔试选择与填空 如下语句定义正确的是 ( 〉 多选题 如下语句定义正确的是 ( 〉 a.int a[2][3]={(3,4),{5,6}; b.int *p= 0; c.char b[10] ={1,2,3}; d.fioat c=2; b、c 空指针常量 0 可初始化 int*;字符数组其余元素会补 0。a 的初始化括号/花括号错误,d 把 float 拼错。"
    },
    {
      "id": "q-97af17d70737",
      "source": {
        "file": "1.凌云笔试自查--C语言.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "C语言",
      "section": "笔试选择与填空",
      "number": null,
      "title": "关于 C 语言 , 以下叙述正确的有 ()",
      "stem": "多选题\n关于 C 语言 , 以下叙述正确的有 ()",
      "prompt": "多选题\n关于 C 语言 , 以下叙述正确的有 ()\nA. 只能在循环体内和 switch 语句内使用 break 语句\nB. 只能使用 goto 语句 , 才能从多层循环嵌套中推出\nC.continue 语句的作用是重新开始一次循环体的执行\nD. 在循环体内使用 break 语句和 continue 语句,作用不同",
      "choices": [
        {
          "key": "A",
          "text": "只能在循环体内和 switch 语句内使用 break 语句"
        },
        {
          "key": "B",
          "text": "只能使用 goto 语句 , 才能从多层循环嵌套中推出"
        },
        {
          "key": "C",
          "text": "continue 语句的作用是重新开始一次循环体的执行"
        },
        {
          "key": "D",
          "text": "在循环体内使用 break 语句和 continue 语句,作用不同"
        }
      ],
      "answer": {
        "display": "A、C、D",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "break 只用于循环或 switch；continue 跳到本轮迭代的继续点；跳出多层循环不只有 goto 一种设计。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "A",
          "C",
          "D"
        ]
      },
      "route": "#/doc/doc-f2a6599462/section/b837f5a610/q/q-97af17d70737",
      "parseWarnings": [],
      "searchText": "c语言 笔试选择与填空 关于 c 语言 , 以下叙述正确的有 () 多选题 关于 c 语言 , 以下叙述正确的有 () a. 只能在循环体内和 switch 语句内使用 break 语句 b. 只能使用 goto 语句 , 才能从多层循环嵌套中推出 c.continue 语句的作用是重新开始一次循环体的执行 d. 在循环体内使用 break 语句和 continue 语句,作用不同 a、c、d break 只用于循环或 switch;continue 跳到本轮迭代的继续点;跳出多层循环不只有 goto 一种设计。"
    },
    {
      "id": "q-880a74814de6",
      "source": {
        "file": "1.凌云笔试自查--C语言.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "C语言",
      "section": "笔试选择与填空",
      "number": null,
      "title": "的是 ()",
      "stem": "单选题\n关于 volatile 、 memory baier 、原子操作、锁 , 说法错误\n的是 ()",
      "prompt": "单选题\n关于 volatile 、 memory baier 、原子操作、锁 , 说法错误\n的是 ()\nA.volatile 只能保证变量是从内存中读取,不会被编译器优化成寄存器中读取\nB., 多线程共享变量必须加 volatile\nC. 解决多线程的数据竞争问题可以使用原子操作或者互斥锁。\nD. 多线程共享变量必须加锁,加锁操作不仅会保证这是一个原子操作,也会保证变量从内存中读取 !\nE.memory barrier( 内存屏障 ), 包括两类 : 编译器 barrier 、 CPU Memory barrier",
      "choices": [
        {
          "key": "A",
          "text": "volatile 只能保证变量是从内存中读取,不会被编译器优化成寄存器中读取"
        },
        {
          "key": "B",
          "text": ", 多线程共享变量必须加 volatile"
        },
        {
          "key": "C",
          "text": "解决多线程的数据竞争问题可以使用原子操作或者互斥锁。"
        },
        {
          "key": "D",
          "text": "多线程共享变量必须加锁,加锁操作不仅会保证这是一个原子操作,也会保证变量从内存中读取 !"
        },
        {
          "key": "E",
          "text": "memory barrier( 内存屏障 ), 包括两类 : 编译器 barrier 、 CPU Memory barrier"
        }
      ],
      "answer": {
        "display": "B；D 的“必须”也过度绝对",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "volatile 不是多线程同步工具。共享可变数据要用原子或锁；只读数据不需要加锁。题目按单选常取 B，但 D 的表述也不严谨。",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-f2a6599462/section/b837f5a610/q/q-880a74814de6",
      "parseWarnings": [],
      "searchText": "c语言 笔试选择与填空 的是 () 单选题 关于 volatile 、 memory baier 、原子操作、锁 , 说法错误 的是 () a.volatile 只能保证变量是从内存中读取,不会被编译器优化成寄存器中读取 b., 多线程共享变量必须加 volatile c. 解决多线程的数据竞争问题可以使用原子操作或者互斥锁。 d. 多线程共享变量必须加锁,加锁操作不仅会保证这是一个原子操作,也会保证变量从内存中读取 ! e.memory barrier( 内存屏障 ), 包括两类 : 编译器 barrier 、 cpu memory barrier b;d 的“必须”也过度绝对 volatile 不是多线程同步工具。共享可变数据要用原子或锁;只读数据不需要加锁。题目按单选常取 b,但 d 的表述也不严谨。"
    },
    {
      "id": "q-014dffb644fa",
      "source": {
        "file": "1.凌云笔试自查--C语言.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "C语言",
      "section": "笔试选择与填空",
      "number": null,
      "title": "在 32 位机器上 ,int 类型变量的最小值为()",
      "stem": "在 32 位机器上 ,int 类型变量的最小值为()",
      "prompt": "在 32 位机器上 ,int 类型变量的最小值为()\nA.0x7FFFFFFF\nB.0xFFFFFFFF\nC.0x80000000\nD.0x80000001",
      "choices": [
        {
          "key": "A",
          "text": "0x7FFFFFFF"
        },
        {
          "key": "B",
          "text": "0xFFFFFFFF"
        },
        {
          "key": "C",
          "text": "0x80000000"
        },
        {
          "key": "D",
          "text": "0x80000001"
        }
      ],
      "answer": {
        "display": "C（0x80000000）",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "假定 32 位二进制补码 int，最小值为 -2^31，其位模式是 0x80000000。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "C"
        ]
      },
      "route": "#/doc/doc-f2a6599462/section/b837f5a610/q/q-014dffb644fa",
      "parseWarnings": [],
      "searchText": "c语言 笔试选择与填空 在 32 位机器上 ,int 类型变量的最小值为() 在 32 位机器上 ,int 类型变量的最小值为() a.0x7fffffff b.0xffffffff c.0x80000000 d.0x80000001 c(0x80000000) 假定 32 位二进制补码 int,最小值为 -2^31,其位模式是 0x80000000。"
    },
    {
      "id": "q-62d88b2d26dc",
      "source": {
        "file": "1.凌云笔试自查--C语言.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "C语言",
      "section": "笔试选择与填空",
      "number": null,
      "title": "下面有关 volatile 说法错误的是",
      "stem": "多选题 4.0 分\n单选题\n下面有关 volatile 说法错误的是",
      "prompt": "多选题 4.0 分\n单选题\n下面有关 volatile 说法错误的是\nA. 优化器在用到 volatile 变量时必须每次都小心地重新读取这个变量的值,而不是使用保存在寄存器里的\n备份\nB. 一个参数不可以既是 const 又是 volatile\nC.volatile 适用于多线程应用中被几个任务共享的变量\nD. 当读取一个变量时 , 为提高存取速度,编译器优化时有时会先把变量读取到一个寄存器中 ; 以后再取变\n量值时 , 就直接从寄存器中取值",
      "choices": [
        {
          "key": "A",
          "text": "优化器在用到 volatile 变量时必须每次都小心地重新读取这个变量的值,而不是使用保存在寄存器里的\n备份"
        },
        {
          "key": "B",
          "text": "一个参数不可以既是 const 又是 volatile"
        },
        {
          "key": "C",
          "text": "volatile 适用于多线程应用中被几个任务共享的变量"
        },
        {
          "key": "D",
          "text": "当读取一个变量时 , 为提高存取速度,编译器优化时有时会先把变量读取到一个寄存器中 ; 以后再取变\n量值时 , 就直接从寄存器中取值"
        }
      ],
      "answer": {
        "display": "B",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "对象可以同时是 const volatile，例如只读语义的硬件状态寄存器。volatile 本身也不能保证线程安全。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "B"
        ]
      },
      "route": "#/doc/doc-f2a6599462/section/b837f5a610/q/q-62d88b2d26dc",
      "parseWarnings": [],
      "searchText": "c语言 笔试选择与填空 下面有关 volatile 说法错误的是 多选题 4.0 分 单选题 下面有关 volatile 说法错误的是 a. 优化器在用到 volatile 变量时必须每次都小心地重新读取这个变量的值,而不是使用保存在寄存器里的 备份 b. 一个参数不可以既是 const 又是 volatile c.volatile 适用于多线程应用中被几个任务共享的变量 d. 当读取一个变量时 , 为提高存取速度,编译器优化时有时会先把变量读取到一个寄存器中 ; 以后再取变 量值时 , 就直接从寄存器中取值 b 对象可以同时是 const volatile,例如只读语义的硬件状态寄存器。volatile 本身也不能保证线程安全。"
    },
    {
      "id": "q-6ebfde4f8234",
      "source": {
        "file": "1.凌云笔试自查--C语言.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "C语言",
      "section": "笔试选择与填空",
      "number": null,
      "title": "int a[3][4] 这个数组可能会占据多大空问 ?",
      "stem": "int a[3][4] 这个数组可能会占据多大空问 ?",
      "prompt": "int a[3][4] 这个数组可能会占据多大空问 ?\nA.64\nB.12\nC.48\nD.128",
      "choices": [
        {
          "key": "A",
          "text": "64"
        },
        {
          "key": "B",
          "text": "12"
        },
        {
          "key": "C",
          "text": "48"
        },
        {
          "key": "D",
          "text": "128"
        }
      ],
      "answer": {
        "display": "C（48 字节）",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "3×4 个 int，假定 sizeof(int)=4。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "C"
        ]
      },
      "route": "#/doc/doc-f2a6599462/section/b837f5a610/q/q-6ebfde4f8234",
      "parseWarnings": [],
      "searchText": "c语言 笔试选择与填空 int a[3][4] 这个数组可能会占据多大空问 ? int a[3][4] 这个数组可能会占据多大空问 ? a.64 b.12 c.48 d.128 c(48 字节) 3×4 个 int,假定 sizeof(int)=4。"
    },
    {
      "id": "q-61a778a65086",
      "source": {
        "file": "1.凌云笔试自查--C语言.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "C语言",
      "section": "笔试选择与填空",
      "number": null,
      "title": "个",
      "stem": "两个等价线程并发的执行下列程序 , a 为全局变量 , 初始化为\n0, 假设 printf, ++, -- 操作都是原子性的 , 则输出肯定不是哪\n个",
      "prompt": "两个等价线程并发的执行下列程序 , a 为全局变量 , 初始化为\n0, 假设 printf, ++, -- 操作都是原子性的 , 则输出肯定不是哪\n个\nA.12\nB.01\nC.10\nD.22",
      "choices": [
        {
          "key": "A",
          "text": "12"
        },
        {
          "key": "B",
          "text": "01"
        },
        {
          "key": "C",
          "text": "10"
        },
        {
          "key": "D",
          "text": "22"
        }
      ],
      "answer": {
        "display": "题面存在歧义：按提取到的代码，01 和 10 都不可能",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "两个线程都只把 a 加 1 再打印，可能出现 12 或 22；题目却要求单个“肯定不是”，不适合自动判题。",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-f2a6599462/section/b837f5a610/q/q-61a778a65086",
      "parseWarnings": [],
      "searchText": "c语言 笔试选择与填空 个 两个等价线程并发的执行下列程序 , a 为全局变量 , 初始化为 0, 假设 printf, ++, -- 操作都是原子性的 , 则输出肯定不是哪 个 a.12 b.01 c.10 d.22 题面存在歧义:按提取到的代码,01 和 10 都不可能 两个线程都只把 a 加 1 再打印,可能出现 12 或 22;题目却要求单个“肯定不是”,不适合自动判题。"
    },
    {
      "id": "q-047228489593",
      "source": {
        "file": "1.凌云笔试自查--C语言.pdf",
        "page": 4,
        "anchor": null
      },
      "topic": "C语言",
      "section": "笔试选择与填空",
      "number": null,
      "title": "int main(void) { int x[8]={8,7,6,5,0,0}; int *s=x+3; printf(\"%d\\n\", s[2]); }",
      "stem": "以下程序执行后的输出结果是：\nint main(void) { int x[8]={8,7,6,5,0,0}; int *s=x+3; printf(\"%d\\n\", s[2]); }",
      "prompt": "以下程序执行后的输出结果是：\nint main(void) { int x[8]={8,7,6,5,0,0}; int *s=x+3; printf(\"%d\\n\", s[2]); }",
      "choices": [
        {
          "key": "A",
          "text": "随机值"
        },
        {
          "key": "B",
          "text": "0"
        },
        {
          "key": "C",
          "text": "5"
        },
        {
          "key": "D",
          "text": "6"
        }
      ],
      "answer": {
        "display": "B（0）",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "s[2] 等于 x[5]，未显式初始化的数组元素为 0。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "B"
        ]
      },
      "route": "#/doc/doc-f2a6599462/section/b837f5a610/q/q-047228489593",
      "parseWarnings": [
        "题面按 PDF 版面目视核对后校正"
      ],
      "searchText": "c语言 笔试选择与填空 int main(void) { int x[8]={8,7,6,5,0,0}; int *s=x+3; printf(\"%d\\n\", s[2]); } 以下程序执行后的输出结果是: int main(void) { int x[8]={8,7,6,5,0,0}; int *s=x+3; printf(\"%d\\n\", s[2]); } b(0) s[2] 等于 x[5],未显式初始化的数组元素为 0。"
    },
    {
      "id": "q-8fc8fad23cc2",
      "source": {
        "file": "1.凌云笔试自查--C语言.pdf",
        "page": 4,
        "anchor": null
      },
      "topic": "C语言",
      "section": "笔试选择与填空",
      "number": null,
      "title": "下面关于 C++ 引用和指针说法正确的是：",
      "stem": "下面关于 C++ 引用和指针说法正确的是：",
      "prompt": "下面关于 C++ 引用和指针说法正确的是：\nA. 对引用取地址得到被引用对象地址\nB. 非 const 引用初始化后不能改绑，非 const 指针可以改指向\nC. 指针和引用的自增意义一样\nD. 引用不能为空，指针可以为空",
      "choices": [
        {
          "key": "A",
          "text": "引用可以取地址操作 , 返回的是被引用变量的地址 ."
        },
        {
          "key": "B",
          "text": "非 const 引用初始化之后不可变 , 非 const 指针初始化之后可变"
        },
        {
          "key": "C",
          "text": "指针和引用的自增 (++) 运算意义一样"
        },
        {
          "key": "D",
          "text": "引用不能为 NULL, 指针可以为 NULL.\nvoid foo()\n{\nif(a <= 0)\na++;\nelse\na++;\nprintf(“%d”, a);\n}\nmain()\n{\nint x[8] = {8, 7, 6, 5, 0, 0}, *s;\ns = x+3;\nprintf(“%d\\n”, s[2]);\n}"
        }
      ],
      "answer": {
        "display": "A、B、D",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "引用自增作用于被引用对象；指针自增改变地址。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "A",
          "B",
          "D"
        ]
      },
      "route": "#/doc/doc-f2a6599462/section/b837f5a610/q/q-8fc8fad23cc2",
      "parseWarnings": [
        "题面按 PDF 版面目视核对后校正"
      ],
      "searchText": "c语言 笔试选择与填空 下面关于 c++ 引用和指针说法正确的是: 下面关于 c++ 引用和指针说法正确的是: a. 对引用取地址得到被引用对象地址 b. 非 const 引用初始化后不能改绑,非 const 指针可以改指向 c. 指针和引用的自增意义一样 d. 引用不能为空,指针可以为空 a、b、d 引用自增作用于被引用对象;指针自增改变地址。"
    },
    {
      "id": "q-176877520019",
      "source": {
        "file": "1.凌云笔试自查--C语言.pdf",
        "page": 5,
        "anchor": null
      },
      "topic": "C语言",
      "section": "笔试选择与填空",
      "number": null,
      "title": "若定义 int a=2, b=0, 则执行 b=b==!a&3 后的结果是 ()",
      "stem": "若定义 int a=2, b=0, 则执行 b=b==!a&3 后的结果是 ()",
      "prompt": "若定义 int a=2, b=0, 则执行 b=b==!a&3 后的结果是 ()\nA.2\nB.3\nC.1\nD.0",
      "choices": [
        {
          "key": "A",
          "text": "2"
        },
        {
          "key": "B",
          "text": "3"
        },
        {
          "key": "C",
          "text": "1"
        },
        {
          "key": "D",
          "text": "0"
        }
      ],
      "answer": {
        "display": "C（1）",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "== 的优先级高于按位 &：!a 为 0，(b==0)&3 为 1。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "C"
        ]
      },
      "route": "#/doc/doc-f2a6599462/section/b837f5a610/q/q-176877520019",
      "parseWarnings": [],
      "searchText": "c语言 笔试选择与填空 若定义 int a=2, b=0, 则执行 b=b==!a&3 后的结果是 () 若定义 int a=2, b=0, 则执行 b=b==!a&3 后的结果是 () a.2 b.3 c.1 d.0 c(1) == 的优先级高于按位 &:!a 为 0,(b==0)&3 为 1。"
    },
    {
      "id": "q-26ad2cad444b",
      "source": {
        "file": "1.凌云笔试自查--C语言.pdf",
        "page": 5,
        "anchor": null
      },
      "topic": "C语言",
      "section": "笔试选择与填空",
      "number": null,
      "title": "下列不属于 C 的基本数据类型是 ()",
      "stem": "下列不属于 C 的基本数据类型是 ()",
      "prompt": "下列不属于 C 的基本数据类型是 ()\nA.char\nB.float\nC.struct\nD.int",
      "choices": [
        {
          "key": "A",
          "text": "char"
        },
        {
          "key": "B",
          "text": "float"
        },
        {
          "key": "C",
          "text": "struct"
        },
        {
          "key": "D",
          "text": "int"
        }
      ],
      "answer": {
        "display": "C（struct）",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "struct 是结构体说明符/构造类型，不是 C 的基本算术类型。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "C"
        ]
      },
      "route": "#/doc/doc-f2a6599462/section/b837f5a610/q/q-26ad2cad444b",
      "parseWarnings": [],
      "searchText": "c语言 笔试选择与填空 下列不属于 c 的基本数据类型是 () 下列不属于 c 的基本数据类型是 () a.char b.float c.struct d.int c(struct) struct 是结构体说明符/构造类型,不是 c 的基本算术类型。"
    },
    {
      "id": "q-63596ad14407",
      "source": {
        "file": "1.凌云笔试自查--C语言.pdf",
        "page": 5,
        "anchor": null
      },
      "topic": "C语言",
      "section": "笔试选择与填空",
      "number": null,
      "title": "址至少需要 () 位",
      "stem": "如果计算机内存大小为 32M, 按字节编码 , 则表示该内存地\n址至少需要 () 位",
      "prompt": "如果计算机内存大小为 32M, 按字节编码 , 则表示该内存地\n址至少需要 () 位\nA.24\nB.32\nC.16\nD.25",
      "choices": [
        {
          "key": "A",
          "text": "24"
        },
        {
          "key": "B",
          "text": "32"
        },
        {
          "key": "C",
          "text": "16"
        },
        {
          "key": "D",
          "text": "25"
        }
      ],
      "answer": {
        "display": "D（25 位）",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "32MiB=2^25 字节，按字节寻址需要 25 位地址。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "D"
        ]
      },
      "route": "#/doc/doc-f2a6599462/section/b837f5a610/q/q-63596ad14407",
      "parseWarnings": [],
      "searchText": "c语言 笔试选择与填空 址至少需要 () 位 如果计算机内存大小为 32m, 按字节编码 , 则表示该内存地 址至少需要 () 位 a.24 b.32 c.16 d.25 d(25 位) 32mib=2^25 字节,按字节寻址需要 25 位地址。"
    },
    {
      "id": "q-eb8bc1e01218",
      "source": {
        "file": "1.凌云笔试自查--C语言.pdf",
        "page": 5,
        "anchor": null
      },
      "topic": "C语言",
      "section": "笔试选择与填空",
      "number": null,
      "title": "关于 char *str = “CVTE”; 说法正确的是 :",
      "stem": "关于 char *str = “CVTE”; 说法正确的是 :",
      "prompt": "关于 char *str = “CVTE”; 说法正确的是 :\nA. sizeof(str) 结果为 4\nB. “CVTE” 数据存在栈区\nC. str[4] 位非法数据 , 无法使用\nD. strlen(str) 的结果为 4",
      "choices": [
        {
          "key": "A",
          "text": "sizeof(str) 结果为 4"
        },
        {
          "key": "B",
          "text": "“CVTE” 数据存在栈区"
        },
        {
          "key": "C",
          "text": "str[4] 位非法数据 , 无法使用"
        },
        {
          "key": "D",
          "text": "strlen(str) 的结果为 4"
        }
      ],
      "answer": {
        "display": "D",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "strlen(\"CVTE\")=4；str[4] 是合法的终止符。sizeof(str) 是指针大小，只有在特定 32 位 ABI 才为 4。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "D"
        ]
      },
      "route": "#/doc/doc-f2a6599462/section/b837f5a610/q/q-eb8bc1e01218",
      "parseWarnings": [],
      "searchText": "c语言 笔试选择与填空 关于 char *str = “cvte”; 说法正确的是 : 关于 char *str = “cvte”; 说法正确的是 : a. sizeof(str) 结果为 4 b. “cvte” 数据存在栈区 c. str[4] 位非法数据 , 无法使用 d. strlen(str) 的结果为 4 d strlen(\"cvte\")=4;str[4] 是合法的终止符。sizeof(str) 是指针大小,只有在特定 32 位 abi 才为 4。"
    },
    {
      "id": "q-b1472f9cdeaa",
      "source": {
        "file": "1.凌云笔试自查--C语言.pdf",
        "page": 5,
        "anchor": null
      },
      "topic": "C语言",
      "section": "笔试选择与填空",
      "number": null,
      "title": "32 位系统上，count() 中 static int c=0，每次执行 *a=++c+*a+b。main 分配字符串 \"12345678\"，循环 i<sizeof(str) 调用 count(&sum,str[i]-'0')，输出多少？",
      "stem": "32 位系统上，count() 中 static int c=0，每次执行 *a=++c+*a+b。main 分配字符串 \"12345678\"，循环 i<sizeof(str) 调用 count(&sum,str[i]-'0')，输出多少？",
      "prompt": "32 位系统上，count() 中 static int c=0，每次执行 *a=++c+*a+b。main 分配字符串 \"12345678\"，循环 i<sizeof(str) 调用 count(&sum,str[i]-'0')，输出多少？",
      "choices": [
        {
          "key": "A",
          "text": "14C"
        },
        {
          "key": "B",
          "text": "20"
        },
        {
          "key": "C",
          "text": "72"
        },
        {
          "key": "D",
          "text": "124"
        }
      ],
      "answer": {
        "display": "B（20）",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "32 位指针 sizeof(str)=4，只处理 1、2、3、4；sum 依次为 2、6、12、20。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "B"
        ]
      },
      "route": "#/doc/doc-f2a6599462/section/b837f5a610/q/q-b1472f9cdeaa",
      "parseWarnings": [
        "题面按 PDF 版面目视核对后校正"
      ],
      "searchText": "c语言 笔试选择与填空 32 位系统上,count() 中 static int c=0,每次执行 *a=++c+*a+b。main 分配字符串 \"12345678\",循环 i<sizeof(str) 调用 count(&sum,str[i]-'0'),输出多少? 32 位系统上,count() 中 static int c=0,每次执行 *a=++c+*a+b。main 分配字符串 \"12345678\",循环 i<sizeof(str) 调用 count(&sum,str[i]-'0'),输出多少? b(20) 32 位指针 sizeof(str)=4,只处理 1、2、3、4;sum 依次为 2、6、12、20。"
    },
    {
      "id": "q-9127ce9abb78",
      "source": {
        "file": "1.凌云笔试自查--C语言.pdf",
        "page": 6,
        "anchor": null
      },
      "topic": "C语言",
      "section": "笔试选择与填空",
      "number": null,
      "title": "int main(){ char a[1]; char b[0]; printf(\"%zu,%zu\\n\",sizeof(a),sizeof(b)); } 输出什么？",
      "stem": "int main(){ char a[1]; char b[0]; printf(\"%zu,%zu\\n\",sizeof(a),sizeof(b)); } 输出什么？",
      "prompt": "int main(){ char a[1]; char b[0]; printf(\"%zu,%zu\\n\",sizeof(a),sizeof(b)); } 输出什么？",
      "choices": [
        {
          "key": "A",
          "text": "1,0"
        },
        {
          "key": "B",
          "text": "1,1"
        },
        {
          "key": "C",
          "text": "4.4"
        },
        {
          "key": "D",
          "text": "4.0"
        }
      ],
      "answer": {
        "display": "A（1,0，限 GCC 扩展）",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "零长度数组不是标准 C，只是部分编译器扩展；在该扩展下大小为 0。严格标准模式应判编译错误。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "A"
        ]
      },
      "route": "#/doc/doc-f2a6599462/section/b837f5a610/q/q-9127ce9abb78",
      "parseWarnings": [
        "题面按 PDF 版面目视核对后校正"
      ],
      "searchText": "c语言 笔试选择与填空 int main(){ char a[1]; char b[0]; printf(\"%zu,%zu\\n\",sizeof(a),sizeof(b)); } 输出什么? int main(){ char a[1]; char b[0]; printf(\"%zu,%zu\\n\",sizeof(a),sizeof(b)); } 输出什么? a(1,0,限 gcc 扩展) 零长度数组不是标准 c,只是部分编译器扩展;在该扩展下大小为 0。严格标准模式应判编译错误。"
    },
    {
      "id": "q-5e413fe16789",
      "source": {
        "file": "1.凌云笔试自查--C语言.pdf",
        "page": 6,
        "anchor": null
      },
      "topic": "C语言",
      "section": "笔试选择与填空",
      "number": null,
      "title": "#define sum(num1,num2) num1 + num2；输出 sum(sum(2,5),sum(4,10)) * sum(2,3) 的结果。",
      "stem": "#define sum(num1,num2) num1 + num2；输出 sum(sum(2,5),sum(4,10)) * sum(2,3) 的结果。",
      "prompt": "#define sum(num1,num2) num1 + num2；输出 sum(sum(2,5),sum(4,10)) * sum(2,3) 的结果。",
      "choices": [
        {
          "key": "A",
          "text": "51"
        },
        {
          "key": "B",
          "text": "17"
        },
        {
          "key": "C",
          "text": "34"
        },
        {
          "key": "D",
          "text": "105"
        }
      ],
      "answer": {
        "display": "C（34）",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "宏未给参数和整体加括号，展开后为 2+5+4+10*2+3=34。",
      "related": "正确写法也仍会重复求值，短小函数通常更安全。",
      "grading": {
        "mode": "choice",
        "accepted": [
          "C"
        ]
      },
      "route": "#/doc/doc-f2a6599462/section/b837f5a610/q/q-5e413fe16789",
      "parseWarnings": [
        "题面按 PDF 版面目视核对后校正"
      ],
      "searchText": "c语言 笔试选择与填空 #define sum(num1,num2) num1 + num2;输出 sum(sum(2,5),sum(4,10)) * sum(2,3) 的结果。 #define sum(num1,num2) num1 + num2;输出 sum(sum(2,5),sum(4,10)) * sum(2,3) 的结果。 c(34) 宏未给参数和整体加括号,展开后为 2+5+4+10*2+3=34。 正确写法也仍会重复求值,短小函数通常更安全。"
    },
    {
      "id": "q-8539e1a11fbc",
      "source": {
        "file": "1.凌云笔试自查--C语言.pdf",
        "page": 7,
        "anchor": null
      },
      "topic": "C语言",
      "section": "笔试选择与填空",
      "number": null,
      "title": "int a=320; char *ptr=(char*)&a; printf(\"%d\",*ptr); 输出什么？",
      "stem": "int a=320; char *ptr=(char*)&a; printf(\"%d\",*ptr); 输出什么？",
      "prompt": "int a=320; char *ptr=(char*)&a; printf(\"%d\",*ptr); 输出什么？",
      "choices": [
        {
          "key": "A",
          "text": "2"
        },
        {
          "key": "B",
          "text": "320"
        },
        {
          "key": "C",
          "text": "64C"
        },
        {
          "key": "D",
          "text": "以上都不对"
        }
      ],
      "answer": {
        "display": "C（64，假定小端）",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "320 为 0x00000140，小端最低地址字节为 0x40=64；结果依赖端序以及 char 有符号性。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "C"
        ]
      },
      "route": "#/doc/doc-f2a6599462/section/b837f5a610/q/q-8539e1a11fbc",
      "parseWarnings": [
        "题面按 PDF 版面目视核对后校正"
      ],
      "searchText": "c语言 笔试选择与填空 int a=320; char *ptr=(char*)&a; printf(\"%d\",*ptr); 输出什么? int a=320; char *ptr=(char*)&a; printf(\"%d\",*ptr); 输出什么? c(64,假定小端) 320 为 0x00000140,小端最低地址字节为 0x40=64;结果依赖端序以及 char 有符号性。"
    },
    {
      "id": "q-d00a2592b4cc",
      "source": {
        "file": "1.凌云笔试自查--C语言.pdf",
        "page": 7,
        "anchor": null
      },
      "topic": "C语言",
      "section": "笔试选择与填空",
      "number": null,
      "title": "在 64 位芯片平台上 , 以下说明正确的是 ()",
      "stem": "在 64 位芯片平台上 , 以下说明正确的是 ()",
      "prompt": "在 64 位芯片平台上 , 以下说明正确的是 ()\nA.char *p;p 指针占用内存大小为 4 个字节 ;\nB.char p;p 指针占用内存大小为 1 个字节 ;\nC.int(f) (int x):f 占用内存大小为 8 个字节 ;\nD.char a;a 变量占用 8 个字节",
      "choices": [
        {
          "key": "A",
          "text": "char *p;p 指针占用内存大小为 4 个字节 ;"
        },
        {
          "key": "B",
          "text": "char p;p 指针占用内存大小为 1 个字节 ;"
        },
        {
          "key": "C",
          "text": "int(f) (int x):f 占用内存大小为 8 个字节 ;"
        },
        {
          "key": "D",
          "text": "char a;a 变量占用 8 个字节"
        }
      ],
      "answer": {
        "display": "B",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "若选项实际是 char p，则对象大小为 1 字节。函数本身不能用 sizeof 求大小；64 位指针通常为 8 字节。题面 B 的“p 指针”疑似笔误。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "B"
        ]
      },
      "route": "#/doc/doc-f2a6599462/section/b837f5a610/q/q-d00a2592b4cc",
      "parseWarnings": [],
      "searchText": "c语言 笔试选择与填空 在 64 位芯片平台上 , 以下说明正确的是 () 在 64 位芯片平台上 , 以下说明正确的是 () a.char *p;p 指针占用内存大小为 4 个字节 ; b.char p;p 指针占用内存大小为 1 个字节 ; c.int(f) (int x):f 占用内存大小为 8 个字节 ; d.char a;a 变量占用 8 个字节 b 若选项实际是 char p,则对象大小为 1 字节。函数本身不能用 sizeof 求大小;64 位指针通常为 8 字节。题面 b 的“p 指针”疑似笔误。"
    },
    {
      "id": "q-8f31de9aee64",
      "source": {
        "file": "1.凌云笔试自查--C语言.pdf",
        "page": 7,
        "anchor": null
      },
      "topic": "C语言",
      "section": "笔试选择与填空",
      "number": null,
      "title": "有 int a[100]，哪一项是指针变量 p 的正确定义和初始化？",
      "stem": "有 int a[100]，哪一项是指针变量 p 的正确定义和初始化？",
      "prompt": "有 int a[100]，哪一项是指针变量 p 的正确定义和初始化？",
      "choices": [
        {
          "key": "A",
          "text": "int p=*a;"
        },
        {
          "key": "B",
          "text": "int *p=a;"
        },
        {
          "key": "C",
          "text": "int p= &a;"
        },
        {
          "key": "D",
          "text": "int *p=&a;\n#define sum(num1, num2) num1 + num2\nint main()\n{\nprintf(\"%d\\n\",sum(sum(2,5),sum(4,10)) * sum(2,3));\nreturn 0;\n}\nvoid main()\n{\nint a = 320;\nchar *ptr;\nptr = (char*)&a;\nprintf(\"%d\",*ptr);\n}"
        }
      ],
      "answer": {
        "display": "B（int *p=a;）",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "数组名在该表达式中退化为指向首元素的 int*。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "B"
        ]
      },
      "route": "#/doc/doc-f2a6599462/section/b837f5a610/q/q-8f31de9aee64",
      "parseWarnings": [
        "题面按 PDF 版面目视核对后校正"
      ],
      "searchText": "c语言 笔试选择与填空 有 int a[100],哪一项是指针变量 p 的正确定义和初始化? 有 int a[100],哪一项是指针变量 p 的正确定义和初始化? b(int *p=a;) 数组名在该表达式中退化为指向首元素的 int*。"
    },
    {
      "id": "q-8ae1a964e4f1",
      "source": {
        "file": "1.凌云笔试自查--C语言.pdf",
        "page": 8,
        "anchor": null
      },
      "topic": "C语言",
      "section": "笔试选择与填空",
      "number": null,
      "title": "以下关于程序内存分配错误的是",
      "stem": "以下关于程序内存分配错误的是",
      "prompt": "以下关于程序内存分配错误的是\nA.malloc 分配的内存在堆上\nB. 字符串常量放在文字常量区\nC. 静态局部变量位于全局静态区\nD. 局部变量分配在堆上",
      "choices": [
        {
          "key": "A",
          "text": "malloc 分配的内存在堆上"
        },
        {
          "key": "B",
          "text": "字符串常量放在文字常量区"
        },
        {
          "key": "C",
          "text": "静态局部变量位于全局静态区"
        },
        {
          "key": "D",
          "text": "局部变量分配在堆上"
        }
      ],
      "answer": {
        "display": "D",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "普通自动局部变量通常在栈上，不在堆上；其余是常见进程布局的概括。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "D"
        ]
      },
      "route": "#/doc/doc-f2a6599462/section/b837f5a610/q/q-8ae1a964e4f1",
      "parseWarnings": [],
      "searchText": "c语言 笔试选择与填空 以下关于程序内存分配错误的是 以下关于程序内存分配错误的是 a.malloc 分配的内存在堆上 b. 字符串常量放在文字常量区 c. 静态局部变量位于全局静态区 d. 局部变量分配在堆上 d 普通自动局部变量通常在栈上,不在堆上;其余是常见进程布局的概括。"
    },
    {
      "id": "q-bf0dc56d6b76",
      "source": {
        "file": "1.凌云笔试自查--C语言.pdf",
        "page": 8,
        "anchor": null
      },
      "topic": "C语言",
      "section": "笔试选择与填空",
      "number": null,
      "title": "以下关于 inline 关键字描述错误的是( )",
      "stem": "以下关于 inline 关键字描述错误的是( )",
      "prompt": "以下关于 inline 关键字描述错误的是( )\nA.inline 的函数实现必须写在头文件中\nB.inline 只是对编译器的一个建议\nC.inline 函数适用于调用频繁较小的函数\nD.inline 函数不能是一个递归函数",
      "choices": [
        {
          "key": "A",
          "text": "inline 的函数实现必须写在头文件中"
        },
        {
          "key": "B",
          "text": "inline 只是对编译器的一个建议"
        },
        {
          "key": "C",
          "text": "inline 函数适用于调用频繁较小的函数"
        },
        {
          "key": "D",
          "text": "inline 函数不能是一个递归函数"
        }
      ],
      "answer": {
        "display": "A、D 都不严谨",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "inline 定义不由语言强制“必须写头文件”，递归函数也可以声明 inline，只是递归调用通常无法无限展开。题目不宜按单选自动判。",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-f2a6599462/section/b837f5a610/q/q-bf0dc56d6b76",
      "parseWarnings": [],
      "searchText": "c语言 笔试选择与填空 以下关于 inline 关键字描述错误的是( ) 以下关于 inline 关键字描述错误的是( ) a.inline 的函数实现必须写在头文件中 b.inline 只是对编译器的一个建议 c.inline 函数适用于调用频繁较小的函数 d.inline 函数不能是一个递归函数 a、d 都不严谨 inline 定义不由语言强制“必须写头文件”,递归函数也可以声明 inline,只是递归调用通常无法无限展开。题目不宜按单选自动判。"
    },
    {
      "id": "q-02ca9acd4b22",
      "source": {
        "file": "1.凌云笔试自查--C语言.pdf",
        "page": 8,
        "anchor": null
      },
      "topic": "C语言",
      "section": "笔试选择与填空",
      "number": null,
      "title": "( 多选有如下变量定义 :",
      "stem": "( 多选有如下变量定义 :",
      "prompt": "( 多选有如下变量定义 :\nA.int x0=x1=1; /****************\nB.int x2=2; initialize the ***\nC.int x3=3; counter variables*****/\nD.int x4=4; ***************/",
      "choices": [
        {
          "key": "A",
          "text": "int x0=x1=1; /****************"
        },
        {
          "key": "B",
          "text": "int x2=2; initialize the ***"
        },
        {
          "key": "C",
          "text": "int x3=3; counter variables*****/"
        },
        {
          "key": "D",
          "text": "int x4=4; ***************/"
        }
      ],
      "answer": {
        "display": "题面被跨行注释破坏，无法形成可靠单选答案",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "A-C 看起来处在同一个 /* ... */ 注释布局中，D 又残留孤立 */；必须回看原始排版或源代码，网页保留为自评题。",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-f2a6599462/section/b837f5a610/q/q-02ca9acd4b22",
      "parseWarnings": [],
      "searchText": "c语言 笔试选择与填空 ( 多选有如下变量定义 : ( 多选有如下变量定义 : a.int x0=x1=1; /**************** b.int x2=2; initialize the *** c.int x3=3; counter variables*****/ d.int x4=4; ***************/ 题面被跨行注释破坏,无法形成可靠单选答案 a-c 看起来处在同一个 /* ... */ 注释布局中,d 又残留孤立 */;必须回看原始排版或源代码,网页保留为自评题。"
    },
    {
      "id": "q-a24ce3f2018d",
      "source": {
        "file": "1.凌云笔试自查--C语言.pdf",
        "page": 8,
        "anchor": null
      },
      "topic": "C语言",
      "section": "笔试选择与填空",
      "number": null,
      "title": "( 多选)以下说法正确的是:",
      "stem": "( 多选)以下说法正确的是:",
      "prompt": "( 多选)以下说法正确的是:\nA.#include <file.h> 是从系统目录查找头文件 ;\nB.#include <efile.h> 是从当前目录查找头文件 ;\nC.#include \"file.h” 是从当前目录查找头文件 ;\nD.#include \"file.h” 是从系统目录查找头文件 ;",
      "choices": [
        {
          "key": "A",
          "text": "#include <file.h> 是从系统目录查找头文件 ;"
        },
        {
          "key": "B",
          "text": "#include <efile.h> 是从当前目录查找头文件 ;"
        },
        {
          "key": "C",
          "text": "#include \"file.h” 是从当前目录查找头文件 ;"
        },
        {
          "key": "D",
          "text": "#include \"file.h” 是从系统目录查找头文件 ;"
        }
      ],
      "answer": {
        "display": "A、C",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "尖括号通常从系统/显式包含路径查找；双引号通常先从当前文件/项目目录查找，再回退到系统路径。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "A",
          "C"
        ]
      },
      "route": "#/doc/doc-f2a6599462/section/b837f5a610/q/q-a24ce3f2018d",
      "parseWarnings": [],
      "searchText": "c语言 笔试选择与填空 ( 多选)以下说法正确的是: ( 多选)以下说法正确的是: a.#include <file.h> 是从系统目录查找头文件 ; b.#include <efile.h> 是从当前目录查找头文件 ; c.#include \"file.h” 是从当前目录查找头文件 ; d.#include \"file.h” 是从系统目录查找头文件 ; a、c 尖括号通常从系统/显式包含路径查找;双引号通常先从当前文件/项目目录查找,再回退到系统路径。"
    },
    {
      "id": "q-da5ad2444ed3",
      "source": {
        "file": "1.凌云笔试自查--C语言.pdf",
        "page": 8,
        "anchor": null
      },
      "topic": "C语言",
      "section": "笔试选择与填空",
      "number": null,
      "title": "本文件 file 操作叙述的选项错误 ?",
      "stem": "多选题\n设 fp 已定义执行语句 fp=fopen(\"file\" , \"w\") 后 , 以下针对文\n本文件 file 操作叙述的选项错误 ?",
      "prompt": "多选题\n设 fp 已定义执行语句 fp=fopen(\"file\" , \"w\") 后 , 以下针对文\n本文件 file 操作叙述的选项错误 ?\nA. 可以随意读和写\nB. 只能写不能读\nC. 可以在原有内容后追加写\nD. 写操作结束后可以从头开始读",
      "choices": [
        {
          "key": "A",
          "text": "可以随意读和写"
        },
        {
          "key": "B",
          "text": "只能写不能读"
        },
        {
          "key": "C",
          "text": "可以在原有内容后追加写"
        },
        {
          "key": "D",
          "text": "写操作结束后可以从头开始读"
        }
      ],
      "answer": {
        "display": "A、C、D",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "\"w\" 会创建或截断文件且只写；不能读、不能追加原内容，也不能写完后直接从头读。B 是正确描述，所以不选。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "A",
          "C",
          "D"
        ]
      },
      "route": "#/doc/doc-f2a6599462/section/b837f5a610/q/q-da5ad2444ed3",
      "parseWarnings": [],
      "searchText": "c语言 笔试选择与填空 本文件 file 操作叙述的选项错误 ? 多选题 设 fp 已定义执行语句 fp=fopen(\"file\" , \"w\") 后 , 以下针对文 本文件 file 操作叙述的选项错误 ? a. 可以随意读和写 b. 只能写不能读 c. 可以在原有内容后追加写 d. 写操作结束后可以从头开始读 a、c、d \"w\" 会创建或截断文件且只写;不能读、不能追加原内容,也不能写完后直接从头读。b 是正确描述,所以不选。"
    },
    {
      "id": "q-5a3ca34a8e44",
      "source": {
        "file": "1.凌云笔试自查--C语言.pdf",
        "page": 8,
        "anchor": null
      },
      "topic": "C语言",
      "section": "笔试选择与填空",
      "number": null,
      "title": "如何减少内存碎片 , 下列说法正确的是 ()?",
      "stem": "多选题\n如何减少内存碎片 , 下列说法正确的是 ()?",
      "prompt": "多选题\n如何减少内存碎片 , 下列说法正确的是 ()?\nA. 尽可能申请大块的 2 的指数次幂大小的内存空间\nB. 尽可能少开辟内存空间 , 尽量复用内存空间\nC. 尽量少使用堆上的内存空间\nD. 使用内存池来减少使用堆内存引起的内存碎片",
      "choices": [
        {
          "key": "A",
          "text": "尽可能申请大块的 2 的指数次幂大小的内存空间"
        },
        {
          "key": "B",
          "text": "尽可能少开辟内存空间 , 尽量复用内存空间"
        },
        {
          "key": "C",
          "text": "尽量少使用堆上的内存空间"
        },
        {
          "key": "D",
          "text": "使用内存池来减少使用堆内存引起的内存碎片"
        }
      ],
      "answer": {
        "display": "B、C、D",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "复用内存、减少堆分配和使用内存池通常有效；盲目申请“大块 2 的幂”并非通用减少碎片原则。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "B",
          "C",
          "D"
        ]
      },
      "route": "#/doc/doc-f2a6599462/section/b837f5a610/q/q-5a3ca34a8e44",
      "parseWarnings": [],
      "searchText": "c语言 笔试选择与填空 如何减少内存碎片 , 下列说法正确的是 ()? 多选题 如何减少内存碎片 , 下列说法正确的是 ()? a. 尽可能申请大块的 2 的指数次幂大小的内存空间 b. 尽可能少开辟内存空间 , 尽量复用内存空间 c. 尽量少使用堆上的内存空间 d. 使用内存池来减少使用堆内存引起的内存碎片 b、c、d 复用内存、减少堆分配和使用内存池通常有效;盲目申请“大块 2 的幂”并非通用减少碎片原则。"
    },
    {
      "id": "q-3b901139c62c",
      "source": {
        "file": "1.凌云笔试自查--C语言.pdf",
        "page": 9,
        "anchor": null
      },
      "topic": "C语言",
      "section": "笔试选择与填空",
      "number": null,
      "title": "的区别描述正确的是( )",
      "stem": "Linux 系统中,对普通文件的操作,关于对 fopen 和 open\n的区别描述正确的是( )",
      "prompt": "Linux 系统中,对普通文件的操作,关于对 fopen 和 open\n的区别描述正确的是( )\nA.fopen 是带缓冲的文件系统,文件系统中内存中开辟一定的缓冲区,读写操作先操作缓冲区 ;open 是非\n缓冲文件系统 : 依赖操作系统功能对文件读写 ;\nB.open 属于低级 IO,fopen 属于高级 IO\nC.open 是系统函数 , 不可移植 ;fopen 是标准 C 函数 , 可移植\nD. 般情况下,顺序访问和随机访问文件 ,fopen 都比 open 快",
      "choices": [
        {
          "key": "A",
          "text": "fopen 是带缓冲的文件系统,文件系统中内存中开辟一定的缓冲区,读写操作先操作缓冲区 ;open 是非\n缓冲文件系统 : 依赖操作系统功能对文件读写 ;"
        },
        {
          "key": "B",
          "text": "open 属于低级 IO,fopen 属于高级 IO"
        },
        {
          "key": "C",
          "text": "open 是系统函数 , 不可移植 ;fopen 是标准 C 函数 , 可移植"
        },
        {
          "key": "D",
          "text": "般情况下,顺序访问和随机访问文件 ,fopen 都比 open 快"
        }
      ],
      "answer": {
        "display": "A、B、C",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "fopen 是 stdio 缓冲库接口，open 是 POSIX 系统调用接口；fopen 可移植性更好。性能取决于缓冲和访问模式，D 不能保证。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "A",
          "B",
          "C"
        ]
      },
      "route": "#/doc/doc-f2a6599462/section/b837f5a610/q/q-3b901139c62c",
      "parseWarnings": [],
      "searchText": "c语言 笔试选择与填空 的区别描述正确的是( ) linux 系统中,对普通文件的操作,关于对 fopen 和 open 的区别描述正确的是( ) a.fopen 是带缓冲的文件系统,文件系统中内存中开辟一定的缓冲区,读写操作先操作缓冲区 ;open 是非 缓冲文件系统 : 依赖操作系统功能对文件读写 ; b.open 属于低级 io,fopen 属于高级 io c.open 是系统函数 , 不可移植 ;fopen 是标准 c 函数 , 可移植 d. 般情况下,顺序访问和随机访问文件 ,fopen 都比 open 快 a、b、c fopen 是 stdio 缓冲库接口,open 是 posix 系统调用接口;fopen 可移植性更好。性能取决于缓冲和访问模式,d 不能保证。"
    },
    {
      "id": "q-15e796ee5aa3",
      "source": {
        "file": "1.凌云笔试自查--C语言.pdf",
        "page": 9,
        "anchor": null
      },
      "topic": "C语言",
      "section": "笔试选择与填空",
      "number": null,
      "title": "以下关于 seek 的描述错误的是 ( )",
      "stem": "以下关于 seek 的描述错误的是 ( )",
      "prompt": "以下关于 seek 的描述错误的是 ( )\nA.Iseek 显式地为一个打开的文件设置其偏移值\nB. 在 off t Iseek(int filedes, off t offset, int whence) 中,若 whence 是 SEEK SET, 则将该文件的偏移量设\n为为距文件结束处 offset 个字节\nC.Iseek 仅将当前的文件偏移量记录在内核中,并不引起任何 I/O 操作\nD. 在 off Lseek(int filedes, off t offset, int whence) 中,若 whence 是 SEEK CUR, offset 可以是正或负",
      "choices": [
        {
          "key": "A",
          "text": "Iseek 显式地为一个打开的文件设置其偏移值"
        },
        {
          "key": "B",
          "text": "在 off t Iseek(int filedes, off t offset, int whence) 中,若 whence 是 SEEK SET, 则将该文件的偏移量设\n为为距文件结束处 offset 个字节"
        },
        {
          "key": "C",
          "text": "Iseek 仅将当前的文件偏移量记录在内核中,并不引起任何 I/O 操作"
        },
        {
          "key": "D",
          "text": "在 off Lseek(int filedes, off t offset, int whence) 中,若 whence 是 SEEK CUR, offset 可以是正或负"
        }
      ],
      "answer": {
        "display": "B",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "SEEK_SET 的基准是文件开头，不是结尾；SEEK_END 才以文件末尾为基准。lseek 本身只更新偏移，不执行数据 I/O。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "B"
        ]
      },
      "route": "#/doc/doc-f2a6599462/section/b837f5a610/q/q-15e796ee5aa3",
      "parseWarnings": [],
      "searchText": "c语言 笔试选择与填空 以下关于 seek 的描述错误的是 ( ) 以下关于 seek 的描述错误的是 ( ) a.iseek 显式地为一个打开的文件设置其偏移值 b. 在 off t iseek(int filedes, off t offset, int whence) 中,若 whence 是 seek set, 则将该文件的偏移量设 为为距文件结束处 offset 个字节 c.iseek 仅将当前的文件偏移量记录在内核中,并不引起任何 i/o 操作 d. 在 off lseek(int filedes, off t offset, int whence) 中,若 whence 是 seek cur, offset 可以是正或负 b seek_set 的基准是文件开头,不是结尾;seek_end 才以文件末尾为基准。lseek 本身只更新偏移,不执行数据 i/o。"
    },
    {
      "id": "q-b16882800905",
      "source": {
        "file": "1.凌云笔试自查--C语言.pdf",
        "page": 9,
        "anchor": null
      },
      "topic": "C语言",
      "section": "笔试选择与填空",
      "number": null,
      "title": "如下减少内存碎片的措施中错误的是 ()",
      "stem": "如下减少内存碎片的措施中错误的是 ()",
      "prompt": "如下减少内存碎片的措施中错误的是 ()\nA. 内存开销不大且空间消耗固定的情况下 , 少用动态内存分配 , 使用栈空间。\nB. 使用多少,分配多少,不需要对齐 , 减少内存消耗\nC.— 次性申请较大的内存 , 而避免反复申请小内存 C 减少内存分割】\nD. 使用内存池",
      "choices": [
        {
          "key": "A",
          "text": "内存开销不大且空间消耗固定的情况下 , 少用动态内存分配 , 使用栈空间。"
        },
        {
          "key": "B",
          "text": "使用多少,分配多少,不需要对齐 , 减少内存消耗"
        },
        {
          "key": "C",
          "text": "— 次性申请较大的内存 , 而避免反复申请小内存 C 减少内存分割】"
        },
        {
          "key": "D",
          "text": "使用内存池"
        }
      ],
      "answer": {
        "display": "B",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "分配仍要遵守对齐；无视对齐可能浪费性能甚至在某些架构触发未对齐异常。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "B"
        ]
      },
      "route": "#/doc/doc-f2a6599462/section/b837f5a610/q/q-b16882800905",
      "parseWarnings": [],
      "searchText": "c语言 笔试选择与填空 如下减少内存碎片的措施中错误的是 () 如下减少内存碎片的措施中错误的是 () a. 内存开销不大且空间消耗固定的情况下 , 少用动态内存分配 , 使用栈空间。 b. 使用多少,分配多少,不需要对齐 , 减少内存消耗 c.— 次性申请较大的内存 , 而避免反复申请小内存 c 减少内存分割】 d. 使用内存池 b 分配仍要遵守对齐;无视对齐可能浪费性能甚至在某些架构触发未对齐异常。"
    },
    {
      "id": "q-d7cd0a4bdec8",
      "source": {
        "file": "1.凌云笔试自查--C语言.pdf",
        "page": 9,
        "anchor": null
      },
      "topic": "C语言",
      "section": "笔试选择与填空",
      "number": null,
      "title": "以下关于内存以及变量所在位置的,描述错误的是 ()",
      "stem": "以下关于内存以及变量所在位置的,描述错误的是 ()",
      "prompt": "以下关于内存以及变量所在位置的,描述错误的是 ()\nA.malloc 在堆上内分配内存\nB. 运行时的局部变量存在于栈内中\nC. 全局变量以及静态变是存在于堆中\nD.mmap 在堆上内分配内存",
      "choices": [
        {
          "key": "A",
          "text": "malloc 在堆上内分配内存"
        },
        {
          "key": "B",
          "text": "运行时的局部变量存在于栈内中"
        },
        {
          "key": "C",
          "text": "全局变量以及静态变是存在于堆中"
        },
        {
          "key": "D",
          "text": "mmap 在堆上内分配内存"
        }
      ],
      "answer": {
        "display": "C、D",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "全局/静态变量在 data/bss，不在堆；mmap 创建独立映射区，也不能简单称为堆。题目按单选出题不严谨。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "C",
          "D"
        ]
      },
      "route": "#/doc/doc-f2a6599462/section/b837f5a610/q/q-d7cd0a4bdec8",
      "parseWarnings": [],
      "searchText": "c语言 笔试选择与填空 以下关于内存以及变量所在位置的,描述错误的是 () 以下关于内存以及变量所在位置的,描述错误的是 () a.malloc 在堆上内分配内存 b. 运行时的局部变量存在于栈内中 c. 全局变量以及静态变是存在于堆中 d.mmap 在堆上内分配内存 c、d 全局/静态变量在 data/bss,不在堆;mmap 创建独立映射区,也不能简单称为堆。题目按单选出题不严谨。"
    },
    {
      "id": "q-1591004c69ad",
      "source": {
        "file": "1.凌云笔试自查--C语言.pdf",
        "page": 9,
        "anchor": null
      },
      "topic": "C语言",
      "section": "笔试选择与填空",
      "number": null,
      "title": "64 位系统的指针多少字节长度 (",
      "stem": "64 位系统的指针多少字节长度 (",
      "prompt": "64 位系统的指针多少字节长度 (\nA.4\nB.8\nC.1\nD. 视指针类型有不同长度",
      "choices": [
        {
          "key": "A",
          "text": "4"
        },
        {
          "key": "B",
          "text": "8"
        },
        {
          "key": "C",
          "text": "1"
        },
        {
          "key": "D",
          "text": "视指针类型有不同长度"
        }
      ],
      "answer": {
        "display": "B（8 字节）",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "常见 64 位 ABI 中对象指针为 8 字节，与指向类型无关。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "B"
        ]
      },
      "route": "#/doc/doc-f2a6599462/section/b837f5a610/q/q-1591004c69ad",
      "parseWarnings": [],
      "searchText": "c语言 笔试选择与填空 64 位系统的指针多少字节长度 ( 64 位系统的指针多少字节长度 ( a.4 b.8 c.1 d. 视指针类型有不同长度 b(8 字节) 常见 64 位 abi 中对象指针为 8 字节,与指向类型无关。"
    },
    {
      "id": "q-7eefb117fb95",
      "source": {
        "file": "1.凌云笔试自查--C语言.pdf",
        "page": 10,
        "anchor": null
      },
      "topic": "C语言",
      "section": "笔试选择与填空",
      "number": null,
      "title": "关于大端、小端 , 以下说法正确的是 ()",
      "stem": "关于大端、小端 , 以下说法正确的是 ()",
      "prompt": "关于大端、小端 , 以下说法正确的是 ()\nA. 大端 : 高字节在高地址、低字节在低地址\nB. 小端 : 高字书在高地址 , 低字节在低地址\nC. 大端 : 高字书在低地址、低字节在高地址\nD. 小端 : 高字节在低地址 , 低字节在高地址",
      "choices": [
        {
          "key": "A",
          "text": "大端 : 高字节在高地址、低字节在低地址"
        },
        {
          "key": "B",
          "text": "小端 : 高字书在高地址 , 低字节在低地址"
        },
        {
          "key": "C",
          "text": "大端 : 高字书在低地址、低字节在高地址"
        },
        {
          "key": "D",
          "text": "小端 : 高字节在低地址 , 低字节在高地址"
        }
      ],
      "answer": {
        "display": "C、D",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "大端高字节放低地址；小端低字节放低地址。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "C",
          "D"
        ]
      },
      "route": "#/doc/doc-f2a6599462/section/b837f5a610/q/q-7eefb117fb95",
      "parseWarnings": [],
      "searchText": "c语言 笔试选择与填空 关于大端、小端 , 以下说法正确的是 () 关于大端、小端 , 以下说法正确的是 () a. 大端 : 高字节在高地址、低字节在低地址 b. 小端 : 高字书在高地址 , 低字节在低地址 c. 大端 : 高字书在低地址、低字节在高地址 d. 小端 : 高字节在低地址 , 低字节在高地址 c、d 大端高字节放低地址;小端低字节放低地址。"
    },
    {
      "id": "q-380e47718df8",
      "source": {
        "file": "1.凌云笔试自查--C语言.pdf",
        "page": 10,
        "anchor": null
      },
      "topic": "C语言",
      "section": "笔试选择与填空",
      "number": null,
      "title": "以下关于 const int*i; 的说法 , 正确的是 )",
      "stem": "以下关于 const int*i; 的说法 , 正确的是 )",
      "prompt": "以下关于 const int*i; 的说法 , 正确的是 )\nA. 指针不可以修改 , 指针指向的整型数不能修改 ;\nB. 指针不可以修改 , 指针指向的整型数可以修改 ;\nC. 指针可以修改 , 指针指向的整型数不可以修改 ;\nD. 指针可以修改 , 指针指向的整型数可以修改 ;",
      "choices": [
        {
          "key": "A",
          "text": "指针不可以修改 , 指针指向的整型数不能修改 ;"
        },
        {
          "key": "B",
          "text": "指针不可以修改 , 指针指向的整型数可以修改 ;"
        },
        {
          "key": "C",
          "text": "指针可以修改 , 指针指向的整型数不可以修改 ;"
        },
        {
          "key": "D",
          "text": "指针可以修改 , 指针指向的整型数可以修改 ;"
        }
      ],
      "answer": {
        "display": "C",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "const int *i 中指针 i 可改指向，但不能通过 i 修改所指 int。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "C"
        ]
      },
      "route": "#/doc/doc-f2a6599462/section/b837f5a610/q/q-380e47718df8",
      "parseWarnings": [],
      "searchText": "c语言 笔试选择与填空 以下关于 const int*i; 的说法 , 正确的是 ) 以下关于 const int*i; 的说法 , 正确的是 ) a. 指针不可以修改 , 指针指向的整型数不能修改 ; b. 指针不可以修改 , 指针指向的整型数可以修改 ; c. 指针可以修改 , 指针指向的整型数不可以修改 ; d. 指针可以修改 , 指针指向的整型数可以修改 ; c const int *i 中指针 i 可改指向,但不能通过 i 修改所指 int。"
    },
    {
      "id": "q-6f2dedc692fa",
      "source": {
        "file": "1.凌云笔试自查--C语言.pdf",
        "page": 10,
        "anchor": null
      },
      "topic": "C语言",
      "section": "笔试选择与填空",
      "number": null,
      "title": "用变量 a 给出下面的定义 a) 一个整型数( An integer ) b) 一个指向整型数的指针( A pointer to an integer )",
      "stem": "用变量 a 给出下面的定义\na) 一个整型数( An integer )\nb) 一个指向整型数的指针( A pointer to an integer )\nc) 一个指向指针的的指针, 它指向的指针是指向一个整型数( A pointer to a pointer to an integer )\nd) 一个有 10 个整型数的数组( An array of 10 integers )\ne) 一个有 10 个指针的数组, 该指针是指向一个整型数的( An array of 10 pointers to integers )\nf) 一个指向有 10 个整型数数组的指针( A pointer to an array of 10 integers )\ng) 一个指向函数的指针, 该函数有一个整型参数并返回一个整型数( A pointer to a function that\ntakes an integer as an argument and returns an integer )\nh) 一个有 10 个指针的数组, 该指针指向一个函数, 该函数有一个整型参数并返\n回一个整型数( An array of ten pointers to functions that take an integerargument and return an\ninteger )",
      "prompt": "用变量 a 给出下面的定义\na) 一个整型数( An integer )\nb) 一个指向整型数的指针( A pointer to an integer )\nc) 一个指向指针的的指针, 它指向的指针是指向一个整型数( A pointer to a pointer to an integer )\nd) 一个有 10 个整型数的数组( An array of 10 integers )\ne) 一个有 10 个指针的数组, 该指针是指向一个整型数的( An array of 10 pointers to integers )\nf) 一个指向有 10 个整型数数组的指针( A pointer to an array of 10 integers )\ng) 一个指向函数的指针, 该函数有一个整型参数并返回一个整型数( A pointer to a function that\ntakes an integer as an argument and returns an integer )\nh) 一个有 10 个指针的数组, 该指针指向一个函数, 该函数有一个整型参数并返\n回一个整型数( An array of ten pointers to functions that take an integerargument and return an\ninteger )",
      "choices": [],
      "answer": {
        "display": "a) int a; b) int *a; c) int **a; d) int a[10]; e) int *a[10]; f) int (*a)[10]; g) int (*a)(int); h) int (*a[10])(int);",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "先看 a 与 []/() 的结合，再向外读 * 和返回/元素类型。",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-f2a6599462/section/b837f5a610/q/q-6f2dedc692fa",
      "parseWarnings": [],
      "searchText": "c语言 笔试选择与填空 用变量 a 给出下面的定义 a) 一个整型数( an integer ) b) 一个指向整型数的指针( a pointer to an integer ) 用变量 a 给出下面的定义 a) 一个整型数( an integer ) b) 一个指向整型数的指针( a pointer to an integer ) c) 一个指向指针的的指针, 它指向的指针是指向一个整型数( a pointer to a pointer to an integer ) d) 一个有 10 个整型数的数组( an array of 10 integers ) e) 一个有 10 个指针的数组, 该指针是指向一个整型数的( an array of 10 pointers to integers ) f) 一个指向有 10 个整型数数组的指针( a pointer to an array of 10 integers ) g) 一个指向函数的指针, 该函数有一个整型参数并返回一个整型数( a pointer to a function that takes an integer as an argument and returns an integer ) h) 一个有 10 个指针的数组, 该指针指向一个函数, 该函数有一个整型参数并返 回一个整型数( an array of ten pointers to functions that take an integerargument and return an integer ) a) int a; b) int *a; c) int **a; d) int a[10]; e) int *a[10]; f) int (*a)[10]; g) int (*a)(int); h) int (*a[10])(int); 先看 a 与 []/() 的结合,再向外读 * 和返回/元素类型。"
    },
    {
      "id": "q-c833c05480ba",
      "source": {
        "file": "1.凌云笔试自查--C语言.pdf",
        "page": 10,
        "anchor": null
      },
      "topic": "C语言",
      "section": "笔试开放题",
      "number": null,
      "title": "写一个宏,读和写某一个寄存器。",
      "stem": "写一个宏,读和写某一个寄存器。",
      "prompt": "写一个宏,读和写某一个寄存器。",
      "choices": [],
      "answer": {
        "display": "#define REG32(addr) (*(volatile uint32_t *)(uintptr_t)(addr))；读 REG32(addr)，写 REG32(addr)=value。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "volatile 保证实际访问；还需平台保证地址有效、宽度和对齐正确。",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-f2a6599462/section/aa37d28582/q/q-c833c05480ba",
      "parseWarnings": [
        "文末无答案分隔符，按独立行拆分，需人工核对"
      ],
      "searchText": "c语言 笔试开放题 写一个宏,读和写某一个寄存器。 写一个宏,读和写某一个寄存器。 #define reg32(addr) (*(volatile uint32_t *)(uintptr_t)(addr));读 reg32(addr),写 reg32(addr)=value。 volatile 保证实际访问;还需平台保证地址有效、宽度和对齐正确。"
    },
    {
      "id": "q-2f0082615ae1",
      "source": {
        "file": "1.凌云笔试自查--C语言.pdf",
        "page": 10,
        "anchor": null
      },
      "topic": "C语言",
      "section": "笔试开放题",
      "number": null,
      "title": "写一个标准宏,这个宏输入两个参数并返回较小的一个。",
      "stem": "写一个标准宏,这个宏输入两个参数并返回较小的一个。",
      "prompt": "写一个标准宏,这个宏输入两个参数并返回较小的一个。",
      "choices": [],
      "answer": {
        "display": "#define MIN(a,b) (((a)<(b))?(a):(b))",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "括号能避免优先级问题，但 a 或 b 可能被求值两次；有副作用的实参应改用 inline 函数或编译器扩展的单次求值写法。",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-f2a6599462/section/aa37d28582/q/q-2f0082615ae1",
      "parseWarnings": [
        "文末无答案分隔符，按独立行拆分，需人工核对"
      ],
      "searchText": "c语言 笔试开放题 写一个标准宏,这个宏输入两个参数并返回较小的一个。 写一个标准宏,这个宏输入两个参数并返回较小的一个。 #define min(a,b) (((a)<(b))?(a):(b)) 括号能避免优先级问题,但 a 或 b 可能被求值两次;有副作用的实参应改用 inline 函数或编译器扩展的单次求值写法。"
    },
    {
      "id": "q-f0226cfccdee",
      "source": {
        "file": "1.凌云笔试自查--C语言.pdf",
        "page": 10,
        "anchor": null
      },
      "topic": "C语言",
      "section": "笔试开放题",
      "number": null,
      "title": "用宏表明 1 年中有多少秒(忽略闰年)。",
      "stem": "用宏表明 1 年中有多少秒(忽略闰年)。",
      "prompt": "用宏表明 1 年中有多少秒(忽略闰年)。",
      "choices": [],
      "answer": {
        "display": "#define SECONDS_PER_YEAR (365UL*24UL*60UL*60UL)",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "结果为 31536000；UL 避免在较窄 int 实现中间乘法溢出。",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-f2a6599462/section/aa37d28582/q/q-f0226cfccdee",
      "parseWarnings": [
        "文末无答案分隔符，按独立行拆分，需人工核对"
      ],
      "searchText": "c语言 笔试开放题 用宏表明 1 年中有多少秒(忽略闰年)。 用宏表明 1 年中有多少秒(忽略闰年)。 #define seconds_per_year (365ul*24ul*60ul*60ul) 结果为 31536000;ul 避免在较窄 int 实现中间乘法溢出。"
    },
    {
      "id": "q-b7b81bb51f07",
      "source": {
        "file": "1.凌云笔试自查--C语言.pdf",
        "page": 10,
        "anchor": null
      },
      "topic": "C语言",
      "section": "笔试开放题",
      "number": null,
      "title": "用一句 C 语言把 0x2000 地址处的整型变量第 7 位置 1,其他位不变。",
      "stem": "用一句 C 语言把 0x2000 地址处的整型变量第 7 位置 1,其他位不变。",
      "prompt": "用一句 C 语言把 0x2000 地址处的整型变量第 7 位置 1,其他位不变。",
      "choices": [],
      "answer": {
        "display": "*(volatile uint32_t *)(uintptr_t)0x2000 |= (UINT32_C(1)<<7);",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "题目按最低位为第 0 位理解；若“第 7 位”按人类从 1 数起，则应移 6 位，必须先约定。",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-f2a6599462/section/aa37d28582/q/q-b7b81bb51f07",
      "parseWarnings": [
        "文末无答案分隔符，按独立行拆分，需人工核对"
      ],
      "searchText": "c语言 笔试开放题 用一句 c 语言把 0x2000 地址处的整型变量第 7 位置 1,其他位不变。 用一句 c 语言把 0x2000 地址处的整型变量第 7 位置 1,其他位不变。 *(volatile uint32_t *)(uintptr_t)0x2000 |= (uint32_c(1)<<7); 题目按最低位为第 0 位理解;若“第 7 位”按人类从 1 数起,则应移 6 位,必须先约定。"
    },
    {
      "id": "q-f33324293dd7",
      "source": {
        "file": "1.凌云笔试自查--C语言.pdf",
        "page": 10,
        "anchor": null
      },
      "topic": "C语言",
      "section": "笔试开放题",
      "number": null,
      "title": "写两个宏,分别把第 n 位设置为 1 或清零,不改变其他位。",
      "stem": "写两个宏,分别把第 n 位设置为 1 或清零,不改变其他位。",
      "prompt": "写两个宏,分别把第 n 位设置为 1 或清零,不改变其他位。",
      "choices": [],
      "answer": {
        "display": "#define SET_BIT(x,n) ((x)|=(UINT32_C(1)<<(n)))；#define CLR_BIT(x,n) ((x)&=~(UINT32_C(1)<<(n)))",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "n 必须小于类型位宽；宏会修改 x，实参必须是可修改左值。",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-f2a6599462/section/aa37d28582/q/q-f33324293dd7",
      "parseWarnings": [
        "文末无答案分隔符，按独立行拆分，需人工核对"
      ],
      "searchText": "c语言 笔试开放题 写两个宏,分别把第 n 位设置为 1 或清零,不改变其他位。 写两个宏,分别把第 n 位设置为 1 或清零,不改变其他位。 #define set_bit(x,n) ((x)|=(uint32_c(1)<<(n)));#define clr_bit(x,n) ((x)&=~(uint32_c(1)<<(n))) n 必须小于类型位宽;宏会修改 x,实参必须是可修改左值。"
    },
    {
      "id": "q-2973f0cbee57",
      "source": {
        "file": "1.凌云笔试自查--C语言.pdf",
        "page": 10,
        "anchor": null
      },
      "topic": "C语言",
      "section": "笔试开放题",
      "number": null,
      "title": "写两个宏,分别读取和设置 ARM 处理器(32 位)中的某个寄存器。",
      "stem": "写两个宏,分别读取和设置 ARM 处理器(32 位)中的某个寄存器。",
      "prompt": "写两个宏,分别读取和设置 ARM 处理器(32 位)中的某个寄存器。",
      "choices": [],
      "answer": {
        "display": "若指内存映射寄存器，可用 READ_REG(addr) REG32(addr) 和 WRITE_REG(addr,v) (REG32(addr)=(v))；若指 ARM 系统寄存器，必须用对应编译器 intrinsic 或内联汇编，不能用一个通用 C 宏。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-f2a6599462/section/aa37d28582/q/q-2973f0cbee57",
      "parseWarnings": [
        "文末无答案分隔符，按独立行拆分，需人工核对"
      ],
      "searchText": "c语言 笔试开放题 写两个宏,分别读取和设置 arm 处理器(32 位)中的某个寄存器。 写两个宏,分别读取和设置 arm 处理器(32 位)中的某个寄存器。 若指内存映射寄存器,可用 read_reg(addr) reg32(addr) 和 write_reg(addr,v) (reg32(addr)=(v));若指 arm 系统寄存器,必须用对应编译器 intrinsic 或内联汇编,不能用一个通用 c 宏。"
    },
    {
      "id": "q-8040fd2a2b3a",
      "source": {
        "file": "1.凌云笔试自查--C语言.pdf",
        "page": 10,
        "anchor": null
      },
      "topic": "C语言",
      "section": "笔试开放题",
      "number": null,
      "title": "用宏从已知结构体成员地址返回结构体首地址。",
      "stem": "用宏从已知结构体成员地址返回结构体首地址。",
      "prompt": "用宏从已知结构体成员地址返回结构体首地址。",
      "choices": [],
      "answer": {
        "display": "#define container_of(ptr,type,member) ((type *)((char *)(ptr)-offsetof(type,member)))",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "成员地址减去成员偏移得到结构体首地址；ptr 必须确实指向该 type 对象的 member。",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-f2a6599462/section/aa37d28582/q/q-8040fd2a2b3a",
      "parseWarnings": [
        "文末无答案分隔符，按独立行拆分，需人工核对"
      ],
      "searchText": "c语言 笔试开放题 用宏从已知结构体成员地址返回结构体首地址。 用宏从已知结构体成员地址返回结构体首地址。 #define container_of(ptr,type,member) ((type *)((char *)(ptr)-offsetof(type,member))) 成员地址减去成员偏移得到结构体首地址;ptr 必须确实指向该 type 对象的 member。"
    },
    {
      "id": "q-47ce5cdb1229",
      "source": {
        "file": "1.凌云笔试自查--C语言.pdf",
        "page": 10,
        "anchor": null
      },
      "topic": "C语言",
      "section": "笔试开放题",
      "number": null,
      "title": "说明宏与粘合剂 ## 的区别。",
      "stem": "说明宏与粘合剂 ## 的区别。",
      "prompt": "说明宏与粘合剂 ## 的区别。",
      "choices": [],
      "answer": {
        "display": "普通宏负责文本替换；## 是预处理器的 token-paste 运算符，把左右记号拼成一个新记号。# 则把宏参数字符串化。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "若要先展开参数再粘合，通常需要两层辅助宏。",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-f2a6599462/section/aa37d28582/q/q-47ce5cdb1229",
      "parseWarnings": [
        "文末无答案分隔符，按独立行拆分，需人工核对"
      ],
      "searchText": "c语言 笔试开放题 说明宏与粘合剂 ## 的区别。 说明宏与粘合剂 ## 的区别。 普通宏负责文本替换;## 是预处理器的 token-paste 运算符,把左右记号拼成一个新记号。# 则把宏参数字符串化。 若要先展开参数再粘合,通常需要两层辅助宏。"
    },
    {
      "id": "q-de4fcc14cbac",
      "source": {
        "file": "1.凌云面试自查--C语言.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "C语言",
      "section": "面试自测",
      "number": "1",
      "title": "static 关键字",
      "stem": "static 关键字",
      "prompt": "static 关键字",
      "choices": [],
      "answer": {
        "display": "函数内 static 变量只初始化一次、生命周期贯穿程序；文件作用域的 static 变量和函数只在本编译单元可见。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "static 改变的是存储期或链接属性，不等于线程安全。",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-cbd1c7c349/section/cd56d7e6db/q/q-de4fcc14cbac",
      "parseWarnings": [],
      "searchText": "c语言 面试自测 static 关键字 static 关键字 函数内 static 变量只初始化一次、生命周期贯穿程序;文件作用域的 static 变量和函数只在本编译单元可见。 static 改变的是存储期或链接属性,不等于线程安全。"
    },
    {
      "id": "q-73c36a2466aa",
      "source": {
        "file": "1.凌云面试自查--C语言.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "C语言",
      "section": "面试自测",
      "number": "2",
      "title": "inline 关键字",
      "stem": "inline 关键字",
      "prompt": "inline 关键字",
      "choices": [],
      "answer": {
        "display": "inline 是内联建议：编译器可把函数体展开到调用处以减少调用开销，但有权拒绝；它仍有类型检查，不能简单等同宏。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-cbd1c7c349/section/cd56d7e6db/q/q-73c36a2466aa",
      "parseWarnings": [],
      "searchText": "c语言 面试自测 inline 关键字 inline 关键字 inline 是内联建议:编译器可把函数体展开到调用处以减少调用开销,但有权拒绝;它仍有类型检查,不能简单等同宏。"
    },
    {
      "id": "q-11d2997b5aed",
      "source": {
        "file": "1.凌云面试自查--C语言.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "C语言",
      "section": "面试自测",
      "number": "3",
      "title": "volatile 关键字",
      "stem": "volatile 关键字",
      "prompt": "volatile 关键字",
      "choices": [],
      "answer": {
        "display": "volatile 要求每次访问都实际读写对象，常用于 MMIO、被中断或信号异步修改的对象。它不保证原子性、互斥或跨线程内存顺序。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "线程同步应使用原子操作、锁及相应内存序。",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-cbd1c7c349/section/cd56d7e6db/q/q-11d2997b5aed",
      "parseWarnings": [],
      "searchText": "c语言 面试自测 volatile 关键字 volatile 关键字 volatile 要求每次访问都实际读写对象,常用于 mmio、被中断或信号异步修改的对象。它不保证原子性、互斥或跨线程内存顺序。 线程同步应使用原子操作、锁及相应内存序。"
    },
    {
      "id": "q-64aaf98575b1",
      "source": {
        "file": "1.凌云面试自查--C语言.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "C语言",
      "section": "面试自测",
      "number": "4",
      "title": "const 关键字",
      "stem": "const 关键字",
      "prompt": "const 关键字",
      "choices": [],
      "answer": {
        "display": "const 表示通过该表达式不能修改对象。const int *p 是指向只读 int 的可变指针；int *const p 是不可改指向的指针；两处都有 const 则二者都不可改。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-cbd1c7c349/section/cd56d7e6db/q/q-64aaf98575b1",
      "parseWarnings": [],
      "searchText": "c语言 面试自测 const 关键字 const 关键字 const 表示通过该表达式不能修改对象。const int *p 是指向只读 int 的可变指针;int *const p 是不可改指向的指针;两处都有 const 则二者都不可改。"
    },
    {
      "id": "q-478726dfcb27",
      "source": {
        "file": "1.凌云面试自查--C语言.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "C语言",
      "section": "面试自测",
      "number": "5",
      "title": "typedef 与 define 的区别?",
      "stem": "typedef 与 define 的区别?",
      "prompt": "typedef 与 define 的区别?",
      "choices": [],
      "answer": {
        "display": "#define 是预处理阶段的文本替换，无类型和作用域语义；typedef 是编译阶段的类型别名，受作用域和类型系统约束。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "例如 #define P int* 后 P a,b 只有 a 是指针；typedef int *P 后 a、b 都是指针。",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-cbd1c7c349/section/cd56d7e6db/q/q-478726dfcb27",
      "parseWarnings": [],
      "searchText": "c语言 面试自测 typedef 与 define 的区别? typedef 与 define 的区别? #define 是预处理阶段的文本替换,无类型和作用域语义;typedef 是编译阶段的类型别名,受作用域和类型系统约束。 例如 #define p int* 后 p a,b 只有 a 是指针;typedef int *p 后 a、b 都是指针。"
    },
    {
      "id": "q-57d3b5c95568",
      "source": {
        "file": "1.凌云面试自查--C语言.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "C语言",
      "section": "面试自测",
      "number": "6",
      "title": "const 与 define 的比较",
      "stem": "const 与 define 的比较",
      "prompt": "const 与 define 的比较",
      "choices": [],
      "answer": {
        "display": "const 对象有类型、作用域，可被编译器检查和调试；宏常量只是文本替换。定义有类型的常量优先 const，需要条件编译或拼接时才用宏。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-cbd1c7c349/section/cd56d7e6db/q/q-57d3b5c95568",
      "parseWarnings": [],
      "searchText": "c语言 面试自测 const 与 define 的比较 const 与 define 的比较 const 对象有类型、作用域,可被编译器检查和调试;宏常量只是文本替换。定义有类型的常量优先 const,需要条件编译或拼接时才用宏。"
    },
    {
      "id": "q-ec55284836af",
      "source": {
        "file": "1.凌云面试自查--C语言.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "C语言",
      "section": "面试自测",
      "number": "7",
      "title": "指针数组与数组指针",
      "stem": "指针数组与数组指针",
      "prompt": "指针数组与数组指针",
      "choices": [],
      "answer": {
        "display": "指针数组是“数组的元素都是指针”，如 int *a[10]；数组指针是“指向整个数组的指针”，如 int (*p)[10]。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "[] 优先级高于 *，括号决定 * 是否先和变量名结合。",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-cbd1c7c349/section/cd56d7e6db/q/q-ec55284836af",
      "parseWarnings": [],
      "searchText": "c语言 面试自测 指针数组与数组指针 指针数组与数组指针 指针数组是“数组的元素都是指针”,如 int *a[10];数组指针是“指向整个数组的指针”,如 int (*p)[10]。 [] 优先级高于 *,括号决定 * 是否先和变量名结合。"
    },
    {
      "id": "q-df08750dfb62",
      "source": {
        "file": "1.凌云面试自查--C语言.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "C语言",
      "section": "面试自测",
      "number": "8",
      "title": "能作为 switch 的参数是什么",
      "stem": "能作为 switch 的参数是什么",
      "prompt": "能作为 switch 的参数是什么",
      "choices": [],
      "answer": {
        "display": "C 的 switch 控制表达式必须是整数类型或枚举类型，经过整数提升；不能直接使用 float、double、字符串或结构体。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-cbd1c7c349/section/cd56d7e6db/q/q-df08750dfb62",
      "parseWarnings": [],
      "searchText": "c语言 面试自测 能作为 switch 的参数是什么 能作为 switch 的参数是什么 c 的 switch 控制表达式必须是整数类型或枚举类型,经过整数提升;不能直接使用 float、double、字符串或结构体。"
    },
    {
      "id": "q-788a98f2ec24",
      "source": {
        "file": "1.凌云面试自查--C语言.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "C语言",
      "section": "面试自测",
      "number": "9",
      "title": "局部变量能不能和全局变量重名",
      "stem": "局部变量能不能和全局变量重名",
      "prompt": "局部变量能不能和全局变量重名",
      "choices": [],
      "answer": {
        "display": "可以重名。局部变量会遮蔽同名全局变量；C 没有 C++ 的 :: 运算符，若仍要访问全局变量，应避免重名或通过其他接口暴露。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-cbd1c7c349/section/cd56d7e6db/q/q-788a98f2ec24",
      "parseWarnings": [],
      "searchText": "c语言 面试自测 局部变量能不能和全局变量重名 局部变量能不能和全局变量重名 可以重名。局部变量会遮蔽同名全局变量;c 没有 c++ 的 :: 运算符,若仍要访问全局变量,应避免重名或通过其他接口暴露。"
    },
    {
      "id": "q-8ce7a15a6f07",
      "source": {
        "file": "1.凌云面试自查--C语言.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "C语言",
      "section": "面试自测",
      "number": "10",
      "title": "extern 的作用和 extern “c” 的作用",
      "stem": "extern 的作用和 extern “c” 的作用",
      "prompt": "extern 的作用和 extern “c” 的作用",
      "choices": [],
      "answer": {
        "display": "extern 声明对象或函数在别处定义；extern \"C\" 是 C++ 的语言链接说明，禁止 C++ 名字修饰以便与 C 目标文件链接。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-cbd1c7c349/section/cd56d7e6db/q/q-8ce7a15a6f07",
      "parseWarnings": [],
      "searchText": "c语言 面试自测 extern 的作用和 extern “c” 的作用 extern 的作用和 extern “c” 的作用 extern 声明对象或函数在别处定义;extern \"c\" 是 c++ 的语言链接说明,禁止 c++ 名字修饰以便与 c 目标文件链接。"
    },
    {
      "id": "q-fcde85bf09ba",
      "source": {
        "file": "1.凌云面试自查--C语言.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "C语言",
      "section": "面试自测",
      "number": "11",
      "title": "如何引用一个已经定义过的全局变量?",
      "stem": "如何引用一个已经定义过的全局变量?",
      "prompt": "如何引用一个已经定义过的全局变量?",
      "choices": [],
      "answer": {
        "display": "在使用处写与定义一致的 extern 声明，通常放进头文件；全局变量只在一个 .c 文件里真正定义。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-cbd1c7c349/section/cd56d7e6db/q/q-fcde85bf09ba",
      "parseWarnings": [],
      "searchText": "c语言 面试自测 如何引用一个已经定义过的全局变量? 如何引用一个已经定义过的全局变量? 在使用处写与定义一致的 extern 声明,通常放进头文件;全局变量只在一个 .c 文件里真正定义。"
    },
    {
      "id": "q-6abadc5eeb31",
      "source": {
        "file": "1.凌云面试自查--C语言.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "C语言",
      "section": "面试自测",
      "number": "12",
      "title": "如何让 C 代码被 C++ 调用?",
      "stem": "如何让 C 代码被 C++ 调用?",
      "prompt": "如何让 C 代码被 C++ 调用?",
      "choices": [],
      "answer": {
        "display": "C++ 侧按 C 语言链接声明 C 接口：在头文件中用 #ifdef __cplusplus / extern \"C\" { ... } / #endif 包裹函数声明。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-cbd1c7c349/section/cd56d7e6db/q/q-6abadc5eeb31",
      "parseWarnings": [],
      "searchText": "c语言 面试自测 如何让 c 代码被 c++ 调用? 如何让 c 代码被 c++ 调用? c++ 侧按 c 语言链接声明 c 接口:在头文件中用 #ifdef __cplusplus / extern \"c\" { ... } / #endif 包裹函数声明。"
    },
    {
      "id": "q-a6012b9fb721",
      "source": {
        "file": "1.凌云面试自查--C语言.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "C语言",
      "section": "面试自测",
      "number": "13",
      "title": "全局变量可不可以被定义在被多个 .c 文件包含的头文件 中?",
      "stem": "全局变量可不可以被定义在被多个 .c 文件包含的头文件\n中?",
      "prompt": "全局变量可不可以被定义在被多个 .c 文件包含的头文件\n中?",
      "choices": [],
      "answer": {
        "display": "通常不可以在公共头文件中定义普通全局变量，否则每个包含它的 .c 都产生定义并导致重复符号。应在头文件 extern 声明，在一个 .c 中定义。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-cbd1c7c349/section/cd56d7e6db/q/q-a6012b9fb721",
      "parseWarnings": [],
      "searchText": "c语言 面试自测 全局变量可不可以被定义在被多个 .c 文件包含的头文件 中? 全局变量可不可以被定义在被多个 .c 文件包含的头文件 中? 通常不可以在公共头文件中定义普通全局变量,否则每个包含它的 .c 都产生定义并导致重复符号。应在头文件 extern 声明,在一个 .c 中定义。"
    },
    {
      "id": "q-c7b065ff4cbf",
      "source": {
        "file": "1.凌云面试自查--C语言.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "C语言",
      "section": "面试自测",
      "number": "14",
      "title": "语句 for( ; 1 ; ) 有什么问题? 它是什么意思?",
      "stem": "语句 for( ; 1 ; ) 有什么问题? 它是什么意思?",
      "prompt": "语句 for( ; 1 ; ) 有什么问题? 它是什么意思?",
      "choices": [],
      "answer": {
        "display": "语法合法，条件恒为真，表示无限循环；只有 break、return、goto、异常终止或外部干预才能退出。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-cbd1c7c349/section/cd56d7e6db/q/q-c7b065ff4cbf",
      "parseWarnings": [],
      "searchText": "c语言 面试自测 语句 for( ; 1 ; ) 有什么问题? 它是什么意思? 语句 for( ; 1 ; ) 有什么问题? 它是什么意思? 语法合法,条件恒为真,表示无限循环;只有 break、return、goto、异常终止或外部干预才能退出。"
    },
    {
      "id": "q-566ec163d8ef",
      "source": {
        "file": "1.凌云面试自查--C语言.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "C语言",
      "section": "面试自测",
      "number": "15",
      "title": "do......while 和 while......do 有什么区别?",
      "stem": "do......while 和 while......do 有什么区别?",
      "prompt": "do......while 和 while......do 有什么区别?",
      "choices": [],
      "answer": {
        "display": "while 先判断条件，循环体可能一次也不执行；do...while 先执行循环体再判断，因此至少执行一次。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-cbd1c7c349/section/cd56d7e6db/q/q-566ec163d8ef",
      "parseWarnings": [],
      "searchText": "c语言 面试自测 do......while 和 while......do 有什么区别? do......while 和 while......do 有什么区别? while 先判断条件,循环体可能一次也不执行;do...while 先执行循环体再判断,因此至少执行一次。"
    },
    {
      "id": "q-8cf68d7e9471",
      "source": {
        "file": "1.凌云面试自查--C语言.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "C语言",
      "section": "面试自测",
      "number": "16",
      "title": "简述头文件的作用 , 如何解决头文件重复包含导致的问 题?",
      "stem": "简述头文件的作用 , 如何解决头文件重复包含导致的问\n题?",
      "prompt": "简述头文件的作用 , 如何解决头文件重复包含导致的问\n题?",
      "choices": [],
      "answer": {
        "display": "头文件用于共享函数声明、类型、宏和常量接口。用 include guard（#ifndef/#define/#endif）或 #pragma once 防止重复包含。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-cbd1c7c349/section/cd56d7e6db/q/q-8cf68d7e9471",
      "parseWarnings": [],
      "searchText": "c语言 面试自测 简述头文件的作用 , 如何解决头文件重复包含导致的问 题? 简述头文件的作用 , 如何解决头文件重复包含导致的问 题? 头文件用于共享函数声明、类型、宏和常量接口。用 include guard(#ifndef/#define/#endif)或 #pragma once 防止重复包含。"
    },
    {
      "id": "q-32f93b9eefd1",
      "source": {
        "file": "1.凌云面试自查--C语言.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "C语言",
      "section": "面试自测",
      "number": "17",
      "title": "#include<> 和 include\"\" 有什么区别",
      "stem": "#include<> 和 include\"\" 有什么区别",
      "prompt": "#include<> 和 include\"\" 有什么区别",
      "choices": [],
      "answer": {
        "display": "#include \"x.h\" 通常先查当前文件或项目目录，再查系统路径；#include <x.h> 通常直接查编译器配置的系统/显式包含路径。确切顺序由实现和编译选项决定。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-cbd1c7c349/section/cd56d7e6db/q/q-32f93b9eefd1",
      "parseWarnings": [],
      "searchText": "c语言 面试自测 #include<> 和 include\"\" 有什么区别 #include<> 和 include\"\" 有什么区别 #include \"x.h\" 通常先查当前文件或项目目录,再查系统路径;#include <x.h> 通常直接查编译器配置的系统/显式包含路径。确切顺序由实现和编译选项决定。"
    },
    {
      "id": "q-e87fbd8cf2e9",
      "source": {
        "file": "1.凌云面试自查--C语言.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "C语言",
      "section": "面试自测",
      "number": "18",
      "title": "函数指针怎么使用?",
      "stem": "函数指针怎么使用?",
      "prompt": "函数指针怎么使用?",
      "choices": [],
      "answer": {
        "display": "按返回值和参数声明，例如 int (*op)(int,int)=add；调用 op(1,2)。typedef int (*op_t)(int,int) 可简化声明。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-cbd1c7c349/section/cd56d7e6db/q/q-e87fbd8cf2e9",
      "parseWarnings": [],
      "searchText": "c语言 面试自测 函数指针怎么使用? 函数指针怎么使用? 按返回值和参数声明,例如 int (*op)(int,int)=add;调用 op(1,2)。typedef int (*op_t)(int,int) 可简化声明。"
    },
    {
      "id": "q-8fa2c1aae45a",
      "source": {
        "file": "1.凌云面试自查--C语言.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "C语言",
      "section": "面试自测",
      "number": "19",
      "title": "什么是回调函数 ? 为什么要使用回调函数 ?",
      "stem": "什么是回调函数 ? 为什么要使用回调函数 ?",
      "prompt": "什么是回调函数 ? 为什么要使用回调函数 ?",
      "choices": [],
      "answer": {
        "display": "回调是把函数指针连同必要上下文交给另一模块，由对方在事件发生时反向调用。它能解耦框架与具体处理逻辑，常用于中断、驱动完成通知和状态机。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-cbd1c7c349/section/cd56d7e6db/q/q-8fa2c1aae45a",
      "parseWarnings": [],
      "searchText": "c语言 面试自测 什么是回调函数 ? 为什么要使用回调函数 ? 什么是回调函数 ? 为什么要使用回调函数 ? 回调是把函数指针连同必要上下文交给另一模块,由对方在事件发生时反向调用。它能解耦框架与具体处理逻辑,常用于中断、驱动完成通知和状态机。"
    },
    {
      "id": "q-919c4fc967c9",
      "source": {
        "file": "1.凌云面试自查--C语言.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "C语言",
      "section": "面试自测",
      "number": "20",
      "title": "堆栈的区别",
      "stem": "堆栈的区别",
      "prompt": "堆栈的区别",
      "choices": [],
      "answer": {
        "display": "栈由编译器/运行时按调用自动管理，快但容量有限；堆由 malloc/free 动态管理，容量较大但有失败、碎片和泄漏风险。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-cbd1c7c349/section/cd56d7e6db/q/q-919c4fc967c9",
      "parseWarnings": [],
      "searchText": "c语言 面试自测 堆栈的区别 堆栈的区别 栈由编译器/运行时按调用自动管理,快但容量有限;堆由 malloc/free 动态管理,容量较大但有失败、碎片和泄漏风险。"
    },
    {
      "id": "q-a62e7f3ff5e3",
      "source": {
        "file": "1.凌云面试自查--C语言.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "C语言",
      "section": "面试自测",
      "number": "21",
      "title": "堆中的内存碎片",
      "stem": "堆中的内存碎片",
      "prompt": "堆中的内存碎片",
      "choices": [],
      "answer": {
        "display": "堆碎片包括外部碎片（空闲块分散，合计够但没有连续大块）和内部碎片（分配块内浪费）。可用内存池、固定块、复用对象和减少小块频繁分配缓解。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-cbd1c7c349/section/cd56d7e6db/q/q-a62e7f3ff5e3",
      "parseWarnings": [],
      "searchText": "c语言 面试自测 堆中的内存碎片 堆中的内存碎片 堆碎片包括外部碎片(空闲块分散,合计够但没有连续大块)和内部碎片(分配块内浪费)。可用内存池、固定块、复用对象和减少小块频繁分配缓解。"
    },
    {
      "id": "q-bc180f610b4c",
      "source": {
        "file": "1.凌云面试自查--C语言.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "C语言",
      "section": "面试自测",
      "number": "22",
      "title": "堆栈溢出一般是由什么原因导致 ?",
      "stem": "堆栈溢出一般是由什么原因导致 ?",
      "prompt": "堆栈溢出一般是由什么原因导致 ?",
      "choices": [],
      "answer": {
        "display": "常见原因是无限/过深递归、栈上大数组、调用层次过深、中断嵌套过多或任务栈配置过小；越界写也可能破坏栈。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-cbd1c7c349/section/cd56d7e6db/q/q-bc180f610b4c",
      "parseWarnings": [],
      "searchText": "c语言 面试自测 堆栈溢出一般是由什么原因导致 ? 堆栈溢出一般是由什么原因导致 ? 常见原因是无限/过深递归、栈上大数组、调用层次过深、中断嵌套过多或任务栈配置过小;越界写也可能破坏栈。"
    },
    {
      "id": "q-bc05bedf7b84",
      "source": {
        "file": "1.凌云面试自查--C语言.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "C语言",
      "section": "面试自测",
      "number": "23",
      "title": "内存泄漏",
      "stem": "内存泄漏",
      "prompt": "内存泄漏",
      "choices": [],
      "answer": {
        "display": "内存泄漏是已分配资源失去可达引用却未释放，长期运行会耗尽内存。用明确所有权、统一清理路径、工具检查和资源封装避免。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-cbd1c7c349/section/cd56d7e6db/q/q-bc05bedf7b84",
      "parseWarnings": [],
      "searchText": "c语言 面试自测 内存泄漏 内存泄漏 内存泄漏是已分配资源失去可达引用却未释放,长期运行会耗尽内存。用明确所有权、统一清理路径、工具检查和资源封装避免。"
    },
    {
      "id": "q-fe00ab7a8eca",
      "source": {
        "file": "1.凌云面试自查--C语言.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "C语言",
      "section": "面试自测",
      "number": "24",
      "title": "含参数的宏与函数的优缺点",
      "stem": "含参数的宏与函数的优缺点",
      "prompt": "含参数的宏与函数的优缺点",
      "choices": [],
      "answer": {
        "display": "带参宏无调用开销且可适配多种类型，但无类型检查、参数可能被重复求值且调试困难；函数类型安全、只求值一次、可调试，编译器还可内联。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-cbd1c7c349/section/cd56d7e6db/q/q-fe00ab7a8eca",
      "parseWarnings": [],
      "searchText": "c语言 面试自测 含参数的宏与函数的优缺点 含参数的宏与函数的优缺点 带参宏无调用开销且可适配多种类型,但无类型检查、参数可能被重复求值且调试困难;函数类型安全、只求值一次、可调试,编译器还可内联。"
    },
    {
      "id": "q-ab525f343b29",
      "source": {
        "file": "1.凌云面试自查--C语言.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "C语言",
      "section": "面试自测",
      "number": "25",
      "title": "C 语言十进制数换成二进制数",
      "stem": "C 语言十进制数换成二进制数",
      "prompt": "C 语言十进制数换成二进制数",
      "choices": [],
      "answer": {
        "display": "对无符号数可循环取最低位 n&1 后右移，逆序输出；也可从最高有效位向低位逐位用 (n>>i)&1 输出。负数要先明确是显示绝对值还是补码。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-cbd1c7c349/section/cd56d7e6db/q/q-ab525f343b29",
      "parseWarnings": [],
      "searchText": "c语言 面试自测 c 语言十进制数换成二进制数 c 语言十进制数换成二进制数 对无符号数可循环取最低位 n&1 后右移,逆序输出;也可从最高有效位向低位逐位用 (n>>i)&1 输出。负数要先明确是显示绝对值还是补码。"
    },
    {
      "id": "q-864cbf6a8f7b",
      "source": {
        "file": "1.凌云面试自查--C语言.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "C语言",
      "section": "面试自测",
      "number": "26",
      "title": "C 语言的标准库是干什么的 ?",
      "stem": "C 语言的标准库是干什么的 ?",
      "prompt": "C 语言的标准库是干什么的 ?",
      "choices": [],
      "answer": {
        "display": "C 标准库提供跨平台的通用接口，如内存、字符串、文件 I/O、数学、时间、断言和可变参数；具体实现可封装系统调用，也可在裸机库中实现。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-cbd1c7c349/section/cd56d7e6db/q/q-864cbf6a8f7b",
      "parseWarnings": [],
      "searchText": "c语言 面试自测 c 语言的标准库是干什么的 ? c 语言的标准库是干什么的 ? c 标准库提供跨平台的通用接口,如内存、字符串、文件 i/o、数学、时间、断言和可变参数;具体实现可封装系统调用,也可在裸机库中实现。"
    },
    {
      "id": "q-e1e2430e1184",
      "source": {
        "file": "1.凌云面试自查--C语言.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "C语言",
      "section": "面试自测",
      "number": "27",
      "title": "系统调用与库函数的区别?",
      "stem": "系统调用与库函数的区别?",
      "prompt": "系统调用与库函数的区别?",
      "choices": [],
      "answer": {
        "display": "系统调用是用户态进入内核请求服务的受控入口，涉及特权级切换；库函数是用户态 API，可能纯用户态实现，也可能最终调用系统调用。printf 是库函数，通常最终经 write 输出。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-cbd1c7c349/section/cd56d7e6db/q/q-e1e2430e1184",
      "parseWarnings": [],
      "searchText": "c语言 面试自测 系统调用与库函数的区别? 系统调用与库函数的区别? 系统调用是用户态进入内核请求服务的受控入口,涉及特权级切换;库函数是用户态 api,可能纯用户态实现,也可能最终调用系统调用。printf 是库函数,通常最终经 write 输出。"
    },
    {
      "id": "q-10322e03c721",
      "source": {
        "file": "1.凌云面试自查--C语言.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "C语言",
      "section": "面试自测",
      "number": "28",
      "title": "描述一下 C 程序编程的过程?",
      "stem": "描述一下 C 程序编程的过程?",
      "prompt": "描述一下 C 程序编程的过程?",
      "choices": [],
      "answer": {
        "display": "源文件依次经过预处理、编译、汇编、链接生成可执行文件；运行时由加载器装载、重定位并从启动入口进入，随后调用 main。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-cbd1c7c349/section/cd56d7e6db/q/q-10322e03c721",
      "parseWarnings": [],
      "searchText": "c语言 面试自测 描述一下 c 程序编程的过程? 描述一下 c 程序编程的过程? 源文件依次经过预处理、编译、汇编、链接生成可执行文件;运行时由加载器装载、重定位并从启动入口进入,随后调用 main。"
    },
    {
      "id": "q-bfd3de0640fa",
      "source": {
        "file": "1.凌云面试自查--C语言.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "C语言",
      "section": "面试自测",
      "number": "29",
      "title": "什么是预编译 , 何时需要预编译 ?",
      "stem": "什么是预编译 , 何时需要预编译 ?",
      "prompt": "什么是预编译 , 何时需要预编译 ?",
      "choices": [],
      "answer": {
        "display": "若指预处理，就是展开 #include、宏和条件编译，gcc -E 可查看；当接口依赖宏或平台条件时会用到。预编译头则是把稳定且庞大的头文件预先编译以缩短构建时间，两者不要混淆。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-cbd1c7c349/section/cd56d7e6db/q/q-bfd3de0640fa",
      "parseWarnings": [],
      "searchText": "c语言 面试自测 什么是预编译 , 何时需要预编译 ? 什么是预编译 , 何时需要预编译 ? 若指预处理,就是展开 #include、宏和条件编译,gcc -e 可查看;当接口依赖宏或平台条件时会用到。预编译头则是把稳定且庞大的头文件预先编译以缩短构建时间,两者不要混淆。"
    },
    {
      "id": "q-6bef715581ef",
      "source": {
        "file": "1.凌云面试自查--C语言.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "C语言",
      "section": "面试自测",
      "number": "30",
      "title": "讲一下 gcc 常见选项 , 哪些是编译选项 , 哪些是链接选项 ?",
      "stem": "讲一下 gcc 常见选项 , 哪些是编译选项 , 哪些是链接选项 ?",
      "prompt": "讲一下 gcc 常见选项 , 哪些是编译选项 , 哪些是链接选项 ?",
      "choices": [],
      "answer": {
        "display": "常用编译选项：-Wall/-Wextra、-O0/-O2/-Os、-g、-I、-D、-std、-c；常用链接选项：-L、-l、-static、-shared、-Wl,...。-E/-S/-c 可停在预处理/汇编/目标文件阶段。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-cbd1c7c349/section/cd56d7e6db/q/q-6bef715581ef",
      "parseWarnings": [],
      "searchText": "c语言 面试自测 讲一下 gcc 常见选项 , 哪些是编译选项 , 哪些是链接选项 ? 讲一下 gcc 常见选项 , 哪些是编译选项 , 哪些是链接选项 ? 常用编译选项:-wall/-wextra、-o0/-o2/-os、-g、-i、-d、-std、-c;常用链接选项:-l、-l、-static、-shared、-wl,...。-e/-s/-c 可停在预处理/汇编/目标文件阶段。"
    },
    {
      "id": "q-d1db1df7673f",
      "source": {
        "file": "1.凌云面试自查--C语言.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "C语言",
      "section": "面试自测",
      "number": "31",
      "title": "什么是静态库 , 什么是动态库 , 他们怎么使用 , 有什么区 别?",
      "stem": "什么是静态库 , 什么是动态库 , 他们怎么使用 , 有什么区\n别?",
      "prompt": "什么是静态库 , 什么是动态库 , 他们怎么使用 , 有什么区\n别?",
      "choices": [],
      "answer": {
        "display": "静态库 .a 在链接时把所需目标代码复制进可执行文件；动态库 .so 在装载/运行时解析，可被多个进程共享。创建常用 ar rcs 和 gcc -shared -fPIC；链接都可用 -L 路径 -l库名。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-cbd1c7c349/section/cd56d7e6db/q/q-d1db1df7673f",
      "parseWarnings": [],
      "searchText": "c语言 面试自测 什么是静态库 , 什么是动态库 , 他们怎么使用 , 有什么区 别? 什么是静态库 , 什么是动态库 , 他们怎么使用 , 有什么区 别? 静态库 .a 在链接时把所需目标代码复制进可执行文件;动态库 .so 在装载/运行时解析,可被多个进程共享。创建常用 ar rcs 和 gcc -shared -fpic;链接都可用 -l 路径 -l库名。"
    },
    {
      "id": "q-d5aeeb8229c2",
      "source": {
        "file": "1.凌云面试自查--C语言.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "C语言",
      "section": "面试自测",
      "number": "32",
      "title": "什么是野指针 , 怎么避免 ?",
      "stem": "什么是野指针 , 怎么避免 ?",
      "prompt": "什么是野指针 , 怎么避免 ?",
      "choices": [],
      "answer": {
        "display": "野指针是未初始化、已释放后仍使用或指向已失效栈对象的指针。初始化为 NULL、明确所有权、free 后置 NULL、避免返回局部地址并做生命周期审查。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-cbd1c7c349/section/cd56d7e6db/q/q-d5aeeb8229c2",
      "parseWarnings": [],
      "searchText": "c语言 面试自测 什么是野指针 , 怎么避免 ? 什么是野指针 , 怎么避免 ? 野指针是未初始化、已释放后仍使用或指向已失效栈对象的指针。初始化为 null、明确所有权、free 后置 null、避免返回局部地址并做生命周期审查。"
    },
    {
      "id": "q-4774d50ef482",
      "source": {
        "file": "1.凌云面试自查--C语言.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "C语言",
      "section": "面试自测",
      "number": "33",
      "title": "sizeof() 与 strlen() 的区别 , sizeof() 是函数吗 ?",
      "stem": "sizeof() 与 strlen() 的区别 , sizeof() 是函数吗 ?",
      "prompt": "sizeof() 与 strlen() 的区别 , sizeof() 是函数吗 ?",
      "choices": [],
      "answer": {
        "display": "sizeof 是运算符，求类型或对象所占字节数，数组场景通常编译期确定；strlen 是函数，运行时扫描到首个 \\0，返回字符数且不含终止符。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-cbd1c7c349/section/cd56d7e6db/q/q-4774d50ef482",
      "parseWarnings": [],
      "searchText": "c语言 面试自测 sizeof() 与 strlen() 的区别 , sizeof() 是函数吗 ? sizeof() 与 strlen() 的区别 , sizeof() 是函数吗 ? sizeof 是运算符,求类型或对象所占字节数,数组场景通常编译期确定;strlen 是函数,运行时扫描到首个 \\0,返回字符数且不含终止符。"
    },
    {
      "id": "q-b18a86646e88",
      "source": {
        "file": "1.凌云面试自查--C语言.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "C语言",
      "section": "面试自测",
      "number": "34",
      "title": "结构与联合有和区别?",
      "stem": "结构与联合有和区别?",
      "prompt": "结构与联合有和区别?",
      "choices": [],
      "answer": {
        "display": "struct 各成员各占存储空间，通常可同时有效；union 各成员共享同一块存储，大小至少容纳最大成员，写一个成员后通常只能按有效成员解释。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-cbd1c7c349/section/cd56d7e6db/q/q-b18a86646e88",
      "parseWarnings": [],
      "searchText": "c语言 面试自测 结构与联合有和区别? 结构与联合有和区别? struct 各成员各占存储空间,通常可同时有效;union 各成员共享同一块存储,大小至少容纳最大成员,写一个成员后通常只能按有效成员解释。"
    },
    {
      "id": "q-93e891ffe630",
      "source": {
        "file": "1.凌云面试自查--C语言.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "C语言",
      "section": "面试自测",
      "number": "35",
      "title": "什么是大 / 小端字节序 , 如何判断 ?",
      "stem": "什么是大 / 小端字节序 , 如何判断 ?",
      "prompt": "什么是大 / 小端字节序 , 如何判断 ?",
      "choices": [],
      "answer": {
        "display": "大端把最高有效字节放低地址，小端把最低有效字节放低地址。可令 uint32_t x=1，再读取 *(uint8_t*)&x：为 1 是小端，为 0 是大端。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-cbd1c7c349/section/cd56d7e6db/q/q-93e891ffe630",
      "parseWarnings": [],
      "searchText": "c语言 面试自测 什么是大 / 小端字节序 , 如何判断 ? 什么是大 / 小端字节序 , 如何判断 ? 大端把最高有效字节放低地址,小端把最低有效字节放低地址。可令 uint32_t x=1,再读取 *(uint8_t*)&x:为 1 是小端,为 0 是大端。"
    },
    {
      "id": "q-3ac2bca63b3f",
      "source": {
        "file": "1.凌云面试自查--C语言.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "C语言",
      "section": "面试自测",
      "number": "36",
      "title": "什么是字节对齐 ? 为什么存在字节对齐 ?",
      "stem": "什么是字节对齐 ? 为什么存在字节对齐 ?",
      "prompt": "什么是字节对齐 ? 为什么存在字节对齐 ?",
      "choices": [],
      "answer": {
        "display": "对齐是把对象地址放在其类型要求的边界上。这样 CPU 可用更少的总线/内存访问完成读写；未对齐在一些架构上变慢，甚至触发异常。结构体因此可能含填充。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-cbd1c7c349/section/cd56d7e6db/q/q-3ac2bca63b3f",
      "parseWarnings": [],
      "searchText": "c语言 面试自测 什么是字节对齐 ? 为什么存在字节对齐 ? 什么是字节对齐 ? 为什么存在字节对齐 ? 对齐是把对象地址放在其类型要求的边界上。这样 cpu 可用更少的总线/内存访问完成读写;未对齐在一些架构上变慢,甚至触发异常。结构体因此可能含填充。"
    },
    {
      "id": "q-c39ab1bc6a96",
      "source": {
        "file": "1.凌云面试自查--C语言.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "C语言",
      "section": "面试自测",
      "number": "37",
      "title": "Linux 32 位系统 , 结构体对齐 , 如果按照一字节对齐怎么 做 ?",
      "stem": "Linux 32 位系统 , 结构体对齐 , 如果按照一字节对齐怎么\n做 ?",
      "prompt": "Linux 32 位系统 , 结构体对齐 , 如果按照一字节对齐怎么\n做 ?",
      "choices": [],
      "answer": {
        "display": "可用 #pragma pack(push,1) ... #pragma pack(pop)，GCC 也可在类型后加 __attribute__((packed))。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "强制一字节对齐可能导致低效或未对齐异常，解析协议时更稳妥的做法常是逐字段拷贝并处理端序。",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-cbd1c7c349/section/cd56d7e6db/q/q-c39ab1bc6a96",
      "parseWarnings": [],
      "searchText": "c语言 面试自测 linux 32 位系统 , 结构体对齐 , 如果按照一字节对齐怎么 做 ? linux 32 位系统 , 结构体对齐 , 如果按照一字节对齐怎么 做 ? 可用 #pragma pack(push,1) ... #pragma pack(pop),gcc 也可在类型后加 __attribute__((packed))。 强制一字节对齐可能导致低效或未对齐异常,解析协议时更稳妥的做法常是逐字段拷贝并处理端序。"
    },
    {
      "id": "q-9006636ef7bd",
      "source": {
        "file": "1.凌云面试自查--C语言.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "C语言",
      "section": "面试自测",
      "number": "38",
      "title": "内存分配的方式",
      "stem": "内存分配的方式",
      "prompt": "内存分配的方式",
      "choices": [],
      "answer": {
        "display": "按存储期可分为静态/全局区、函数调用栈和动态堆；Linux 还可通过 mmap 建立映射。选择依据是生命周期、大小、实时性和所有权。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-cbd1c7c349/section/cd56d7e6db/q/q-9006636ef7bd",
      "parseWarnings": [],
      "searchText": "c语言 面试自测 内存分配的方式 内存分配的方式 按存储期可分为静态/全局区、函数调用栈和动态堆;linux 还可通过 mmap 建立映射。选择依据是生命周期、大小、实时性和所有权。"
    },
    {
      "id": "q-c6bf7993d398",
      "source": {
        "file": "1.凌云面试自查--C语言.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "C语言",
      "section": "面试自测",
      "number": "39",
      "title": "C 程序的内存布局 ?",
      "stem": "C 程序的内存布局 ?",
      "prompt": "C 程序的内存布局 ?",
      "choices": [],
      "answer": {
        "display": "典型进程映像含 .text、.rodata、.data、.bss、堆、共享库/映射区和栈；实际地址受链接脚本、加载器及 ASLR 影响。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-cbd1c7c349/section/cd56d7e6db/q/q-c6bf7993d398",
      "parseWarnings": [],
      "searchText": "c语言 面试自测 c 程序的内存布局 ? c 程序的内存布局 ? 典型进程映像含 .text、.rodata、.data、.bss、堆、共享库/映射区和栈;实际地址受链接脚本、加载器及 aslr 影响。"
    },
    {
      "id": "q-f9b8b514b04f",
      "source": {
        "file": "1.凌云面试自查--C语言.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "C语言",
      "section": "面试自测",
      "number": "40",
      "title": "int, 浮点( float 和 double ) 类型与 0 怎么比较大小?",
      "stem": "int, 浮点( float 和 double ) 类型与 0 怎么比较大小?",
      "prompt": "int, 浮点( float 和 double ) 类型与 0 怎么比较大小?",
      "choices": [],
      "answer": {
        "display": "整数可直接与 0 比较；浮点判断“是否近似为 0”应按量纲选容差，如 fabs(x)<eps，不能机械使用固定 eps。判断正负通常可与 0.0 比，但 NaN 需另行处理。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-cbd1c7c349/section/cd56d7e6db/q/q-f9b8b514b04f",
      "parseWarnings": [],
      "searchText": "c语言 面试自测 int, 浮点( float 和 double ) 类型与 0 怎么比较大小? int, 浮点( float 和 double ) 类型与 0 怎么比较大小? 整数可直接与 0 比较;浮点判断“是否近似为 0”应按量纲选容差,如 fabs(x)<eps,不能机械使用固定 eps。判断正负通常可与 0.0 比,但 nan 需另行处理。"
    },
    {
      "id": "q-a0cce45c67b2",
      "source": {
        "file": "1.凌云面试自查--C语言.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "C语言",
      "section": "面试自测",
      "number": "41",
      "title": "C 每一个变量的地址是什么时候确认的",
      "stem": "C 每一个变量的地址是什么时候确认的",
      "prompt": "C 每一个变量的地址是什么时候确认的",
      "choices": [],
      "answer": {
        "display": "不同对象不同：全局/静态对象的相对地址在链接布局确定，装载时可能重定位；自动变量在函数调用建立栈帧时取得地址；动态对象在 malloc/mmap 成功时取得地址。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-cbd1c7c349/section/cd56d7e6db/q/q-a0cce45c67b2",
      "parseWarnings": [],
      "searchText": "c语言 面试自测 c 每一个变量的地址是什么时候确认的 c 每一个变量的地址是什么时候确认的 不同对象不同:全局/静态对象的相对地址在链接布局确定,装载时可能重定位;自动变量在函数调用建立栈帧时取得地址;动态对象在 malloc/mmap 成功时取得地址。"
    },
    {
      "id": "q-da8308462648",
      "source": {
        "file": "1.凌云面试自查--C语言.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "C语言",
      "section": "面试自测",
      "number": "42",
      "title": "malloc 的底层实现?",
      "stem": "malloc 的底层实现?",
      "prompt": "malloc 的底层实现?",
      "choices": [],
      "answer": {
        "display": "malloc 先从用户态分配器维护的空闲块中找合适 chunk，必要时通过 brk 或 mmap 向内核申请虚拟内存；free 通常先归还分配器并合并空闲块，不一定立即归还内核。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "不同 libc、阈值和算法不同，不能把 128KB 当成语言标准。",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-cbd1c7c349/section/cd56d7e6db/q/q-da8308462648",
      "parseWarnings": [],
      "searchText": "c语言 面试自测 malloc 的底层实现? malloc 的底层实现? malloc 先从用户态分配器维护的空闲块中找合适 chunk,必要时通过 brk 或 mmap 向内核申请虚拟内存;free 通常先归还分配器并合并空闲块,不一定立即归还内核。 不同 libc、阈值和算法不同,不能把 128kb 当成语言标准。"
    },
    {
      "id": "q-04265083620e",
      "source": {
        "file": "1.凌云面试自查--C语言.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "C语言",
      "section": "面试自测",
      "number": "43",
      "title": "位域是怎么表示 ? 位域如何定义 ? 在哪些地方使用?",
      "stem": "位域是怎么表示 ? 位域如何定义 ? 在哪些地方使用?",
      "prompt": "位域是怎么表示 ? 位域如何定义 ? 在哪些地方使用?",
      "choices": [],
      "answer": {
        "display": "位域写在结构体成员后，如 unsigned mode:3；常用于压缩标志。位域布局、顺序、对齐和跨边界行为多为实现定义，不宜直接映射网络协议或硬件寄存器，除非编译器/ABI 明确保证。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-cbd1c7c349/section/cd56d7e6db/q/q-04265083620e",
      "parseWarnings": [],
      "searchText": "c语言 面试自测 位域是怎么表示 ? 位域如何定义 ? 在哪些地方使用? 位域是怎么表示 ? 位域如何定义 ? 在哪些地方使用? 位域写在结构体成员后,如 unsigned mode:3;常用于压缩标志。位域布局、顺序、对齐和跨边界行为多为实现定义,不宜直接映射网络协议或硬件寄存器,除非编译器/abi 明确保证。"
    },
    {
      "id": "q-c0ccd3a1f4aa",
      "source": {
        "file": "1.凌云面试自查--C语言.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "C语言",
      "section": "面试自测",
      "number": "44",
      "title": "C 语言为什么从 main 函数开始执行",
      "stem": "C 语言为什么从 main 函数开始执行",
      "prompt": "C 语言为什么从 main 函数开始执行",
      "choices": [],
      "answer": {
        "display": "严格说程序并非从 main 开始：操作系统程序先进入 _start/运行库启动代码，嵌入式先执行复位处理、初始化内存和时钟，准备好运行环境后才调用 main。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-cbd1c7c349/section/cd56d7e6db/q/q-c0ccd3a1f4aa",
      "parseWarnings": [],
      "searchText": "c语言 面试自测 c 语言为什么从 main 函数开始执行 c 语言为什么从 main 函数开始执行 严格说程序并非从 main 开始:操作系统程序先进入 _start/运行库启动代码,嵌入式先执行复位处理、初始化内存和时钟,准备好运行环境后才调用 main。"
    },
    {
      "id": "q-c57b28081107",
      "source": {
        "file": "1.凌云面试自查--C语言.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "C语言",
      "section": "面试自测",
      "number": "45",
      "title": "C 语言 printf() 函数 参数怎么做到的不定长 ? ( 底层实现 )",
      "stem": "C 语言 printf() 函数 参数怎么做到的不定长 ? ( 底层实现 )",
      "prompt": "C 语言 printf() 函数 参数怎么做到的不定长 ? ( 底层实现 )",
      "choices": [],
      "answer": {
        "display": "printf 使用可变参数：声明中的 ... 接收额外实参，内部按格式串通过 stdarg.h 的 va_list、va_start、va_arg、va_end 逐个取值。格式与实参类型不匹配会产生未定义行为。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-cbd1c7c349/section/cd56d7e6db/q/q-c57b28081107",
      "parseWarnings": [],
      "searchText": "c语言 面试自测 c 语言 printf() 函数 参数怎么做到的不定长 ? ( 底层实现 ) c 语言 printf() 函数 参数怎么做到的不定长 ? ( 底层实现 ) printf 使用可变参数:声明中的 ... 接收额外实参,内部按格式串通过 stdarg.h 的 va_list、va_start、va_arg、va_end 逐个取值。格式与实参类型不匹配会产生未定义行为。"
    },
    {
      "id": "q-b0abe84b3691",
      "source": {
        "file": "1.凌云面试自查--C语言.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "C语言",
      "section": "面试自测",
      "number": "46",
      "title": "如何判断这个程序是 C 还是 C++ 编译的",
      "stem": "如何判断这个程序是 C 还是 C++ 编译的",
      "prompt": "如何判断这个程序是 C 还是 C++ 编译的",
      "choices": [],
      "answer": {
        "display": "预处理期检查 __cplusplus：C++ 编译器会定义它，C 编译器不会。示例：#ifdef __cplusplus。文件扩展名只能影响默认驱动选择，不能作为代码内可靠判断。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-cbd1c7c349/section/cd56d7e6db/q/q-b0abe84b3691",
      "parseWarnings": [],
      "searchText": "c语言 面试自测 如何判断这个程序是 c 还是 c++ 编译的 如何判断这个程序是 c 还是 c++ 编译的 预处理期检查 __cplusplus:c++ 编译器会定义它,c 编译器不会。示例:#ifdef __cplusplus。文件扩展名只能影响默认驱动选择,不能作为代码内可靠判断。"
    },
    {
      "id": "q-466a76dbbda4",
      "source": {
        "file": "1.凌云面试自查--C语言.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "C语言",
      "section": "面试自测",
      "number": "47",
      "title": "valgrind 是什么 ? 主要用来做什么 ?",
      "stem": "valgrind 是什么 ? 主要用来做什么 ?",
      "prompt": "valgrind 是什么 ? 主要用来做什么 ?",
      "choices": [],
      "answer": {
        "display": "Valgrind 是动态分析工具套件；Memcheck 可发现内存泄漏、越界、使用未初始化值、use-after-free 和 double free。通常以 -g 编译后运行 valgrind --leak-check=full ./程序。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-cbd1c7c349/section/cd56d7e6db/q/q-466a76dbbda4",
      "parseWarnings": [],
      "searchText": "c语言 面试自测 valgrind 是什么 ? 主要用来做什么 ? valgrind 是什么 ? 主要用来做什么 ? valgrind 是动态分析工具套件;memcheck 可发现内存泄漏、越界、使用未初始化值、use-after-free 和 double free。通常以 -g 编译后运行 valgrind --leak-check=full ./程序。"
    },
    {
      "id": "q-cd3163068a88",
      "source": {
        "file": "2.凌云笔试自查--C++.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "C++",
      "section": "笔试选择与填空",
      "number": null,
      "title": "以下关于类继承的说法中 , 错误的是 () 。",
      "stem": "以下关于类继承的说法中 , 错误的是 () 。",
      "prompt": "以下关于类继承的说法中 , 错误的是 () 。\nA 、在继承类中可以覆盖被继承类 ( 基类 ) 中的方法\nB 、通过类继承 , 在程序中可以复用基类的代码\nC 、在继承类中可以增加新代码\nD 、在继承类中不能定义与被继承类 ( 基类 ) 中的方法同名的方法",
      "choices": [
        {
          "key": "A",
          "text": "在继承类中可以覆盖被继承类 ( 基类 ) 中的方法"
        },
        {
          "key": "B",
          "text": "通过类继承 , 在程序中可以复用基类的代码"
        },
        {
          "key": "C",
          "text": "在继承类中可以增加新代码"
        },
        {
          "key": "D",
          "text": "在继承类中不能定义与被继承类 ( 基类 ) 中的方法同名的方法"
        }
      ],
      "answer": {
        "display": "D",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "派生类可以声明与基类同名的方法；它可能构成重写、重载或隐藏。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "D"
        ]
      },
      "route": "#/doc/doc-01bca9e5db/section/b837f5a610/q/q-cd3163068a88",
      "parseWarnings": [],
      "searchText": "c++ 笔试选择与填空 以下关于类继承的说法中 , 错误的是 () 。 以下关于类继承的说法中 , 错误的是 () 。 a 、在继承类中可以覆盖被继承类 ( 基类 ) 中的方法 b 、通过类继承 , 在程序中可以复用基类的代码 c 、在继承类中可以增加新代码 d 、在继承类中不能定义与被继承类 ( 基类 ) 中的方法同名的方法 d 派生类可以声明与基类同名的方法;它可能构成重写、重载或隐藏。"
    },
    {
      "id": "q-3c7ba6f29713",
      "source": {
        "file": "2.凌云笔试自查--C++.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "C++",
      "section": "笔试选择与填空",
      "number": null,
      "title": "的操作为 ()",
      "stem": "假定利用数组 list[n] 顺序存储一个栈,用 top 表示栈顶指\n针, top==-1 表示栈空 , 并已知栈未满 , 当元素 x 进栈时所执行\n的操作为 ()",
      "prompt": "假定利用数组 list[n] 顺序存储一个栈,用 top 表示栈顶指\n针, top==-1 表示栈空 , 并已知栈未满 , 当元素 x 进栈时所执行\n的操作为 ()\nA 、 list[top--]=x\nB 、 list[++top]=x\nC. list[top++]=x\nD 、 list[--top]=x",
      "choices": [
        {
          "key": "A",
          "text": "list[top--]=x"
        },
        {
          "key": "B",
          "text": "list[++top]=x"
        },
        {
          "key": "C",
          "text": "list[top++]=x"
        },
        {
          "key": "D",
          "text": "list[--top]=x"
        }
      ],
      "answer": {
        "display": "B",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "空栈 top=-1，入栈应先把 top 增到 0，再写 list[top]。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "B"
        ]
      },
      "route": "#/doc/doc-01bca9e5db/section/b837f5a610/q/q-3c7ba6f29713",
      "parseWarnings": [],
      "searchText": "c++ 笔试选择与填空 的操作为 () 假定利用数组 list[n] 顺序存储一个栈,用 top 表示栈顶指 针, top==-1 表示栈空 , 并已知栈未满 , 当元素 x 进栈时所执行 的操作为 () a 、 list[top--]=x b 、 list[++top]=x c. list[top++]=x d 、 list[--top]=x b 空栈 top=-1,入栈应先把 top 增到 0,再写 list[top]。"
    },
    {
      "id": "q-248d16ad0f1f",
      "source": {
        "file": "2.凌云笔试自查--C++.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "C++",
      "section": "笔试选择与填空",
      "number": null,
      "title": "关于构造函数的说法，哪项不正确？",
      "stem": "关于构造函数的说法，哪项不正确？",
      "prompt": "关于构造函数的说法，哪项不正确？\nA. 没有定义构造函数时，系统将不会调用它\nB. 名称与类名相同\nC. 没有返回类型\nD. 对象创建时自动调用",
      "choices": [
        {
          "key": "A",
          "text": "没有定义构造函数时，系统将不会调用它"
        },
        {
          "key": "B",
          "text": "名称与类名相同"
        },
        {
          "key": "C",
          "text": "没有返回类型"
        },
        {
          "key": "D",
          "text": "对象创建时自动调用"
        }
      ],
      "answer": {
        "display": "第一项错误",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "未声明构造函数时，编译器在满足条件时会隐式声明默认构造函数。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "A"
        ]
      },
      "route": "#/doc/doc-01bca9e5db/section/b837f5a610/q/q-248d16ad0f1f",
      "parseWarnings": [
        "题面按 PDF 版面目视核对后校正"
      ],
      "searchText": "c++ 笔试选择与填空 关于构造函数的说法,哪项不正确? 关于构造函数的说法,哪项不正确? a. 没有定义构造函数时,系统将不会调用它 b. 名称与类名相同 c. 没有返回类型 d. 对象创建时自动调用 第一项错误 未声明构造函数时,编译器在满足条件时会隐式声明默认构造函数。"
    },
    {
      "id": "q-068f8619ea1a",
      "source": {
        "file": "2.凌云笔试自查--C++.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "C++",
      "section": "笔试选择与填空",
      "number": null,
      "title": "派生类构造函数析构函数和基类构造函数析构函数的顺序 ()",
      "stem": "单选题\n派生类构造函数析构函数和基类构造函数析构函数的顺序 ()",
      "prompt": "单选题\n派生类构造函数析构函数和基类构造函数析构函数的顺序 ()\nA. 基类构造 -> 派生类构造 .....-> 派生类析构 -> 基类析构\nB. 派生类构造 -> 基类构造 ...-> 派生类析构 -> 基类析构\nC. 派生类构造 -> 基类构造 ...-> 基类析构 -> 派生类析构\nD. 基类构造 -> 派生类构造 ...-> 基类析构 -> 派生类析构",
      "choices": [
        {
          "key": "A",
          "text": "基类构造 -> 派生类构造 .....-> 派生类析构 -> 基类析构"
        },
        {
          "key": "B",
          "text": "派生类构造 -> 基类构造 ...-> 派生类析构 -> 基类析构"
        },
        {
          "key": "C",
          "text": "派生类构造 -> 基类构造 ...-> 基类析构 -> 派生类析构"
        },
        {
          "key": "D",
          "text": "基类构造 -> 派生类构造 ...-> 基类析构 -> 派生类析构"
        }
      ],
      "answer": {
        "display": "A",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "构造按基类→派生类，析构反向为派生类→基类。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "A"
        ]
      },
      "route": "#/doc/doc-01bca9e5db/section/b837f5a610/q/q-068f8619ea1a",
      "parseWarnings": [],
      "searchText": "c++ 笔试选择与填空 派生类构造函数析构函数和基类构造函数析构函数的顺序 () 单选题 派生类构造函数析构函数和基类构造函数析构函数的顺序 () a. 基类构造 -> 派生类构造 .....-> 派生类析构 -> 基类析构 b. 派生类构造 -> 基类构造 ...-> 派生类析构 -> 基类析构 c. 派生类构造 -> 基类构造 ...-> 基类析构 -> 派生类析构 d. 基类构造 -> 派生类构造 ...-> 基类析构 -> 派生类析构 a 构造按基类→派生类,析构反向为派生类→基类。"
    },
    {
      "id": "q-5bb7485d8701",
      "source": {
        "file": "2.凌云笔试自查--C++.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "C++",
      "section": "笔试选择与填空",
      "number": null,
      "title": "以下哪几个选项为重载函数 ?",
      "stem": "以下哪几个选项为重载函数 ?",
      "prompt": "以下哪几个选项为重载函数 ?\nA.namespace foo(void func(float a));\nB.void func(int &a);\nC.void func(int a);\nD.bool func(int a);\nE.void func(int a, int b);\nF.void func(const int &a);",
      "choices": [
        {
          "key": "A",
          "text": "namespace foo(void func(float a));"
        },
        {
          "key": "B",
          "text": "void func(int &a);"
        },
        {
          "key": "C",
          "text": "void func(int a);"
        },
        {
          "key": "D",
          "text": "bool func(int a);"
        },
        {
          "key": "E",
          "text": "void func(int a, int b);"
        },
        {
          "key": "F",
          "text": "void func(const int &a);"
        }
      ],
      "answer": {
        "display": "B、C、E、F（按题目给出的同一重载集合）",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "D 与 C 仅返回类型不同，不能同时构成重载；参数个数、类型、引用及 const 属性可区分重载。题面 A 疑似排版残片。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "B",
          "C",
          "E",
          "F"
        ]
      },
      "route": "#/doc/doc-01bca9e5db/section/b837f5a610/q/q-5bb7485d8701",
      "parseWarnings": [],
      "searchText": "c++ 笔试选择与填空 以下哪几个选项为重载函数 ? 以下哪几个选项为重载函数 ? a.namespace foo(void func(float a)); b.void func(int &a); c.void func(int a); d.bool func(int a); e.void func(int a, int b); f.void func(const int &a); b、c、e、f(按题目给出的同一重载集合) d 与 c 仅返回类型不同,不能同时构成重载;参数个数、类型、引用及 const 属性可区分重载。题面 a 疑似排版残片。"
    },
    {
      "id": "q-8d00999f1075",
      "source": {
        "file": "2.凌云笔试自查--C++.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "C++",
      "section": "笔试选择与填空",
      "number": null,
      "title": "C++ 程序语句必须以 () 结束",
      "stem": "C++ 程序语句必须以 () 结束",
      "prompt": "C++ 程序语句必须以 () 结束\nA. 冒号\nB. 分号\nC. 空格\nD. 花括号",
      "choices": [
        {
          "key": "A",
          "text": "冒号"
        },
        {
          "key": "B",
          "text": "分号"
        },
        {
          "key": "C",
          "text": "空格"
        },
        {
          "key": "D",
          "text": "花括号"
        }
      ],
      "answer": {
        "display": "B（分号）",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "多数表达式语句、声明和跳转语句以分号结束；复合语句本身以花括号定界。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "B"
        ]
      },
      "route": "#/doc/doc-01bca9e5db/section/b837f5a610/q/q-8d00999f1075",
      "parseWarnings": [],
      "searchText": "c++ 笔试选择与填空 c++ 程序语句必须以 () 结束 c++ 程序语句必须以 () 结束 a. 冒号 b. 分号 c. 空格 d. 花括号 b(分号) 多数表达式语句、声明和跳转语句以分号结束;复合语句本身以花括号定界。"
    },
    {
      "id": "q-b5afa940dad9",
      "source": {
        "file": "2.凌云笔试自查--C++.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "C++",
      "section": "笔试选择与填空",
      "number": null,
      "title": "关于引用以下说法错误的是( )",
      "stem": "关于引用以下说法错误的是( )",
      "prompt": "关于引用以下说法错误的是( )\nA. 引用必须初始化,指针不必\nB. 引用初始化以后不能被改变,指针可以改变所指的对象\nC. 不存在指向空值的引用,但是存在指向空值的指针\nD. 一个引用可以看作是某个变量的一个 “ 别名 ”\nE. 引用传值,指针传地址\nF. 函数参数可以声明为引用或指针类型",
      "choices": [
        {
          "key": "A",
          "text": "引用必须初始化,指针不必"
        },
        {
          "key": "B",
          "text": "引用初始化以后不能被改变,指针可以改变所指的对象"
        },
        {
          "key": "C",
          "text": "不存在指向空值的引用,但是存在指向空值的指针"
        },
        {
          "key": "D",
          "text": "一个引用可以看作是某个变量的一个 “ 别名 ”"
        },
        {
          "key": "E",
          "text": "引用传值,指针传地址"
        },
        {
          "key": "F",
          "text": "函数参数可以声明为引用或指针类型"
        }
      ],
      "answer": {
        "display": "E",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "引用参数不是“传值”；它给被引用对象提供别名语义。引用必须初始化且不能改绑，指针可为空和改指向。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "E"
        ]
      },
      "route": "#/doc/doc-01bca9e5db/section/b837f5a610/q/q-b5afa940dad9",
      "parseWarnings": [],
      "searchText": "c++ 笔试选择与填空 关于引用以下说法错误的是( ) 关于引用以下说法错误的是( ) a. 引用必须初始化,指针不必 b. 引用初始化以后不能被改变,指针可以改变所指的对象 c. 不存在指向空值的引用,但是存在指向空值的指针 d. 一个引用可以看作是某个变量的一个 “ 别名 ” e. 引用传值,指针传地址 f. 函数参数可以声明为引用或指针类型 e 引用参数不是“传值”;它给被引用对象提供别名语义。引用必须初始化且不能改绑,指针可为空和改指向。"
    },
    {
      "id": "q-fdff0c802a82",
      "source": {
        "file": "2.凌云笔试自查--C++.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "C++",
      "section": "笔试选择与填空",
      "number": null,
      "title": "引用 ” 与指针的区别是什么 ( )",
      "stem": "引用 ” 与指针的区别是什么 ( )",
      "prompt": "引用 ” 与指针的区别是什么 ( )\nA. 指针通过某个指针变量指向一个对象后,对它所指向的变量间接操作。程序中使用指针,程序的可读\n性差;而引用本身就是目标变量的别名,对引用的操作就是对目标变量的操作\nB. 引用通过某个引用变量指向一个对象后,对它所指向的变量间接操作。程序中使用引用,程序的可读\n性差;而指针本身就是目标变量的别名,对指针的操作就是对目标变量的操作\nC. 指针比引用更节省存储空间\nD. 以上都不正确",
      "choices": [
        {
          "key": "A",
          "text": "指针通过某个指针变量指向一个对象后,对它所指向的变量间接操作。程序中使用指针,程序的可读\n性差;而引用本身就是目标变量的别名,对引用的操作就是对目标变量的操作"
        },
        {
          "key": "B",
          "text": "引用通过某个引用变量指向一个对象后,对它所指向的变量间接操作。程序中使用引用,程序的可读\n性差;而指针本身就是目标变量的别名,对指针的操作就是对目标变量的操作"
        },
        {
          "key": "C",
          "text": "指针比引用更节省存储空间"
        },
        {
          "key": "D",
          "text": "以上都不正确"
        }
      ],
      "answer": {
        "display": "A",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "A 正确概括指针的间接访问和引用的别名语义；存储空间大小不是二者语义区别的可靠判断。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "A"
        ]
      },
      "route": "#/doc/doc-01bca9e5db/section/b837f5a610/q/q-fdff0c802a82",
      "parseWarnings": [],
      "searchText": "c++ 笔试选择与填空 引用 ” 与指针的区别是什么 ( ) 引用 ” 与指针的区别是什么 ( ) a. 指针通过某个指针变量指向一个对象后,对它所指向的变量间接操作。程序中使用指针,程序的可读 性差;而引用本身就是目标变量的别名,对引用的操作就是对目标变量的操作 b. 引用通过某个引用变量指向一个对象后,对它所指向的变量间接操作。程序中使用引用,程序的可读 性差;而指针本身就是目标变量的别名,对指针的操作就是对目标变量的操作 c. 指针比引用更节省存储空间 d. 以上都不正确 a a 正确概括指针的间接访问和引用的别名语义;存储空间大小不是二者语义区别的可靠判断。"
    },
    {
      "id": "q-e95fb54a8962",
      "source": {
        "file": "2.凌云笔试自查--C++.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "C++",
      "section": "笔试选择与填空",
      "number": null,
      "title": "关于引用与指针的区别,下面叙述错误的是 ( )",
      "stem": "关于引用与指针的区别,下面叙述错误的是 ( )",
      "prompt": "关于引用与指针的区别,下面叙述错误的是 ( )\nA. 引用必须被初始化,指针不必\nB. 指针初始化以后不能被改变,引用可以改变所指的对象\nC. 删除空指针是无害的,不能删除引用\nD. 不存在指向空值的引用,但是存在指向空值的指针",
      "choices": [
        {
          "key": "A",
          "text": "引用必须被初始化,指针不必"
        },
        {
          "key": "B",
          "text": "指针初始化以后不能被改变,引用可以改变所指的对象"
        },
        {
          "key": "C",
          "text": "删除空指针是无害的,不能删除引用"
        },
        {
          "key": "D",
          "text": "不存在指向空值的引用,但是存在指向空值的指针"
        }
      ],
      "answer": {
        "display": "B",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "说反了：引用初始化后不能改绑，指针可以改指向。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "B"
        ]
      },
      "route": "#/doc/doc-01bca9e5db/section/b837f5a610/q/q-e95fb54a8962",
      "parseWarnings": [],
      "searchText": "c++ 笔试选择与填空 关于引用与指针的区别,下面叙述错误的是 ( ) 关于引用与指针的区别,下面叙述错误的是 ( ) a. 引用必须被初始化,指针不必 b. 指针初始化以后不能被改变,引用可以改变所指的对象 c. 删除空指针是无害的,不能删除引用 d. 不存在指向空值的引用,但是存在指向空值的指针 b 说反了:引用初始化后不能改绑,指针可以改指向。"
    },
    {
      "id": "q-971bdd58d9fe",
      "source": {
        "file": "2.凌云笔试自查--C++.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "C++",
      "section": "笔试选择与填空",
      "number": null,
      "title": "在( )情况下适宜采用 inline 定义内联函数",
      "stem": "在( )情况下适宜采用 inline 定义内联函数",
      "prompt": "在( )情况下适宜采用 inline 定义内联函数\nA. 函数体含有循环语句\nB. 函数体含有递归语句\nC. 函数代码少、频繁调用\nD. 函数代码多,不常调用",
      "choices": [
        {
          "key": "A",
          "text": "函数体含有循环语句"
        },
        {
          "key": "B",
          "text": "函数体含有递归语句"
        },
        {
          "key": "C",
          "text": "函数代码少、频繁调用"
        },
        {
          "key": "D",
          "text": "函数代码多,不常调用"
        }
      ],
      "answer": {
        "display": "C",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "短小且频繁调用的函数最适合建议内联；是否真正展开仍由编译器决定。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "C"
        ]
      },
      "route": "#/doc/doc-01bca9e5db/section/b837f5a610/q/q-971bdd58d9fe",
      "parseWarnings": [],
      "searchText": "c++ 笔试选择与填空 在( )情况下适宜采用 inline 定义内联函数 在( )情况下适宜采用 inline 定义内联函数 a. 函数体含有循环语句 b. 函数体含有递归语句 c. 函数代码少、频繁调用 d. 函数代码多,不常调用 c 短小且频繁调用的函数最适合建议内联;是否真正展开仍由编译器决定。"
    },
    {
      "id": "q-d086019661c1",
      "source": {
        "file": "2.凌云笔试自查--C++.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "C++",
      "section": "笔试选择与填空",
      "number": null,
      "title": "关于 c++ 的 inline 关键字 , 以下说法正确的是 ( )",
      "stem": "关于 c++ 的 inline 关键字 , 以下说法正确的是 ( )",
      "prompt": "关于 c++ 的 inline 关键字 , 以下说法正确的是 ( )\nA. 使用 inline 关键字的函数会被编译器在调用处展开\nB. 头文件中可以包含 inline 函数的声明\nC. 可以在同一个项目的不同源文件内定义函数名相同但实现不同的 inline 函数\nD. 定义在 class 声明内的成员函数默认是 inline 函数",
      "choices": [
        {
          "key": "A",
          "text": "使用 inline 关键字的函数会被编译器在调用处展开"
        },
        {
          "key": "B",
          "text": "头文件中可以包含 inline 函数的声明"
        },
        {
          "key": "C",
          "text": "可以在同一个项目的不同源文件内定义函数名相同但实现不同的 inline 函数"
        },
        {
          "key": "D",
          "text": "定义在 class 声明内的成员函数默认是 inline 函数"
        }
      ],
      "answer": {
        "display": "B、D",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "头文件可含 inline 定义/声明，类定义内的成员函数隐式 inline。inline 不保证展开；不同翻译单元的定义必须满足 ODR，不能实现不同。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "B",
          "D"
        ]
      },
      "route": "#/doc/doc-01bca9e5db/section/b837f5a610/q/q-d086019661c1",
      "parseWarnings": [],
      "searchText": "c++ 笔试选择与填空 关于 c++ 的 inline 关键字 , 以下说法正确的是 ( ) 关于 c++ 的 inline 关键字 , 以下说法正确的是 ( ) a. 使用 inline 关键字的函数会被编译器在调用处展开 b. 头文件中可以包含 inline 函数的声明 c. 可以在同一个项目的不同源文件内定义函数名相同但实现不同的 inline 函数 d. 定义在 class 声明内的成员函数默认是 inline 函数 b、d 头文件可含 inline 定义/声明,类定义内的成员函数隐式 inline。inline 不保证展开;不同翻译单元的定义必须满足 odr,不能实现不同。"
    },
    {
      "id": "q-c0730c3e9c78",
      "source": {
        "file": "2.凌云笔试自查--C++.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "C++",
      "section": "笔试选择与填空",
      "number": null,
      "title": "下面关于 C++ 命名空间描述错误的是 ( ) 【不定项选择】",
      "stem": "下面关于 C++ 命名空间描述错误的是 ( ) 【不定项选择】",
      "prompt": "下面关于 C++ 命名空间描述错误的是 ( ) 【不定项选择】\nA. 命名空间定义了一个新的作用域。\nB.std 是 C++ 标准库的命名空间。\nC. 在 C++ 程序中,命名空间必须写成 using namespace std;\nD. 我们可以自己定义命名空间。",
      "choices": [
        {
          "key": "A",
          "text": "命名空间定义了一个新的作用域。"
        },
        {
          "key": "B",
          "text": "std 是 C++ 标准库的命名空间。"
        },
        {
          "key": "C",
          "text": "在 C++ 程序中,命名空间必须写成 using namespace std;"
        },
        {
          "key": "D",
          "text": "我们可以自己定义命名空间。"
        }
      ],
      "answer": {
        "display": "C",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "using namespace std 不是必须，也不建议放公共头文件；可用 std:: 前缀或选择性 using。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "C"
        ]
      },
      "route": "#/doc/doc-01bca9e5db/section/b837f5a610/q/q-c0730c3e9c78",
      "parseWarnings": [],
      "searchText": "c++ 笔试选择与填空 下面关于 c++ 命名空间描述错误的是 ( ) 【不定项选择】 下面关于 c++ 命名空间描述错误的是 ( ) 【不定项选择】 a. 命名空间定义了一个新的作用域。 b.std 是 c++ 标准库的命名空间。 c. 在 c++ 程序中,命名空间必须写成 using namespace std; d. 我们可以自己定义命名空间。 c using namespace std 不是必须,也不建议放公共头文件;可用 std:: 前缀或选择性 using。"
    },
    {
      "id": "q-2dffc8e0cf49",
      "source": {
        "file": "2.凌云笔试自查--C++.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "C++",
      "section": "笔试选择与填空",
      "number": null,
      "title": "以下不是 double compare(int,int) 的重载函数的是 ( )",
      "stem": "以下不是 double compare(int,int) 的重载函数的是 ( )",
      "prompt": "以下不是 double compare(int,int) 的重载函数的是 ( )\nA.int compare(double,double)\nB.double compare(double,double)\nC.double compare(double,int)\nD.int compare(int,int)",
      "choices": [
        {
          "key": "A",
          "text": "int compare(double,double)"
        },
        {
          "key": "B",
          "text": "double compare(double,double)"
        },
        {
          "key": "C",
          "text": "double compare(double,int)"
        },
        {
          "key": "D",
          "text": "int compare(int,int)"
        }
      ],
      "answer": {
        "display": "D",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "D 与原函数参数列表相同，只改返回类型，不能构成重载；A-C 参数列表不同。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "D"
        ]
      },
      "route": "#/doc/doc-01bca9e5db/section/b837f5a610/q/q-2dffc8e0cf49",
      "parseWarnings": [],
      "searchText": "c++ 笔试选择与填空 以下不是 double compare(int,int) 的重载函数的是 ( ) 以下不是 double compare(int,int) 的重载函数的是 ( ) a.int compare(double,double) b.double compare(double,double) c.double compare(double,int) d.int compare(int,int) d d 与原函数参数列表相同,只改返回类型,不能构成重载;a-c 参数列表不同。"
    },
    {
      "id": "q-30ffd049a3b3",
      "source": {
        "file": "2.凌云笔试自查--C++.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "C++",
      "section": "笔试选择与填空",
      "number": null,
      "title": "下面关于函数重载描述错误的是 ( ) 【多选择】",
      "stem": "下面关于函数重载描述错误的是 ( ) 【多选择】",
      "prompt": "下面关于函数重载描述错误的是 ( ) 【多选择】\nA. 构成函数重载的条件是函数名相同就可以\nB. 重载的函数参数可以相同 **\nC. 重载的函数返回值可以相同\nD.C 和 C++ 都支持函数重载 **",
      "choices": [
        {
          "key": "A",
          "text": "构成函数重载的条件是函数名相同就可以"
        },
        {
          "key": "B",
          "text": "重载的函数参数可以相同 **"
        },
        {
          "key": "C",
          "text": "重载的函数返回值可以相同"
        },
        {
          "key": "D",
          "text": "C 和 C++ 都支持函数重载 **"
        }
      ],
      "answer": {
        "display": "A、B、D",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "仅同名不够，参数列表必须可区分；返回类型可相同；C 不支持函数重载，C++ 支持。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "A",
          "B",
          "D"
        ]
      },
      "route": "#/doc/doc-01bca9e5db/section/b837f5a610/q/q-30ffd049a3b3",
      "parseWarnings": [],
      "searchText": "c++ 笔试选择与填空 下面关于函数重载描述错误的是 ( ) 【多选择】 下面关于函数重载描述错误的是 ( ) 【多选择】 a. 构成函数重载的条件是函数名相同就可以 b. 重载的函数参数可以相同 ** c. 重载的函数返回值可以相同 d.c 和 c++ 都支持函数重载 ** a、b、d 仅同名不够,参数列表必须可区分;返回类型可相同;c 不支持函数重载,c++ 支持。"
    },
    {
      "id": "q-17e32d80991d",
      "source": {
        "file": "2.凌云笔试自查--C++.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "C++",
      "section": "笔试选择与填空",
      "number": null,
      "title": "下列有关 this 指针使用方法的叙述正确的是( )",
      "stem": "下列有关 this 指针使用方法的叙述正确的是( )",
      "prompt": "下列有关 this 指针使用方法的叙述正确的是( )\nA. 保证基类保护成员在子类中可以被访问\nB. 保证基类私有成员在子类中可以被访问\nC. 保证基类公有成员在子类中可以被访问\nD. 保证每个对象拥有自己的数据成员,但共享处理这些数据的代码",
      "choices": [
        {
          "key": "A",
          "text": "保证基类保护成员在子类中可以被访问"
        },
        {
          "key": "B",
          "text": "保证基类私有成员在子类中可以被访问"
        },
        {
          "key": "C",
          "text": "保证基类公有成员在子类中可以被访问"
        },
        {
          "key": "D",
          "text": "保证每个对象拥有自己的数据成员,但共享处理这些数据的代码"
        }
      ],
      "answer": {
        "display": "D",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "非静态成员函数通过 this 确定当前对象的数据，而成员函数代码可被同类对象共享。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "D"
        ]
      },
      "route": "#/doc/doc-01bca9e5db/section/b837f5a610/q/q-17e32d80991d",
      "parseWarnings": [],
      "searchText": "c++ 笔试选择与填空 下列有关 this 指针使用方法的叙述正确的是( ) 下列有关 this 指针使用方法的叙述正确的是( ) a. 保证基类保护成员在子类中可以被访问 b. 保证基类私有成员在子类中可以被访问 c. 保证基类公有成员在子类中可以被访问 d. 保证每个对象拥有自己的数据成员,但共享处理这些数据的代码 d 非静态成员函数通过 this 确定当前对象的数据,而成员函数代码可被同类对象共享。"
    },
    {
      "id": "q-f946422afa96",
      "source": {
        "file": "2.凌云笔试自查--C++.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "C++",
      "section": "笔试选择与填空",
      "number": null,
      "title": "下列关于构造函数的描述正确的是 ( )",
      "stem": "下列关于构造函数的描述正确的是 ( )",
      "prompt": "下列关于构造函数的描述正确的是 ( )\nA. 构造函数可以声明返回类型\nB. 构造函数不可以用 private 修饰\nC. 构造函数必须与类名相同\nD. 构造函数不能带参数",
      "choices": [
        {
          "key": "A",
          "text": "构造函数可以声明返回类型"
        },
        {
          "key": "B",
          "text": "构造函数不可以用 private 修饰"
        },
        {
          "key": "C",
          "text": "构造函数必须与类名相同"
        },
        {
          "key": "D",
          "text": "构造函数不能带参数"
        }
      ],
      "answer": {
        "display": "C",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "构造函数与类同名、无返回类型；它可以 private，也可以带参数。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "C"
        ]
      },
      "route": "#/doc/doc-01bca9e5db/section/b837f5a610/q/q-f946422afa96",
      "parseWarnings": [],
      "searchText": "c++ 笔试选择与填空 下列关于构造函数的描述正确的是 ( ) 下列关于构造函数的描述正确的是 ( ) a. 构造函数可以声明返回类型 b. 构造函数不可以用 private 修饰 c. 构造函数必须与类名相同 d. 构造函数不能带参数 c 构造函数与类同名、无返回类型;它可以 private,也可以带参数。"
    },
    {
      "id": "q-7adf71216324",
      "source": {
        "file": "2.凌云笔试自查--C++.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "C++",
      "section": "笔试选择与填空",
      "number": null,
      "title": "构函数 (destructor) 的调用顺序是 : ( )",
      "stem": "在函数 F 中,本地变量 a 和 b 的构造函数 (constructor) 和析\n构函数 (destructor) 的调用顺序是 : ( )",
      "prompt": "在函数 F 中,本地变量 a 和 b 的构造函数 (constructor) 和析\n构函数 (destructor) 的调用顺序是 : ( )\nA.b 构造 a 构造 a 析构 b 析构\nB.a 构造 a 析构 b 构造 b 析构\nC.b 构造 a 构造 b 析构 a 析构\nD.a 构造 b 构造 b 析构 a 析构、",
      "choices": [
        {
          "key": "A",
          "text": "b 构造 a 构造 a 析构 b 析构"
        },
        {
          "key": "B",
          "text": "a 构造 a 析构 b 构造 b 析构"
        },
        {
          "key": "C",
          "text": "b 构造 a 构造 b 析构 a 析构"
        },
        {
          "key": "D",
          "text": "a 构造 b 构造 b 析构 a 析构、"
        }
      ],
      "answer": {
        "display": "D",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "同一作用域的局部对象按声明顺序构造，按相反顺序析构：a 构造、b 构造、b 析构、a 析构。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "D"
        ]
      },
      "route": "#/doc/doc-01bca9e5db/section/b837f5a610/q/q-7adf71216324",
      "parseWarnings": [],
      "searchText": "c++ 笔试选择与填空 构函数 (destructor) 的调用顺序是 : ( ) 在函数 f 中,本地变量 a 和 b 的构造函数 (constructor) 和析 构函数 (destructor) 的调用顺序是 : ( ) a.b 构造 a 构造 a 析构 b 析构 b.a 构造 a 析构 b 构造 b 析构 c.b 构造 a 构造 b 析构 a 析构 d.a 构造 b 构造 b 析构 a 析构、 d 同一作用域的局部对象按声明顺序构造,按相反顺序析构:a 构造、b 构造、b 析构、a 析构。"
    },
    {
      "id": "q-44e6ff7cf6da",
      "source": {
        "file": "2.凌云笔试自查--C++.pdf",
        "page": 4,
        "anchor": null
      },
      "topic": "C++",
      "section": "笔试选择与填空",
      "number": null,
      "title": "句是 ( )",
      "stem": "假定 MyClass 为一个类,则该类的拷贝构造函数的声明语\n句是 ( )",
      "prompt": "假定 MyClass 为一个类,则该类的拷贝构造函数的声明语\n句是 ( )\nA.MyClass(MyClass x)\nB.MyClass &(MyClass x)\nC.MyClass(MyClass &x)\nD.MyClass(MyClass *x)",
      "choices": [
        {
          "key": "A",
          "text": "MyClass(MyClass x)"
        },
        {
          "key": "B",
          "text": "MyClass &(MyClass x)"
        },
        {
          "key": "C",
          "text": "MyClass(MyClass &x)"
        },
        {
          "key": "D",
          "text": "MyClass(MyClass *x)"
        }
      ],
      "answer": {
        "display": "C（更规范应为 MyClass(const MyClass&)）",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "拷贝构造函数首参数必须是同类对象的引用，通常用 const 引用以接收 const 对象和临时对象。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "C"
        ]
      },
      "route": "#/doc/doc-01bca9e5db/section/b837f5a610/q/q-44e6ff7cf6da",
      "parseWarnings": [],
      "searchText": "c++ 笔试选择与填空 句是 ( ) 假定 myclass 为一个类,则该类的拷贝构造函数的声明语 句是 ( ) a.myclass(myclass x) b.myclass &(myclass x) c.myclass(myclass &x) d.myclass(myclass *x) c(更规范应为 myclass(const myclass&)) 拷贝构造函数首参数必须是同类对象的引用,通常用 const 引用以接收 const 对象和临时对象。"
    },
    {
      "id": "q-4c0efa85dea0",
      "source": {
        "file": "2.凌云笔试自查--C++.pdf",
        "page": 4,
        "anchor": null
      },
      "topic": "C++",
      "section": "笔试选择与填空",
      "number": null,
      "title": "拷贝构造函数的特点是( )",
      "stem": "拷贝构造函数的特点是( )",
      "prompt": "拷贝构造函数的特点是( )\nA. 该函数名同类名,也是一种构造函数,该函数返回自身引用\nB. 该函数只有一个参数,是对某个对象的引用\nC. 每个类都必须有一个拷贝初始化构造函数,如果类中没有说明拷贝构造函数,则编译器系统会自动生\n成一个缺省拷贝构造函数,作为该类的保护成员\nD. 拷贝初始化构造函数的作用是将一个已知对象的数据成员值拷贝给正在创建的另一个同类的对象",
      "choices": [
        {
          "key": "A",
          "text": "该函数名同类名,也是一种构造函数,该函数返回自身引用"
        },
        {
          "key": "B",
          "text": "该函数只有一个参数,是对某个对象的引用"
        },
        {
          "key": "C",
          "text": "每个类都必须有一个拷贝初始化构造函数,如果类中没有说明拷贝构造函数,则编译器系统会自动生\n成一个缺省拷贝构造函数,作为该类的保护成员"
        },
        {
          "key": "D",
          "text": "拷贝初始化构造函数的作用是将一个已知对象的数据成员值拷贝给正在创建的另一个同类的对象"
        }
      ],
      "answer": {
        "display": "B、D（按教材简化）",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "拷贝构造用于由同类对象初始化新对象，参数核心是同类引用且无返回类型。C 把隐式生成说成 protected，不正确。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "B",
          "D"
        ]
      },
      "route": "#/doc/doc-01bca9e5db/section/b837f5a610/q/q-4c0efa85dea0",
      "parseWarnings": [],
      "searchText": "c++ 笔试选择与填空 拷贝构造函数的特点是( ) 拷贝构造函数的特点是( ) a. 该函数名同类名,也是一种构造函数,该函数返回自身引用 b. 该函数只有一个参数,是对某个对象的引用 c. 每个类都必须有一个拷贝初始化构造函数,如果类中没有说明拷贝构造函数,则编译器系统会自动生 成一个缺省拷贝构造函数,作为该类的保护成员 d. 拷贝初始化构造函数的作用是将一个已知对象的数据成员值拷贝给正在创建的另一个同类的对象 b、d(按教材简化) 拷贝构造用于由同类对象初始化新对象,参数核心是同类引用且无返回类型。c 把隐式生成说成 protected,不正确。"
    },
    {
      "id": "q-01a81e678de6",
      "source": {
        "file": "2.凌云笔试自查--C++.pdf",
        "page": 4,
        "anchor": null
      },
      "topic": "C++",
      "section": "笔试选择与填空",
      "number": null,
      "title": "void F() {",
      "stem": "以下代码共调用多少次拷贝构造函数: ( )\nClass A;\nClass B;\nvoid F() {",
      "prompt": "以下代码共调用多少次拷贝构造函数: ( )\nClass A;\nClass B;\nvoid F() {\nA a;\nB b;\n}\n•Widget f(Widget u)\n{\nWidget v(u);\nWidget w=v;\nreturn w;\n}\nmain(){\nWidget x;\nWidget y=f(f(x));\n}\nA.1\nB.3\nC.5\nD.7",
      "choices": [
        {
          "key": "A",
          "text": "1"
        },
        {
          "key": "B",
          "text": "3"
        },
        {
          "key": "C",
          "text": "5"
        },
        {
          "key": "D",
          "text": "7"
        }
      ],
      "answer": {
        "display": "C（5，常见启用拷贝消除后的教材答案）",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "实际次数受 C++ 标准版本和编译器是否做 NRVO/拷贝消除影响；不指定编译选项就不是唯一可移植答案，因此网页按自评展示。",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-01bca9e5db/section/b837f5a610/q/q-01a81e678de6",
      "parseWarnings": [],
      "searchText": "c++ 笔试选择与填空 void f() { 以下代码共调用多少次拷贝构造函数: ( ) class a; class b; void f() { a a; b b; } •widget f(widget u) { widget v(u); widget w=v; return w; } main(){ widget x; widget y=f(f(x)); } a.1 b.3 c.5 d.7 c(5,常见启用拷贝消除后的教材答案) 实际次数受 c++ 标准版本和编译器是否做 nrvo/拷贝消除影响;不指定编译选项就不是唯一可移植答案,因此网页按自评展示。"
    },
    {
      "id": "q-6970374c23bc",
      "source": {
        "file": "2.凌云笔试自查--C++.pdf",
        "page": 5,
        "anchor": null
      },
      "topic": "C++",
      "section": "笔试选择与填空",
      "number": null,
      "title": "与 ++a 等效的运算符函数调用形式为 ( )",
      "stem": "已知表达式 ++a 中的 \"++\" 是作为成员函数重载的运算符 , 则\n与 ++a 等效的运算符函数调用形式为 ( )",
      "prompt": "已知表达式 ++a 中的 \"++\" 是作为成员函数重载的运算符 , 则\n与 ++a 等效的运算符函数调用形式为 ( )\nA.a.operator++()\nB.a.operator++(0)\nC.a.operator++(int)\nD.operator++(a,0)",
      "choices": [
        {
          "key": "A",
          "text": "a.operator++()"
        },
        {
          "key": "B",
          "text": "a.operator++(0)"
        },
        {
          "key": "C",
          "text": "a.operator++(int)"
        },
        {
          "key": "D",
          "text": "operator++(a,0)"
        }
      ],
      "answer": {
        "display": "A",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "前置 ++ 的成员重载形式没有哑元参数：a.operator++()；后置形式用一个 int 哑元区分。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "A"
        ]
      },
      "route": "#/doc/doc-01bca9e5db/section/b837f5a610/q/q-6970374c23bc",
      "parseWarnings": [],
      "searchText": "c++ 笔试选择与填空 与 ++a 等效的运算符函数调用形式为 ( ) 已知表达式 ++a 中的 \"++\" 是作为成员函数重载的运算符 , 则 与 ++a 等效的运算符函数调用形式为 ( ) a.a.operator++() b.a.operator++(0) c.a.operator++(int) d.operator++(a,0) a 前置 ++ 的成员重载形式没有哑元参数:a.operator++();后置形式用一个 int 哑元区分。"
    },
    {
      "id": "q-acd56565df8d",
      "source": {
        "file": "2.凌云笔试自查--C++.pdf",
        "page": 5,
        "anchor": null
      },
      "topic": "C++",
      "section": "笔试选择与填空",
      "number": null,
      "title": "数,这说明该运算符是 ( )",
      "stem": "在重载一个运算符为成员函数时,其参数表中没有任何参\n数,这说明该运算符是 ( )",
      "prompt": "在重载一个运算符为成员函数时,其参数表中没有任何参\n数,这说明该运算符是 ( )\nA. 无操作数的运算符\nB. 二元运算符\nC. 前缀一元运算符\nD. 后缀一元运算符",
      "choices": [
        {
          "key": "A",
          "text": "无操作数的运算符"
        },
        {
          "key": "B",
          "text": "二元运算符"
        },
        {
          "key": "C",
          "text": "前缀一元运算符"
        },
        {
          "key": "D",
          "text": "后缀一元运算符"
        }
      ],
      "answer": {
        "display": "C",
        "origin": "source",
        "sourceDisplay": "C"
      },
      "explanation": "成员运算符已有隐含 this 作为一个操作数，参数表为空表示前缀一元运算符。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "C"
        ]
      },
      "route": "#/doc/doc-01bca9e5db/section/b837f5a610/q/q-acd56565df8d",
      "parseWarnings": [],
      "searchText": "c++ 笔试选择与填空 数,这说明该运算符是 ( ) 在重载一个运算符为成员函数时,其参数表中没有任何参 数,这说明该运算符是 ( ) a. 无操作数的运算符 b. 二元运算符 c. 前缀一元运算符 d. 后缀一元运算符 c 成员运算符已有隐含 this 作为一个操作数,参数表为空表示前缀一元运算符。"
    },
    {
      "id": "q-2e3fb6ef98bc",
      "source": {
        "file": "2.凌云笔试自查--C++.pdf",
        "page": 5,
        "anchor": null
      },
      "topic": "C++",
      "section": "笔试选择与填空",
      "number": null,
      "title": "class A 的成员为 int a; const int b; float*& c; static const char* d; static double* e;。构造函数中哪些必须通过初始化列表初始化？",
      "stem": "class A 的成员为 int a; const int b; float*& c; static const char* d; static double* e;。构造函数中哪些必须通过初始化列表初始化？",
      "prompt": "class A 的成员为 int a; const int b; float*& c; static const char* d; static double* e;。构造函数中哪些必须通过初始化列表初始化？",
      "choices": [
        {
          "key": "A",
          "text": "a b c"
        },
        {
          "key": "B",
          "text": "b c"
        },
        {
          "key": "C",
          "text": "b c d e"
        },
        {
          "key": "D",
          "text": "b c d"
        },
        {
          "key": "E",
          "text": "b"
        },
        {
          "key": "F",
          "text": "c"
        }
      ],
      "answer": {
        "display": "B（b、c）",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "const 数据成员和引用成员必须在对象构造时初始化；static 成员不属于单个对象。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "B"
        ]
      },
      "route": "#/doc/doc-01bca9e5db/section/b837f5a610/q/q-2e3fb6ef98bc",
      "parseWarnings": [
        "题面按 PDF 版面目视核对后校正"
      ],
      "searchText": "c++ 笔试选择与填空 class a 的成员为 int a; const int b; float*& c; static const char* d; static double* e;。构造函数中哪些必须通过初始化列表初始化? class a 的成员为 int a; const int b; float*& c; static const char* d; static double* e;。构造函数中哪些必须通过初始化列表初始化? b(b、c) const 数据成员和引用成员必须在对象构造时初始化;static 成员不属于单个对象。"
    },
    {
      "id": "q-ec81bdf82b0a",
      "source": {
        "file": "2.凌云笔试自查--C++.pdf",
        "page": 5,
        "anchor": null
      },
      "topic": "C++",
      "section": "笔试选择与填空",
      "number": null,
      "title": "在一个 cpp 文件中定义 static 全局变量，正确描述是什么？",
      "stem": "在一个 cpp 文件中定义 static 全局变量，正确描述是什么？",
      "prompt": "在一个 cpp 文件中定义 static 全局变量，正确描述是什么？",
      "choices": [
        {
          "key": "A",
          "text": "只能在该 cpp 所在的编译模块中使用该变量"
        },
        {
          "key": "B",
          "text": "该变量的值是不可改变的"
        },
        {
          "key": "C",
          "text": "该变量不能在类的成员函数中引用"
        },
        {
          "key": "D",
          "text": "这种变量只能是基本类型 ( 如 int,char) 不能是 C++ 类型"
        }
      ],
      "answer": {
        "display": "A",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "命名空间/文件作用域 static 赋予内部链接，只能在当前翻译单元引用；它并不表示值不可修改。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "A"
        ]
      },
      "route": "#/doc/doc-01bca9e5db/section/b837f5a610/q/q-ec81bdf82b0a",
      "parseWarnings": [
        "题面按 PDF 版面目视核对后校正"
      ],
      "searchText": "c++ 笔试选择与填空 在一个 cpp 文件中定义 static 全局变量,正确描述是什么? 在一个 cpp 文件中定义 static 全局变量,正确描述是什么? a 命名空间/文件作用域 static 赋予内部链接,只能在当前翻译单元引用;它并不表示值不可修改。"
    },
    {
      "id": "q-b29fabf1836e",
      "source": {
        "file": "2.凌云笔试自查--C++.pdf",
        "page": 6,
        "anchor": null
      },
      "topic": "C++",
      "section": "笔试选择与填空",
      "number": null,
      "title": "关于 C++ 类中 static 成员和对象成员的说法正确的是 ( )",
      "stem": "关于 C++ 类中 static 成员和对象成员的说法正确的是 ( )",
      "prompt": "关于 C++ 类中 static 成员和对象成员的说法正确的是 ( )\nA.static 成员变量在对象构造时生成\nB.static 成员函数在对象成员函数中无法调用\nC.static 成员函数没有 this 指针\nD.static 成员函数不能访问 static 成员变量",
      "choices": [
        {
          "key": "A",
          "text": "static 成员变量在对象构造时生成"
        },
        {
          "key": "B",
          "text": "static 成员函数在对象成员函数中无法调用"
        },
        {
          "key": "C",
          "text": "static 成员函数没有 this 指针"
        },
        {
          "key": "D",
          "text": "static 成员函数不能访问 static 成员变量"
        }
      ],
      "answer": {
        "display": "C",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "静态成员函数没有 this，因此只能直接访问静态成员；它可由对象或类名调用。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "C"
        ]
      },
      "route": "#/doc/doc-01bca9e5db/section/b837f5a610/q/q-b29fabf1836e",
      "parseWarnings": [],
      "searchText": "c++ 笔试选择与填空 关于 c++ 类中 static 成员和对象成员的说法正确的是 ( ) 关于 c++ 类中 static 成员和对象成员的说法正确的是 ( ) a.static 成员变量在对象构造时生成 b.static 成员函数在对象成员函数中无法调用 c.static 成员函数没有 this 指针 d.static 成员函数不能访问 static 成员变量 c 静态成员函数没有 this,因此只能直接访问静态成员;它可由对象或类名调用。"
    },
    {
      "id": "q-49c9ecd64d1a",
      "source": {
        "file": "2.凌云笔试自查--C++.pdf",
        "page": 6,
        "anchor": null
      },
      "topic": "C++",
      "section": "笔试选择与填空",
      "number": null,
      "title": "下面有关友元函数与成员函数的区别,描述错误的是? ( )",
      "stem": "下面有关友元函数与成员函数的区别,描述错误的是? ( )",
      "prompt": "下面有关友元函数与成员函数的区别,描述错误的是? ( )\nA. 友元函数可以让本类和友元类对象调用\nB. 友元函数和类的成员函数都可以访问类的私有成员变量或者是成员函数\nC. 类的成员函数是属于类的,调用的时候是通过指针 this 调用的\nD. 友元函数是有关键字 friend 修饰,调用的时候也是通过指针 this 调用的",
      "choices": [
        {
          "key": "A",
          "text": "友元函数可以让本类和友元类对象调用"
        },
        {
          "key": "B",
          "text": "友元函数和类的成员函数都可以访问类的私有成员变量或者是成员函数"
        },
        {
          "key": "C",
          "text": "类的成员函数是属于类的,调用的时候是通过指针 this 调用的"
        },
        {
          "key": "D",
          "text": "友元函数是有关键字 friend 修饰,调用的时候也是通过指针 this 调用的"
        }
      ],
      "answer": {
        "display": "D",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "友元函数不是成员函数，没有 this；它通过普通函数调用，却因类内 friend 声明获得私有访问权。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "D"
        ]
      },
      "route": "#/doc/doc-01bca9e5db/section/b837f5a610/q/q-49c9ecd64d1a",
      "parseWarnings": [],
      "searchText": "c++ 笔试选择与填空 下面有关友元函数与成员函数的区别,描述错误的是? ( ) 下面有关友元函数与成员函数的区别,描述错误的是? ( ) a. 友元函数可以让本类和友元类对象调用 b. 友元函数和类的成员函数都可以访问类的私有成员变量或者是成员函数 c. 类的成员函数是属于类的,调用的时候是通过指针 this 调用的 d. 友元函数是有关键字 friend 修饰,调用的时候也是通过指针 this 调用的 d 友元函数不是成员函数,没有 this;它通过普通函数调用,却因类内 friend 声明获得私有访问权。"
    },
    {
      "id": "q-25d6e3538435",
      "source": {
        "file": "2.凌云笔试自查--C++.pdf",
        "page": 6,
        "anchor": null
      },
      "topic": "C++",
      "section": "笔试选择与填空",
      "number": null,
      "title": "ClassA *pclassa=new ClassA[5]; delete pclassa; 构造和析构次数如何？",
      "stem": "ClassA *pclassa=new ClassA[5]; delete pclassa; 构造和析构次数如何？",
      "prompt": "ClassA *pclassa=new ClassA[5]; delete pclassa; 构造和析构次数如何？",
      "choices": [
        {
          "key": "A",
          "text": "5,1"
        },
        {
          "key": "B",
          "text": "1,1"
        },
        {
          "key": "C",
          "text": "5,5"
        },
        {
          "key": "D",
          "text": "程序可能崩溃"
        }
      ],
      "answer": {
        "display": "D（程序行为未定义，可能崩溃）",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "new[] 必须配 delete[]。错用 delete 会产生未定义行为，不能可靠声称只析构一次。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "D"
        ]
      },
      "route": "#/doc/doc-01bca9e5db/section/b837f5a610/q/q-25d6e3538435",
      "parseWarnings": [
        "题面按 PDF 版面目视核对后校正"
      ],
      "searchText": "c++ 笔试选择与填空 classa *pclassa=new classa[5]; delete pclassa; 构造和析构次数如何? classa *pclassa=new classa[5]; delete pclassa; 构造和析构次数如何? d(程序行为未定义,可能崩溃) new[] 必须配 delete[]。错用 delete 会产生未定义行为,不能可靠声称只析构一次。"
    },
    {
      "id": "q-4f363cbbc201",
      "source": {
        "file": "2.凌云笔试自查--C++.pdf",
        "page": 6,
        "anchor": null
      },
      "topic": "C++",
      "section": "笔试选择与填空",
      "number": null,
      "title": "下面有关 malloc 和 new ,说法错误的是? ( )",
      "stem": "下面有关 malloc 和 new ,说法错误的是? ( )",
      "prompt": "下面有关 malloc 和 new ,说法错误的是? ( )\nA.new 是创建一个对象 ( 先分配空间,再调构造函数初始化 ) , malloc 分配的是一块内存\nB.new 初始化对象,调用对象的构造函数,对应的 delete 调用相应的析构函数, malloc 仅仅分配内存,\nfree 仅仅回收内存\nC.new 和 malloc 都是保留字,不需要头文件支持\nD.new 和 malloc 都可用于申请动态内存, new 是一个操作符, malloc 是是一个函数",
      "choices": [
        {
          "key": "A",
          "text": "new 是创建一个对象 ( 先分配空间,再调构造函数初始化 ) , malloc 分配的是一块内存"
        },
        {
          "key": "B",
          "text": "new 初始化对象,调用对象的构造函数,对应的 delete 调用相应的析构函数, malloc 仅仅分配内存,\nfree 仅仅回收内存"
        },
        {
          "key": "C",
          "text": "new 和 malloc 都是保留字,不需要头文件支持"
        },
        {
          "key": "D",
          "text": "new 和 malloc 都可用于申请动态内存, new 是一个操作符, malloc 是是一个函数"
        }
      ],
      "answer": {
        "display": "C",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "new 是 C++ 关键字/表达式，不需头文件；malloc 是库函数，需要声明（C++ 中通常 <cstdlib>）。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "C"
        ]
      },
      "route": "#/doc/doc-01bca9e5db/section/b837f5a610/q/q-4f363cbbc201",
      "parseWarnings": [],
      "searchText": "c++ 笔试选择与填空 下面有关 malloc 和 new ,说法错误的是? ( ) 下面有关 malloc 和 new ,说法错误的是? ( ) a.new 是创建一个对象 ( 先分配空间,再调构造函数初始化 ) , malloc 分配的是一块内存 b.new 初始化对象,调用对象的构造函数,对应的 delete 调用相应的析构函数, malloc 仅仅分配内存, free 仅仅回收内存 c.new 和 malloc 都是保留字,不需要头文件支持 d.new 和 malloc 都可用于申请动态内存, new 是一个操作符, malloc 是是一个函数 c new 是 c++ 关键字/表达式,不需头文件;malloc 是库函数,需要声明(c++ 中通常 <cstdlib>)。"
    },
    {
      "id": "q-8322bf659be5",
      "source": {
        "file": "2.凌云笔试自查--C++.pdf",
        "page": 6,
        "anchor": null
      },
      "topic": "C++",
      "section": "笔试选择与填空",
      "number": null,
      "title": "全局 C c; main 中依次 A* pa=new A; B b; static D d; delete pa;。A、B、C、D 析构顺序是什么？",
      "stem": "全局 C c; main 中依次 A* pa=new A; B b; static D d; delete pa;。A、B、C、D 析构顺序是什么？",
      "prompt": "全局 C c; main 中依次 A* pa=new A; B b; static D d; delete pa;。A、B、C、D 析构顺序是什么？",
      "choices": [
        {
          "key": "A",
          "text": "A B C D"
        },
        {
          "key": "B",
          "text": "A B D C"
        },
        {
          "key": "C",
          "text": "A C D B"
        },
        {
          "key": "D",
          "text": "A C B D"
        }
      ],
      "answer": {
        "display": "B（A、B、D、C）",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "delete 立即析构 A；离开 main 析构自动对象 B；静态对象按构造逆序在程序退出时析构 D、C。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "B"
        ]
      },
      "route": "#/doc/doc-01bca9e5db/section/b837f5a610/q/q-8322bf659be5",
      "parseWarnings": [
        "题面按 PDF 版面目视核对后校正"
      ],
      "searchText": "c++ 笔试选择与填空 全局 c c; main 中依次 a* pa=new a; b b; static d d; delete pa;。a、b、c、d 析构顺序是什么? 全局 c c; main 中依次 a* pa=new a; b b; static d d; delete pa;。a、b、c、d 析构顺序是什么? b(a、b、d、c) delete 立即析构 a;离开 main 析构自动对象 b;静态对象按构造逆序在程序退出时析构 d、c。"
    },
    {
      "id": "q-b017831ca23e",
      "source": {
        "file": "2.凌云笔试自查--C++.pdf",
        "page": 7,
        "anchor": null
      },
      "topic": "C++",
      "section": "笔试选择与填空",
      "number": null,
      "title": "delete p 释放,有什么问题? ( )",
      "stem": "使用 char* p = new char[100] 申请一段内存,然后使用\ndelete p 释放,有什么问题? ( )",
      "prompt": "使用 char* p = new char[100] 申请一段内存,然后使用\ndelete p 释放,有什么问题? ( )\nA. 会有内存泄露\nB. 不会有内存泄露,但不建议用\nC. 编译就会报错,必须使用 delete []p\nD. 编译没问题,运行会直接崩溃",
      "choices": [
        {
          "key": "A",
          "text": "会有内存泄露"
        },
        {
          "key": "B",
          "text": "不会有内存泄露,但不建议用"
        },
        {
          "key": "C",
          "text": "编译就会报错,必须使用 delete []p"
        },
        {
          "key": "D",
          "text": "编译没问题,运行会直接崩溃"
        }
      ],
      "answer": {
        "display": "没有精确正确选项：这是未定义行为",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "new char[100] 必须配 delete[] p。delete p 通常能编译，但数组 new/delete 形式不匹配，可能泄漏、破坏堆或看似正常，不能保证某一种结果。",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-01bca9e5db/section/b837f5a610/q/q-b017831ca23e",
      "parseWarnings": [],
      "searchText": "c++ 笔试选择与填空 delete p 释放,有什么问题? ( ) 使用 char* p = new char[100] 申请一段内存,然后使用 delete p 释放,有什么问题? ( ) a. 会有内存泄露 b. 不会有内存泄露,但不建议用 c. 编译就会报错,必须使用 delete []p d. 编译没问题,运行会直接崩溃 没有精确正确选项:这是未定义行为 new char[100] 必须配 delete[] p。delete p 通常能编译,但数组 new/delete 形式不匹配,可能泄漏、破坏堆或看似正常,不能保证某一种结果。"
    },
    {
      "id": "q-71cc2ad1e607",
      "source": {
        "file": "2.凌云面试自查--C++.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "C++",
      "section": "面试自测",
      "number": "1",
      "title": "new/delete 与 malloc/free 的区别 ?",
      "stem": "new/delete 与 malloc/free 的区别 ?",
      "prompt": "new/delete 与 malloc/free 的区别 ?",
      "choices": [],
      "answer": {
        "display": "new/delete 是 C++ 表达式：分配/释放内存并调用构造/析构，类型明确，new 失败默认抛 std::bad_alloc；malloc/free 只管理原始字节，返回 void*，失败返回 NULL。两套接口不能混用。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-9ea467adf5/section/cd56d7e6db/q/q-71cc2ad1e607",
      "parseWarnings": [],
      "searchText": "c++ 面试自测 new/delete 与 malloc/free 的区别 ? new/delete 与 malloc/free 的区别 ? new/delete 是 c++ 表达式:分配/释放内存并调用构造/析构,类型明确,new 失败默认抛 std::bad_alloc;malloc/free 只管理原始字节,返回 void*,失败返回 null。两套接口不能混用。"
    },
    {
      "id": "q-5dc9a22961d5",
      "source": {
        "file": "2.凌云面试自查--C++.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "C++",
      "section": "面试自测",
      "number": "2",
      "title": "引用与指针的区别 ?",
      "stem": "引用与指针的区别 ?",
      "prompt": "引用与指针的区别 ?",
      "choices": [],
      "answer": {
        "display": "引用必须初始化、通常不能改绑、语法像对象别名；指针可为空、可改指向并需要解引用。二者都不自动解决生命周期问题。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-9ea467adf5/section/cd56d7e6db/q/q-5dc9a22961d5",
      "parseWarnings": [],
      "searchText": "c++ 面试自测 引用与指针的区别 ? 引用与指针的区别 ? 引用必须初始化、通常不能改绑、语法像对象别名;指针可为空、可改指向并需要解引用。二者都不自动解决生命周期问题。"
    },
    {
      "id": "q-6e12a0a27852",
      "source": {
        "file": "2.凌云面试自查--C++.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "C++",
      "section": "面试自测",
      "number": "3",
      "title": "什么是深拷贝 , 什么是浅拷贝 ?",
      "stem": "什么是深拷贝 , 什么是浅拷贝 ?",
      "prompt": "什么是深拷贝 , 什么是浅拷贝 ?",
      "choices": [],
      "answer": {
        "display": "浅拷贝只复制指针值，多个对象共享同一资源，容易 double free；深拷贝为资源另行分配并复制内容。拥有裸资源的类应遵守 Rule of Three/Five，或直接用标准容器和智能指针。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-9ea467adf5/section/cd56d7e6db/q/q-6e12a0a27852",
      "parseWarnings": [],
      "searchText": "c++ 面试自测 什么是深拷贝 , 什么是浅拷贝 ? 什么是深拷贝 , 什么是浅拷贝 ? 浅拷贝只复制指针值,多个对象共享同一资源,容易 double free;深拷贝为资源另行分配并复制内容。拥有裸资源的类应遵守 rule of three/five,或直接用标准容器和智能指针。"
    },
    {
      "id": "q-c73ac1f3bcd5",
      "source": {
        "file": "2.凌云面试自查--C++.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "C++",
      "section": "面试自测",
      "number": "4",
      "title": "形参与实参的区别?",
      "stem": "形参与实参的区别?",
      "prompt": "形参与实参的区别?",
      "choices": [],
      "answer": {
        "display": "形参是函数定义中的局部参数变量；实参是调用时传入的表达式。值传递会初始化一份形参，引用/指针参数可间接访问调用者对象。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-9ea467adf5/section/cd56d7e6db/q/q-c73ac1f3bcd5",
      "parseWarnings": [],
      "searchText": "c++ 面试自测 形参与实参的区别? 形参与实参的区别? 形参是函数定义中的局部参数变量;实参是调用时传入的表达式。值传递会初始化一份形参,引用/指针参数可间接访问调用者对象。"
    },
    {
      "id": "q-0521274f199c",
      "source": {
        "file": "2.凌云面试自查--C++.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "C++",
      "section": "面试自测",
      "number": "5",
      "title": "static 在 C++ 中的作用 ?",
      "stem": "static 在 C++ 中的作用 ?",
      "prompt": "static 在 C++ 中的作用 ?",
      "choices": [],
      "answer": {
        "display": "除 C 中的静态存储期和内部链接外，C++ 还可声明类静态数据成员和静态成员函数：它们属于类而非某个对象，静态成员函数没有 this。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-9ea467adf5/section/cd56d7e6db/q/q-0521274f199c",
      "parseWarnings": [],
      "searchText": "c++ 面试自测 static 在 c++ 中的作用 ? static 在 c++ 中的作用 ? 除 c 中的静态存储期和内部链接外,c++ 还可声明类静态数据成员和静态成员函数:它们属于类而非某个对象,静态成员函数没有 this。"
    },
    {
      "id": "q-b31ccc1112c6",
      "source": {
        "file": "2.凌云面试自查--C++.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "C++",
      "section": "面试自测",
      "number": "6",
      "title": "说说你对 c 和 c++ 的看法, c 和 c++ 的区别?",
      "stem": "说说你对 c 和 c++ 的看法, c 和 c++ 的区别?",
      "prompt": "说说你对 c 和 c++ 的看法, c 和 c++ 的区别?",
      "choices": [],
      "answer": {
        "display": "C 偏过程式、抽象成本低且 ABI 简单；C++ 在兼容大量 C 语法的基础上增加类、模板、RAII、异常和泛型。嵌入式是否使用 C++ 应按工具链、规范与特性成本选择，而不是笼统判断优劣。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-9ea467adf5/section/cd56d7e6db/q/q-b31ccc1112c6",
      "parseWarnings": [],
      "searchText": "c++ 面试自测 说说你对 c 和 c++ 的看法, c 和 c++ 的区别? 说说你对 c 和 c++ 的看法, c 和 c++ 的区别? c 偏过程式、抽象成本低且 abi 简单;c++ 在兼容大量 c 语法的基础上增加类、模板、raii、异常和泛型。嵌入式是否使用 c++ 应按工具链、规范与特性成本选择,而不是笼统判断优劣。"
    },
    {
      "id": "q-9f33fe53a304",
      "source": {
        "file": "2.凌云面试自查--C++.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "C++",
      "section": "面试自测",
      "number": "7",
      "title": "介绍一下 C++ 里面的多态?",
      "stem": "介绍一下 C++ 里面的多态?",
      "prompt": "介绍一下 C++ 里面的多态?",
      "choices": [],
      "answer": {
        "display": "多态包括编译期多态（重载、模板）和运行期多态（虚函数）。运行期多态需通过基类指针/引用调用虚函数，通常由虚表和对象中的虚表指针实现。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-9ea467adf5/section/cd56d7e6db/q/q-9f33fe53a304",
      "parseWarnings": [],
      "searchText": "c++ 面试自测 介绍一下 c++ 里面的多态? 介绍一下 c++ 里面的多态? 多态包括编译期多态(重载、模板)和运行期多态(虚函数)。运行期多态需通过基类指针/引用调用虚函数,通常由虚表和对象中的虚表指针实现。"
    },
    {
      "id": "q-dd80137dd126",
      "source": {
        "file": "2.凌云面试自查--C++.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "C++",
      "section": "面试自测",
      "number": "8",
      "title": "继承机制中对象之间如何转换?指针和引用之间如何转 换?",
      "stem": "继承机制中对象之间如何转换?指针和引用之间如何转\n换?",
      "prompt": "继承机制中对象之间如何转换?指针和引用之间如何转\n换?",
      "choices": [],
      "answer": {
        "display": "派生类指针/引用向基类转换通常安全；基类向派生类下转需确认真实动态类型，优先 dynamic_cast（基类需多态）。引用和指针不是可相互强转的同类对象：引用可取地址得到指针，指针解引用后可绑定引用，但都必须有效。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-9ea467adf5/section/cd56d7e6db/q/q-dd80137dd126",
      "parseWarnings": [],
      "searchText": "c++ 面试自测 继承机制中对象之间如何转换?指针和引用之间如何转 换? 继承机制中对象之间如何转换?指针和引用之间如何转 换? 派生类指针/引用向基类转换通常安全;基类向派生类下转需确认真实动态类型,优先 dynamic_cast(基类需多态)。引用和指针不是可相互强转的同类对象:引用可取地址得到指针,指针解引用后可绑定引用,但都必须有效。"
    },
    {
      "id": "q-64dd7fcd6c5f",
      "source": {
        "file": "2.凌云面试自查--C++.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "C++",
      "section": "面试自测",
      "number": "9",
      "title": "什么是类的继承?",
      "stem": "什么是类的继承?",
      "prompt": "什么是类的继承?",
      "choices": [],
      "answer": {
        "display": "继承让派生类复用并扩展基类接口，表达 is-a 关系；访问控制和公有/保护/私有继承决定成员可见性及基类接口在派生类中的属性。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-9ea467adf5/section/cd56d7e6db/q/q-64dd7fcd6c5f",
      "parseWarnings": [],
      "searchText": "c++ 面试自测 什么是类的继承? 什么是类的继承? 继承让派生类复用并扩展基类接口,表达 is-a 关系;访问控制和公有/保护/私有继承决定成员可见性及基类接口在派生类中的属性。"
    },
    {
      "id": "q-1c0de6bce964",
      "source": {
        "file": "2.凌云面试自查--C++.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "C++",
      "section": "面试自测",
      "number": "10",
      "title": "什么是组合?",
      "stem": "什么是组合?",
      "prompt": "什么是组合?",
      "choices": [],
      "answer": {
        "display": "组合是在一个类中持有另一个类对象，表达 has-a 关系；成员先构造、后析构，拥有者通过成员接口复用功能。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-9ea467adf5/section/cd56d7e6db/q/q-1c0de6bce964",
      "parseWarnings": [],
      "searchText": "c++ 面试自测 什么是组合? 什么是组合? 组合是在一个类中持有另一个类对象,表达 has-a 关系;成员先构造、后析构,拥有者通过成员接口复用功能。"
    },
    {
      "id": "q-daf4f5e0a9aa",
      "source": {
        "file": "2.凌云面试自查--C++.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "C++",
      "section": "面试自测",
      "number": "11",
      "title": "组合与继承优缺点?",
      "stem": "组合与继承优缺点?",
      "prompt": "组合与继承优缺点?",
      "choices": [],
      "answer": {
        "display": "继承便于运行期多态但耦合基类实现、层次容易僵化；组合边界清晰、可替换性强，通常更灵活。只有确实满足 is-a 和可替换原则时使用公有继承。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-9ea467adf5/section/cd56d7e6db/q/q-daf4f5e0a9aa",
      "parseWarnings": [],
      "searchText": "c++ 面试自测 组合与继承优缺点? 组合与继承优缺点? 继承便于运行期多态但耦合基类实现、层次容易僵化;组合边界清晰、可替换性强,通常更灵活。只有确实满足 is-a 和可替换原则时使用公有继承。"
    },
    {
      "id": "q-7bf6f91ced0f",
      "source": {
        "file": "2.凌云面试自查--C++.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "C++",
      "section": "面试自测",
      "number": "12",
      "title": "继承机制中对象之间如何转换?指针和引用之间如何转 换?",
      "stem": "继承机制中对象之间如何转换?指针和引用之间如何转\n换?",
      "prompt": "继承机制中对象之间如何转换?指针和引用之间如何转\n换?",
      "choices": [],
      "answer": {
        "display": "向上转型通常安全；向下转型需确认动态类型并优先 dynamic_cast。由指针得到引用前必须先验证非空且对象仍存活。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-9ea467adf5/section/cd56d7e6db/q/q-7bf6f91ced0f",
      "parseWarnings": [],
      "searchText": "c++ 面试自测 继承机制中对象之间如何转换?指针和引用之间如何转 换? 继承机制中对象之间如何转换?指针和引用之间如何转 换? 向上转型通常安全;向下转型需确认动态类型并优先 dynamic_cast。由指针得到引用前必须先验证非空且对象仍存活。"
    },
    {
      "id": "q-7416f218e392",
      "source": {
        "file": "2.凌云面试自查--C++.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "C++",
      "section": "面试自测",
      "number": "13",
      "title": "组合与继承优缺点?",
      "stem": "组合与继承优缺点?",
      "prompt": "组合与继承优缺点?",
      "choices": [],
      "answer": {
        "display": "组合通常低耦合、可在运行时替换策略；继承适合稳定的 is-a 多态接口，但会把派生类绑定到基类约束。优先组合，确需可替换多态时再继承。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-9ea467adf5/section/cd56d7e6db/q/q-7416f218e392",
      "parseWarnings": [],
      "searchText": "c++ 面试自测 组合与继承优缺点? 组合与继承优缺点? 组合通常低耦合、可在运行时替换策略;继承适合稳定的 is-a 多态接口,但会把派生类绑定到基类约束。优先组合,确需可替换多态时再继承。"
    },
    {
      "id": "q-866896e03540",
      "source": {
        "file": "2.凌云面试自查--C++.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "C++",
      "section": "面试自测",
      "number": "14",
      "title": "重载与重写的区别",
      "stem": "重载与重写的区别",
      "prompt": "重载与重写的区别",
      "choices": [],
      "answer": {
        "display": "重载发生在同一作用域：同名、参数列表不同，编译期决议；重写发生在派生类：与基类虚函数签名匹配，运行期动态绑定，建议写 override。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-9ea467adf5/section/cd56d7e6db/q/q-866896e03540",
      "parseWarnings": [],
      "searchText": "c++ 面试自测 重载与重写的区别 重载与重写的区别 重载发生在同一作用域:同名、参数列表不同,编译期决议;重写发生在派生类:与基类虚函数签名匹配,运行期动态绑定,建议写 override。"
    },
    {
      "id": "q-44fc31a3c75c",
      "source": {
        "file": "2.凌云面试自查--C++.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "C++",
      "section": "面试自测",
      "number": "15",
      "title": "隐藏和重写、重载的区别",
      "stem": "隐藏和重写、重载的区别",
      "prompt": "隐藏和重写、重载的区别",
      "choices": [],
      "answer": {
        "display": "隐藏是派生类同名声明遮住基类同名集合，不要求虚函数或相同参数；重载是同一作用域同名不同参数；重写是派生类覆盖基类虚函数。可用 using Base::f 引入被隐藏的重载。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-9ea467adf5/section/cd56d7e6db/q/q-44fc31a3c75c",
      "parseWarnings": [],
      "searchText": "c++ 面试自测 隐藏和重写、重载的区别 隐藏和重写、重载的区别 隐藏是派生类同名声明遮住基类同名集合,不要求虚函数或相同参数;重载是同一作用域同名不同参数;重写是派生类覆盖基类虚函数。可用 using base::f 引入被隐藏的重载。"
    },
    {
      "id": "q-b38f8a31b2a4",
      "source": {
        "file": "2.凌云面试自查--C++.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "C++",
      "section": "面试自测",
      "number": "16",
      "title": "C 语言 struct 和 C++struct 区别?",
      "stem": "C 语言 struct 和 C++struct 区别?",
      "prompt": "C 语言 struct 和 C++struct 区别?",
      "choices": [],
      "answer": {
        "display": "C 的 struct 主要聚合数据，标签名使用时常需写 struct；C++ 的 struct 可有成员函数、构造、继承和访问控制，默认成员/继承为 public，而 class 默认 private。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-9ea467adf5/section/cd56d7e6db/q/q-b38f8a31b2a4",
      "parseWarnings": [],
      "searchText": "c++ 面试自测 c 语言 struct 和 c++struct 区别? c 语言 struct 和 c++struct 区别? c 的 struct 主要聚合数据,标签名使用时常需写 struct;c++ 的 struct 可有成员函数、构造、继承和访问控制,默认成员/继承为 public,而 class 默认 private。"
    },
    {
      "id": "q-362ecfd4894d",
      "source": {
        "file": "2.凌云面试自查--C++.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "C++",
      "section": "面试自测",
      "number": "17",
      "title": "构造函数为什么不能为虚函数?析构函数为什么要虚函 数?",
      "stem": "构造函数为什么不能为虚函数?析构函数为什么要虚函\n数?",
      "prompt": "构造函数为什么不能为虚函数?析构函数为什么要虚函\n数?",
      "choices": [],
      "answer": {
        "display": "构造时对象的最派生部分尚未完成，无法用虚调用选择尚未构造的派生实现，所以构造函数不能 virtual；多态基类析构函数应 virtual，保证通过基类指针 delete 时先调用派生析构。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-9ea467adf5/section/cd56d7e6db/q/q-362ecfd4894d",
      "parseWarnings": [],
      "searchText": "c++ 面试自测 构造函数为什么不能为虚函数?析构函数为什么要虚函 数? 构造函数为什么不能为虚函数?析构函数为什么要虚函 数? 构造时对象的最派生部分尚未完成,无法用虚调用选择尚未构造的派生实现,所以构造函数不能 virtual;多态基类析构函数应 virtual,保证通过基类指针 delete 时先调用派生析构。"
    },
    {
      "id": "q-16807f819ec5",
      "source": {
        "file": "2.凌云面试自查--C++.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "C++",
      "section": "面试自测",
      "number": "18",
      "title": "析构函数的作用,如何起作用?",
      "stem": "析构函数的作用,如何起作用?",
      "prompt": "析构函数的作用,如何起作用?",
      "choices": [],
      "answer": {
        "display": "析构函数在对象生命周期结束时释放其持有资源；自动对象离开作用域、成员/容器销毁或 delete 动态对象时自动调用，析构顺序与构造相反。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-9ea467adf5/section/cd56d7e6db/q/q-16807f819ec5",
      "parseWarnings": [],
      "searchText": "c++ 面试自测 析构函数的作用,如何起作用? 析构函数的作用,如何起作用? 析构函数在对象生命周期结束时释放其持有资源;自动对象离开作用域、成员/容器销毁或 delete 动态对象时自动调用,析构顺序与构造相反。"
    },
    {
      "id": "q-899dc22286d0",
      "source": {
        "file": "2.凌云面试自查--C++.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "C++",
      "section": "面试自测",
      "number": "19",
      "title": "构造函数和析构函数可以调用虚函数吗,为什么 ?",
      "stem": "构造函数和析构函数可以调用虚函数吗,为什么 ?",
      "prompt": "构造函数和析构函数可以调用虚函数吗,为什么 ?",
      "choices": [],
      "answer": {
        "display": "可以调用，但构造/析构期间虚调用只分派到当前正在构造或析构的类，不会调用尚未构造或已经析构的派生覆盖，因此不应依赖完整多态行为。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-9ea467adf5/section/cd56d7e6db/q/q-899dc22286d0",
      "parseWarnings": [],
      "searchText": "c++ 面试自测 构造函数和析构函数可以调用虚函数吗,为什么 ? 构造函数和析构函数可以调用虚函数吗,为什么 ? 可以调用,但构造/析构期间虚调用只分派到当前正在构造或析构的类,不会调用尚未构造或已经析构的派生覆盖,因此不应依赖完整多态行为。"
    },
    {
      "id": "q-45b597035236",
      "source": {
        "file": "2.凌云面试自查--C++.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "C++",
      "section": "面试自测",
      "number": "20",
      "title": "虚析构函数的作用,父类的析构函数是否要设置为虚函 数?",
      "stem": "虚析构函数的作用,父类的析构函数是否要设置为虚函\n数?",
      "prompt": "虚析构函数的作用,父类的析构函数是否要设置为虚函\n数?",
      "choices": [],
      "answer": {
        "display": "虚析构保证经基类指针删除派生对象时完整执行派生到基类的析构链。只要基类可能被多态删除，析构就应 public virtual；不允许外部删除时可用 protected 非虚析构。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-9ea467adf5/section/cd56d7e6db/q/q-45b597035236",
      "parseWarnings": [],
      "searchText": "c++ 面试自测 虚析构函数的作用,父类的析构函数是否要设置为虚函 数? 虚析构函数的作用,父类的析构函数是否要设置为虚函 数? 虚析构保证经基类指针删除派生对象时完整执行派生到基类的析构链。只要基类可能被多态删除,析构就应 public virtual;不允许外部删除时可用 protected 非虚析构。"
    },
    {
      "id": "q-0053d1c0e6cd",
      "source": {
        "file": "2.凌云面试自查--C++.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "C++",
      "section": "面试自测",
      "number": "21",
      "title": "构造函数析构函数可以调用虚函数吗?",
      "stem": "构造函数析构函数可以调用虚函数吗?",
      "prompt": "构造函数析构函数可以调用虚函数吗?",
      "choices": [],
      "answer": {
        "display": "能调用虚函数，但构造/析构期动态类型被视为当前层次，调用不会越过当前正在处理的类。把需要多态的工作放到构造完成后的普通函数更安全。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-9ea467adf5/section/cd56d7e6db/q/q-0053d1c0e6cd",
      "parseWarnings": [],
      "searchText": "c++ 面试自测 构造函数析构函数可以调用虚函数吗? 构造函数析构函数可以调用虚函数吗? 能调用虚函数,但构造/析构期动态类型被视为当前层次,调用不会越过当前正在处理的类。把需要多态的工作放到构造完成后的普通函数更安全。"
    },
    {
      "id": "q-a75121c1ba3b",
      "source": {
        "file": "2.凌云面试自查--C++.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "C++",
      "section": "面试自测",
      "number": "22",
      "title": "构造函数析构函数可否抛出异常",
      "stem": "构造函数析构函数可否抛出异常",
      "prompt": "构造函数析构函数可否抛出异常",
      "choices": [],
      "answer": {
        "display": "构造函数可以抛异常，已构造的基类和成员会自动析构，但对象本身未构造完成；析构函数原则上不得让异常逃逸，尤其在栈展开时再次抛异常会 std::terminate，通常保持 noexcept。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-9ea467adf5/section/cd56d7e6db/q/q-a75121c1ba3b",
      "parseWarnings": [],
      "searchText": "c++ 面试自测 构造函数析构函数可否抛出异常 构造函数析构函数可否抛出异常 构造函数可以抛异常,已构造的基类和成员会自动析构,但对象本身未构造完成;析构函数原则上不得让异常逃逸,尤其在栈展开时再次抛异常会 std::terminate,通常保持 noexcept。"
    },
    {
      "id": "q-a8a78f310997",
      "source": {
        "file": "2.凌云面试自查--C++.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "C++",
      "section": "面试自测",
      "number": "23",
      "title": "类如何实现只能静态分配和只能动态分配 ?",
      "stem": "类如何实现只能静态分配和只能动态分配 ?",
      "prompt": "类如何实现只能静态分配和只能动态分配 ?",
      "choices": [],
      "answer": {
        "display": "只允许动态分配可把构造/析构设为非 public，并提供 create/destroy；只允许静态/栈分配可把类的 operator new/new[] 设为 private 或 delete。工厂和智能指针通常比生硬限制更安全。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-9ea467adf5/section/cd56d7e6db/q/q-a8a78f310997",
      "parseWarnings": [],
      "searchText": "c++ 面试自测 类如何实现只能静态分配和只能动态分配 ? 类如何实现只能静态分配和只能动态分配 ? 只允许动态分配可把构造/析构设为非 public,并提供 create/destroy;只允许静态/栈分配可把类的 operator new/new[] 设为 private 或 delete。工厂和智能指针通常比生硬限制更安全。"
    },
    {
      "id": "q-5db3c96c1fd0",
      "source": {
        "file": "2.凌云面试自查--C++.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "C++",
      "section": "面试自测",
      "number": "24",
      "title": "抽象基类为什么不能创建对象?",
      "stem": "抽象基类为什么不能创建对象?",
      "prompt": "抽象基类为什么不能创建对象?",
      "choices": [],
      "answer": {
        "display": "抽象基类含至少一个纯虚函数，接口尚不完整，标准禁止直接实例化；派生类实现所有纯虚函数后才可成为具体类。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-9ea467adf5/section/cd56d7e6db/q/q-5db3c96c1fd0",
      "parseWarnings": [],
      "searchText": "c++ 面试自测 抽象基类为什么不能创建对象? 抽象基类为什么不能创建对象? 抽象基类含至少一个纯虚函数,接口尚不完整,标准禁止直接实例化;派生类实现所有纯虚函数后才可成为具体类。"
    },
    {
      "id": "q-1d10cb24a313",
      "source": {
        "file": "2.凌云面试自查--C++.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "C++",
      "section": "面试自测",
      "number": "25",
      "title": "类什么时候会析构?",
      "stem": "类什么时候会析构?",
      "prompt": "类什么时候会析构?",
      "choices": [],
      "answer": {
        "display": "自动对象离开作用域、临时对象生命周期结束、容器/成员被销毁、delete 指向动态对象，或程序结束时静态对象清理，都会触发析构。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-9ea467adf5/section/cd56d7e6db/q/q-1d10cb24a313",
      "parseWarnings": [],
      "searchText": "c++ 面试自测 类什么时候会析构? 类什么时候会析构? 自动对象离开作用域、临时对象生命周期结束、容器/成员被销毁、delete 指向动态对象,或程序结束时静态对象清理,都会触发析构。"
    },
    {
      "id": "q-8de94a30cb80",
      "source": {
        "file": "2.凌云面试自查--C++.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "C++",
      "section": "面试自测",
      "number": "26",
      "title": "为什么友元函数必须在类内部声明?",
      "stem": "为什么友元函数必须在类内部声明?",
      "prompt": "为什么友元函数必须在类内部声明?",
      "choices": [],
      "answer": {
        "display": "友元不是成员，却要获得类的私有访问权限；这种授权只能由类自己在类定义内声明。友元函数的定义可放在类外。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-9ea467adf5/section/cd56d7e6db/q/q-8de94a30cb80",
      "parseWarnings": [],
      "searchText": "c++ 面试自测 为什么友元函数必须在类内部声明? 为什么友元函数必须在类内部声明? 友元不是成员,却要获得类的私有访问权限;这种授权只能由类自己在类定义内声明。友元函数的定义可放在类外。"
    },
    {
      "id": "q-53dbf73130b0",
      "source": {
        "file": "2.凌云面试自查--C++.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "C++",
      "section": "面试自测",
      "number": "27",
      "title": "什么是左值右值?",
      "stem": "什么是左值右值?",
      "prompt": "什么是左值右值?",
      "choices": [],
      "answer": {
        "display": "左值表示有可识别身份、通常可取地址的对象；右值多为临时值或即将被移动的对象。C++11 用 T&& 和 std::move 支持移动语义，但 std::move 只是转换为右值引用。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-9ea467adf5/section/cd56d7e6db/q/q-53dbf73130b0",
      "parseWarnings": [],
      "searchText": "c++ 面试自测 什么是左值右值? 什么是左值右值? 左值表示有可识别身份、通常可取地址的对象;右值多为临时值或即将被移动的对象。c++11 用 t&& 和 std::move 支持移动语义,但 std::move 只是转换为右值引用。"
    },
    {
      "id": "q-715627145797",
      "source": {
        "file": "2.凌云面试自查--C++.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "C++",
      "section": "面试自测",
      "number": "28",
      "title": "new 和 delete 的实现原理, delete 是如何知道释放内 存的大小的额?",
      "stem": "new 和 delete 的实现原理, delete 是如何知道释放内\n存的大小的额?",
      "prompt": "new 和 delete 的实现原理, delete 是如何知道释放内\n存的大小的额?",
      "choices": [],
      "answer": {
        "display": "new 先调用 operator new 取得原始内存，再构造对象；delete 先调用析构，再调用 operator delete。数组 new[] 通常保存元素数量等实现元数据以便 delete[] 析构，具体布局由实现决定。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-9ea467adf5/section/cd56d7e6db/q/q-715627145797",
      "parseWarnings": [],
      "searchText": "c++ 面试自测 new 和 delete 的实现原理, delete 是如何知道释放内 存的大小的额? new 和 delete 的实现原理, delete 是如何知道释放内 存的大小的额? new 先调用 operator new 取得原始内存,再构造对象;delete 先调用析构,再调用 operator delete。数组 new[] 通常保存元素数量等实现元数据以便 delete[] 析构,具体布局由实现决定。"
    },
    {
      "id": "q-a1901577bcc4",
      "source": {
        "file": "2.凌云面试自查--C++.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "C++",
      "section": "面试自测",
      "number": "29",
      "title": "malloc 申请的存储空间能用 delete 释放吗 ?",
      "stem": "malloc 申请的存储空间能用 delete 释放吗 ?",
      "prompt": "malloc 申请的存储空间能用 delete 释放吗 ?",
      "choices": [],
      "answer": {
        "display": "不能。malloc 得到的内存必须 free；new/new[] 得到的对象必须对应 delete/delete[]。混用会产生未定义行为，也可能漏掉构造或析构。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-9ea467adf5/section/cd56d7e6db/q/q-a1901577bcc4",
      "parseWarnings": [],
      "searchText": "c++ 面试自测 malloc 申请的存储空间能用 delete 释放吗 ? malloc 申请的存储空间能用 delete 释放吗 ? 不能。malloc 得到的内存必须 free;new/new[] 得到的对象必须对应 delete/delete[]。混用会产生未定义行为,也可能漏掉构造或析构。"
    },
    {
      "id": "q-364801ab1e1d",
      "source": {
        "file": "2.凌云面试自查--C++.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "C++",
      "section": "面试自测",
      "number": "30",
      "title": "malloc 、 realloc 、 calloc 的区别",
      "stem": "malloc 、 realloc 、 calloc 的区别",
      "prompt": "malloc 、 realloc 、 calloc 的区别",
      "choices": [],
      "answer": {
        "display": "malloc 分配未初始化字节；calloc 分配 n×size 并清零；realloc 调整已有块，可能原地扩展也可能搬迁，成功后旧指针可能失效，失败时旧块仍有效。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-9ea467adf5/section/cd56d7e6db/q/q-364801ab1e1d",
      "parseWarnings": [],
      "searchText": "c++ 面试自测 malloc 、 realloc 、 calloc 的区别 malloc 、 realloc 、 calloc 的区别 malloc 分配未初始化字节;calloc 分配 n×size 并清零;realloc 调整已有块,可能原地扩展也可能搬迁,成功后旧指针可能失效,失败时旧块仍有效。"
    },
    {
      "id": "q-47aa7823a1aa",
      "source": {
        "file": "2.凌云面试自查--C++.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "C++",
      "section": "面试自测",
      "number": "31",
      "title": "stdcall 和cdecl 的区别?",
      "stem": "stdcall 和cdecl 的区别?",
      "prompt": "stdcall 和cdecl 的区别?",
      "choices": [],
      "answer": {
        "display": "它们是 32 位 x86 常见调用约定：cdecl 通常调用者清栈并支持可变参数；stdcall 通常被调用者清栈。参数传递、名字修饰等还受 ABI 影响，现代 x64 平台通常采用统一的 64 位调用约定。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-9ea467adf5/section/cd56d7e6db/q/q-47aa7823a1aa",
      "parseWarnings": [],
      "searchText": "c++ 面试自测 stdcall 和cdecl 的区别? stdcall 和cdecl 的区别? 它们是 32 位 x86 常见调用约定:cdecl 通常调用者清栈并支持可变参数;stdcall 通常被调用者清栈。参数传递、名字修饰等还受 abi 影响,现代 x64 平台通常采用统一的 64 位调用约定。"
    },
    {
      "id": "q-77a893a39300",
      "source": {
        "file": "2.凌云面试自查--C++.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "C++",
      "section": "面试自测",
      "number": "32",
      "title": "lambda 函数?",
      "stem": "lambda 函数?",
      "prompt": "lambda 函数?",
      "choices": [],
      "answer": {
        "display": "lambda 是可在表达式中定义的匿名函数对象，语法 [捕获](参数){函数体}。值捕获保存副本，引用捕获依赖外部对象寿命；可用于算法、回调和局部策略。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-9ea467adf5/section/cd56d7e6db/q/q-77a893a39300",
      "parseWarnings": [],
      "searchText": "c++ 面试自测 lambda 函数? lambda 函数? lambda 是可在表达式中定义的匿名函数对象,语法 [捕获](参数){函数体}。值捕获保存副本,引用捕获依赖外部对象寿命;可用于算法、回调和局部策略。"
    },
    {
      "id": "q-e36a3a247358",
      "source": {
        "file": "2.凌云面试自查--C++.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "C++",
      "section": "面试自测",
      "number": "33",
      "title": "C++ 模板是什么,底层怎么实现的?",
      "stem": "C++ 模板是什么,底层怎么实现的?",
      "prompt": "C++ 模板是什么,底层怎么实现的?",
      "choices": [],
      "answer": {
        "display": "模板是编译期泛型机制，编译器在使用具体类型时实例化相应代码。它支持函数/类模板和特化，代价可能是编译时间与代码膨胀。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-9ea467adf5/section/cd56d7e6db/q/q-e36a3a247358",
      "parseWarnings": [],
      "searchText": "c++ 面试自测 c++ 模板是什么,底层怎么实现的? c++ 模板是什么,底层怎么实现的? 模板是编译期泛型机制,编译器在使用具体类型时实例化相应代码。它支持函数/类模板和特化,代价可能是编译时间与代码膨胀。"
    },
    {
      "id": "q-5dffd5c6fb95",
      "source": {
        "file": "2.凌云面试自查--C++.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "C++",
      "section": "面试自测",
      "number": "34",
      "title": "模板类和模板函数的区别是什么?",
      "stem": "模板类和模板函数的区别是什么?",
      "prompt": "模板类和模板函数的区别是什么?",
      "choices": [],
      "answer": {
        "display": "函数模板描述一族函数，常可从实参推导模板参数；类模板描述一族类型，实例化时通常要给出模板参数（C++17 起部分场景可类模板参数推导）。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-9ea467adf5/section/cd56d7e6db/q/q-5dffd5c6fb95",
      "parseWarnings": [],
      "searchText": "c++ 面试自测 模板类和模板函数的区别是什么? 模板类和模板函数的区别是什么? 函数模板描述一族函数,常可从实参推导模板参数;类模板描述一族类型,实例化时通常要给出模板参数(c++17 起部分场景可类模板参数推导)。"
    },
    {
      "id": "q-ad5d8de5466f",
      "source": {
        "file": "2.凌云面试自查--C++.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "C++",
      "section": "面试自测",
      "number": "35",
      "title": "为什么模板类一般都是放在一个 h 文件中?",
      "stem": "为什么模板类一般都是放在一个 h 文件中?",
      "prompt": "为什么模板类一般都是放在一个 h 文件中?",
      "choices": [],
      "answer": {
        "display": "模板通常在使用点隐式实例化，编译器必须看到完整定义，因此常放头文件或由头文件包含 .tpp。也可把定义放 .cpp 并对需要的类型显式实例化。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-9ea467adf5/section/cd56d7e6db/q/q-ad5d8de5466f",
      "parseWarnings": [],
      "searchText": "c++ 面试自测 为什么模板类一般都是放在一个 h 文件中? 为什么模板类一般都是放在一个 h 文件中? 模板通常在使用点隐式实例化,编译器必须看到完整定义,因此常放头文件或由头文件包含 .tpp。也可把定义放 .cpp 并对需要的类型显式实例化。"
    },
    {
      "id": "q-c7289dc0f547",
      "source": {
        "file": "2.凌云面试自查--C++.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "C++",
      "section": "面试自测",
      "number": "36",
      "title": "cout 和 printf 有什么区别?",
      "stem": "cout 和 printf 有什么区别?",
      "prompt": "cout 和 printf 有什么区别?",
      "choices": [],
      "answer": {
        "display": "cout 基于类型安全的重载和流状态，易组合自定义类型；printf 用格式串和可变参数，类型不匹配可能未定义行为。性能取决于同步、缓冲和实现，不能一概而论。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-9ea467adf5/section/cd56d7e6db/q/q-c7289dc0f547",
      "parseWarnings": [],
      "searchText": "c++ 面试自测 cout 和 printf 有什么区别? cout 和 printf 有什么区别? cout 基于类型安全的重载和流状态,易组合自定义类型;printf 用格式串和可变参数,类型不匹配可能未定义行为。性能取决于同步、缓冲和实现,不能一概而论。"
    },
    {
      "id": "q-caade4d2a7e9",
      "source": {
        "file": "2.凌云面试自查--C++.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "C++",
      "section": "面试自测",
      "number": "37",
      "title": "重载运算符?",
      "stem": "重载运算符?",
      "prompt": "重载运算符?",
      "choices": [],
      "answer": {
        "display": "可为用户自定义类型重载多数运算符，使语义自然；不能创建新运算符，也不能改变优先级、结合性或操作数个数。至少一个操作数应是类或枚举类型。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-9ea467adf5/section/cd56d7e6db/q/q-caade4d2a7e9",
      "parseWarnings": [],
      "searchText": "c++ 面试自测 重载运算符? 重载运算符? 可为用户自定义类型重载多数运算符,使语义自然;不能创建新运算符,也不能改变优先级、结合性或操作数个数。至少一个操作数应是类或枚举类型。"
    },
    {
      "id": "q-f566b6eb184e",
      "source": {
        "file": "2.凌云面试自查--C++.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "C++",
      "section": "面试自测",
      "number": "38",
      "title": "C++ 类型转换有哪四种?",
      "stem": "C++ 类型转换有哪四种?",
      "prompt": "C++ 类型转换有哪四种?",
      "choices": [],
      "answer": {
        "display": "static_cast 做受检查的常规转换；dynamic_cast 做多态层次运行期检查；const_cast 增删 cv 限定；reinterpret_cast 做低层位模式/指针解释转换，风险最高。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-9ea467adf5/section/cd56d7e6db/q/q-f566b6eb184e",
      "parseWarnings": [],
      "searchText": "c++ 面试自测 c++ 类型转换有哪四种? c++ 类型转换有哪四种? static_cast 做受检查的常规转换;dynamic_cast 做多态层次运行期检查;const_cast 增删 cv 限定;reinterpret_cast 做低层位模式/指针解释转换,风险最高。"
    },
    {
      "id": "q-b0bf5e3139bb",
      "source": {
        "file": "2.凌云面试自查--C++.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "C++",
      "section": "面试自测",
      "number": "39",
      "title": "隐式转换,如何消除隐式转换?",
      "stem": "隐式转换,如何消除隐式转换?",
      "prompt": "隐式转换,如何消除隐式转换?",
      "choices": [],
      "answer": {
        "display": "隐式转换由转换构造、转换运算符和标准转换触发。给单参数构造和转换运算符加 explicit，必要时 delete 不想要的重载，并启用严格警告可减少意外转换。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-9ea467adf5/section/cd56d7e6db/q/q-b0bf5e3139bb",
      "parseWarnings": [],
      "searchText": "c++ 面试自测 隐式转换,如何消除隐式转换? 隐式转换,如何消除隐式转换? 隐式转换由转换构造、转换运算符和标准转换触发。给单参数构造和转换运算符加 explicit,必要时 delete 不想要的重载,并启用严格警告可减少意外转换。"
    },
    {
      "id": "q-ae5e4d0bc3b6",
      "source": {
        "file": "2.凌云面试自查--C++.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "C++",
      "section": "面试自测",
      "number": "40",
      "title": "迭代器 ++it,it++ 哪个好,为什么",
      "stem": "迭代器 ++it,it++ 哪个好,为什么",
      "prompt": "迭代器 ++it,it++ 哪个好,为什么",
      "choices": [],
      "answer": {
        "display": "对迭代器通常优先 ++it：前置递增后返回自身，后置 it++ 语义上需保留旧值，非平凡迭代器可能多一次拷贝。优化器常能消除，但前置写法表达更直接。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-9ea467adf5/section/cd56d7e6db/q/q-ae5e4d0bc3b6",
      "parseWarnings": [],
      "searchText": "c++ 面试自测 迭代器 ++it,it++ 哪个好,为什么 迭代器 ++it,it++ 哪个好,为什么 对迭代器通常优先 ++it:前置递增后返回自身,后置 it++ 语义上需保留旧值,非平凡迭代器可能多一次拷贝。优化器常能消除,但前置写法表达更直接。"
    },
    {
      "id": "q-4fce2189a4e1",
      "source": {
        "file": "2.凌云面试自查--C++.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "C++",
      "section": "面试自测",
      "number": "41",
      "title": "C++ 如何处理多个异常的?",
      "stem": "C++ 如何处理多个异常的?",
      "prompt": "C++ 如何处理多个异常的?",
      "choices": [],
      "answer": {
        "display": "用 try 包围可能抛异常的代码，按从具体到一般排列多个 catch；类型匹配后进入首个处理器，catch(...) 兜底，throw; 可原样重抛。RAII 负责栈展开期间清理资源。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-9ea467adf5/section/cd56d7e6db/q/q-4fce2189a4e1",
      "parseWarnings": [],
      "searchText": "c++ 面试自测 c++ 如何处理多个异常的? c++ 如何处理多个异常的? 用 try 包围可能抛异常的代码,按从具体到一般排列多个 catch;类型匹配后进入首个处理器,catch(...) 兜底,throw; 可原样重抛。raii 负责栈展开期间清理资源。"
    },
    {
      "id": "q-501a59488cac",
      "source": {
        "file": "2.凌云面试自查--C++.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "C++",
      "section": "面试自测",
      "number": "42",
      "title": "模板和实现可不可以不写在一个文件里面?为什么?",
      "stem": "模板和实现可不可以不写在一个文件里面?为什么?",
      "prompt": "模板和实现可不可以不写在一个文件里面?为什么?",
      "choices": [],
      "answer": {
        "display": "可以，但调用点必须能获得定义，或在实现文件中为所有需要的类型做显式实例化；否则通常会链接失败。常见做法是头文件包含模板实现文件。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-9ea467adf5/section/cd56d7e6db/q/q-501a59488cac",
      "parseWarnings": [],
      "searchText": "c++ 面试自测 模板和实现可不可以不写在一个文件里面?为什么? 模板和实现可不可以不写在一个文件里面?为什么? 可以,但调用点必须能获得定义,或在实现文件中为所有需要的类型做显式实例化;否则通常会链接失败。常见做法是头文件包含模板实现文件。"
    },
    {
      "id": "q-d6950cdc8ba8",
      "source": {
        "file": "2.凌云面试自查--C++.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "C++",
      "section": "面试自测",
      "number": "43",
      "title": "在成员函数中调用 delete this 会出现什么问题?对象还 可以使用吗?",
      "stem": "在成员函数中调用 delete this 会出现什么问题?对象还\n可以使用吗?",
      "prompt": "在成员函数中调用 delete this 会出现什么问题?对象还\n可以使用吗?",
      "choices": [],
      "answer": {
        "display": "delete this 只有对象确由单个 new 创建且之后不再访问、不会再次 delete 时才可能成立；返回后 this、成员和任何引用都已悬空。它极易造成 use-after-free/double free，应改用明确所有权。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-9ea467adf5/section/cd56d7e6db/q/q-d6950cdc8ba8",
      "parseWarnings": [],
      "searchText": "c++ 面试自测 在成员函数中调用 delete this 会出现什么问题?对象还 可以使用吗? 在成员函数中调用 delete this 会出现什么问题?对象还 可以使用吗? delete this 只有对象确由单个 new 创建且之后不再访问、不会再次 delete 时才可能成立;返回后 this、成员和任何引用都已悬空。它极易造成 use-after-free/double free,应改用明确所有权。"
    },
    {
      "id": "q-e739091f4336",
      "source": {
        "file": "2.凌云面试自查--C++.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "C++",
      "section": "面试自测",
      "number": "44",
      "title": "智能指针的作用;",
      "stem": "智能指针的作用;",
      "prompt": "智能指针的作用;",
      "choices": [],
      "answer": {
        "display": "智能指针用 RAII 自动管理动态对象：unique_ptr 独占所有权，shared_ptr 共享引用计数，weak_ptr 非拥有观察 shared_ptr 对象。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-9ea467adf5/section/cd56d7e6db/q/q-e739091f4336",
      "parseWarnings": [],
      "searchText": "c++ 面试自测 智能指针的作用; 智能指针的作用; 智能指针用 raii 自动管理动态对象:unique_ptr 独占所有权,shared_ptr 共享引用计数,weak_ptr 非拥有观察 shared_ptr 对象。"
    },
    {
      "id": "q-6a4b9eaf78d8",
      "source": {
        "file": "2.凌云面试自查--C++.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "C++",
      "section": "面试自测",
      "number": "45",
      "title": "auto_ptr 作用",
      "stem": "auto_ptr 作用",
      "prompt": "auto_ptr 作用",
      "choices": [],
      "answer": {
        "display": "auto_ptr 曾以“复制即转移所有权”管理对象，语义危险，C++11 已弃用、C++17 移除；应使用 unique_ptr。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-9ea467adf5/section/cd56d7e6db/q/q-6a4b9eaf78d8",
      "parseWarnings": [],
      "searchText": "c++ 面试自测 auto_ptr 作用 auto_ptr 作用 auto_ptr 曾以“复制即转移所有权”管理对象,语义危险,c++11 已弃用、c++17 移除;应使用 unique_ptr。"
    },
    {
      "id": "q-14f35921dd02",
      "source": {
        "file": "2.凌云面试自查--C++.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "C++",
      "section": "面试自测",
      "number": "46",
      "title": "使用智能指针管理内存资源, RAII 是什么?",
      "stem": "使用智能指针管理内存资源, RAII 是什么?",
      "prompt": "使用智能指针管理内存资源, RAII 是什么?",
      "choices": [],
      "answer": {
        "display": "RAII 在对象构造时获取资源、析构时释放资源，把清理绑定到作用域。智能指针、锁守卫、文件封装都能在正常返回和异常路径自动清理。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-9ea467adf5/section/cd56d7e6db/q/q-14f35921dd02",
      "parseWarnings": [],
      "searchText": "c++ 面试自测 使用智能指针管理内存资源, raii 是什么? 使用智能指针管理内存资源, raii 是什么? raii 在对象构造时获取资源、析构时释放资源,把清理绑定到作用域。智能指针、锁守卫、文件封装都能在正常返回和异常路径自动清理。"
    },
    {
      "id": "q-4c2632d42c7f",
      "source": {
        "file": "2.凌云面试自查--C++.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "C++",
      "section": "面试自测",
      "number": "47",
      "title": "智能指针类的手动实现?",
      "stem": "智能指针类的手动实现?",
      "prompt": "智能指针类的手动实现?",
      "choices": [],
      "answer": {
        "display": "最小独占智能指针需保存 T*，析构 delete，禁用拷贝，提供移动构造/移动赋值、get/release/reset 和 *、->；实际项目应使用标准 unique_ptr，数组和自定义删除器还需额外处理。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-9ea467adf5/section/cd56d7e6db/q/q-4c2632d42c7f",
      "parseWarnings": [],
      "searchText": "c++ 面试自测 智能指针类的手动实现? 智能指针类的手动实现? 最小独占智能指针需保存 t*,析构 delete,禁用拷贝,提供移动构造/移动赋值、get/release/reset 和 *、->;实际项目应使用标准 unique_ptr,数组和自定义删除器还需额外处理。"
    },
    {
      "id": "q-bc131a241a90",
      "source": {
        "file": "2.凌云面试自查--C++.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "C++",
      "section": "面试自测",
      "number": "48",
      "title": "Denug 和 release 的区别",
      "stem": "Denug 和 release 的区别",
      "prompt": "Denug 和 release 的区别",
      "choices": [],
      "answer": {
        "display": "Debug 通常关闭或降低优化并保留调试符号、断言，便于定位；Release 通常启用优化并可能定义 NDEBUG、移除断言。两者行为差异可能暴露未定义行为，不能只测试 Debug。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-9ea467adf5/section/cd56d7e6db/q/q-bc131a241a90",
      "parseWarnings": [],
      "searchText": "c++ 面试自测 denug 和 release 的区别 denug 和 release 的区别 debug 通常关闭或降低优化并保留调试符号、断言,便于定位;release 通常启用优化并可能定义 ndebug、移除断言。两者行为差异可能暴露未定义行为,不能只测试 debug。"
    },
    {
      "id": "q-70376c5daf3b",
      "source": {
        "file": "2.凌云面试自查--C++.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "C++",
      "section": "面试自测",
      "number": "49",
      "title": "虚函数与纯虚函数的区别在于",
      "stem": "虚函数与纯虚函数的区别在于",
      "prompt": "虚函数与纯虚函数的区别在于",
      "choices": [],
      "answer": {
        "display": "虚函数可有基类实现并允许覆盖；纯虚函数用 =0 声明，使类成为抽象类，派生类通常必须实现后才能实例化。纯虚函数也可以在类外提供定义。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-9ea467adf5/section/cd56d7e6db/q/q-70376c5daf3b",
      "parseWarnings": [],
      "searchText": "c++ 面试自测 虚函数与纯虚函数的区别在于 虚函数与纯虚函数的区别在于 虚函数可有基类实现并允许覆盖;纯虚函数用 =0 声明,使类成为抽象类,派生类通常必须实现后才能实例化。纯虚函数也可以在类外提供定义。"
    },
    {
      "id": "q-8673d042ba42",
      "source": {
        "file": "2.凌云面试自查--C++.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "C++",
      "section": "面试自测",
      "number": "50",
      "title": "智能指针怎么用?智能指针出现循环引用怎么解决?",
      "stem": "智能指针怎么用?智能指针出现循环引用怎么解决?",
      "prompt": "智能指针怎么用?智能指针出现循环引用怎么解决?",
      "choices": [],
      "answer": {
        "display": "用 make_unique/make_shared 创建并让所有权清晰。shared_ptr 相互强引用会形成环而无法归零，应把反向或非拥有关系改为 weak_ptr，并在使用前 lock。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-9ea467adf5/section/cd56d7e6db/q/q-8673d042ba42",
      "parseWarnings": [],
      "searchText": "c++ 面试自测 智能指针怎么用?智能指针出现循环引用怎么解决? 智能指针怎么用?智能指针出现循环引用怎么解决? 用 make_unique/make_shared 创建并让所有权清晰。shared_ptr 相互强引用会形成环而无法归零,应把反向或非拥有关系改为 weak_ptr,并在使用前 lock。"
    },
    {
      "id": "q-0e2bb80c7500",
      "source": {
        "file": "2.凌云面试自查--C++.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "C++",
      "section": "面试自测",
      "number": "2.1",
      "title": "vector 与 list 的区别与应用?怎么找某 vector 或者 list 的倒数第二个元素",
      "stem": "vector 与 list 的区别与应用?怎么找某 vector 或者 list\n的倒数第二个元素",
      "prompt": "vector 与 list 的区别与应用?怎么找某 vector 或者 list\n的倒数第二个元素",
      "choices": [],
      "answer": {
        "display": "vector 连续存储、随机访问 O(1)、尾插摊还 O(1)，中间插删需搬移；list 节点分散、双向迭代，中间已知位置插删 O(1)但无随机访问。倒数第二个：vector 用 end()-2；list 先 --end() 两次，元素至少两个。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-9ea467adf5/section/cd56d7e6db/q/q-0e2bb80c7500",
      "parseWarnings": [],
      "searchText": "c++ 面试自测 vector 与 list 的区别与应用?怎么找某 vector 或者 list 的倒数第二个元素 vector 与 list 的区别与应用?怎么找某 vector 或者 list 的倒数第二个元素 vector 连续存储、随机访问 o(1)、尾插摊还 o(1),中间插删需搬移;list 节点分散、双向迭代,中间已知位置插删 o(1)但无随机访问。倒数第二个:vector 用 end()-2;list 先 --end() 两次,元素至少两个。"
    },
    {
      "id": "q-5f2c695be03b",
      "source": {
        "file": "2.凌云面试自查--C++.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "C++",
      "section": "面试自测",
      "number": "2.2",
      "title": "STL vector 的实现,删除其中的元素,迭代器如何变 化?为什么是两倍扩容?释放空间?",
      "stem": "STL vector 的实现,删除其中的元素,迭代器如何变\n化?为什么是两倍扩容?释放空间?",
      "prompt": "STL vector 的实现,删除其中的元素,迭代器如何变\n化?为什么是两倍扩容?释放空间?",
      "choices": [],
      "answer": {
        "display": "vector 维护首地址、size 和 capacity；扩容时分配更大连续区并移动/复制元素，旧迭代器全部失效。erase 使删除点及其后的迭代器失效。增长倍数是实现策略，不是标准固定两倍；clear 不减 capacity，shrink_to_fit 也只是非强制请求。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-9ea467adf5/section/cd56d7e6db/q/q-5f2c695be03b",
      "parseWarnings": [],
      "searchText": "c++ 面试自测 stl vector 的实现,删除其中的元素,迭代器如何变 化?为什么是两倍扩容?释放空间? stl vector 的实现,删除其中的元素,迭代器如何变 化?为什么是两倍扩容?释放空间? vector 维护首地址、size 和 capacity;扩容时分配更大连续区并移动/复制元素,旧迭代器全部失效。erase 使删除点及其后的迭代器失效。增长倍数是实现策略,不是标准固定两倍;clear 不减 capacity,shrink_to_fit 也只是非强制请求。"
    },
    {
      "id": "q-744769e31e6d",
      "source": {
        "file": "2.凌云面试自查--C++.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "C++",
      "section": "面试自测",
      "number": "2.3",
      "title": "容器内部怎么删除一个元素",
      "stem": "容器内部怎么删除一个元素",
      "prompt": "容器内部怎么删除一个元素",
      "choices": [],
      "answer": {
        "display": "顺序容器用 erase(iterator)；vector 批量按值删除常用 erase-remove 惯用法，C++20 可 std::erase_if。关联容器可 erase(key) 或 erase(iterator)，遍历删除要使用 erase 返回的下一个迭代器。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-9ea467adf5/section/cd56d7e6db/q/q-744769e31e6d",
      "parseWarnings": [],
      "searchText": "c++ 面试自测 容器内部怎么删除一个元素 容器内部怎么删除一个元素 顺序容器用 erase(iterator);vector 批量按值删除常用 erase-remove 惯用法,c++20 可 std::erase_if。关联容器可 erase(key) 或 erase(iterator),遍历删除要使用 erase 返回的下一个迭代器。"
    },
    {
      "id": "q-3e8b5de13291",
      "source": {
        "file": "2.凌云面试自查--C++.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "C++",
      "section": "面试自测",
      "number": "2.4",
      "title": "STL 迭代器如何实现",
      "stem": "STL 迭代器如何实现",
      "prompt": "STL 迭代器如何实现",
      "choices": [],
      "answer": {
        "display": "迭代器把容器遍历抽象成类似指针的接口，重载 *、->、++ 和比较；不同类别提供输入、前向、双向、随机访问等能力，算法按能力而非容器类型编写。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-9ea467adf5/section/cd56d7e6db/q/q-3e8b5de13291",
      "parseWarnings": [],
      "searchText": "c++ 面试自测 stl 迭代器如何实现 stl 迭代器如何实现 迭代器把容器遍历抽象成类似指针的接口,重载 *、->、++ 和比较;不同类别提供输入、前向、双向、随机访问等能力,算法按能力而非容器类型编写。"
    },
    {
      "id": "q-8e3c65e1cc5c",
      "source": {
        "file": "2.凌云面试自查--C++.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "C++",
      "section": "面试自测",
      "number": "2.5",
      "title": "set 与 hash_set 的区别",
      "stem": "set 与 hash_set 的区别",
      "prompt": "set 与 hash_set 的区别",
      "choices": [],
      "answer": {
        "display": "set 通常是有序红黑树，操作 O(log n)，支持顺序和范围查询；hash_set 非标准旧称，标准对应 unordered_set，平均 O(1)但无序，最坏 O(n)，依赖哈希质量。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-9ea467adf5/section/cd56d7e6db/q/q-8e3c65e1cc5c",
      "parseWarnings": [],
      "searchText": "c++ 面试自测 set 与 hash_set 的区别 set 与 hash_set 的区别 set 通常是有序红黑树,操作 o(log n),支持顺序和范围查询;hash_set 非标准旧称,标准对应 unordered_set,平均 o(1)但无序,最坏 o(n),依赖哈希质量。"
    },
    {
      "id": "q-d603080acc13",
      "source": {
        "file": "2.凌云面试自查--C++.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "C++",
      "section": "面试自测",
      "number": "2.6",
      "title": "hashmap 与 map 的区别",
      "stem": "hashmap 与 map 的区别",
      "prompt": "hashmap 与 map 的区别",
      "choices": [],
      "answer": {
        "display": "map 有序、通常红黑树，O(log n)且支持范围查询；unordered_map 哈希桶，平均 O(1)、无序，扩容可能抖动且最坏 O(n)。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-9ea467adf5/section/cd56d7e6db/q/q-d603080acc13",
      "parseWarnings": [],
      "searchText": "c++ 面试自测 hashmap 与 map 的区别 hashmap 与 map 的区别 map 有序、通常红黑树,o(log n)且支持范围查询;unordered_map 哈希桶,平均 o(1)、无序,扩容可能抖动且最坏 o(n)。"
    },
    {
      "id": "q-e1f65468dd98",
      "source": {
        "file": "2.凌云面试自查--C++.pdf",
        "page": 4,
        "anchor": null
      },
      "topic": "C++",
      "section": "面试自测",
      "number": "2.7",
      "title": "map 、 set 是怎么实现的,红黑树是怎么能够同时实现 这两种容器? 为什么使用红黑树?",
      "stem": "map 、 set 是怎么实现的,红黑树是怎么能够同时实现\n这两种容器? 为什么使用红黑树?",
      "prompt": "map 、 set 是怎么实现的,红黑树是怎么能够同时实现\n这两种容器? 为什么使用红黑树?",
      "choices": [],
      "answer": {
        "display": "map/set 通常都用红黑树：set 节点的键就是值；map 节点保存 pair<const Key,T>，比较键。红黑树是近似平衡树，旋转和着色成本受控，查找插删稳定 O(log n)。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-9ea467adf5/section/cd56d7e6db/q/q-e1f65468dd98",
      "parseWarnings": [],
      "searchText": "c++ 面试自测 map 、 set 是怎么实现的,红黑树是怎么能够同时实现 这两种容器? 为什么使用红黑树? map 、 set 是怎么实现的,红黑树是怎么能够同时实现 这两种容器? 为什么使用红黑树? map/set 通常都用红黑树:set 节点的键就是值;map 节点保存 pair<const key,t>,比较键。红黑树是近似平衡树,旋转和着色成本受控,查找插删稳定 o(log n)。"
    },
    {
      "id": "q-4df0bcf11f7b",
      "source": {
        "file": "2.凌云面试自查--C++.pdf",
        "page": 4,
        "anchor": null
      },
      "topic": "C++",
      "section": "面试自测",
      "number": "2.8",
      "title": "map 插入方式有几种?",
      "stem": "map 插入方式有几种?",
      "prompt": "map 插入方式有几种?",
      "choices": [],
      "answer": {
        "display": "常见有 insert(pair)、emplace、operator[]、insert_or_assign 和 try_emplace。若不想缺键时默认构造值，优先 insert/emplace/try_emplace。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-9ea467adf5/section/cd56d7e6db/q/q-4df0bcf11f7b",
      "parseWarnings": [],
      "searchText": "c++ 面试自测 map 插入方式有几种? map 插入方式有几种? 常见有 insert(pair)、emplace、operator[]、insert_or_assign 和 try_emplace。若不想缺键时默认构造值,优先 insert/emplace/try_emplace。"
    },
    {
      "id": "q-d680f700ed74",
      "source": {
        "file": "2.凌云面试自查--C++.pdf",
        "page": 4,
        "anchor": null
      },
      "topic": "C++",
      "section": "面试自测",
      "number": "2.9",
      "title": "STL 中 unordered_map(hash_map) 和 map 的区别, hash_map 如何解决冲突以及扩容",
      "stem": "STL 中 unordered_map(hash_map) 和 map 的区别,\nhash_map 如何解决冲突以及扩容",
      "prompt": "STL 中 unordered_map(hash_map) 和 map 的区别,\nhash_map 如何解决冲突以及扩容",
      "choices": [],
      "answer": {
        "display": "unordered_map 用哈希桶和链式/等价结构处理冲突；负载因子超过阈值会 rehash 到更多桶。map 用有序树。rehash 会使迭代器失效，但元素引用和指针通常仍有效。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-9ea467adf5/section/cd56d7e6db/q/q-d680f700ed74",
      "parseWarnings": [],
      "searchText": "c++ 面试自测 stl 中 unordered_map(hash_map) 和 map 的区别, hash_map 如何解决冲突以及扩容 stl 中 unordered_map(hash_map) 和 map 的区别, hash_map 如何解决冲突以及扩容 unordered_map 用哈希桶和链式/等价结构处理冲突;负载因子超过阈值会 rehash 到更多桶。map 用有序树。rehash 会使迭代器失效,但元素引用和指针通常仍有效。"
    },
    {
      "id": "q-1b82c8166f43",
      "source": {
        "file": "2.凌云面试自查--C++.pdf",
        "page": 4,
        "anchor": null
      },
      "topic": "C++",
      "section": "面试自测",
      "number": "2.10",
      "title": "vector 越界访问下标, map 越界访问下标? vector 删 除元素时会不会释放空间?",
      "stem": "vector 越界访问下标, map 越界访问下标? vector 删\n除元素时会不会释放空间?",
      "prompt": "vector 越界访问下标, map 越界访问下标? vector 删\n除元素时会不会释放空间?",
      "choices": [],
      "answer": {
        "display": "vector 的 operator[] 越界是未定义行为，at() 抛 out_of_range；map 的 [] 缺键会插入默认值，at() 缺键抛异常。vector erase 会移动元素并减 size，但通常不减 capacity。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-9ea467adf5/section/cd56d7e6db/q/q-1b82c8166f43",
      "parseWarnings": [],
      "searchText": "c++ 面试自测 vector 越界访问下标, map 越界访问下标? vector 删 除元素时会不会释放空间? vector 越界访问下标, map 越界访问下标? vector 删 除元素时会不会释放空间? vector 的 operator[] 越界是未定义行为,at() 抛 out_of_range;map 的 [] 缺键会插入默认值,at() 缺键抛异常。vector erase 会移动元素并减 size,但通常不减 capacity。"
    },
    {
      "id": "q-e268b1f8719d",
      "source": {
        "file": "2.凌云面试自查--C++.pdf",
        "page": 4,
        "anchor": null
      },
      "topic": "C++",
      "section": "面试自测",
      "number": "2.11",
      "title": "map[] 与 find 的区别?",
      "stem": "map[] 与 find 的区别?",
      "prompt": "map[] 与 find 的区别?",
      "choices": [],
      "answer": {
        "display": "map[key] 在键不存在时插入一个默认构造的 mapped value；find 只查找、不修改容器，失败返回 end。只读查询应使用 find、contains 或 at。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-9ea467adf5/section/cd56d7e6db/q/q-e268b1f8719d",
      "parseWarnings": [],
      "searchText": "c++ 面试自测 map[] 与 find 的区别? map[] 与 find 的区别? map[key] 在键不存在时插入一个默认构造的 mapped value;find 只查找、不修改容器,失败返回 end。只读查询应使用 find、contains 或 at。"
    },
    {
      "id": "q-2ca63fae071d",
      "source": {
        "file": "2.凌云面试自查--C++.pdf",
        "page": 4,
        "anchor": null
      },
      "topic": "C++",
      "section": "面试自测",
      "number": "2.12",
      "title": "STL 中 list 与 queue 之间的区别",
      "stem": "STL 中 list 与 queue 之间的区别",
      "prompt": "STL 中 list 与 queue 之间的区别",
      "choices": [],
      "answer": {
        "display": "list 是双向链表容器，可在任意已知位置插删并双向遍历；queue 是先进先出的容器适配器，只暴露 front/back/push/pop，底层默认 deque，也可选 list。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-9ea467adf5/section/cd56d7e6db/q/q-2ca63fae071d",
      "parseWarnings": [],
      "searchText": "c++ 面试自测 stl 中 list 与 queue 之间的区别 stl 中 list 与 queue 之间的区别 list 是双向链表容器,可在任意已知位置插删并双向遍历;queue 是先进先出的容器适配器,只暴露 front/back/push/pop,底层默认 deque,也可选 list。"
    },
    {
      "id": "q-c219d09aa430",
      "source": {
        "file": "2.凌云面试自查--C++.pdf",
        "page": 4,
        "anchor": null
      },
      "topic": "C++",
      "section": "面试自测",
      "number": "2.13",
      "title": "STL 中的 allocator,deallocator",
      "stem": "STL 中的 allocator,deallocator",
      "prompt": "STL 中的 allocator,deallocator",
      "choices": [],
      "answer": {
        "display": "allocator 把内存获取与对象构造分开：allocate/deallocate 管理原始存储，allocator_traits::construct/destroy 管理对象生命周期。标准容器通过 allocator_traits 适配自定义分配器。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-9ea467adf5/section/cd56d7e6db/q/q-c219d09aa430",
      "parseWarnings": [],
      "searchText": "c++ 面试自测 stl 中的 allocator,deallocator stl 中的 allocator,deallocator allocator 把内存获取与对象构造分开:allocate/deallocate 管理原始存储,allocator_traits::construct/destroy 管理对象生命周期。标准容器通过 allocator_traits 适配自定义分配器。"
    },
    {
      "id": "q-b43d702f97b1",
      "source": {
        "file": "2.凌云面试自查--C++.pdf",
        "page": 4,
        "anchor": null
      },
      "topic": "C++",
      "section": "面试自测",
      "number": "2.14",
      "title": "STL 中 hash_map 扩容发生什么?",
      "stem": "STL 中 hash_map 扩容发生什么?",
      "prompt": "STL 中 hash_map 扩容发生什么?",
      "choices": [],
      "answer": {
        "display": "哈希容器扩容会分配新的桶数组并按哈希值把所有元素重新分桶，复杂度 O(n)。所有迭代器失效，元素引用/指针通常不失效；可 reserve 预留以减少抖动。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-9ea467adf5/section/cd56d7e6db/q/q-b43d702f97b1",
      "parseWarnings": [],
      "searchText": "c++ 面试自测 stl 中 hash_map 扩容发生什么? stl 中 hash_map 扩容发生什么? 哈希容器扩容会分配新的桶数组并按哈希值把所有元素重新分桶,复杂度 o(n)。所有迭代器失效,元素引用/指针通常不失效;可 reserve 预留以减少抖动。"
    },
    {
      "id": "q-676cb0b4ff26",
      "source": {
        "file": "2.凌云面试自查--C++.pdf",
        "page": 4,
        "anchor": null
      },
      "topic": "C++",
      "section": "面试自测",
      "number": "2.15",
      "title": "map 如何创建?",
      "stem": "map 如何创建?",
      "prompt": "map 如何创建?",
      "choices": [],
      "answer": {
        "display": "例如 std::map<int,std::string> m;，可用 {{1,\"a\"},{2,\"b\"}} 初始化；若需要自定义顺序，在模板第三参数提供严格弱序比较器。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-9ea467adf5/section/cd56d7e6db/q/q-676cb0b4ff26",
      "parseWarnings": [],
      "searchText": "c++ 面试自测 map 如何创建? map 如何创建? 例如 std::map<int,std::string> m;,可用 {{1,\"a\"},{2,\"b\"}} 初始化;若需要自定义顺序,在模板第三参数提供严格弱序比较器。"
    },
    {
      "id": "q-1423f104d31d",
      "source": {
        "file": "2.凌云面试自查--C++.pdf",
        "page": 4,
        "anchor": null
      },
      "topic": "C++",
      "section": "面试自测",
      "number": "2.16",
      "title": "vector 的增加删除都是怎么做的?为什么是 1.5 倍?",
      "stem": "vector 的增加删除都是怎么做的?为什么是 1.5 倍?",
      "prompt": "vector 的增加删除都是怎么做的?为什么是 1.5 倍?",
      "choices": [],
      "answer": {
        "display": "尾插在容量足够时原地构造，否则扩容并移动/复制全部元素；中间插入要后移，中间删除要前移。扩容倍率由实现决定，1.5 或 2 都可能，标准只要求复杂度等性质。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-9ea467adf5/section/cd56d7e6db/q/q-1423f104d31d",
      "parseWarnings": [],
      "searchText": "c++ 面试自测 vector 的增加删除都是怎么做的?为什么是 1.5 倍? vector 的增加删除都是怎么做的?为什么是 1.5 倍? 尾插在容量足够时原地构造,否则扩容并移动/复制全部元素;中间插入要后移,中间删除要前移。扩容倍率由实现决定,1.5 或 2 都可能,标准只要求复杂度等性质。"
    },
    {
      "id": "q-668e80b63759",
      "source": {
        "file": "3.凌云面试自查--操作系统.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "面试自测",
      "number": "1.1",
      "title": "Linux 如何查看磁盘分区大小 , 如何查看、修改网卡配 置",
      "stem": "Linux 如何查看磁盘分区大小 , 如何查看、修改网卡配\n置",
      "prompt": "Linux 如何查看磁盘分区大小 , 如何查看、修改网卡配\n置",
      "choices": [],
      "answer": {
        "display": "磁盘/分区用 lsblk、df -h、fdisk -l；网卡与地址用 ip link、ip addr，路由用 ip route。修改配置优先用发行版的 NetworkManager、netplan 或网络配置文件，临时配置可用 ip 命令。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-2556563dae/section/cd56d7e6db/q/q-668e80b63759",
      "parseWarnings": [],
      "searchText": "操作系统 面试自测 linux 如何查看磁盘分区大小 , 如何查看、修改网卡配 置 linux 如何查看磁盘分区大小 , 如何查看、修改网卡配 置 磁盘/分区用 lsblk、df -h、fdisk -l;网卡与地址用 ip link、ip addr,路由用 ip route。修改配置优先用发行版的 networkmanager、netplan 或网络配置文件,临时配置可用 ip 命令。"
    },
    {
      "id": "q-1c0b66242988",
      "source": {
        "file": "3.凌云面试自查--操作系统.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "面试自测",
      "number": "1.2",
      "title": "如何修改网卡的 IP 、子网掩码、默认网关、 DNS",
      "stem": "如何修改网卡的 IP 、子网掩码、默认网关、 DNS",
      "prompt": "如何修改网卡的 IP 、子网掩码、默认网关、 DNS",
      "choices": [],
      "answer": {
        "display": "临时示例：ip addr add 地址/前缀 dev eth0；ip route replace default via 网关；DNS 由 resolvectl/NetworkManager 配置。不要直接把 /etc/resolv.conf 当成所有发行版的永久配置。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-2556563dae/section/cd56d7e6db/q/q-1c0b66242988",
      "parseWarnings": [],
      "searchText": "操作系统 面试自测 如何修改网卡的 ip 、子网掩码、默认网关、 dns 如何修改网卡的 ip 、子网掩码、默认网关、 dns 临时示例:ip addr add 地址/前缀 dev eth0;ip route replace default via 网关;dns 由 resolvectl/networkmanager 配置。不要直接把 /etc/resolv.conf 当成所有发行版的永久配置。"
    },
    {
      "id": "q-b669f79456e0",
      "source": {
        "file": "3.凌云面试自查--操作系统.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "面试自测",
      "number": "1.3",
      "title": "查看当前操作系统内核信息",
      "stem": "查看当前操作系统内核信息",
      "prompt": "查看当前操作系统内核信息",
      "choices": [],
      "answer": {
        "display": "uname -a 查看综合内核信息，uname -r 看内核版本，cat /proc/version 看编译器和构建信息。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-2556563dae/section/cd56d7e6db/q/q-b669f79456e0",
      "parseWarnings": [],
      "searchText": "操作系统 面试自测 查看当前操作系统内核信息 查看当前操作系统内核信息 uname -a 查看综合内核信息,uname -r 看内核版本,cat /proc/version 看编译器和构建信息。"
    },
    {
      "id": "q-1a63266bc03a",
      "source": {
        "file": "3.凌云面试自查--操作系统.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "面试自测",
      "number": "1.4",
      "title": "当前操作系统版本信息",
      "stem": "当前操作系统版本信息",
      "prompt": "当前操作系统版本信息",
      "choices": [],
      "answer": {
        "display": "cat /etc/os-release 查看发行版与版本；hostnamectl 也会显示系统和内核概况。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-2556563dae/section/cd56d7e6db/q/q-1a63266bc03a",
      "parseWarnings": [],
      "searchText": "操作系统 面试自测 当前操作系统版本信息 当前操作系统版本信息 cat /etc/os-release 查看发行版与版本;hostnamectl 也会显示系统和内核概况。"
    },
    {
      "id": "q-9af91148e5a1",
      "source": {
        "file": "3.凌云面试自查--操作系统.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "面试自测",
      "number": "1.5",
      "title": "查看内存信息",
      "stem": "查看内存信息",
      "prompt": "查看内存信息",
      "choices": [],
      "answer": {
        "display": "free -h 看总量与 available，cat /proc/meminfo 看详细项；进程内存可用 ps、top 或 /proc/PID/status。判断可用内存重点看 available，不只看 free。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-2556563dae/section/cd56d7e6db/q/q-9af91148e5a1",
      "parseWarnings": [],
      "searchText": "操作系统 面试自测 查看内存信息 查看内存信息 free -h 看总量与 available,cat /proc/meminfo 看详细项;进程内存可用 ps、top 或 /proc/pid/status。判断可用内存重点看 available,不只看 free。"
    },
    {
      "id": "q-170dac2df71d",
      "source": {
        "file": "3.凌云面试自查--操作系统.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "面试自测",
      "number": "1.6",
      "title": "查看进程占用的文件",
      "stem": "查看进程占用的文件",
      "prompt": "查看进程占用的文件",
      "choices": [],
      "answer": {
        "display": "lsof -p PID 或 ls -l /proc/PID/fd；反查某文件被谁占用可用 lsof 文件 或 fuser 文件。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-2556563dae/section/cd56d7e6db/q/q-170dac2df71d",
      "parseWarnings": [],
      "searchText": "操作系统 面试自测 查看进程占用的文件 查看进程占用的文件 lsof -p pid 或 ls -l /proc/pid/fd;反查某文件被谁占用可用 lsof 文件 或 fuser 文件。"
    },
    {
      "id": "q-5cc0a6ac43b7",
      "source": {
        "file": "3.凌云面试自查--操作系统.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "面试自测",
      "number": "1.7",
      "title": "查看进程占用的地址空间",
      "stem": "查看进程占用的地址空间",
      "prompt": "查看进程占用的地址空间",
      "choices": [],
      "answer": {
        "display": "cat /proc/PID/maps 查看虚拟地址区间，pmap -x PID 汇总映射和占用；更细可看 /proc/PID/smaps。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-2556563dae/section/cd56d7e6db/q/q-5cc0a6ac43b7",
      "parseWarnings": [],
      "searchText": "操作系统 面试自测 查看进程占用的地址空间 查看进程占用的地址空间 cat /proc/pid/maps 查看虚拟地址区间,pmap -x pid 汇总映射和占用;更细可看 /proc/pid/smaps。"
    },
    {
      "id": "q-ad9952083f54",
      "source": {
        "file": "3.凌云面试自查--操作系统.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "面试自测",
      "number": "1.8",
      "title": "查看 cpu, 以及系统硬件信息",
      "stem": "查看 cpu, 以及系统硬件信息",
      "prompt": "查看 cpu, 以及系统硬件信息",
      "choices": [],
      "answer": {
        "display": "CPU 用 lscpu、cat /proc/cpuinfo；PCI/USB 用 lspci、lsusb；块设备 lsblk；整机硬件可用 lshw 或 dmidecode（常需权限）。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-2556563dae/section/cd56d7e6db/q/q-ad9952083f54",
      "parseWarnings": [],
      "searchText": "操作系统 面试自测 查看 cpu, 以及系统硬件信息 查看 cpu, 以及系统硬件信息 cpu 用 lscpu、cat /proc/cpuinfo;pci/usb 用 lspci、lsusb;块设备 lsblk;整机硬件可用 lshw 或 dmidecode(常需权限)。"
    },
    {
      "id": "q-23a3f4f69dce",
      "source": {
        "file": "3.凌云面试自查--操作系统.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "面试自测",
      "number": "1.9",
      "title": "查找所有 .c 文件中含有 “hello world” 的文件",
      "stem": "查找所有 .c 文件中含有 “hello world” 的文件",
      "prompt": "查找所有 .c 文件中含有 “hello world” 的文件",
      "choices": [],
      "answer": {
        "display": "find . -type f -name '*.c' -exec grep -l 'hello world' {} +；也可用 rg -l -g '*.c' 'hello world'，速度通常更快。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-2556563dae/section/cd56d7e6db/q/q-23a3f4f69dce",
      "parseWarnings": [],
      "searchText": "操作系统 面试自测 查找所有 .c 文件中含有 “hello world” 的文件 查找所有 .c 文件中含有 “hello world” 的文件 find . -type f -name '*.c' -exec grep -l 'hello world' {} +;也可用 rg -l -g '*.c' 'hello world',速度通常更快。"
    },
    {
      "id": "q-67865c8b392d",
      "source": {
        "file": "3.凌云面试自查--操作系统.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "面试自测",
      "number": "1.10",
      "title": "操作系统五大功能",
      "stem": "操作系统五大功能",
      "prompt": "操作系统五大功能",
      "choices": [],
      "answer": {
        "display": "常概括为处理器/进程管理、存储管理、设备管理、文件管理和作业/用户接口管理；不同教材分类名称略有差异。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-2556563dae/section/cd56d7e6db/q/q-67865c8b392d",
      "parseWarnings": [],
      "searchText": "操作系统 面试自测 操作系统五大功能 操作系统五大功能 常概括为处理器/进程管理、存储管理、设备管理、文件管理和作业/用户接口管理;不同教材分类名称略有差异。"
    },
    {
      "id": "q-71c834c50afa",
      "source": {
        "file": "3.凌云面试自查--操作系统.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "面试自测",
      "number": "1.11",
      "title": "进程调度有哪些调度算法",
      "stem": "进程调度有哪些调度算法",
      "prompt": "进程调度有哪些调度算法",
      "choices": [],
      "answer": {
        "display": "常见有 FCFS、短作业/最短剩余时间、优先级、时间片轮转、多级队列和多级反馈队列；实时系统还有 RMS、EDF。选择取决于吞吐、响应、公平和截止期。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-2556563dae/section/cd56d7e6db/q/q-71c834c50afa",
      "parseWarnings": [],
      "searchText": "操作系统 面试自测 进程调度有哪些调度算法 进程调度有哪些调度算法 常见有 fcfs、短作业/最短剩余时间、优先级、时间片轮转、多级队列和多级反馈队列;实时系统还有 rms、edf。选择取决于吞吐、响应、公平和截止期。"
    },
    {
      "id": "q-0606751fa705",
      "source": {
        "file": "3.凌云面试自查--操作系统.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "面试自测",
      "number": "1.12",
      "title": "内存管理有哪些调度算法",
      "stem": "内存管理有哪些调度算法",
      "prompt": "内存管理有哪些调度算法",
      "choices": [],
      "answer": {
        "display": "题目表述不严谨。连续分配常见首次/最佳/最坏/下次适应；分页系统常考页面置换 FIFO、LRU、Clock、LFU。内存管理本身通常不称“调度算法”。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-2556563dae/section/cd56d7e6db/q/q-0606751fa705",
      "parseWarnings": [],
      "searchText": "操作系统 面试自测 内存管理有哪些调度算法 内存管理有哪些调度算法 题目表述不严谨。连续分配常见首次/最佳/最坏/下次适应;分页系统常考页面置换 fifo、lru、clock、lfu。内存管理本身通常不称“调度算法”。"
    },
    {
      "id": "q-1cc0a6fb9b63",
      "source": {
        "file": "3.凌云面试自查--操作系统.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "面试自测",
      "number": "1.13",
      "title": "什么是软链接 , 什么是硬链接",
      "stem": "什么是软链接 , 什么是硬链接",
      "prompt": "什么是软链接 , 什么是硬链接",
      "choices": [],
      "answer": {
        "display": "硬链接是同一文件 inode 的另一个目录项，通常不能跨文件系统且一般不链接目录；软链接是保存目标路径的独立文件，可跨文件系统，目标删除后会悬空。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-2556563dae/section/cd56d7e6db/q/q-1cc0a6fb9b63",
      "parseWarnings": [],
      "searchText": "操作系统 面试自测 什么是软链接 , 什么是硬链接 什么是软链接 , 什么是硬链接 硬链接是同一文件 inode 的另一个目录项,通常不能跨文件系统且一般不链接目录;软链接是保存目标路径的独立文件,可跨文件系统,目标删除后会悬空。"
    },
    {
      "id": "q-a26235968a97",
      "source": {
        "file": "3.凌云面试自查--操作系统.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "面试自测",
      "number": "1.14",
      "title": "什么是可重入函数 , 不可重入函数 ? 哪些原因导致函数 不可重入 ?",
      "stem": "什么是可重入函数 , 不可重入函数 ? 哪些原因导致函数\n不可重入 ?",
      "prompt": "什么是可重入函数 , 不可重入函数 ? 哪些原因导致函数\n不可重入 ?",
      "choices": [],
      "answer": {
        "display": "可重入函数在执行中被打断后再次调用仍正确，通常不依赖未保护的共享可变状态。使用静态缓冲区、全局状态、非原子共享数据、不可重入库函数或未保护资源会破坏可重入性。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-2556563dae/section/cd56d7e6db/q/q-a26235968a97",
      "parseWarnings": [],
      "searchText": "操作系统 面试自测 什么是可重入函数 , 不可重入函数 ? 哪些原因导致函数 不可重入 ? 什么是可重入函数 , 不可重入函数 ? 哪些原因导致函数 不可重入 ? 可重入函数在执行中被打断后再次调用仍正确,通常不依赖未保护的共享可变状态。使用静态缓冲区、全局状态、非原子共享数据、不可重入库函数或未保护资源会破坏可重入性。"
    },
    {
      "id": "q-367c317cd4e7",
      "source": {
        "file": "3.凌云面试自查--操作系统.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "面试自测",
      "number": "1.15",
      "title": "gdb 是什么 ? 怎么使用的 ?",
      "stem": "gdb 是什么 ? 怎么使用的 ?",
      "prompt": "gdb 是什么 ? 怎么使用的 ?",
      "choices": [],
      "answer": {
        "display": "GDB 是源码级调试器。常用流程：gcc -g 编译，gdb 程序，break 设断点，run，next/step，print，backtrace，continue；调 core 用 gdb 程序 core。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-2556563dae/section/cd56d7e6db/q/q-367c317cd4e7",
      "parseWarnings": [],
      "searchText": "操作系统 面试自测 gdb 是什么 ? 怎么使用的 ? gdb 是什么 ? 怎么使用的 ? gdb 是源码级调试器。常用流程:gcc -g 编译,gdb 程序,break 设断点,run,next/step,print,backtrace,continue;调 core 用 gdb 程序 core。"
    },
    {
      "id": "q-27154e30a939",
      "source": {
        "file": "3.凌云面试自查--操作系统.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "面试自测",
      "number": "1.16",
      "title": "linux 下有哪些设备?",
      "stem": "linux 下有哪些设备?",
      "prompt": "linux 下有哪些设备?",
      "choices": [],
      "answer": {
        "display": "从驱动接口常分字符设备、块设备和网络设备；Linux 还以总线、设备、驱动模型组织 platform、PCI、USB、I2C、SPI 等具体设备。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-2556563dae/section/cd56d7e6db/q/q-27154e30a939",
      "parseWarnings": [],
      "searchText": "操作系统 面试自测 linux 下有哪些设备? linux 下有哪些设备? 从驱动接口常分字符设备、块设备和网络设备;linux 还以总线、设备、驱动模型组织 platform、pci、usb、i2c、spi 等具体设备。"
    },
    {
      "id": "q-9a6da530a563",
      "source": {
        "file": "3.凌云面试自查--操作系统.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "面试自测",
      "number": "1.17",
      "title": "什么是 VFS (虚拟文件系统)?",
      "stem": "什么是 VFS (虚拟文件系统)?",
      "prompt": "什么是 VFS (虚拟文件系统)?",
      "choices": [],
      "answer": {
        "display": "VFS 是内核的统一文件系统抽象，通过 inode、dentry、file 和 super_block 等对象及操作表，把 open/read/write 等系统调用转发给 ext4、procfs、NFS 等具体实现。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-2556563dae/section/cd56d7e6db/q/q-9a6da530a563",
      "parseWarnings": [],
      "searchText": "操作系统 面试自测 什么是 vfs (虚拟文件系统)? 什么是 vfs (虚拟文件系统)? vfs 是内核的统一文件系统抽象,通过 inode、dentry、file 和 super_block 等对象及操作表,把 open/read/write 等系统调用转发给 ext4、procfs、nfs 等具体实现。"
    },
    {
      "id": "q-285115465cc4",
      "source": {
        "file": "3.凌云面试自查--操作系统.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "面试自测",
      "number": "1.18",
      "title": "什么是块设备和字符设备和网络设备 ?",
      "stem": "什么是块设备和字符设备和网络设备 ?",
      "prompt": "什么是块设备和字符设备和网络设备 ?",
      "choices": [],
      "answer": {
        "display": "字符设备按字节流访问，常通过 /dev 节点；块设备按块并支持随机访问和页缓存；网络设备通过协议栈和 socket 收发报文，通常不以普通 /dev 文件读写。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-2556563dae/section/cd56d7e6db/q/q-285115465cc4",
      "parseWarnings": [],
      "searchText": "操作系统 面试自测 什么是块设备和字符设备和网络设备 ? 什么是块设备和字符设备和网络设备 ? 字符设备按字节流访问,常通过 /dev 节点;块设备按块并支持随机访问和页缓存;网络设备通过协议栈和 socket 收发报文,通常不以普通 /dev 文件读写。"
    },
    {
      "id": "q-9e7d73526113",
      "source": {
        "file": "3.凌云面试自查--操作系统.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "面试自测",
      "number": "2.1",
      "title": "什么是文件 IO , IO 常用的系统调用有哪些? 如何实现 文件拷贝?",
      "stem": "什么是文件 IO , IO 常用的系统调用有哪些? 如何实现\n文件拷贝?",
      "prompt": "什么是文件 IO , IO 常用的系统调用有哪些? 如何实现\n文件拷贝?",
      "choices": [],
      "answer": {
        "display": "文件 I/O 指通过文件描述符访问对象，常用 open/close/read/write/lseek/stat。拷贝要循环 read，处理短读和 EINTR，再循环 write 处理短写，最后检查 close 错误。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-2556563dae/section/cd56d7e6db/q/q-9e7d73526113",
      "parseWarnings": [],
      "searchText": "操作系统 面试自测 什么是文件 io , io 常用的系统调用有哪些? 如何实现 文件拷贝? 什么是文件 io , io 常用的系统调用有哪些? 如何实现 文件拷贝? 文件 i/o 指通过文件描述符访问对象,常用 open/close/read/write/lseek/stat。拷贝要循环 read,处理短读和 eintr,再循环 write 处理短写,最后检查 close 错误。"
    },
    {
      "id": "q-02b530e75790",
      "source": {
        "file": "3.凌云面试自查--操作系统.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "面试自测",
      "number": "2.2",
      "title": "系统调用 ( 系统 API, 文件 IO) 和标准 IO( 库函数 ) 有什么区 别? 什么是缓冲、缓冲有哪些",
      "stem": "系统调用 ( 系统 API, 文件 IO) 和标准 IO( 库函数 ) 有什么区\n别? 什么是缓冲、缓冲有哪些",
      "prompt": "系统调用 ( 系统 API, 文件 IO) 和标准 IO( 库函数 ) 有什么区\n别? 什么是缓冲、缓冲有哪些",
      "choices": [],
      "answer": {
        "display": "系统调用 I/O 直接使用 fd 和内核接口；stdio 是 FILE* 库层封装并提供用户态缓冲。缓冲常分全缓冲、行缓冲和无缓冲，最终仍会通过 read/write 等系统调用。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-2556563dae/section/cd56d7e6db/q/q-02b530e75790",
      "parseWarnings": [],
      "searchText": "操作系统 面试自测 系统调用 ( 系统 api, 文件 io) 和标准 io( 库函数 ) 有什么区 别? 什么是缓冲、缓冲有哪些 系统调用 ( 系统 api, 文件 io) 和标准 io( 库函数 ) 有什么区 别? 什么是缓冲、缓冲有哪些 系统调用 i/o 直接使用 fd 和内核接口;stdio 是 file* 库层封装并提供用户态缓冲。缓冲常分全缓冲、行缓冲和无缓冲,最终仍会通过 read/write 等系统调用。"
    },
    {
      "id": "q-8ebc45775b78",
      "source": {
        "file": "3.凌云面试自查--操作系统.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "面试自测",
      "number": "2.3",
      "title": "么是同步 , 异步 ? 什么是阻塞和非阻塞 ?",
      "stem": "么是同步 , 异步 ? 什么是阻塞和非阻塞 ?",
      "prompt": "么是同步 , 异步 ? 什么是阻塞和非阻塞 ?",
      "choices": [],
      "answer": {
        "display": "同步/异步描述完成通知方式：同步由调用方等待或轮询完成，异步完成后由内核通知；阻塞/非阻塞描述一次调用在条件未满足时是否睡眠等待。两组概念不是同义词。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-2556563dae/section/cd56d7e6db/q/q-8ebc45775b78",
      "parseWarnings": [],
      "searchText": "操作系统 面试自测 么是同步 , 异步 ? 什么是阻塞和非阻塞 ? 么是同步 , 异步 ? 什么是阻塞和非阻塞 ? 同步/异步描述完成通知方式:同步由调用方等待或轮询完成,异步完成后由内核通知;阻塞/非阻塞描述一次调用在条件未满足时是否睡眠等待。两组概念不是同义词。"
    },
    {
      "id": "q-4bcb97d9f045",
      "source": {
        "file": "3.凌云面试自查--操作系统.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "面试自测",
      "number": "2.4",
      "title": "怎么将 socket 设置为阻塞 / 非阻塞模式 ?",
      "stem": "怎么将 socket 设置为阻塞 / 非阻塞模式 ?",
      "prompt": "怎么将 socket 设置为阻塞 / 非阻塞模式 ?",
      "choices": [],
      "answer": {
        "display": "用 fcntl 读出状态标志后增删 O_NONBLOCK：flags=fcntl(fd,F_GETFL); fcntl(fd,F_SETFL,flags|O_NONBLOCK)。创建时也可用 SOCK_NONBLOCK，accept4 可直接得到非阻塞连接。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-2556563dae/section/cd56d7e6db/q/q-4bcb97d9f045",
      "parseWarnings": [],
      "searchText": "操作系统 面试自测 怎么将 socket 设置为阻塞 / 非阻塞模式 ? 怎么将 socket 设置为阻塞 / 非阻塞模式 ? 用 fcntl 读出状态标志后增删 o_nonblock:flags=fcntl(fd,f_getfl); fcntl(fd,f_setfl,flags|o_nonblock)。创建时也可用 sock_nonblock,accept4 可直接得到非阻塞连接。"
    },
    {
      "id": "q-2bc67c91c94a",
      "source": {
        "file": "3.凌云面试自查--操作系统.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "面试自测",
      "number": "2.5",
      "title": "说一下五种 I/O 模型 ? ( 不是 select, poll, epoll)",
      "stem": "说一下五种 I/O 模型 ? ( 不是 select, poll, epoll)",
      "prompt": "说一下五种 I/O 模型 ? ( 不是 select, poll, epoll)",
      "choices": [],
      "answer": {
        "display": "经典五种是阻塞 I/O、非阻塞 I/O、I/O 多路复用、信号驱动 I/O 和异步 I/O。前三种数据就绪后通常仍由进程执行拷贝；真正异步 I/O 在拷贝完成后通知。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-2556563dae/section/cd56d7e6db/q/q-2bc67c91c94a",
      "parseWarnings": [],
      "searchText": "操作系统 面试自测 说一下五种 i/o 模型 ? ( 不是 select, poll, epoll) 说一下五种 i/o 模型 ? ( 不是 select, poll, epoll) 经典五种是阻塞 i/o、非阻塞 i/o、i/o 多路复用、信号驱动 i/o 和异步 i/o。前三种数据就绪后通常仍由进程执行拷贝;真正异步 i/o 在拷贝完成后通知。"
    },
    {
      "id": "q-64c7e6192bd6",
      "source": {
        "file": "3.凌云面试自查--操作系统.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "面试自测",
      "number": "2.6",
      "title": "描述 select, poll, epoll 的工作原理及区别 ?",
      "stem": "描述 select, poll, epoll 的工作原理及区别 ?",
      "prompt": "描述 select, poll, epoll 的工作原理及区别 ?",
      "choices": [],
      "answer": {
        "display": "select 用位图且有 FD_SETSIZE 限制，每次拷贝并扫描；poll 用数组，无固定 1024 位图限制但仍线性扫描；epoll 在内核维护关注集并返回就绪链表，适合大量连接。三者都要正确处理水平/边沿触发和非阻塞 I/O。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-2556563dae/section/cd56d7e6db/q/q-64c7e6192bd6",
      "parseWarnings": [],
      "searchText": "操作系统 面试自测 描述 select, poll, epoll 的工作原理及区别 ? 描述 select, poll, epoll 的工作原理及区别 ? select 用位图且有 fd_setsize 限制,每次拷贝并扫描;poll 用数组,无固定 1024 位图限制但仍线性扫描;epoll 在内核维护关注集并返回就绪链表,适合大量连接。三者都要正确处理水平/边沿触发和非阻塞 i/o。"
    },
    {
      "id": "q-b16469ffbb36",
      "source": {
        "file": "3.凌云面试自查--操作系统.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "面试自测",
      "number": "2.7",
      "title": "什么是内核态和用户态 ? 内核到用户的转换",
      "stem": "什么是内核态和用户态 ? 内核到用户的转换",
      "prompt": "什么是内核态和用户态 ? 内核到用户的转换",
      "choices": [],
      "answer": {
        "display": "用户态受限、内核态可执行特权操作。用户到内核通过系统调用、异常或中断进入；内核校验参数、完成服务后通过返回路径恢复寄存器和权限级回到用户态。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-2556563dae/section/cd56d7e6db/q/q-b16469ffbb36",
      "parseWarnings": [],
      "searchText": "操作系统 面试自测 什么是内核态和用户态 ? 内核到用户的转换 什么是内核态和用户态 ? 内核到用户的转换 用户态受限、内核态可执行特权操作。用户到内核通过系统调用、异常或中断进入;内核校验参数、完成服务后通过返回路径恢复寄存器和权限级回到用户态。"
    },
    {
      "id": "q-c072e9ae637e",
      "source": {
        "file": "3.凌云面试自查--操作系统.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "面试自测",
      "number": "3.1",
      "title": "进程和线程的概念",
      "stem": "进程和线程的概念",
      "prompt": "进程和线程的概念",
      "choices": [],
      "answer": {
        "display": "进程是资源和地址空间的隔离/分配单位；线程是进程内的执行流和调度实体。同一进程线程共享地址空间、文件等资源，但各有寄存器、栈和调度状态。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-2556563dae/section/cd56d7e6db/q/q-c072e9ae637e",
      "parseWarnings": [],
      "searchText": "操作系统 面试自测 进程和线程的概念 进程和线程的概念 进程是资源和地址空间的隔离/分配单位;线程是进程内的执行流和调度实体。同一进程线程共享地址空间、文件等资源,但各有寄存器、栈和调度状态。"
    },
    {
      "id": "q-305d7a2d3306",
      "source": {
        "file": "3.凌云面试自查--操作系统.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "面试自测",
      "number": "3.2",
      "title": "线程和进程有什么区别",
      "stem": "线程和进程有什么区别",
      "prompt": "线程和进程有什么区别",
      "choices": [],
      "answer": {
        "display": "进程隔离强、创建和通信成本相对高；线程共享内存、切换和通信较轻，但数据竞争和一个错误影响整个进程的风险更大。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-2556563dae/section/cd56d7e6db/q/q-305d7a2d3306",
      "parseWarnings": [],
      "searchText": "操作系统 面试自测 线程和进程有什么区别 线程和进程有什么区别 进程隔离强、创建和通信成本相对高;线程共享内存、切换和通信较轻,但数据竞争和一个错误影响整个进程的风险更大。"
    },
    {
      "id": "q-dd364f4b2597",
      "source": {
        "file": "3.凌云面试自查--操作系统.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "面试自测",
      "number": "3.3",
      "title": "什么时候使用多进程 , 什么时候使用多线程",
      "stem": "什么时候使用多进程 , 什么时候使用多线程",
      "prompt": "什么时候使用多进程 , 什么时候使用多线程",
      "choices": [],
      "answer": {
        "display": "需要故障隔离、权限边界或独立地址空间时用多进程；任务紧密共享大量数据且追求低开销时用多线程。实际选择还看库是否线程安全和部署结构。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-2556563dae/section/cd56d7e6db/q/q-dd364f4b2597",
      "parseWarnings": [],
      "searchText": "操作系统 面试自测 什么时候使用多进程 , 什么时候使用多线程 什么时候使用多进程 , 什么时候使用多线程 需要故障隔离、权限边界或独立地址空间时用多进程;任务紧密共享大量数据且追求低开销时用多线程。实际选择还看库是否线程安全和部署结构。"
    },
    {
      "id": "q-671f66343fc9",
      "source": {
        "file": "3.凌云面试自查--操作系统.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "面试自测",
      "number": "3.4",
      "title": "进程三态与五态是什么?",
      "stem": "进程三态与五态是什么?",
      "prompt": "进程三态与五态是什么?",
      "choices": [],
      "answer": {
        "display": "三态通常是就绪、运行、阻塞；五态常再加入新建和终止。部分教材会把挂起细分成更多状态，名称要按所用模型说明。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-2556563dae/section/cd56d7e6db/q/q-671f66343fc9",
      "parseWarnings": [],
      "searchText": "操作系统 面试自测 进程三态与五态是什么? 进程三态与五态是什么? 三态通常是就绪、运行、阻塞;五态常再加入新建和终止。部分教材会把挂起细分成更多状态,名称要按所用模型说明。"
    },
    {
      "id": "q-f334ed63ded6",
      "source": {
        "file": "3.凌云面试自查--操作系统.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "面试自测",
      "number": "3.5",
      "title": "创建进程有哪些方式 ( 了解即可 )",
      "stem": "创建进程有哪些方式 ( 了解即可 )",
      "prompt": "创建进程有哪些方式 ( 了解即可 )",
      "choices": [],
      "answer": {
        "display": "Linux 常用 fork 后 exec 创建新程序，posix_spawn 可组合创建与装载；vfork 是受严格限制的历史优化。内核线程由内核接口创建，不是普通用户程序方式。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-2556563dae/section/cd56d7e6db/q/q-f334ed63ded6",
      "parseWarnings": [],
      "searchText": "操作系统 面试自测 创建进程有哪些方式 ( 了解即可 ) 创建进程有哪些方式 ( 了解即可 ) linux 常用 fork 后 exec 创建新程序,posix_spawn 可组合创建与装载;vfork 是受严格限制的历史优化。内核线程由内核接口创建,不是普通用户程序方式。"
    },
    {
      "id": "q-efcccf544a5c",
      "source": {
        "file": "3.凌云面试自查--操作系统.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "面试自测",
      "number": "3.6",
      "title": "什么是进程上下文与中断上下文 ?",
      "stem": "什么是进程上下文与中断上下文 ?",
      "prompt": "什么是进程上下文与中断上下文 ?",
      "choices": [],
      "answer": {
        "display": "进程上下文代表某线程执行系统调用或内核路径，可睡眠和被调度；中断上下文由硬中断触发，不属于普通进程，不能睡眠，需尽快完成并把耗时工作下放。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-2556563dae/section/cd56d7e6db/q/q-efcccf544a5c",
      "parseWarnings": [],
      "searchText": "操作系统 面试自测 什么是进程上下文与中断上下文 ? 什么是进程上下文与中断上下文 ? 进程上下文代表某线程执行系统调用或内核路径,可睡眠和被调度;中断上下文由硬中断触发,不属于普通进程,不能睡眠,需尽快完成并把耗时工作下放。"
    },
    {
      "id": "q-ac0f1a253bdd",
      "source": {
        "file": "3.凌云面试自查--操作系统.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "面试自测",
      "number": "3.7",
      "title": "fork 和 vfork 有什么区别? 为什么又 fork 还要 vfork ?",
      "stem": "fork 和 vfork 有什么区别? 为什么又 fork 还要 vfork ?",
      "prompt": "fork 和 vfork 有什么区别? 为什么又 fork 还要 vfork ?",
      "choices": [],
      "answer": {
        "display": "fork 产生逻辑独立地址空间并用写时复制优化；vfork 让子进程暂时共享父地址空间并挂起父进程，子进程只能尽快 exec/_exit，修改栈或返回都危险。现代系统多优先 fork/posix_spawn。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-2556563dae/section/cd56d7e6db/q/q-ac0f1a253bdd",
      "parseWarnings": [],
      "searchText": "操作系统 面试自测 fork 和 vfork 有什么区别? 为什么又 fork 还要 vfork ? fork 和 vfork 有什么区别? 为什么又 fork 还要 vfork ? fork 产生逻辑独立地址空间并用写时复制优化;vfork 让子进程暂时共享父地址空间并挂起父进程,子进程只能尽快 exec/_exit,修改栈或返回都危险。现代系统多优先 fork/posix_spawn。"
    },
    {
      "id": "q-3635a9b14ab9",
      "source": {
        "file": "3.凌云面试自查--操作系统.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "面试自测",
      "number": "3.8",
      "title": "什么是写时拷贝技术?",
      "stem": "什么是写时拷贝技术?",
      "prompt": "什么是写时拷贝技术?",
      "choices": [],
      "answer": {
        "display": "写时拷贝先让父子页表共享只读物理页；任一方写入时触发缺页异常，内核复制该页并让写方获得私有副本，避免 fork 立即复制全部内存。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-2556563dae/section/cd56d7e6db/q/q-3635a9b14ab9",
      "parseWarnings": [],
      "searchText": "操作系统 面试自测 什么是写时拷贝技术? 什么是写时拷贝技术? 写时拷贝先让父子页表共享只读物理页;任一方写入时触发缺页异常,内核复制该页并让写方获得私有副本,避免 fork 立即复制全部内存。"
    },
    {
      "id": "q-51867507936e",
      "source": {
        "file": "3.凌云面试自查--操作系统.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "面试自测",
      "number": "3.9",
      "title": "什么是孤儿进程, 什么是僵尸进程, 如何避免产生僵 尸进程?",
      "stem": "什么是孤儿进程, 什么是僵尸进程, 如何避免产生僵\n尸进程?",
      "prompt": "什么是孤儿进程, 什么是僵尸进程, 如何避免产生僵\n尸进程?",
      "choices": [],
      "answer": {
        "display": "孤儿进程是父进程先退出，随后由 init/subreaper 收养；僵尸进程已退出但父进程未回收退出状态。父进程应及时 wait/waitpid，或设计 SIGCHLD 回收机制。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-2556563dae/section/cd56d7e6db/q/q-51867507936e",
      "parseWarnings": [],
      "searchText": "操作系统 面试自测 什么是孤儿进程, 什么是僵尸进程, 如何避免产生僵 尸进程? 什么是孤儿进程, 什么是僵尸进程, 如何避免产生僵 尸进程? 孤儿进程是父进程先退出,随后由 init/subreaper 收养;僵尸进程已退出但父进程未回收退出状态。父进程应及时 wait/waitpid,或设计 sigchld 回收机制。"
    },
    {
      "id": "q-ac271ccaa61e",
      "source": {
        "file": "3.凌云面试自查--操作系统.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "面试自测",
      "number": "3.10",
      "title": "如何知道进程和线程是否已经退出 ?",
      "stem": "如何知道进程和线程是否已经退出 ?",
      "prompt": "如何知道进程和线程是否已经退出 ?",
      "choices": [],
      "answer": {
        "display": "子进程用 wait/waitpid 获取退出状态；POSIX 线程用 pthread_join，分离线程不能 join。外部观察可查 /proc、kill(pid,0) 等，但存在 PID 复用竞态。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-2556563dae/section/cd56d7e6db/q/q-ac271ccaa61e",
      "parseWarnings": [],
      "searchText": "操作系统 面试自测 如何知道进程和线程是否已经退出 ? 如何知道进程和线程是否已经退出 ? 子进程用 wait/waitpid 获取退出状态;posix 线程用 pthread_join,分离线程不能 join。外部观察可查 /proc、kill(pid,0) 等,但存在 pid 复用竞态。"
    },
    {
      "id": "q-f19a38a1418b",
      "source": {
        "file": "3.凌云面试自查--操作系统.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "面试自测",
      "number": "3.11",
      "title": "一个系统最大可以启动多少个线程 ? 怎么设置线程的 优先级 ?",
      "stem": "一个系统最大可以启动多少个线程 ? 怎么设置线程的\n优先级 ?",
      "prompt": "一个系统最大可以启动多少个线程 ? 怎么设置线程的\n优先级 ?",
      "choices": [],
      "answer": {
        "display": "没有统一固定上限，受虚拟内存/线程栈、进程限制、内核线程与 PID 参数等共同约束。普通优先级可用 nice/pthread 调度属性，实时策略 SCHED_FIFO/RR 需要权限。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-2556563dae/section/cd56d7e6db/q/q-f19a38a1418b",
      "parseWarnings": [],
      "searchText": "操作系统 面试自测 一个系统最大可以启动多少个线程 ? 怎么设置线程的 优先级 ? 一个系统最大可以启动多少个线程 ? 怎么设置线程的 优先级 ? 没有统一固定上限,受虚拟内存/线程栈、进程限制、内核线程与 pid 参数等共同约束。普通优先级可用 nice/pthread 调度属性,实时策略 sched_fifo/rr 需要权限。"
    },
    {
      "id": "q-0adc14805c83",
      "source": {
        "file": "3.凌云面试自查--操作系统.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "面试自测",
      "number": "3.12",
      "title": "多线程为什么要设置属性 , 为什么设置栈的大小 ?",
      "stem": "多线程为什么要设置属性 , 为什么设置栈的大小 ?",
      "prompt": "多线程为什么要设置属性 , 为什么设置栈的大小 ?",
      "choices": [],
      "answer": {
        "display": "线程属性可设置分离状态、栈地址/大小、守护区和调度策略。显式控制栈可避免默认栈过大浪费地址空间，或过小导致溢出，并满足实时内存预算。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-2556563dae/section/cd56d7e6db/q/q-0adc14805c83",
      "parseWarnings": [],
      "searchText": "操作系统 面试自测 多线程为什么要设置属性 , 为什么设置栈的大小 ? 多线程为什么要设置属性 , 为什么设置栈的大小 ? 线程属性可设置分离状态、栈地址/大小、守护区和调度策略。显式控制栈可避免默认栈过大浪费地址空间,或过小导致溢出,并满足实时内存预算。"
    },
    {
      "id": "q-4aa3a541fc5c",
      "source": {
        "file": "3.凌云面试自查--操作系统.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "面试自测",
      "number": "3.13",
      "title": "线程的堆栈大小要怎么设置 , 默认是多少 , 最小是多少 ?",
      "stem": "线程的堆栈大小要怎么设置 , 默认是多少 , 最小是多少 ?",
      "prompt": "线程的堆栈大小要怎么设置 , 默认是多少 , 最小是多少 ?",
      "choices": [],
      "answer": {
        "display": "根据最深调用链、局部变量、库函数和中断/信号余量估算并压测。pthread 默认值由实现和 RLIMIT_STACK 决定，常见但不保证为 8MiB；最小值至少满足 PTHREAD_STACK_MIN，仍要加 TLS 和守护区需求。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-2556563dae/section/cd56d7e6db/q/q-4aa3a541fc5c",
      "parseWarnings": [],
      "searchText": "操作系统 面试自测 线程的堆栈大小要怎么设置 , 默认是多少 , 最小是多少 ? 线程的堆栈大小要怎么设置 , 默认是多少 , 最小是多少 ? 根据最深调用链、局部变量、库函数和中断/信号余量估算并压测。pthread 默认值由实现和 rlimit_stack 决定,常见但不保证为 8mib;最小值至少满足 pthread_stack_min,仍要加 tls 和守护区需求。"
    },
    {
      "id": "q-a0755e6c3529",
      "source": {
        "file": "3.凌云面试自查--操作系统.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "面试自测",
      "number": "3.14",
      "title": "怎么保证主线程创建的子线程先执行 ? 线程间通信有 哪些方式 ?",
      "stem": "怎么保证主线程创建的子线程先执行 ? 线程间通信有\n哪些方式 ?",
      "prompt": "怎么保证主线程创建的子线程先执行 ? 线程间通信有\n哪些方式 ?",
      "choices": [],
      "answer": {
        "display": "不要靠 sleep 保证顺序；用条件变量、信号量、屏障或握手事件让子线程在条件满足后运行。线程通信可用共享内存配合锁、条件变量、队列、eventfd/pipe 等。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-2556563dae/section/cd56d7e6db/q/q-a0755e6c3529",
      "parseWarnings": [],
      "searchText": "操作系统 面试自测 怎么保证主线程创建的子线程先执行 ? 线程间通信有 哪些方式 ? 怎么保证主线程创建的子线程先执行 ? 线程间通信有 哪些方式 ? 不要靠 sleep 保证顺序;用条件变量、信号量、屏障或握手事件让子线程在条件满足后运行。线程通信可用共享内存配合锁、条件变量、队列、eventfd/pipe 等。"
    },
    {
      "id": "q-ca9ff451ef52",
      "source": {
        "file": "3.凌云面试自查--操作系统.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "面试自测",
      "number": "3.15",
      "title": "什么是线程的同步与互斥 ? 互斥锁 , 条件变量和信号量 的区别 ?",
      "stem": "什么是线程的同步与互斥 ? 互斥锁 , 条件变量和信号量\n的区别 ?",
      "prompt": "什么是线程的同步与互斥 ? 互斥锁 , 条件变量和信号量\n的区别 ?",
      "choices": [],
      "answer": {
        "display": "互斥保证同一时刻只有一个线程进临界区；同步协调先后和条件。互斥锁保护所有权，条件变量等待状态变化且必须配锁，信号量是可计数许可并可用于资源数或事件。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-2556563dae/section/cd56d7e6db/q/q-ca9ff451ef52",
      "parseWarnings": [],
      "searchText": "操作系统 面试自测 什么是线程的同步与互斥 ? 互斥锁 , 条件变量和信号量 的区别 ? 什么是线程的同步与互斥 ? 互斥锁 , 条件变量和信号量 的区别 ? 互斥保证同一时刻只有一个线程进临界区;同步协调先后和条件。互斥锁保护所有权,条件变量等待状态变化且必须配锁,信号量是可计数许可并可用于资源数或事件。"
    },
    {
      "id": "q-7ecd52750282",
      "source": {
        "file": "3.凌云面试自查--操作系统.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "面试自测",
      "number": "3.16",
      "title": "什么是临界区 , 什么是临界资源 ?",
      "stem": "什么是临界区 , 什么是临界资源 ?",
      "prompt": "什么是临界区 , 什么是临界资源 ?",
      "choices": [],
      "answer": {
        "display": "临界资源是会被并发访问且要求一致性的共享资源；访问它的代码片段是临界区。必须用锁、原子操作或单线程串行化保护。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-2556563dae/section/cd56d7e6db/q/q-7ecd52750282",
      "parseWarnings": [],
      "searchText": "操作系统 面试自测 什么是临界区 , 什么是临界资源 ? 什么是临界区 , 什么是临界资源 ? 临界资源是会被并发访问且要求一致性的共享资源;访问它的代码片段是临界区。必须用锁、原子操作或单线程串行化保护。"
    },
    {
      "id": "q-a8ec90f3b4de",
      "source": {
        "file": "3.凌云面试自查--操作系统.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "面试自测",
      "number": "3.17",
      "title": "什么是线程池 ?",
      "stem": "什么是线程池 ?",
      "prompt": "什么是线程池 ?",
      "choices": [],
      "answer": {
        "display": "线程池预先创建固定或可调数量工作线程，从线程安全队列取任务执行，减少频繁建线程开销并限制并发。关键是任务队列、停止协议、背压和异常隔离。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-2556563dae/section/cd56d7e6db/q/q-a8ec90f3b4de",
      "parseWarnings": [],
      "searchText": "操作系统 面试自测 什么是线程池 ? 什么是线程池 ? 线程池预先创建固定或可调数量工作线程,从线程安全队列取任务执行,减少频繁建线程开销并限制并发。关键是任务队列、停止协议、背压和异常隔离。"
    },
    {
      "id": "q-457f12a0e971",
      "source": {
        "file": "3.凌云面试自查--操作系统.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "面试自测",
      "number": "3.18",
      "title": "进程间通信有几种?",
      "stem": "进程间通信有几种?",
      "prompt": "进程间通信有几种?",
      "choices": [],
      "answer": {
        "display": "常见 IPC 有匿名/命名管道、消息队列、共享内存、信号量、信号、Unix/网络 socket，以及 mmap 共享文件；选择看数据量、同步、跨主机和生命周期。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-2556563dae/section/cd56d7e6db/q/q-457f12a0e971",
      "parseWarnings": [],
      "searchText": "操作系统 面试自测 进程间通信有几种? 进程间通信有几种? 常见 ipc 有匿名/命名管道、消息队列、共享内存、信号量、信号、unix/网络 socket,以及 mmap 共享文件;选择看数据量、同步、跨主机和生命周期。"
    },
    {
      "id": "q-49f16973f7ba",
      "source": {
        "file": "3.凌云面试自查--操作系统.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "面试自测",
      "number": "3.19",
      "title": "什么是死锁 ? 死锁产生的原因 ? 死锁的产生有哪些条 件 ? 怎么解决死锁 ?",
      "stem": "什么是死锁 ? 死锁产生的原因 ? 死锁的产生有哪些条\n件 ? 怎么解决死锁 ?",
      "prompt": "什么是死锁 ? 死锁产生的原因 ? 死锁的产生有哪些条\n件 ? 怎么解决死锁 ?",
      "choices": [],
      "answer": {
        "display": "死锁是参与者永久等待彼此资源。四个必要条件是互斥、占有并等待、不可剥夺、循环等待。可通过固定加锁顺序、一次申请、超时/trylock、减少锁范围和检测恢复来处理。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-2556563dae/section/cd56d7e6db/q/q-49f16973f7ba",
      "parseWarnings": [],
      "searchText": "操作系统 面试自测 什么是死锁 ? 死锁产生的原因 ? 死锁的产生有哪些条 件 ? 怎么解决死锁 ? 什么是死锁 ? 死锁产生的原因 ? 死锁的产生有哪些条 件 ? 怎么解决死锁 ? 死锁是参与者永久等待彼此资源。四个必要条件是互斥、占有并等待、不可剥夺、循环等待。可通过固定加锁顺序、一次申请、超时/trylock、减少锁范围和检测恢复来处理。"
    },
    {
      "id": "q-527e765855f7",
      "source": {
        "file": "3.凌云面试自查--操作系统.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "面试自测",
      "number": "3.20",
      "title": "线程间怎么进行通信以及同步",
      "stem": "线程间怎么进行通信以及同步",
      "prompt": "线程间怎么进行通信以及同步",
      "choices": [],
      "answer": {
        "display": "线程共享同一地址空间，通信常直接共享对象或通过并发队列；同步用互斥锁、读写锁、条件变量、信号量、屏障和原子操作。共享数据必须定义所有权和 happens-before 关系。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-2556563dae/section/cd56d7e6db/q/q-527e765855f7",
      "parseWarnings": [],
      "searchText": "操作系统 面试自测 线程间怎么进行通信以及同步 线程间怎么进行通信以及同步 线程共享同一地址空间,通信常直接共享对象或通过并发队列;同步用互斥锁、读写锁、条件变量、信号量、屏障和原子操作。共享数据必须定义所有权和 happens-before 关系。"
    },
    {
      "id": "q-f56c780d03c8",
      "source": {
        "file": "3.凌云面试自查--操作系统.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "面试自测",
      "number": "3.21",
      "title": "线程同步实现的方式?",
      "stem": "线程同步实现的方式?",
      "prompt": "线程同步实现的方式?",
      "choices": [],
      "answer": {
        "display": "可用 mutex、rwlock、condition variable、semaphore、barrier、spinlock 和原子变量。选型取决于是否允许睡眠、临界区长短、读写比例和上下文限制。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-2556563dae/section/cd56d7e6db/q/q-f56c780d03c8",
      "parseWarnings": [],
      "searchText": "操作系统 面试自测 线程同步实现的方式? 线程同步实现的方式? 可用 mutex、rwlock、condition variable、semaphore、barrier、spinlock 和原子变量。选型取决于是否允许睡眠、临界区长短、读写比例和上下文限制。"
    },
    {
      "id": "q-838592393370",
      "source": {
        "file": "3.凌云面试自查--操作系统.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "面试自测",
      "number": "3.22",
      "title": "Linux 内核中有哪几种锁 ; 自旋锁与互斥锁有什么区 别 ?",
      "stem": "Linux 内核中有哪几种锁 ; 自旋锁与互斥锁有什么区\n别 ?",
      "prompt": "Linux 内核中有哪几种锁 ; 自旋锁与互斥锁有什么区\n别 ?",
      "choices": [],
      "answer": {
        "display": "内核常见有自旋锁、mutex、rwlock/rwsem、semaphore、completion、seqlock、RCU 等。自旋锁忙等、不可睡眠，适合短临界区/原子上下文；mutex 等待时可睡眠，只能在可睡眠上下文使用。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-2556563dae/section/cd56d7e6db/q/q-838592393370",
      "parseWarnings": [],
      "searchText": "操作系统 面试自测 linux 内核中有哪几种锁 ; 自旋锁与互斥锁有什么区 别 ? linux 内核中有哪几种锁 ; 自旋锁与互斥锁有什么区 别 ? 内核常见有自旋锁、mutex、rwlock/rwsem、semaphore、completion、seqlock、rcu 等。自旋锁忙等、不可睡眠,适合短临界区/原子上下文;mutex 等待时可睡眠,只能在可睡眠上下文使用。"
    },
    {
      "id": "q-e6a0e72bcd11",
      "source": {
        "file": "3.凌云面试自查--操作系统.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "面试自测",
      "number": "3.23",
      "title": "条件变量和信号量的区别",
      "stem": "条件变量和信号量的区别",
      "prompt": "条件变量和信号量的区别",
      "choices": [],
      "answer": {
        "display": "条件变量不保存“事件次数”，等待者需在锁保护下反复检查谓词；信号量保存计数，post 可先于 wait。条件变量适合状态变化，信号量适合许可数或事件计数。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-2556563dae/section/cd56d7e6db/q/q-e6a0e72bcd11",
      "parseWarnings": [],
      "searchText": "操作系统 面试自测 条件变量和信号量的区别 条件变量和信号量的区别 条件变量不保存“事件次数”,等待者需在锁保护下反复检查谓词;信号量保存计数,post 可先于 wait。条件变量适合状态变化,信号量适合许可数或事件计数。"
    },
    {
      "id": "q-4c2043f241e0",
      "source": {
        "file": "3.凌云面试自查--操作系统.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "面试自测",
      "number": "3.24",
      "title": "条件变量和互斥锁为什么要配合使用",
      "stem": "条件变量和互斥锁为什么要配合使用",
      "prompt": "条件变量和互斥锁为什么要配合使用",
      "choices": [],
      "answer": {
        "display": "互斥锁保护共享谓词，避免检查条件与进入睡眠之间丢失唤醒；cond_wait 会原子地释放锁并睡眠，醒来后重新加锁，再用 while 检查条件以处理虚假唤醒。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-2556563dae/section/cd56d7e6db/q/q-4c2043f241e0",
      "parseWarnings": [],
      "searchText": "操作系统 面试自测 条件变量和互斥锁为什么要配合使用 条件变量和互斥锁为什么要配合使用 互斥锁保护共享谓词,避免检查条件与进入睡眠之间丢失唤醒;cond_wait 会原子地释放锁并睡眠,醒来后重新加锁,再用 while 检查条件以处理虚假唤醒。"
    },
    {
      "id": "q-1f44707f4cb7",
      "source": {
        "file": "3.凌云面试自查--操作系统.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "面试自测",
      "number": "3.25",
      "title": "信号与信号量的区别",
      "stem": "信号与信号量的区别",
      "prompt": "信号与信号量的区别",
      "choices": [],
      "answer": {
        "display": "信号是内核向进程/线程投递的异步通知，处理函数受异步信号安全限制；信号量是同步原语，保存计数并协调线程/进程访问资源。名称相似但机制完全不同。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-2556563dae/section/cd56d7e6db/q/q-1f44707f4cb7",
      "parseWarnings": [],
      "searchText": "操作系统 面试自测 信号与信号量的区别 信号与信号量的区别 信号是内核向进程/线程投递的异步通知,处理函数受异步信号安全限制;信号量是同步原语,保存计数并协调线程/进程访问资源。名称相似但机制完全不同。"
    },
    {
      "id": "q-53b7e5891d58",
      "source": {
        "file": "3.凌云面试自查--操作系统.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "面试自测",
      "number": "4.1",
      "title": "描述一下字符设备驱动编写的流程",
      "stem": "描述一下字符设备驱动编写的流程",
      "prompt": "描述一下字符设备驱动编写的流程",
      "choices": [],
      "answer": {
        "display": "典型流程：确定设备和 DT 匹配；申请并初始化设备私有数据/硬件；分配设备号、初始化并注册 cdev、创建设备节点；实现 file_operations；错误路径逆序释放；remove 时停止并注销。使用 devm 可简化部分资源回收。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-2556563dae/section/cd56d7e6db/q/q-53b7e5891d58",
      "parseWarnings": [],
      "searchText": "操作系统 面试自测 描述一下字符设备驱动编写的流程 描述一下字符设备驱动编写的流程 典型流程:确定设备和 dt 匹配;申请并初始化设备私有数据/硬件;分配设备号、初始化并注册 cdev、创建设备节点;实现 file_operations;错误路径逆序释放;remove 时停止并注销。使用 devm 可简化部分资源回收。"
    },
    {
      "id": "q-c2175b3717ed",
      "source": {
        "file": "3.凌云面试自查--操作系统.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "面试自测",
      "number": "4.2",
      "title": "什么是中断的上半部 , 什么是中断的下半部 ?",
      "stem": "什么是中断的上半部 , 什么是中断的下半部 ?",
      "prompt": "什么是中断的上半部 , 什么是中断的下半部 ?",
      "choices": [],
      "answer": {
        "display": "上半部是硬中断处理，确认/清除中断源并快速保存必要状态，不能睡眠；下半部延后执行可推迟的工作，缩短关中断或硬中断占用时间。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-2556563dae/section/cd56d7e6db/q/q-c2175b3717ed",
      "parseWarnings": [],
      "searchText": "操作系统 面试自测 什么是中断的上半部 , 什么是中断的下半部 ? 什么是中断的上半部 , 什么是中断的下半部 ? 上半部是硬中断处理,确认/清除中断源并快速保存必要状态,不能睡眠;下半部延后执行可推迟的工作,缩短关中断或硬中断占用时间。"
    },
    {
      "id": "q-5db7f0aada08",
      "source": {
        "file": "3.凌云面试自查--操作系统.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "面试自测",
      "number": "4.3",
      "title": "中断的下半部有哪些实现机制 ?",
      "stem": "中断的下半部有哪些实现机制 ?",
      "prompt": "中断的下半部有哪些实现机制 ?",
      "choices": [],
      "answer": {
        "display": "常见有 softirq、tasklet（基于 softirq）、workqueue 和 threaded IRQ。softirq/tasklet 不能睡眠；workqueue/线程化中断在进程上下文执行，可睡眠。新代码常优先线程化中断或 workqueue。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-2556563dae/section/cd56d7e6db/q/q-5db7f0aada08",
      "parseWarnings": [],
      "searchText": "操作系统 面试自测 中断的下半部有哪些实现机制 ? 中断的下半部有哪些实现机制 ? 常见有 softirq、tasklet(基于 softirq)、workqueue 和 threaded irq。softirq/tasklet 不能睡眠;workqueue/线程化中断在进程上下文执行,可睡眠。新代码常优先线程化中断或 workqueue。"
    },
    {
      "id": "q-25bb61d93325",
      "source": {
        "file": "3.凌云面试自查--操作系统.pdf",
        "page": 4,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "面试自测",
      "number": "4.4",
      "title": "Linux 系统启动流程及 U-boot",
      "stem": "Linux 系统启动流程及 U-boot",
      "prompt": "Linux 系统启动流程及 U-boot",
      "choices": [],
      "answer": {
        "display": "上电后 Boot ROM 选择启动介质并装载 SPL/TPL，SPL 初始化 DRAM 后进入 U-Boot；U-Boot 初始化设备、取得内核/DTB/initramfs并传参跳转；内核解压初始化、挂载根文件系统并启动 PID 1，最后进入用户空间服务。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-2556563dae/section/cd56d7e6db/q/q-25bb61d93325",
      "parseWarnings": [],
      "searchText": "操作系统 面试自测 linux 系统启动流程及 u-boot linux 系统启动流程及 u-boot 上电后 boot rom 选择启动介质并装载 spl/tpl,spl 初始化 dram 后进入 u-boot;u-boot 初始化设备、取得内核/dtb/initramfs并传参跳转;内核解压初始化、挂载根文件系统并启动 pid 1,最后进入用户空间服务。"
    },
    {
      "id": "q-0b3bf09c0439",
      "source": {
        "file": "3.凌云面试自查--算法.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "算法",
      "section": "面试自测",
      "number": "1",
      "title": "下面描述说法正确的是",
      "stem": "下面描述说法正确的是",
      "prompt": "下面描述说法正确的是\nA. 顺序存储结构的存储空间一定是连续的,链式的存储空间不一定是连续的\nB. 线性表的链式存储结构与顺序存储结构所需要的存储空间是相同的\nC. 有序线性表既可以采用顺序存储,也可以采用链式存储结构\nD. 顺序存储结构只针对线性结构,链式存储结构只针对非线性结构\n答案:",
      "choices": [
        {
          "key": "A",
          "text": "顺序存储结构的存储空间一定是连续的,链式的存储空间不一定是连续的"
        },
        {
          "key": "B",
          "text": "线性表的链式存储结构与顺序存储结构所需要的存储空间是相同的"
        },
        {
          "key": "C",
          "text": "有序线性表既可以采用顺序存储,也可以采用链式存储结构"
        },
        {
          "key": "D",
          "text": "顺序存储结构只针对线性结构,链式存储结构只针对非线性结构\n答案:"
        }
      ],
      "answer": {
        "display": "A、C",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "顺序存储地址连续；链式存储节点可分散。有序线性表既能用数组也能用链表。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "A",
          "C"
        ]
      },
      "route": "#/doc/doc-f763415fdc/section/cd56d7e6db/q/q-0b3bf09c0439",
      "parseWarnings": [],
      "searchText": "算法 面试自测 下面描述说法正确的是 下面描述说法正确的是 a. 顺序存储结构的存储空间一定是连续的,链式的存储空间不一定是连续的 b. 线性表的链式存储结构与顺序存储结构所需要的存储空间是相同的 c. 有序线性表既可以采用顺序存储,也可以采用链式存储结构 d. 顺序存储结构只针对线性结构,链式存储结构只针对非线性结构 答案: a、c 顺序存储地址连续;链式存储节点可分散。有序线性表既能用数组也能用链表。"
    },
    {
      "id": "q-2fb7e3b06075",
      "source": {
        "file": "3.凌云面试自查--算法.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "算法",
      "section": "面试自测",
      "number": "2",
      "title": "并排序的关系是",
      "stem": "就排序算法所用的辅助空间而言,堆非序,快速排序,归\n并排序的关系是",
      "prompt": "就排序算法所用的辅助空间而言,堆非序,快速排序,归\n并排序的关系是\nA. 堆排序 < 归并排序 < 快速排序\nB. 堆排序 = 归并排序 = 快速排序\nC. 堆排序 < 快速排序 < 归并排序\nD. 堆排序 > 快速排序 > 归并排序\n答案:\n多选题",
      "choices": [
        {
          "key": "A",
          "text": "堆排序 < 归并排序 < 快速排序"
        },
        {
          "key": "B",
          "text": "堆排序 = 归并排序 = 快速排序"
        },
        {
          "key": "C",
          "text": "堆排序 < 快速排序 < 归并排序"
        },
        {
          "key": "D",
          "text": "堆排序 > 快速排序 > 归并排序\n答案:\n多选题"
        }
      ],
      "answer": {
        "display": "C",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "典型辅助空间：堆排序 O(1)，快速排序平均递归栈 O(log n)，归并排序 O(n)。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "C"
        ]
      },
      "route": "#/doc/doc-f763415fdc/section/cd56d7e6db/q/q-2fb7e3b06075",
      "parseWarnings": [],
      "searchText": "算法 面试自测 并排序的关系是 就排序算法所用的辅助空间而言,堆非序,快速排序,归 并排序的关系是 a. 堆排序 < 归并排序 < 快速排序 b. 堆排序 = 归并排序 = 快速排序 c. 堆排序 < 快速排序 < 归并排序 d. 堆排序 > 快速排序 > 归并排序 答案: 多选题 c 典型辅助空间:堆排序 o(1),快速排序平均递归栈 o(log n),归并排序 o(n)。"
    },
    {
      "id": "q-e5ca717acf7d",
      "source": {
        "file": "3.凌云面试自查--算法.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "算法",
      "section": "面试自测",
      "number": "3",
      "title": "以下哪些不是链表的特征",
      "stem": "以下哪些不是链表的特征",
      "prompt": "以下哪些不是链表的特征\nA. 可以随机访问表内的元素\nB. 需要事先估计存储空间\nC. 数据在内存中一定是连续的\nD. 插入或删除时 , 无需移动其他元素\n答案:\n多选题",
      "choices": [
        {
          "key": "A",
          "text": "可以随机访问表内的元素"
        },
        {
          "key": "B",
          "text": "需要事先估计存储空间"
        },
        {
          "key": "C",
          "text": "数据在内存中一定是连续的"
        },
        {
          "key": "D",
          "text": "插入或删除时 , 无需移动其他元素\n答案:\n多选题"
        }
      ],
      "answer": {
        "display": "A、B、C",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "链表不能按下标随机访问，不必预估连续空间，节点也不要求连续；已知位置插删无需搬移其他元素。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "A",
          "B",
          "C"
        ]
      },
      "route": "#/doc/doc-f763415fdc/section/cd56d7e6db/q/q-e5ca717acf7d",
      "parseWarnings": [],
      "searchText": "算法 面试自测 以下哪些不是链表的特征 以下哪些不是链表的特征 a. 可以随机访问表内的元素 b. 需要事先估计存储空间 c. 数据在内存中一定是连续的 d. 插入或删除时 , 无需移动其他元素 答案: 多选题 a、b、c 链表不能按下标随机访问,不必预估连续空间,节点也不要求连续;已知位置插删无需搬移其他元素。"
    },
    {
      "id": "q-5daa7e62d857",
      "source": {
        "file": "3.凌云面试自查--算法.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "算法",
      "section": "面试自测",
      "number": "4",
      "title": "下面那些说法是正确的 ()",
      "stem": "下面那些说法是正确的 ()",
      "prompt": "下面那些说法是正确的 ()\nA. 在具有头结点的单链表中,头指针指向链表的第一个数据结点的存储位置\nB. 用循环单链表表示的链队列中,可以不设置对头指针,仅在队尾设置队尾指针\nC. 顺序存储的方式只能用于存储线性结构\nD. 单链接表不是一种随机存储结构\nE. 链式存储的线性表可以随机存取\n答案:",
      "choices": [
        {
          "key": "A",
          "text": "在具有头结点的单链表中,头指针指向链表的第一个数据结点的存储位置"
        },
        {
          "key": "B",
          "text": "用循环单链表表示的链队列中,可以不设置对头指针,仅在队尾设置队尾指针"
        },
        {
          "key": "C",
          "text": "顺序存储的方式只能用于存储线性结构"
        },
        {
          "key": "D",
          "text": "单链接表不是一种随机存储结构"
        },
        {
          "key": "E",
          "text": "链式存储的线性表可以随机存取\n答案:"
        }
      ],
      "answer": {
        "display": "B、D",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "带头结点时头指针指向头结点；循环链队列可只保留尾指针并由 rear->next 找队头；单链表不支持随机存取。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "B",
          "D"
        ]
      },
      "route": "#/doc/doc-f763415fdc/section/cd56d7e6db/q/q-5daa7e62d857",
      "parseWarnings": [],
      "searchText": "算法 面试自测 下面那些说法是正确的 () 下面那些说法是正确的 () a. 在具有头结点的单链表中,头指针指向链表的第一个数据结点的存储位置 b. 用循环单链表表示的链队列中,可以不设置对头指针,仅在队尾设置队尾指针 c. 顺序存储的方式只能用于存储线性结构 d. 单链接表不是一种随机存储结构 e. 链式存储的线性表可以随机存取 答案: b、d 带头结点时头指针指向头结点;循环链队列可只保留尾指针并由 rear->next 找队头;单链表不支持随机存取。"
    },
    {
      "id": "q-62f2b506f8dd",
      "source": {
        "file": "3.凌云面试自查--算法.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "算法",
      "section": "面试自测",
      "number": "5",
      "title": "方法最快 ?",
      "stem": "一个从大到小的数组,按从小到大的顺序排序,哪种排序\n方法最快 ?",
      "prompt": "一个从大到小的数组,按从小到大的顺序排序,哪种排序\n方法最快 ?\nA. 冒泡排序\nB. 快速排序\nC. 堆排序\nD. 插入排序\n答案:",
      "choices": [
        {
          "key": "A",
          "text": "冒泡排序"
        },
        {
          "key": "B",
          "text": "快速排序"
        },
        {
          "key": "C",
          "text": "堆排序"
        },
        {
          "key": "D",
          "text": "插入排序\n答案:"
        }
      ],
      "answer": {
        "display": "C（按通常题意）",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "逆序输入会让朴素冒泡和插入退化为 O(n²)；堆排序稳定为 O(n log n)。快速排序是否更快取决于枢轴策略，题目未说明，存在歧义。",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-f763415fdc/section/cd56d7e6db/q/q-62f2b506f8dd",
      "parseWarnings": [],
      "searchText": "算法 面试自测 方法最快 ? 一个从大到小的数组,按从小到大的顺序排序,哪种排序 方法最快 ? a. 冒泡排序 b. 快速排序 c. 堆排序 d. 插入排序 答案: c(按通常题意) 逆序输入会让朴素冒泡和插入退化为 o(n2);堆排序稳定为 o(n log n)。快速排序是否更快取决于枢轴策略,题目未说明,存在歧义。"
    },
    {
      "id": "q-76c629edbf6d",
      "source": {
        "file": "3.凌云面试自查--算法.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "算法",
      "section": "面试自测",
      "number": "6",
      "title": "便 .",
      "stem": "判断 — 个表达式中左右括号是否匹配,采用实现较为方\n便 .",
      "prompt": "判断 — 个表达式中左右括号是否匹配,采用实现较为方\n便 .\nA. 线性表的顺序存储\nB. 队列\nC. 线性表的链式存储\nD. 栈\n答案:",
      "choices": [
        {
          "key": "A",
          "text": "线性表的顺序存储"
        },
        {
          "key": "B",
          "text": "队列"
        },
        {
          "key": "C",
          "text": "线性表的链式存储"
        },
        {
          "key": "D",
          "text": "栈\n答案:"
        }
      ],
      "answer": {
        "display": "D",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "遇左括号入栈，遇右括号与栈顶配对，结束后栈应为空。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "D"
        ]
      },
      "route": "#/doc/doc-f763415fdc/section/cd56d7e6db/q/q-76c629edbf6d",
      "parseWarnings": [],
      "searchText": "算法 面试自测 便 . 判断 — 个表达式中左右括号是否匹配,采用实现较为方 便 . a. 线性表的顺序存储 b. 队列 c. 线性表的链式存储 d. 栈 答案: d 遇左括号入栈,遇右括号与栈顶配对,结束后栈应为空。"
    },
    {
      "id": "q-92041de36ea0",
      "source": {
        "file": "3.凌云面试自查--算法.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "算法",
      "section": "面试自测",
      "number": "7",
      "title": "关于递归函数说法正确的是",
      "stem": "关于递归函数说法正确的是",
      "prompt": "关于递归函数说法正确的是\nA. 二叉树适合使用递归函数\nB. 递归函数是必须有返回值\nC. 递归函数为了不发生栈溢出错误必须有逻辑判断条件退出调用\nD. 递归算法比非递归算法调用栈占用的内存空间多\n答案:",
      "choices": [
        {
          "key": "A",
          "text": "二叉树适合使用递归函数"
        },
        {
          "key": "B",
          "text": "递归函数是必须有返回值"
        },
        {
          "key": "C",
          "text": "递归函数为了不发生栈溢出错误必须有逻辑判断条件退出调用"
        },
        {
          "key": "D",
          "text": "递归算法比非递归算法调用栈占用的内存空间多\n答案:"
        }
      ],
      "answer": {
        "display": "A、C、D",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "递归不一定有返回值，但必须有能终止递归的基线条件；递归通常消耗额外调用栈。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "A",
          "C",
          "D"
        ]
      },
      "route": "#/doc/doc-f763415fdc/section/cd56d7e6db/q/q-92041de36ea0",
      "parseWarnings": [],
      "searchText": "算法 面试自测 关于递归函数说法正确的是 关于递归函数说法正确的是 a. 二叉树适合使用递归函数 b. 递归函数是必须有返回值 c. 递归函数为了不发生栈溢出错误必须有逻辑判断条件退出调用 d. 递归算法比非递归算法调用栈占用的内存空间多 答案: a、c、d 递归不一定有返回值,但必须有能终止递归的基线条件;递归通常消耗额外调用栈。"
    },
    {
      "id": "q-71334d0f3115",
      "source": {
        "file": "3.凌云面试自查--算法.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "算法",
      "section": "面试自测",
      "number": "8",
      "title": "行 () 操作与链表的长度有关",
      "stem": "在一个长度为 n(n>1) 的单链表上 , 设有头和尾两个指针 , 执\n行 () 操作与链表的长度有关",
      "prompt": "在一个长度为 n(n>1) 的单链表上 , 设有头和尾两个指针 , 执\n行 () 操作与链表的长度有关\nA. 在单链表第一个元素前插入一个新元素\nB. 在单链表最后一个元素后插入一个新元素\nC. 删除单链表中的最后一个元素\nD. 删除单链表的第一个元素\n答案:",
      "choices": [
        {
          "key": "A",
          "text": "在单链表第一个元素前插入一个新元素"
        },
        {
          "key": "B",
          "text": "在单链表最后一个元素后插入一个新元素"
        },
        {
          "key": "C",
          "text": "删除单链表中的最后一个元素"
        },
        {
          "key": "D",
          "text": "删除单链表的第一个元素\n答案:"
        }
      ],
      "answer": {
        "display": "C",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "有尾指针的单链表尾插 O(1)，头部插删 O(1)；删除尾结点仍需从头找前驱，O(n)。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "C"
        ]
      },
      "route": "#/doc/doc-f763415fdc/section/cd56d7e6db/q/q-71334d0f3115",
      "parseWarnings": [],
      "searchText": "算法 面试自测 行 () 操作与链表的长度有关 在一个长度为 n(n>1) 的单链表上 , 设有头和尾两个指针 , 执 行 () 操作与链表的长度有关 a. 在单链表第一个元素前插入一个新元素 b. 在单链表最后一个元素后插入一个新元素 c. 删除单链表中的最后一个元素 d. 删除单链表的第一个元素 答案: c 有尾指针的单链表尾插 o(1),头部插删 o(1);删除尾结点仍需从头找前驱,o(n)。"
    },
    {
      "id": "q-0d2037996555",
      "source": {
        "file": "3.凌云面试自查--算法.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "算法",
      "section": "面试自测",
      "number": "9",
      "title": "链表具有的特点是 ?",
      "stem": "链表具有的特点是 ?",
      "prompt": "链表具有的特点是 ?\nA. 不必事先估计存储空间\nB. 可随机访问任一元素\nC. 所需空间与线性表长度成正比\nD. 插入删除不需要移动元素\n答案:",
      "choices": [
        {
          "key": "A",
          "text": "不必事先估计存储空间"
        },
        {
          "key": "B",
          "text": "可随机访问任一元素"
        },
        {
          "key": "C",
          "text": "所需空间与线性表长度成正比"
        },
        {
          "key": "D",
          "text": "插入删除不需要移动元素\n答案:"
        }
      ],
      "answer": {
        "display": "A、C、D",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "链表按节点动态增长，占用量随节点数线性增长；已知位置插删不搬移其余元素，但不能随机访问。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "A",
          "C",
          "D"
        ]
      },
      "route": "#/doc/doc-f763415fdc/section/cd56d7e6db/q/q-0d2037996555",
      "parseWarnings": [],
      "searchText": "算法 面试自测 链表具有的特点是 ? 链表具有的特点是 ? a. 不必事先估计存储空间 b. 可随机访问任一元素 c. 所需空间与线性表长度成正比 d. 插入删除不需要移动元素 答案: a、c、d 链表按节点动态增长,占用量随节点数线性增长;已知位置插删不搬移其余元素,但不能随机访问。"
    },
    {
      "id": "q-356ed1646873",
      "source": {
        "file": "3.凌云面试自查--算法.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "算法",
      "section": "面试自测",
      "number": "10",
      "title": "下述是二叉树遍历包括哪几种 () 。",
      "stem": "下述是二叉树遍历包括哪几种 () 。",
      "prompt": "下述是二叉树遍历包括哪几种 () 。\nA. 前序遍历\nB. 后序遍历\nC. 广度遍历\nD. 深度遍历\n答案:",
      "choices": [
        {
          "key": "A",
          "text": "前序遍历"
        },
        {
          "key": "B",
          "text": "后序遍历"
        },
        {
          "key": "C",
          "text": "广度遍历"
        },
        {
          "key": "D",
          "text": "深度遍历\n答案:"
        }
      ],
      "answer": {
        "display": "A、B、C、D",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "前序和后序属于深度优先遍历；广度优先也属于遍历方式。题目若问基本次序，通常还应列中序。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "A",
          "B",
          "C",
          "D"
        ]
      },
      "route": "#/doc/doc-f763415fdc/section/cd56d7e6db/q/q-356ed1646873",
      "parseWarnings": [],
      "searchText": "算法 面试自测 下述是二叉树遍历包括哪几种 () 。 下述是二叉树遍历包括哪几种 () 。 a. 前序遍历 b. 后序遍历 c. 广度遍历 d. 深度遍历 答案: a、b、c、d 前序和后序属于深度优先遍历;广度优先也属于遍历方式。题目若问基本次序,通常还应列中序。"
    },
    {
      "id": "q-d674d63aa7ed",
      "source": {
        "file": "3.凌云面试自查--算法.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "算法",
      "section": "面试自测",
      "number": "11",
      "title": "编程实现 , 用健盘输入任意正整数 x ,输出 y ,具中 y= 2*x 。 答案",
      "stem": "编程实现 , 用健盘输入任意正整数 x ,输出 y ,具中 y=\n2*x 。\n答案:",
      "prompt": "编程实现 , 用健盘输入任意正整数 x ,输出 y ,具中 y=\n2*x 。\n答案:",
      "choices": [],
      "answer": {
        "display": "读取正整数 x，计算 y=2*x 后输出；注意检查输入和整数溢出。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "例如：unsigned x; if (scanf(\"%u\", &x)==1 && x<=UINT_MAX/2) printf(\"%u\\n\", 2*x);",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-f763415fdc/section/cd56d7e6db/q/q-d674d63aa7ed",
      "parseWarnings": [],
      "searchText": "算法 面试自测 编程实现 , 用健盘输入任意正整数 x ,输出 y ,具中 y= 2*x 。 答案 编程实现 , 用健盘输入任意正整数 x ,输出 y ,具中 y= 2*x 。 答案: 读取正整数 x,计算 y=2*x 后输出;注意检查输入和整数溢出。 例如:unsigned x; if (scanf(\"%u\", &x)==1 && x<=uint_max/2) printf(\"%u\\n\", 2*x);"
    },
    {
      "id": "q-7266cc5c53ff",
      "source": {
        "file": "3.凌云面试自查--算法.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "算法",
      "section": "面试自测",
      "number": "12",
      "title": "个数至少为",
      "stem": "对于 n 个结点的单向链表 ( 无表头结点 ) ,需要指针单元的\n个数至少为",
      "prompt": "对于 n 个结点的单向链表 ( 无表头结点 ) ,需要指针单元的\n个数至少为\nA.n-1\nB.n\nC.n+1\nD.2n\n答案:",
      "choices": [
        {
          "key": "A",
          "text": "n-1"
        },
        {
          "key": "B",
          "text": "n"
        },
        {
          "key": "C",
          "text": "n+1"
        },
        {
          "key": "D",
          "text": "2n\n答案:"
        }
      ],
      "answer": {
        "display": "B",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "n 个单链表节点各含一个 next 指针，最后一个 next 也占一个指针单元并存 NULL，所以共 n 个。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "B"
        ]
      },
      "route": "#/doc/doc-f763415fdc/section/cd56d7e6db/q/q-7266cc5c53ff",
      "parseWarnings": [],
      "searchText": "算法 面试自测 个数至少为 对于 n 个结点的单向链表 ( 无表头结点 ) ,需要指针单元的 个数至少为 a.n-1 b.n c.n+1 d.2n 答案: b n 个单链表节点各含一个 next 指针,最后一个 next 也占一个指针单元并存 null,所以共 n 个。"
    },
    {
      "id": "q-1fb354ed4a31",
      "source": {
        "file": "3.凌云面试自查--算法.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "算法",
      "section": "面试自测",
      "number": "13",
      "title": "点 , 这时度为 0 的结点个数为 :",
      "stem": "如果一颗二叉树具有 18 个度为 2 的结点 , 6 个度为 1 的结\n点 , 这时度为 0 的结点个数为 :",
      "prompt": "如果一颗二叉树具有 18 个度为 2 的结点 , 6 个度为 1 的结\n点 , 这时度为 0 的结点个数为 :\nA.18\nB.19\nC.17\nD.16\n答案:",
      "choices": [
        {
          "key": "A",
          "text": "18"
        },
        {
          "key": "B",
          "text": "19"
        },
        {
          "key": "C",
          "text": "17"
        },
        {
          "key": "D",
          "text": "16\n答案:"
        }
      ],
      "answer": {
        "display": "B（19）",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "任意非空二叉树都有 n0=n2+1；度为 2 的结点为 18，所以叶子为 19，度为 1 的数量不影响该关系。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "B"
        ]
      },
      "route": "#/doc/doc-f763415fdc/section/cd56d7e6db/q/q-1fb354ed4a31",
      "parseWarnings": [],
      "searchText": "算法 面试自测 点 , 这时度为 0 的结点个数为 : 如果一颗二叉树具有 18 个度为 2 的结点 , 6 个度为 1 的结 点 , 这时度为 0 的结点个数为 : a.18 b.19 c.17 d.16 答案: b(19) 任意非空二叉树都有 n0=n2+1;度为 2 的结点为 18,所以叶子为 19,度为 1 的数量不影响该关系。"
    },
    {
      "id": "q-d76a8ab6f72c",
      "source": {
        "file": "3.凌云面试自查--算法.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "算法",
      "section": "面试自测",
      "number": "14",
      "title": "序排序,请问第一轮排序结束之后,数组的顺序是",
      "stem": "将整数数组 (9-8-5-7-6-3-4 )按照堆排序方式原地进行升\n序排序,请问第一轮排序结束之后,数组的顺序是",
      "prompt": "将整数数组 (9-8-5-7-6-3-4 )按照堆排序方式原地进行升\n序排序,请问第一轮排序结束之后,数组的顺序是\nA.7-3-5-4-6-8-9\nB.8-4-5-7-6-3-9\nC.8-7-5-4-6-3-9\nD.7-6-5-4-3-8-9\n答案:",
      "choices": [
        {
          "key": "A",
          "text": "7-3-5-4-6-8-9"
        },
        {
          "key": "B",
          "text": "8-4-5-7-6-3-9"
        },
        {
          "key": "C",
          "text": "8-7-5-4-6-3-9"
        },
        {
          "key": "D",
          "text": "7-6-5-4-3-8-9\n答案:"
        }
      ],
      "answer": {
        "display": "C",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "原数组已是大顶堆；首轮将 9 与末尾交换，再对前 6 个元素下沉，得到 8-7-5-4-6-3-9。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "C"
        ]
      },
      "route": "#/doc/doc-f763415fdc/section/cd56d7e6db/q/q-d76a8ab6f72c",
      "parseWarnings": [],
      "searchText": "算法 面试自测 序排序,请问第一轮排序结束之后,数组的顺序是 将整数数组 (9-8-5-7-6-3-4 )按照堆排序方式原地进行升 序排序,请问第一轮排序结束之后,数组的顺序是 a.7-3-5-4-6-8-9 b.8-4-5-7-6-3-9 c.8-7-5-4-6-3-9 d.7-6-5-4-3-8-9 答案: c 原数组已是大顶堆;首轮将 9 与末尾交换,再对前 6 个元素下沉,得到 8-7-5-4-6-3-9。"
    },
    {
      "id": "q-e9778f2ec134",
      "source": {
        "file": "3.凌云面试自查--算法.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "算法",
      "section": "面试自测",
      "number": "15",
      "title": "EMGIBAO ,则该二叉树的前序序列是",
      "stem": "二叉树的节点的对称序列是 IEGMOBA ,后序序列是\nEMGIBAO ,则该二叉树的前序序列是",
      "prompt": "二叉树的节点的对称序列是 IEGMOBA ,后序序列是\nEMGIBAO ,则该二叉树的前序序列是\nA.OIGEMAB\nB.OIAGBEM\nC.OAIGMBE\nD.OABIGME\n答案:",
      "choices": [
        {
          "key": "A",
          "text": "OIGEMAB"
        },
        {
          "key": "B",
          "text": "OIAGBEM"
        },
        {
          "key": "C",
          "text": "OAIGMBE"
        },
        {
          "key": "D",
          "text": "OABIGME\n答案:"
        }
      ],
      "answer": {
        "display": "A（OIGEMAB）",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "后序末尾 O 是根；由中序分出左 IEGM、右 BA，再递归重建，前序为 O-I-G-E-M-A-B。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "A"
        ]
      },
      "route": "#/doc/doc-f763415fdc/section/cd56d7e6db/q/q-e9778f2ec134",
      "parseWarnings": [],
      "searchText": "算法 面试自测 emgibao ,则该二叉树的前序序列是 二叉树的节点的对称序列是 iegmoba ,后序序列是 emgibao ,则该二叉树的前序序列是 a.oigemab b.oiagbem c.oaigmbe d.oabigme 答案: a(oigemab) 后序末尾 o 是根;由中序分出左 iegm、右 ba,再递归重建,前序为 o-i-g-e-m-a-b。"
    },
    {
      "id": "q-8d681761f37c",
      "source": {
        "file": "3.凌云面试自查--算法.pdf",
        "page": 4,
        "anchor": null
      },
      "topic": "算法",
      "section": "面试自测",
      "number": "16",
      "title": "下面哪项不是链表优于数组的特点",
      "stem": "下面哪项不是链表优于数组的特点",
      "prompt": "下面哪项不是链表优于数组的特点\nA. 方便删除\nB. 方便插入\nC. 长度可变\nD. 存储空间小\n答案:",
      "choices": [
        {
          "key": "A",
          "text": "方便删除"
        },
        {
          "key": "B",
          "text": "方便插入"
        },
        {
          "key": "C",
          "text": "长度可变"
        },
        {
          "key": "D",
          "text": "存储空间小\n答案:"
        }
      ],
      "answer": {
        "display": "D",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "链表便于插删、长度可动态变化，但每个节点还要保存指针，通常不比紧凑数组省空间。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "D"
        ]
      },
      "route": "#/doc/doc-f763415fdc/section/cd56d7e6db/q/q-8d681761f37c",
      "parseWarnings": [],
      "searchText": "算法 面试自测 下面哪项不是链表优于数组的特点 下面哪项不是链表优于数组的特点 a. 方便删除 b. 方便插入 c. 长度可变 d. 存储空间小 答案: d 链表便于插删、长度可动态变化,但每个节点还要保存指针,通常不比紧凑数组省空间。"
    },
    {
      "id": "q-521ac5126612",
      "source": {
        "file": "3.凌云面试自查--算法.pdf",
        "page": 4,
        "anchor": null
      },
      "topic": "算法",
      "section": "面试自测",
      "number": "17",
      "title": "以下数据结构中不属于线性数据结构的是",
      "stem": "以下数据结构中不属于线性数据结构的是",
      "prompt": "以下数据结构中不属于线性数据结构的是\nA 队列\nB. 线性表\nC. 二叉树\nD. 栈\n答案:",
      "choices": [
        {
          "key": "A",
          "text": "队列"
        },
        {
          "key": "B",
          "text": "线性表"
        },
        {
          "key": "C",
          "text": "二叉树"
        },
        {
          "key": "D",
          "text": "栈\n答案:"
        }
      ],
      "answer": {
        "display": "C",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "二叉树是非线性树结构；队列、线性表和栈都是线性结构。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "C"
        ]
      },
      "route": "#/doc/doc-f763415fdc/section/cd56d7e6db/q/q-521ac5126612",
      "parseWarnings": [],
      "searchText": "算法 面试自测 以下数据结构中不属于线性数据结构的是 以下数据结构中不属于线性数据结构的是 a 队列 b. 线性表 c. 二叉树 d. 栈 答案: c 二叉树是非线性树结构;队列、线性表和栈都是线性结构。"
    },
    {
      "id": "q-9d2e0cdabbb4",
      "source": {
        "file": "3.凌云面试自查--算法.pdf",
        "page": 4,
        "anchor": null
      },
      "topic": "算法",
      "section": "面试自测",
      "number": "18",
      "title": "下面关于二分查找的叙述正确的是 ():",
      "stem": "下面关于二分查找的叙述正确的是 ():",
      "prompt": "下面关于二分查找的叙述正确的是 ():\nA. 表必须有序且表中数据必须是整型 , 实型或字符型\nB. 表必须有序 , 表可以顺序方式存储 , 也可以链表方式存储\nC. 表必须有序 , 且表只能以顺序方式存储\nD. 表必须有序 , 而且只能从小到大排列\n答案:",
      "choices": [
        {
          "key": "A",
          "text": "表必须有序且表中数据必须是整型 , 实型或字符型"
        },
        {
          "key": "B",
          "text": "表必须有序 , 表可以顺序方式存储 , 也可以链表方式存储"
        },
        {
          "key": "C",
          "text": "表必须有序 , 且表只能以顺序方式存储"
        },
        {
          "key": "D",
          "text": "表必须有序 , 而且只能从小到大排列\n答案:"
        }
      ],
      "answer": {
        "display": "C",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "经典二分查找要求有序且支持按中间位置高效随机访问；链表虽有序也无法 O(1) 取得中点。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "C"
        ]
      },
      "route": "#/doc/doc-f763415fdc/section/cd56d7e6db/q/q-9d2e0cdabbb4",
      "parseWarnings": [],
      "searchText": "算法 面试自测 下面关于二分查找的叙述正确的是 (): 下面关于二分查找的叙述正确的是 (): a. 表必须有序且表中数据必须是整型 , 实型或字符型 b. 表必须有序 , 表可以顺序方式存储 , 也可以链表方式存储 c. 表必须有序 , 且表只能以顺序方式存储 d. 表必须有序 , 而且只能从小到大排列 答案: c 经典二分查找要求有序且支持按中间位置高效随机访问;链表虽有序也无法 o(1) 取得中点。"
    },
    {
      "id": "q-8f68b01fccbb",
      "source": {
        "file": "3.凌云面试自查--算法.pdf",
        "page": 4,
        "anchor": null
      },
      "topic": "算法",
      "section": "面试自测",
      "number": "19",
      "title": "是()",
      "stem": "下列排序算法中 , 其时问复杂度和记录的初始排列无关的\n是()",
      "prompt": "下列排序算法中 , 其时问复杂度和记录的初始排列无关的\n是()\nA. 插入排序\nB. 堆排序\nC. 快速排序\nD. 冒泡排序\n答案:",
      "choices": [
        {
          "key": "A",
          "text": "插入排序"
        },
        {
          "key": "B",
          "text": "堆排序"
        },
        {
          "key": "C",
          "text": "快速排序"
        },
        {
          "key": "D",
          "text": "冒泡排序\n答案:"
        }
      ],
      "answer": {
        "display": "B",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "堆排序在最好、平均、最坏情况下都是 O(n log n)；插入、冒泡和常见快排都受初始排列影响。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "B"
        ]
      },
      "route": "#/doc/doc-f763415fdc/section/cd56d7e6db/q/q-8f68b01fccbb",
      "parseWarnings": [],
      "searchText": "算法 面试自测 是() 下列排序算法中 , 其时问复杂度和记录的初始排列无关的 是() a. 插入排序 b. 堆排序 c. 快速排序 d. 冒泡排序 答案: b 堆排序在最好、平均、最坏情况下都是 o(n log n);插入、冒泡和常见快排都受初始排列影响。"
    },
    {
      "id": "q-01410282cb19",
      "source": {
        "file": "3.凌云面试自查--算法.pdf",
        "page": 4,
        "anchor": null
      },
      "topic": "算法",
      "section": "面试自测",
      "number": "20",
      "title": "已知一棵二叉树,如果先序遍历的节点顺序 是 :ADCEFGHB ,中序遍历是 :CDFEGHAB ,则后序遍历结 果为 :__(4 分 ) 第一空",
      "stem": "已知一棵二叉树,如果先序遍历的节点顺序\n是 :ADCEFGHB ,中序遍历是 :CDFEGHAB ,则后序遍历结\n果为 :__(4 分 )\n第一空 :\n答案:",
      "prompt": "已知一棵二叉树,如果先序遍历的节点顺序\n是 :ADCEFGHB ,中序遍历是 :CDFEGHAB ,则后序遍历结\n果为 :__(4 分 )\n第一空 :\n答案:",
      "choices": [],
      "answer": {
        "display": "CFHGEDBA",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "先序首元素 A 为根，按中序划分左右子树后递归得到左子树后序 CFHGED、右子树 B，最后加根 A。",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-f763415fdc/section/cd56d7e6db/q/q-01410282cb19",
      "parseWarnings": [],
      "searchText": "算法 面试自测 已知一棵二叉树,如果先序遍历的节点顺序 是 :adcefghb ,中序遍历是 :cdfeghab ,则后序遍历结 果为 :__(4 分 ) 第一空 已知一棵二叉树,如果先序遍历的节点顺序 是 :adcefghb ,中序遍历是 :cdfeghab ,则后序遍历结 果为 :__(4 分 ) 第一空 : 答案: cfhgedba 先序首元素 a 为根,按中序划分左右子树后递归得到左子树后序 cfhged、右子树 b,最后加根 a。"
    },
    {
      "id": "q-7cd2081fded5",
      "source": {
        "file": "3.凌云面试自查--算法.pdf",
        "page": 4,
        "anchor": null
      },
      "topic": "算法",
      "section": "面试自测",
      "number": "21",
      "title": "一个具有 N 个结点的二叉树,若他有 M 个叶子结点,则 该二叉树中度为 1 的结点个数是 _, 第一空 : 答案:n-2m+1",
      "stem": "一个具有 N 个结点的二叉树,若他有 M 个叶子结点,则\n该二叉树中度为 1 的结点个数是 _,\n第一空 :\n答案:n-2m+1",
      "prompt": "一个具有 N 个结点的二叉树,若他有 M 个叶子结点,则\n该二叉树中度为 1 的结点个数是 _,\n第一空 :\n答案:n-2m+1",
      "choices": [],
      "answer": {
        "display": "N-2M+1",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "设度 0/1/2 的结点为 n0/n1/n2，有 n0=n2+1、N=n0+n1+n2，令 n0=M 可得 n1=N-2M+1。",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-f763415fdc/section/cd56d7e6db/q/q-7cd2081fded5",
      "parseWarnings": [],
      "searchText": "算法 面试自测 一个具有 n 个结点的二叉树,若他有 m 个叶子结点,则 该二叉树中度为 1 的结点个数是 _, 第一空 : 答案:n-2m+1 一个具有 n 个结点的二叉树,若他有 m 个叶子结点,则 该二叉树中度为 1 的结点个数是 _, 第一空 : 答案:n-2m+1 n-2m+1 设度 0/1/2 的结点为 n0/n1/n2,有 n0=n2+1、n=n0+n1+n2,令 n0=m 可得 n1=n-2m+1。"
    },
    {
      "id": "q-2e943fb48817",
      "source": {
        "file": "3.凌云面试自查--算法.pdf",
        "page": 5,
        "anchor": null
      },
      "topic": "算法",
      "section": "面试自测",
      "number": "22",
      "title": "对一个长度为 N 的单链表,从表头插入元素的时间复杂 度是_ 表尾插入元素的时间复杂度为 第一空 : 第二空 : 答案",
      "stem": "对一个长度为 N 的单链表,从表头插入元素的时间复杂\n度是_ 表尾插入元素的时间复杂度为\n第一空 :\n第二空 :\n答案:",
      "prompt": "对一个长度为 N 的单链表,从表头插入元素的时间复杂\n度是_ 表尾插入元素的时间复杂度为\n第一空 :\n第二空 :\n答案:",
      "choices": [],
      "answer": {
        "display": "表头插入 O(1)；表尾插入 O(n)。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "题目只给单链表而未给尾指针，因此尾插要先遍历；若额外维护尾指针，则尾插可为 O(1)。",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-f763415fdc/section/cd56d7e6db/q/q-2e943fb48817",
      "parseWarnings": [],
      "searchText": "算法 面试自测 对一个长度为 n 的单链表,从表头插入元素的时间复杂 度是_ 表尾插入元素的时间复杂度为 第一空 : 第二空 : 答案 对一个长度为 n 的单链表,从表头插入元素的时间复杂 度是_ 表尾插入元素的时间复杂度为 第一空 : 第二空 : 答案: 表头插入 o(1);表尾插入 o(n)。 题目只给单链表而未给尾指针,因此尾插要先遍历;若额外维护尾指针,则尾插可为 o(1)。"
    },
    {
      "id": "q-8e51722db9c6",
      "source": {
        "file": "3.凌云面试自查--算法.pdf",
        "page": 5,
        "anchor": null
      },
      "topic": "算法",
      "section": "面试自测",
      "number": "23",
      "title": "4 位反序数 : 设 N 是一个四位数 , 它的 9 倍恰好是其反序数 , 求 N. 反序数就是将整数的数字倒过来形成的整数 . 例如 : 1234 的反序数是 4321.",
      "stem": "4 位反序数 : 设 N 是一个四位数 , 它的 9 倍恰好是其反序数 ,\n求 N. 反序数就是将整数的数字倒过来形成的整数 . 例如 :\n1234 的反序数是 4321.\n答案:\n##",
      "prompt": "4 位反序数 : 设 N 是一个四位数 , 它的 9 倍恰好是其反序数 ,\n求 N. 反序数就是将整数的数字倒过来形成的整数 . 例如 :\n1234 的反序数是 4321.\n答案:\n##",
      "choices": [],
      "answer": {
        "display": "1089",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "1089×9=9801，正好是 1089 的反序数。",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-f763415fdc/section/cd56d7e6db/q/q-8e51722db9c6",
      "parseWarnings": [],
      "searchText": "算法 面试自测 4 位反序数 : 设 n 是一个四位数 , 它的 9 倍恰好是其反序数 , 求 n. 反序数就是将整数的数字倒过来形成的整数 . 例如 : 1234 的反序数是 4321. 4 位反序数 : 设 n 是一个四位数 , 它的 9 倍恰好是其反序数 , 求 n. 反序数就是将整数的数字倒过来形成的整数 . 例如 : 1234 的反序数是 4321. 答案: ## 1089 1089×9=9801,正好是 1089 的反序数。"
    },
    {
      "id": "q-c2bb43bc1610",
      "source": {
        "file": "3.凌云面试自查--算法.pdf",
        "page": 5,
        "anchor": null
      },
      "topic": "算法",
      "section": "面试自测",
      "number": "24",
      "title": "写个函数将链表逆序",
      "stem": "写个函数将链表逆序",
      "prompt": "写个函数将链表逆序",
      "choices": [],
      "answer": {
        "display": "迭代维护 prev、cur、next：保存 cur->next，把 cur->next 指向 prev，再整体前移；循环结束返回 prev。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "空链表和单节点自然成立；若有头结点要明确是否参与反转。",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-f763415fdc/section/cd56d7e6db/q/q-c2bb43bc1610",
      "parseWarnings": [],
      "searchText": "算法 面试自测 写个函数将链表逆序 写个函数将链表逆序 迭代维护 prev、cur、next:保存 cur->next,把 cur->next 指向 prev,再整体前移;循环结束返回 prev。 空链表和单节点自然成立;若有头结点要明确是否参与反转。"
    },
    {
      "id": "q-983c9e448c95",
      "source": {
        "file": "3.凌云面试自查--算法.pdf",
        "page": 5,
        "anchor": null
      },
      "topic": "算法",
      "section": "面试自测",
      "number": "25",
      "title": "写个函数判断一个字节里面有多少个 bit 是 1",
      "stem": "写个函数判断一个字节里面有多少个 bit 是 1",
      "prompt": "写个函数判断一个字节里面有多少个 bit 是 1",
      "choices": [],
      "answer": {
        "display": "把字节转为 unsigned，循环执行 x &= x-1 并计数，直到 x 为 0；每次清掉最低位的一个 1。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-f763415fdc/section/cd56d7e6db/q/q-983c9e448c95",
      "parseWarnings": [],
      "searchText": "算法 面试自测 写个函数判断一个字节里面有多少个 bit 是 1 写个函数判断一个字节里面有多少个 bit 是 1 把字节转为 unsigned,循环执行 x &= x-1 并计数,直到 x 为 0;每次清掉最低位的一个 1。"
    },
    {
      "id": "q-b9165b8f7130",
      "source": {
        "file": "3.凌云面试自查--算法.pdf",
        "page": 5,
        "anchor": null
      },
      "topic": "算法",
      "section": "面试自测",
      "number": "26",
      "title": "不调用库函数, 将字符串转换成整数;",
      "stem": "不调用库函数, 将字符串转换成整数;",
      "prompt": "不调用库函数, 将字符串转换成整数;",
      "choices": [],
      "answer": {
        "display": "跳过前导空白，读取可选正负号，逐位验证数字并用 result=result*10+digit 累积；累积前检查上溢/下溢，最后处理符号和尾部非法字符策略。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-f763415fdc/section/cd56d7e6db/q/q-b9165b8f7130",
      "parseWarnings": [],
      "searchText": "算法 面试自测 不调用库函数, 将字符串转换成整数; 不调用库函数, 将字符串转换成整数; 跳过前导空白,读取可选正负号,逐位验证数字并用 result=result*10+digit 累积;累积前检查上溢/下溢,最后处理符号和尾部非法字符策略。"
    },
    {
      "id": "q-4564421003fc",
      "source": {
        "file": "3.凌云面试自查--算法.pdf",
        "page": 5,
        "anchor": null
      },
      "topic": "算法",
      "section": "面试自测",
      "number": "27",
      "title": "不调用库函数, 将整数转换成字符串;",
      "stem": "不调用库函数, 将整数转换成字符串;",
      "prompt": "不调用库函数, 将整数转换成字符串;",
      "choices": [],
      "answer": {
        "display": "先处理符号；对绝对值反复取余 10 写入缓冲，再原地反转并补 \\0。处理 INT_MIN 时不能直接用 int 取绝对值，应转更宽类型或用无符号技巧。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-f763415fdc/section/cd56d7e6db/q/q-4564421003fc",
      "parseWarnings": [],
      "searchText": "算法 面试自测 不调用库函数, 将整数转换成字符串; 不调用库函数, 将整数转换成字符串; 先处理符号;对绝对值反复取余 10 写入缓冲,再原地反转并补 \\0。处理 int_min 时不能直接用 int 取绝对值,应转更宽类型或用无符号技巧。"
    },
    {
      "id": "q-96c592c378cb",
      "source": {
        "file": "3.凌云面试自查--算法.pdf",
        "page": 5,
        "anchor": null
      },
      "topic": "算法",
      "section": "面试自测",
      "number": "28",
      "title": "不调用库函数实现 strcpy(), strlen() 函数",
      "stem": "不调用库函数实现 strcpy(), strlen() 函数",
      "prompt": "不调用库函数实现 strcpy(), strlen() 函数",
      "choices": [],
      "answer": {
        "display": "strlen 从 0 开始递增直到 s[n]=='\\0'；strcpy 逐字符复制且必须把终止符一起复制，返回目标首地址。调用者需保证指针有效、目标容量足够且区域不重叠。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-f763415fdc/section/cd56d7e6db/q/q-96c592c378cb",
      "parseWarnings": [],
      "searchText": "算法 面试自测 不调用库函数实现 strcpy(), strlen() 函数 不调用库函数实现 strcpy(), strlen() 函数 strlen 从 0 开始递增直到 s[n]=='\\0';strcpy 逐字符复制且必须把终止符一起复制,返回目标首地址。调用者需保证指针有效、目标容量足够且区域不重叠。"
    },
    {
      "id": "q-fcb86433a4f5",
      "source": {
        "file": "3.凌云面试自查--算法.pdf",
        "page": 5,
        "anchor": null
      },
      "topic": "算法",
      "section": "面试自测",
      "number": "29",
      "title": "编程实现循环 buffer",
      "stem": "编程实现循环 buffer",
      "prompt": "编程实现循环 buffer",
      "choices": [],
      "answer": {
        "display": "用固定数组加读索引、写索引和元素数；写入/读取后索引按 (index+1)%capacity 回绕。必须明确满/空判定，常用 count 或牺牲一个槽位；并发场景还需同步。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-f763415fdc/section/cd56d7e6db/q/q-fcb86433a4f5",
      "parseWarnings": [],
      "searchText": "算法 面试自测 编程实现循环 buffer 编程实现循环 buffer 用固定数组加读索引、写索引和元素数;写入/读取后索引按 (index+1)%capacity 回绕。必须明确满/空判定,常用 count 或牺牲一个槽位;并发场景还需同步。"
    },
    {
      "id": "q-d448fb7f10b4",
      "source": {
        "file": "3.凌云面试自查--算法.pdf",
        "page": 5,
        "anchor": null
      },
      "topic": "算法",
      "section": "面试自测",
      "number": "30",
      "title": "模拟栈",
      "stem": "模拟栈",
      "prompt": "模拟栈",
      "choices": [],
      "answer": {
        "display": "用数组和 top 实现：push 先判满再 data[++top]=x，pop 先判空再返回 data[top--]，peek 读 data[top]。链表也可让表头作为栈顶。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-f763415fdc/section/cd56d7e6db/q/q-d448fb7f10b4",
      "parseWarnings": [],
      "searchText": "算法 面试自测 模拟栈 模拟栈 用数组和 top 实现:push 先判满再 data[++top]=x,pop 先判空再返回 data[top--],peek 读 data[top]。链表也可让表头作为栈顶。"
    },
    {
      "id": "q-f23642ded739",
      "source": {
        "file": "3.凌云面试自查--算法.pdf",
        "page": 5,
        "anchor": null
      },
      "topic": "算法",
      "section": "面试自测",
      "number": "31",
      "title": "模拟队列",
      "stem": "模拟队列",
      "prompt": "模拟队列",
      "choices": [],
      "answer": {
        "display": "循环数组队列维护 head、tail、count：入队写 tail 后回绕，出队读 head 后回绕；或链表维护 head/tail，入队接尾、出队删头。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-f763415fdc/section/cd56d7e6db/q/q-f23642ded739",
      "parseWarnings": [],
      "searchText": "算法 面试自测 模拟队列 模拟队列 循环数组队列维护 head、tail、count:入队写 tail 后回绕,出队读 head 后回绕;或链表维护 head/tail,入队接尾、出队删头。"
    },
    {
      "id": "q-08b6034388bd",
      "source": {
        "file": "3.凌云面试自查--算法.pdf",
        "page": 5,
        "anchor": null
      },
      "topic": "算法",
      "section": "面试自测",
      "number": "32",
      "title": "排序算法中快排怎么实现?",
      "stem": "排序算法中快排怎么实现?",
      "prompt": "排序算法中快排怎么实现?",
      "choices": [],
      "answer": {
        "display": "选枢轴，把区间划分为小于和大于枢轴的两部分，再递归处理子区间。平均 O(n log n)、最坏 O(n²)；随机/三数取中和小区间插入排序可降低退化风险。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-f763415fdc/section/cd56d7e6db/q/q-08b6034388bd",
      "parseWarnings": [],
      "searchText": "算法 面试自测 排序算法中快排怎么实现? 排序算法中快排怎么实现? 选枢轴,把区间划分为小于和大于枢轴的两部分,再递归处理子区间。平均 o(n log n)、最坏 o(n2);随机/三数取中和小区间插入排序可降低退化风险。"
    },
    {
      "id": "q-166fe53ccf30",
      "source": {
        "file": "3.凌云面试自查--算法.pdf",
        "page": 5,
        "anchor": null
      },
      "topic": "算法",
      "section": "面试自测",
      "number": "33",
      "title": "各种排序算法及各自的时间空间复杂度",
      "stem": "各种排序算法及各自的时间空间复杂度",
      "prompt": "各种排序算法及各自的时间空间复杂度",
      "choices": [],
      "answer": {
        "display": "冒泡/选择/插入平均 O(n²)、额外 O(1)；归并 O(n log n)、额外 O(n)、稳定；堆 O(n log n)、O(1)、不稳定；快排平均 O(n log n)、递归栈平均 O(log n)、最坏 O(n²)、通常不稳定。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-f763415fdc/section/cd56d7e6db/q/q-166fe53ccf30",
      "parseWarnings": [],
      "searchText": "算法 面试自测 各种排序算法及各自的时间空间复杂度 各种排序算法及各自的时间空间复杂度 冒泡/选择/插入平均 o(n2)、额外 o(1);归并 o(n log n)、额外 o(n)、稳定;堆 o(n log n)、o(1)、不稳定;快排平均 o(n log n)、递归栈平均 o(log n)、最坏 o(n2)、通常不稳定。"
    },
    {
      "id": "q-403845c6a807",
      "source": {
        "file": "3.凌云面试自查--算法.pdf",
        "page": 5,
        "anchor": null
      },
      "topic": "算法",
      "section": "面试自测",
      "number": "34",
      "title": "堆排序有了解吗?",
      "stem": "堆排序有了解吗?",
      "prompt": "堆排序有了解吗?",
      "choices": [],
      "answer": {
        "display": "升序堆排序先 O(n) 建大顶堆；反复交换堆顶与末尾，将有效堆长度减一，再把新堆顶下沉。总时间 O(n log n)、额外空间 O(1)、不稳定。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-f763415fdc/section/cd56d7e6db/q/q-403845c6a807",
      "parseWarnings": [],
      "searchText": "算法 面试自测 堆排序有了解吗? 堆排序有了解吗? 升序堆排序先 o(n) 建大顶堆;反复交换堆顶与末尾,将有效堆长度减一,再把新堆顶下沉。总时间 o(n log n)、额外空间 o(1)、不稳定。"
    },
    {
      "id": "q-b4631dd2028c",
      "source": {
        "file": "3.凌云面试自查--算法.pdf",
        "page": 5,
        "anchor": null
      },
      "topic": "算法",
      "section": "面试自测",
      "number": "35",
      "title": "查找算法中二分查找怎么实现?",
      "stem": "查找算法中二分查找怎么实现?",
      "prompt": "查找算法中二分查找怎么实现?",
      "choices": [],
      "answer": {
        "display": "在有序随机访问数组上维护 [lo,hi)；mid=lo+(hi-lo)/2，根据比较舍弃一半。精确查找 O(log n)，边界题要统一区间不变量并避免 mid 溢出。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-f763415fdc/section/cd56d7e6db/q/q-b4631dd2028c",
      "parseWarnings": [],
      "searchText": "算法 面试自测 查找算法中二分查找怎么实现? 查找算法中二分查找怎么实现? 在有序随机访问数组上维护 [lo,hi);mid=lo+(hi-lo)/2,根据比较舍弃一半。精确查找 o(log n),边界题要统一区间不变量并避免 mid 溢出。"
    },
    {
      "id": "q-c9b2971edee7",
      "source": {
        "file": "3.凌云面试自查--算法.pdf",
        "page": 5,
        "anchor": null
      },
      "topic": "算法",
      "section": "面试自测",
      "number": "36",
      "title": "将一个字符串逆序",
      "stem": "将一个字符串逆序",
      "prompt": "将一个字符串逆序",
      "choices": [],
      "answer": {
        "display": "先得到长度，然后用两个下标 i=0、j=n-1 交换字符并向中间收缩；若是 UTF-8 中文，按字节反转会破坏编码，应按码点处理。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-f763415fdc/section/cd56d7e6db/q/q-c9b2971edee7",
      "parseWarnings": [],
      "searchText": "算法 面试自测 将一个字符串逆序 将一个字符串逆序 先得到长度,然后用两个下标 i=0、j=n-1 交换字符并向中间收缩;若是 utf-8 中文,按字节反转会破坏编码,应按码点处理。"
    },
    {
      "id": "q-909face100a5",
      "source": {
        "file": "3.凌云面试自查--算法.pdf",
        "page": 5,
        "anchor": null
      },
      "topic": "算法",
      "section": "面试自测",
      "number": "37",
      "title": "什么是二叉树 , 实现二叉树的遍历",
      "stem": "什么是二叉树 , 实现二叉树的遍历",
      "prompt": "什么是二叉树 , 实现二叉树的遍历",
      "choices": [],
      "answer": {
        "display": "二叉树每个结点最多有左右两个孩子。深度优先包括前序（根左右）、中序（左根右）、后序（左右根），可递归或显式栈；层序用队列。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-f763415fdc/section/cd56d7e6db/q/q-909face100a5",
      "parseWarnings": [],
      "searchText": "算法 面试自测 什么是二叉树 , 实现二叉树的遍历 什么是二叉树 , 实现二叉树的遍历 二叉树每个结点最多有左右两个孩子。深度优先包括前序(根左右)、中序(左根右)、后序(左右根),可递归或显式栈;层序用队列。"
    },
    {
      "id": "q-8fb481d33aa3",
      "source": {
        "file": "3.凌云面试自查--算法.pdf",
        "page": 6,
        "anchor": null
      },
      "topic": "算法",
      "section": "面试自测",
      "number": "38",
      "title": "队列和栈有什么区别 ? 如何用俩个栈实现一个队列 , 俩个 队列实现一个栈",
      "stem": "队列和栈有什么区别 ? 如何用俩个栈实现一个队列 , 俩个\n队列实现一个栈",
      "prompt": "队列和栈有什么区别 ? 如何用俩个栈实现一个队列 , 俩个\n队列实现一个栈",
      "choices": [],
      "answer": {
        "display": "栈后进先出，队列先进先出。两栈队列：入队进 in，出队时 out 空才把 in 全倒入 out；两队列栈：push 入主队列，pop 前把除最后一个外搬到辅助队列并交换。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-f763415fdc/section/cd56d7e6db/q/q-8fb481d33aa3",
      "parseWarnings": [],
      "searchText": "算法 面试自测 队列和栈有什么区别 ? 如何用俩个栈实现一个队列 , 俩个 队列实现一个栈 队列和栈有什么区别 ? 如何用俩个栈实现一个队列 , 俩个 队列实现一个栈 栈后进先出,队列先进先出。两栈队列:入队进 in,出队时 out 空才把 in 全倒入 out;两队列栈:push 入主队列,pop 前把除最后一个外搬到辅助队列并交换。"
    },
    {
      "id": "q-018644213ec9",
      "source": {
        "file": "4.凌云笔试自查--计算机网络.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "计算机网络",
      "section": "笔试选择与填空",
      "number": null,
      "title": "网络字节序是为了解决 ()",
      "stem": "网络字节序是为了解决 ()",
      "prompt": "网络字节序是为了解决 ()\nA 、使数据在不同设备终端之间进行网络传输时加密\nB 、使数据在不同设备终端之间进行网络传输时更快\nC 、使数据在不同编程语言之间进行网络传输时能正确解释\nD 、使数据在不同设备终端之间进行网络传输时能被正确解释",
      "choices": [
        {
          "key": "A",
          "text": "使数据在不同设备终端之间进行网络传输时加密"
        },
        {
          "key": "B",
          "text": "使数据在不同设备终端之间进行网络传输时更快"
        },
        {
          "key": "C",
          "text": "使数据在不同编程语言之间进行网络传输时能正确解释"
        },
        {
          "key": "D",
          "text": "使数据在不同设备终端之间进行网络传输时能被正确解释"
        }
      ],
      "answer": {
        "display": "D",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "网络字节序约定多字节整数的传输顺序，使大小端不同的设备能一致解释数据。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "D"
        ]
      },
      "route": "#/doc/doc-e08505ae48/section/b837f5a610/q/q-018644213ec9",
      "parseWarnings": [],
      "searchText": "计算机网络 笔试选择与填空 网络字节序是为了解决 () 网络字节序是为了解决 () a 、使数据在不同设备终端之间进行网络传输时加密 b 、使数据在不同设备终端之间进行网络传输时更快 c 、使数据在不同编程语言之间进行网络传输时能正确解释 d 、使数据在不同设备终端之间进行网络传输时能被正确解释 d 网络字节序约定多字节整数的传输顺序,使大小端不同的设备能一致解释数据。"
    },
    {
      "id": "q-73ff8c96931d",
      "source": {
        "file": "4.凌云笔试自查--计算机网络.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "计算机网络",
      "section": "笔试选择与填空",
      "number": null,
      "title": "( )",
      "stem": "千兆位以太 Gigabit Ethernet 同样保留着传统的 10Mbps\nEthernet 的基本特征,而且把每个比特的发送时间降低为\n( )",
      "prompt": "千兆位以太 Gigabit Ethernet 同样保留着传统的 10Mbps\nEthernet 的基本特征,而且把每个比特的发送时间降低为\n( )\nA 、 10ns\nB 、 100ns\nC 、 0.1ns\nD 、 1ns",
      "choices": [
        {
          "key": "A",
          "text": "10ns"
        },
        {
          "key": "B",
          "text": "100ns"
        },
        {
          "key": "C",
          "text": "0.1ns"
        },
        {
          "key": "D",
          "text": "1ns"
        }
      ],
      "answer": {
        "display": "D（1ns）",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "1Gb/s 下每比特时间为 1/10^9 秒，即 1ns。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "D"
        ]
      },
      "route": "#/doc/doc-e08505ae48/section/b837f5a610/q/q-73ff8c96931d",
      "parseWarnings": [],
      "searchText": "计算机网络 笔试选择与填空 ( ) 千兆位以太 gigabit ethernet 同样保留着传统的 10mbps ethernet 的基本特征,而且把每个比特的发送时间降低为 ( ) a 、 10ns b 、 100ns c 、 0.1ns d 、 1ns d(1ns) 1gb/s 下每比特时间为 1/10^9 秒,即 1ns。"
    },
    {
      "id": "q-e1dac7fbc31e",
      "source": {
        "file": "4.凌云笔试自查--计算机网络.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "计算机网络",
      "section": "笔试选择与填空",
      "number": null,
      "title": "ARP 协议实现的功能是 (",
      "stem": "ARP 协议实现的功能是 (",
      "prompt": "ARP 协议实现的功能是 (\nA.IP 地址到域名地址的解析\nB. 城名地址到 IP 地址的解析\nC. 物理地址到 IP 地址的解忻\nD.IP 地址到物理地址的解析",
      "choices": [
        {
          "key": "A",
          "text": "IP 地址到域名地址的解析"
        },
        {
          "key": "B",
          "text": "城名地址到 IP 地址的解析"
        },
        {
          "key": "C",
          "text": "物理地址到 IP 地址的解忻"
        },
        {
          "key": "D",
          "text": "IP 地址到物理地址的解析"
        }
      ],
      "answer": {
        "display": "D",
        "origin": "source",
        "sourceDisplay": "D"
      },
      "explanation": "ARP 在本地链路上把 IPv4 地址解析为 MAC 物理地址。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "D"
        ]
      },
      "route": "#/doc/doc-e08505ae48/section/b837f5a610/q/q-e1dac7fbc31e",
      "parseWarnings": [],
      "searchText": "计算机网络 笔试选择与填空 arp 协议实现的功能是 ( arp 协议实现的功能是 ( a.ip 地址到域名地址的解析 b. 城名地址到 ip 地址的解析 c. 物理地址到 ip 地址的解忻 d.ip 地址到物理地址的解析 d arp 在本地链路上把 ipv4 地址解析为 mac 物理地址。"
    },
    {
      "id": "q-23547f10be2c",
      "source": {
        "file": "4.凌云笔试自查--计算机网络.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "计算机网络",
      "section": "笔试选择与填空",
      "number": null,
      "title": "下列关于 TCP 协议说去正确的有 ()",
      "stem": "下列关于 TCP 协议说去正确的有 ()",
      "prompt": "下列关于 TCP 协议说去正确的有 ()\nA. 使用 recv 函数接收数据 , 如果 TCP 连接未断开 , 其返回值可以 <=0\nB.TCP 是面向连接的协议\nC. 建立 TCP 连接要经过 ”\" 三次握手 \".\nD.accept 成功返回值是在第二次握手之后 , 第三次握手之前\nE.TCP 连接请求是在调用 connect() 函数开始的",
      "choices": [
        {
          "key": "A",
          "text": "使用 recv 函数接收数据 , 如果 TCP 连接未断开 , 其返回值可以 <=0"
        },
        {
          "key": "B",
          "text": "TCP 是面向连接的协议"
        },
        {
          "key": "C",
          "text": "建立 TCP 连接要经过 ”\" 三次握手 \"."
        },
        {
          "key": "D",
          "text": "accept 成功返回值是在第二次握手之后 , 第三次握手之前"
        },
        {
          "key": "E",
          "text": "TCP 连接请求是在调用 connect() 函数开始的"
        }
      ],
      "answer": {
        "display": "A、B、C、E",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "TCP 面向连接并以 connect 发起主动建立，三次握手完成后 accept 才返回。连接未断时 recv 仍可能因 EINTR/EAGAIN 等返回 -1；0 表示有序关闭。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "A",
          "B",
          "C",
          "E"
        ]
      },
      "route": "#/doc/doc-e08505ae48/section/b837f5a610/q/q-23547f10be2c",
      "parseWarnings": [],
      "searchText": "计算机网络 笔试选择与填空 下列关于 tcp 协议说去正确的有 () 下列关于 tcp 协议说去正确的有 () a. 使用 recv 函数接收数据 , 如果 tcp 连接未断开 , 其返回值可以 <=0 b.tcp 是面向连接的协议 c. 建立 tcp 连接要经过 ”\" 三次握手 \". d.accept 成功返回值是在第二次握手之后 , 第三次握手之前 e.tcp 连接请求是在调用 connect() 函数开始的 a、b、c、e tcp 面向连接并以 connect 发起主动建立,三次握手完成后 accept 才返回。连接未断时 recv 仍可能因 eintr/eagain 等返回 -1;0 表示有序关闭。"
    },
    {
      "id": "q-9095760d8f5e",
      "source": {
        "file": "4.凌云笔试自查--计算机网络.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "计算机网络",
      "section": "笔试选择与填空",
      "number": null,
      "title": "下列 TCP 连接建立过程描述正确的是 :()",
      "stem": "下列 TCP 连接建立过程描述正确的是 :()",
      "prompt": "下列 TCP 连接建立过程描述正确的是 :()\nA 服务端收到客户端的 SYN 包后等待 2m 时间后就会进入 SYN_SENT 状态\nB. 服务端收到客户端的 ACK 包后会进入 SYN_RCVD 状态\nC. 当客户端处于 ESTABLISHED 状态时 , 服务端可能仍然处于 SYN_RCVD 状态\nD. 服务端末收到客户端确认包 , 等待 2*ml 时间后会直接关闭连接",
      "choices": [
        {
          "key": "A",
          "text": "服务端收到客户端的 SYN 包后等待 2m 时间后就会进入 SYN_SENT 状态"
        },
        {
          "key": "B",
          "text": "服务端收到客户端的 ACK 包后会进入 SYN_RCVD 状态"
        },
        {
          "key": "C",
          "text": "当客户端处于 ESTABLISHED 状态时 , 服务端可能仍然处于 SYN_RCVD 状态"
        },
        {
          "key": "D",
          "text": "服务端末收到客户端确认包 , 等待 2*ml 时间后会直接关闭连接"
        }
      ],
      "answer": {
        "display": "C",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "客户端发出第三个 ACK 后可先进入 ESTABLISHED，而 ACK 尚未到达服务端时服务端仍在 SYN_RCVD。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "C"
        ]
      },
      "route": "#/doc/doc-e08505ae48/section/b837f5a610/q/q-9095760d8f5e",
      "parseWarnings": [],
      "searchText": "计算机网络 笔试选择与填空 下列 tcp 连接建立过程描述正确的是 :() 下列 tcp 连接建立过程描述正确的是 :() a 服务端收到客户端的 syn 包后等待 2m 时间后就会进入 syn_sent 状态 b. 服务端收到客户端的 ack 包后会进入 syn_rcvd 状态 c. 当客户端处于 established 状态时 , 服务端可能仍然处于 syn_rcvd 状态 d. 服务端末收到客户端确认包 , 等待 2*ml 时间后会直接关闭连接 c 客户端发出第三个 ack 后可先进入 established,而 ack 尚未到达服务端时服务端仍在 syn_rcvd。"
    },
    {
      "id": "q-a3de6986d095",
      "source": {
        "file": "4.凌云笔试自查--计算机网络.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "计算机网络",
      "section": "笔试选择与填空",
      "number": null,
      "title": "另一个地址,应该返回哪个状态码 :",
      "stem": "HTTP 协议中,如果要告知所请求的网页已经永久跳转到了\n另一个地址,应该返回哪个状态码 :",
      "prompt": "HTTP 协议中,如果要告知所请求的网页已经永久跳转到了\n另一个地址,应该返回哪个状态码 :\nA.503\nB.404\nC. 302\nD. 301",
      "choices": [
        {
          "key": "A",
          "text": "503"
        },
        {
          "key": "B",
          "text": "404"
        },
        {
          "key": "C",
          "text": "302"
        },
        {
          "key": "D",
          "text": "301"
        }
      ],
      "answer": {
        "display": "D（301）",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "301 表示永久移动；302 是临时重定向。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "D"
        ]
      },
      "route": "#/doc/doc-e08505ae48/section/b837f5a610/q/q-a3de6986d095",
      "parseWarnings": [],
      "searchText": "计算机网络 笔试选择与填空 另一个地址,应该返回哪个状态码 : http 协议中,如果要告知所请求的网页已经永久跳转到了 另一个地址,应该返回哪个状态码 : a.503 b.404 c. 302 d. 301 d(301) 301 表示永久移动;302 是临时重定向。"
    },
    {
      "id": "q-d6815abc3c18",
      "source": {
        "file": "4.凌云笔试自查--计算机网络.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "计算机网络",
      "section": "笔试选择与填空",
      "number": null,
      "title": "应用程序 PING 发出的是什么报文",
      "stem": "应用程序 PING 发出的是什么报文",
      "prompt": "应用程序 PING 发出的是什么报文\nA.ICMP 应答报文\nB.ICMP 请求报文\nC.TCP 应答报文\nD.TCP 请求报文",
      "choices": [
        {
          "key": "A",
          "text": "ICMP 应答报文"
        },
        {
          "key": "B",
          "text": "ICMP 请求报文"
        },
        {
          "key": "C",
          "text": "TCP 应答报文"
        },
        {
          "key": "D",
          "text": "TCP 请求报文"
        }
      ],
      "answer": {
        "display": "B",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "ping 发送 ICMP Echo Request，并期待 Echo Reply。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "B"
        ]
      },
      "route": "#/doc/doc-e08505ae48/section/b837f5a610/q/q-d6815abc3c18",
      "parseWarnings": [],
      "searchText": "计算机网络 笔试选择与填空 应用程序 ping 发出的是什么报文 应用程序 ping 发出的是什么报文 a.icmp 应答报文 b.icmp 请求报文 c.tcp 应答报文 d.tcp 请求报文 b ping 发送 icmp echo request,并期待 echo reply。"
    },
    {
      "id": "q-ee0be068065d",
      "source": {
        "file": "4.凌云笔试自查--计算机网络.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "计算机网络",
      "section": "笔试选择与填空",
      "number": null,
      "title": "Http 的默认标准端口是哪个",
      "stem": "Http 的默认标准端口是哪个",
      "prompt": "Http 的默认标准端口是哪个\nA.433\nB.554\nC.80\nD.21",
      "choices": [
        {
          "key": "A",
          "text": "433"
        },
        {
          "key": "B",
          "text": "554"
        },
        {
          "key": "C",
          "text": "80"
        },
        {
          "key": "D",
          "text": "21"
        }
      ],
      "answer": {
        "display": "C（80）",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "HTTP 默认端口 80；HTTPS 默认 443。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "C"
        ]
      },
      "route": "#/doc/doc-e08505ae48/section/b837f5a610/q/q-ee0be068065d",
      "parseWarnings": [],
      "searchText": "计算机网络 笔试选择与填空 http 的默认标准端口是哪个 http 的默认标准端口是哪个 a.433 b.554 c.80 d.21 c(80) http 默认端口 80;https 默认 443。"
    },
    {
      "id": "q-cba6fcff203d",
      "source": {
        "file": "4.凌云笔试自查--计算机网络.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "计算机网络",
      "section": "笔试选择与填空",
      "number": null,
      "title": "下面给主机分配 IP 地址正确的是 ()?",
      "stem": "下面给主机分配 IP 地址正确的是 ()?",
      "prompt": "下面给主机分配 IP 地址正确的是 ()?\nA.128.1.1.232\nB..220.224.25.0\nC.192.168.1.255\nD.127.0.0.1",
      "choices": [
        {
          "key": "A",
          "text": "128.1.1.232"
        },
        {
          "key": "B",
          "text": ".220.224.25.0"
        },
        {
          "key": "C",
          "text": "192.168.1.255"
        },
        {
          "key": "D",
          "text": "127.0.0.1"
        }
      ],
      "answer": {
        "display": "A",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "A 是普通可分配单播地址；127/8 是环回，192.168.1.255 在 /24 下是广播，B 本身格式错误且 .0 是否可用还取决于前缀。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "A"
        ]
      },
      "route": "#/doc/doc-e08505ae48/section/b837f5a610/q/q-cba6fcff203d",
      "parseWarnings": [],
      "searchText": "计算机网络 笔试选择与填空 下面给主机分配 ip 地址正确的是 ()? 下面给主机分配 ip 地址正确的是 ()? a.128.1.1.232 b..220.224.25.0 c.192.168.1.255 d.127.0.0.1 a a 是普通可分配单播地址;127/8 是环回,192.168.1.255 在 /24 下是广播,b 本身格式错误且 .0 是否可用还取决于前缀。"
    },
    {
      "id": "q-11fc0ad1f8cb",
      "source": {
        "file": "4.凌云笔试自查--计算机网络.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "计算机网络",
      "section": "笔试选择与填空",
      "number": null,
      "title": "属于网络 112.10.200.0/21 的地址是 ()",
      "stem": "属于网络 112.10.200.0/21 的地址是 ()",
      "prompt": "属于网络 112.10.200.0/21 的地址是 ()\nA.112.10.198. 0\nB.112.10.224.0\nC.112.10.217.0\nD.112.10.206.0",
      "choices": [
        {
          "key": "A",
          "text": "112.10.198. 0"
        },
        {
          "key": "B",
          "text": "112.10.224.0"
        },
        {
          "key": "C",
          "text": "112.10.217.0"
        },
        {
          "key": "D",
          "text": "112.10.206.0"
        }
      ],
      "answer": {
        "display": "D",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "/21 每个网段第三个八位组跨度为 8；200 所在范围是 200-207，206 属于该网段。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "D"
        ]
      },
      "route": "#/doc/doc-e08505ae48/section/b837f5a610/q/q-11fc0ad1f8cb",
      "parseWarnings": [],
      "searchText": "计算机网络 笔试选择与填空 属于网络 112.10.200.0/21 的地址是 () 属于网络 112.10.200.0/21 的地址是 () a.112.10.198. 0 b.112.10.224.0 c.112.10.217.0 d.112.10.206.0 d /21 每个网段第三个八位组跨度为 8;200 所在范围是 200-207,206 属于该网段。"
    },
    {
      "id": "q-65574149cb00",
      "source": {
        "file": "4.凌云笔试自查--计算机网络.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "计算机网络",
      "section": "笔试选择与填空",
      "number": null,
      "title": "IP 地址 205.140.36.68 的哪一部分表示网络号 ()",
      "stem": "IP 地址 205.140.36.68 的哪一部分表示网络号 ()",
      "prompt": "IP 地址 205.140.36.68 的哪一部分表示网络号 ()\nA.205.140.36\nB.68\nC.205.140\nD.205",
      "choices": [
        {
          "key": "A",
          "text": "205.140.36"
        },
        {
          "key": "B",
          "text": "68"
        },
        {
          "key": "C",
          "text": "205.140"
        },
        {
          "key": "D",
          "text": "205"
        }
      ],
      "answer": {
        "display": "A（按过时的有类网络假设）",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "205 属于旧式 C 类地址，默认 /24，网络部分为 205.140.36。现代 CIDR 必须给出前缀，单凭地址不能确定网络号。",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-e08505ae48/section/b837f5a610/q/q-65574149cb00",
      "parseWarnings": [],
      "searchText": "计算机网络 笔试选择与填空 ip 地址 205.140.36.68 的哪一部分表示网络号 () ip 地址 205.140.36.68 的哪一部分表示网络号 () a.205.140.36 b.68 c.205.140 d.205 a(按过时的有类网络假设) 205 属于旧式 c 类地址,默认 /24,网络部分为 205.140.36。现代 cidr 必须给出前缀,单凭地址不能确定网络号。"
    },
    {
      "id": "q-7f2b5979da29",
      "source": {
        "file": "4.凌云笔试自查--计算机网络.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "计算机网络",
      "section": "笔试选择与填空",
      "number": null,
      "title": "以下不属于 tcp 连接断开的状态是 ?",
      "stem": "以下不属于 tcp 连接断开的状态是 ?",
      "prompt": "以下不属于 tcp 连接断开的状态是 ?\nA.TIME_WAIT\nB.FIN_WAIT_1\nC.SYNC_SENT\nD.FIN_WAIT_2",
      "choices": [
        {
          "key": "A",
          "text": "TIME_WAIT"
        },
        {
          "key": "B",
          "text": "FIN_WAIT_1"
        },
        {
          "key": "C",
          "text": "SYNC_SENT"
        },
        {
          "key": "D",
          "text": "FIN_WAIT_2"
        }
      ],
      "answer": {
        "display": "C（应写 SYN_SENT）",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "TIME_WAIT、FIN_WAIT_1 和 FIN_WAIT_2 都与关闭相关；SYN_SENT 是主动建立连接状态。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "C"
        ]
      },
      "route": "#/doc/doc-e08505ae48/section/b837f5a610/q/q-7f2b5979da29",
      "parseWarnings": [],
      "searchText": "计算机网络 笔试选择与填空 以下不属于 tcp 连接断开的状态是 ? 以下不属于 tcp 连接断开的状态是 ? a.time_wait b.fin_wait_1 c.sync_sent d.fin_wait_2 c(应写 syn_sent) time_wait、fin_wait_1 和 fin_wait_2 都与关闭相关;syn_sent 是主动建立连接状态。"
    },
    {
      "id": "q-777bb4dcee1c",
      "source": {
        "file": "4.凌云笔试自查--计算机网络.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "计算机网络",
      "section": "笔试选择与填空",
      "number": null,
      "title": "下列属于应用层的协议是( )",
      "stem": "下列属于应用层的协议是( )",
      "prompt": "下列属于应用层的协议是( )\nA.HTTP\nB.UDP\nC.ICMP\nD.ARP",
      "choices": [
        {
          "key": "A",
          "text": "HTTP"
        },
        {
          "key": "B",
          "text": "UDP"
        },
        {
          "key": "C",
          "text": "ICMP"
        },
        {
          "key": "D",
          "text": "ARP"
        }
      ],
      "answer": {
        "display": "A（HTTP）",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "UDP 属传输层，ICMP 属网际层控制协议，ARP 位于链路/网际层边界。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "A"
        ]
      },
      "route": "#/doc/doc-e08505ae48/section/b837f5a610/q/q-777bb4dcee1c",
      "parseWarnings": [],
      "searchText": "计算机网络 笔试选择与填空 下列属于应用层的协议是( ) 下列属于应用层的协议是( ) a.http b.udp c.icmp d.arp a(http) udp 属传输层,icmp 属网际层控制协议,arp 位于链路/网际层边界。"
    },
    {
      "id": "q-e67fb94f604d",
      "source": {
        "file": "4.凌云笔试自查--计算机网络.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "计算机网络",
      "section": "笔试选择与填空",
      "number": null,
      "title": "以下属于应用层协议的是 ?",
      "stem": "以下属于应用层协议的是 ?",
      "prompt": "以下属于应用层协议的是 ?\nA.TCP\nB.HTTP\nC.SMTP\nD.DNS",
      "choices": [
        {
          "key": "A",
          "text": "TCP"
        },
        {
          "key": "B",
          "text": "HTTP"
        },
        {
          "key": "C",
          "text": "SMTP"
        },
        {
          "key": "D",
          "text": "DNS"
        }
      ],
      "answer": {
        "display": "B、C、D",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "HTTP、SMTP、DNS 都是应用层协议；TCP 是传输层。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "B",
          "C",
          "D"
        ]
      },
      "route": "#/doc/doc-e08505ae48/section/b837f5a610/q/q-e67fb94f604d",
      "parseWarnings": [],
      "searchText": "计算机网络 笔试选择与填空 以下属于应用层协议的是 ? 以下属于应用层协议的是 ? a.tcp b.http c.smtp d.dns b、c、d http、smtp、dns 都是应用层协议;tcp 是传输层。"
    },
    {
      "id": "q-60a810836147",
      "source": {
        "file": "4.凌云笔试自查--计算机网络.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "计算机网络",
      "section": "笔试选择与填空",
      "number": null,
      "title": "DHCP 是动态主机配置协议的简称 , 其作用是",
      "stem": "DHCP 是动态主机配置协议的简称 , 其作用是",
      "prompt": "DHCP 是动态主机配置协议的简称 , 其作用是\nA. 动态分配存储空间\nB. 动态分配虚拟机\nC. 为网络中的主机分配 IP 地址\nD. 为集群中的主机分配 IP 地址",
      "choices": [
        {
          "key": "A",
          "text": "动态分配存储空间"
        },
        {
          "key": "B",
          "text": "动态分配虚拟机"
        },
        {
          "key": "C",
          "text": "为网络中的主机分配 IP 地址"
        },
        {
          "key": "D",
          "text": "为集群中的主机分配 IP 地址"
        }
      ],
      "answer": {
        "display": "C",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "DHCP 为网络主机动态分配 IP 地址及掩码、网关、DNS 等配置。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "C"
        ]
      },
      "route": "#/doc/doc-e08505ae48/section/b837f5a610/q/q-60a810836147",
      "parseWarnings": [],
      "searchText": "计算机网络 笔试选择与填空 dhcp 是动态主机配置协议的简称 , 其作用是 dhcp 是动态主机配置协议的简称 , 其作用是 a. 动态分配存储空间 b. 动态分配虚拟机 c. 为网络中的主机分配 ip 地址 d. 为集群中的主机分配 ip 地址 c dhcp 为网络主机动态分配 ip 地址及掩码、网关、dns 等配置。"
    },
    {
      "id": "q-e78fda9100ed",
      "source": {
        "file": "4.凌云笔试自查--计算机网络.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "计算机网络",
      "section": "笔试选择与填空",
      "number": null,
      "title": "IP 数据报分片的重组通常发生在 ()",
      "stem": "IP 数据报分片的重组通常发生在 ()",
      "prompt": "IP 数据报分片的重组通常发生在 ()\nA. 目的主机上\nB. 据报经过的路由器上\nC. 源主机上\nD. 源主机和数据报经过的路由器上",
      "choices": [
        {
          "key": "A",
          "text": "目的主机上"
        },
        {
          "key": "B",
          "text": "据报经过的路由器上"
        },
        {
          "key": "C",
          "text": "源主机上"
        },
        {
          "key": "D",
          "text": "源主机和数据报经过的路由器上"
        }
      ],
      "answer": {
        "display": "A",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "IPv4 分片通常只在最终目的主机重组，路由器不负责中途重组。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "A"
        ]
      },
      "route": "#/doc/doc-e08505ae48/section/b837f5a610/q/q-e78fda9100ed",
      "parseWarnings": [],
      "searchText": "计算机网络 笔试选择与填空 ip 数据报分片的重组通常发生在 () ip 数据报分片的重组通常发生在 () a. 目的主机上 b. 据报经过的路由器上 c. 源主机上 d. 源主机和数据报经过的路由器上 a ipv4 分片通常只在最终目的主机重组,路由器不负责中途重组。"
    },
    {
      "id": "q-37de412ea244",
      "source": {
        "file": "4.凌云笔试自查--计算机网络.pdf",
        "page": 4,
        "anchor": null
      },
      "topic": "计算机网络",
      "section": "笔试选择与填空",
      "number": null,
      "title": "在因特网中,下列哪个不是 IP 层所需解决的问题",
      "stem": "在因特网中,下列哪个不是 IP 层所需解决的问题",
      "prompt": "在因特网中,下列哪个不是 IP 层所需解决的问题\nA. 分段和重新组装\nB. 寻址\nC. 路径选择\nD. 流量控制",
      "choices": [
        {
          "key": "A",
          "text": "分段和重新组装"
        },
        {
          "key": "B",
          "text": "寻址"
        },
        {
          "key": "C",
          "text": "路径选择"
        },
        {
          "key": "D",
          "text": "流量控制"
        }
      ],
      "answer": {
        "display": "D",
        "origin": "corrected",
        "sourceDisplay": "B"
      },
      "explanation": "IP 层负责寻址、路由和分片/重组；端到端流量控制由 TCP 等上层协议负责。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "D"
        ]
      },
      "route": "#/doc/doc-e08505ae48/section/b837f5a610/q/q-37de412ea244",
      "parseWarnings": [],
      "searchText": "计算机网络 笔试选择与填空 在因特网中,下列哪个不是 ip 层所需解决的问题 在因特网中,下列哪个不是 ip 层所需解决的问题 a. 分段和重新组装 b. 寻址 c. 路径选择 d. 流量控制 d ip 层负责寻址、路由和分片/重组;端到端流量控制由 tcp 等上层协议负责。"
    },
    {
      "id": "q-66b70c4917bd",
      "source": {
        "file": "4.凌云笔试自查--计算机网络.pdf",
        "page": 4,
        "anchor": null
      },
      "topic": "计算机网络",
      "section": "笔试选择与填空",
      "number": null,
      "title": ". 以下哪种 http 状态下 , 浏览器会产生两次 http 请求 ?()",
      "stem": ". 以下哪种 http 状态下 , 浏览器会产生两次 http 请求 ?()",
      "prompt": ". 以下哪种 http 状态下 , 浏览器会产生两次 http 请求 ?()\nA.404\nB.302\nC.400\nD.304",
      "choices": [
        {
          "key": "A",
          "text": "404"
        },
        {
          "key": "B",
          "text": "302"
        },
        {
          "key": "C",
          "text": "400"
        },
        {
          "key": "D",
          "text": "304"
        }
      ],
      "answer": {
        "display": "B（302）",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "浏览器收到 302 后通常再向 Location 指定的新地址发起一次请求。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "B"
        ]
      },
      "route": "#/doc/doc-e08505ae48/section/b837f5a610/q/q-66b70c4917bd",
      "parseWarnings": [],
      "searchText": "计算机网络 笔试选择与填空 . 以下哪种 http 状态下 , 浏览器会产生两次 http 请求 ?() . 以下哪种 http 状态下 , 浏览器会产生两次 http 请求 ?() a.404 b.302 c.400 d.304 b(302) 浏览器收到 302 后通常再向 location 指定的新地址发起一次请求。"
    },
    {
      "id": "q-3a339082dc51",
      "source": {
        "file": "4.凌云笔试自查--计算机网络.pdf",
        "page": 4,
        "anchor": null
      },
      "topic": "计算机网络",
      "section": "笔试选择与填空",
      "number": null,
      "title": "将一个 c 类网络划分 20 个子网,最适合的子网掩码是多少 ()",
      "stem": "将一个 c 类网络划分 20 个子网,最适合的子网掩码是多少 ()",
      "prompt": "将一个 c 类网络划分 20 个子网,最适合的子网掩码是多少 ()\nA.255.255.255.248\nB.255.255.255.252\nC.255.255.255.240\nD.255.255.255.255",
      "choices": [
        {
          "key": "A",
          "text": "255.255.255.248"
        },
        {
          "key": "B",
          "text": "255.255.255.252"
        },
        {
          "key": "C",
          "text": "255.255.255.240"
        },
        {
          "key": "D",
          "text": "255.255.255.255"
        }
      ],
      "answer": {
        "display": "A（255.255.255.248）",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "从旧式 /24 借 5 位可得到 32 个 /29 子网，满足至少 20 个；/28 只有 16 个。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "A"
        ]
      },
      "route": "#/doc/doc-e08505ae48/section/b837f5a610/q/q-3a339082dc51",
      "parseWarnings": [],
      "searchText": "计算机网络 笔试选择与填空 将一个 c 类网络划分 20 个子网,最适合的子网掩码是多少 () 将一个 c 类网络划分 20 个子网,最适合的子网掩码是多少 () a.255.255.255.248 b.255.255.255.252 c.255.255.255.240 d.255.255.255.255 a(255.255.255.248) 从旧式 /24 借 5 位可得到 32 个 /29 子网,满足至少 20 个;/28 只有 16 个。"
    },
    {
      "id": "q-a4eacee2904c",
      "source": {
        "file": "4.凌云笔试自查--计算机网络.pdf",
        "page": 4,
        "anchor": null
      },
      "topic": "计算机网络",
      "section": "笔试选择与填空",
      "number": null,
      "title": "()个步骤",
      "stem": "建立一条 TCP 连接需要()个步骤,关闭一个 TCP 连接需要\n()个步骤",
      "prompt": "建立一条 TCP 连接需要()个步骤,关闭一个 TCP 连接需要\n()个步骤\nA.4,4\nB.3,4\nC.4,3\nD.3,3",
      "choices": [
        {
          "key": "A",
          "text": "4,4"
        },
        {
          "key": "B",
          "text": "3,4"
        },
        {
          "key": "C",
          "text": "4,3"
        },
        {
          "key": "D",
          "text": "3,3"
        }
      ],
      "answer": {
        "display": "B（3，4）",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "典型 TCP 建立三次握手，正常全双工关闭常描述为四次挥手。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "B"
        ]
      },
      "route": "#/doc/doc-e08505ae48/section/b837f5a610/q/q-a4eacee2904c",
      "parseWarnings": [],
      "searchText": "计算机网络 笔试选择与填空 ()个步骤 建立一条 tcp 连接需要()个步骤,关闭一个 tcp 连接需要 ()个步骤 a.4,4 b.3,4 c.4,3 d.3,3 b(3,4) 典型 tcp 建立三次握手,正常全双工关闭常描述为四次挥手。"
    },
    {
      "id": "q-edc5c3e5be1c",
      "source": {
        "file": "4.凌云笔试自查--计算机网络.pdf",
        "page": 4,
        "anchor": null
      },
      "topic": "计算机网络",
      "section": "笔试选择与填空",
      "number": null,
      "title": "192.168.1.20 访问 172.16.1.0/24 网络时,其路由设置正确的是 ?",
      "stem": "局域网的网络地址 192.168.1.0/24 ,局域网络连接其他网络的网关地址是 192.168.1.1 。主机\n192.168.1.20 访问 172.16.1.0/24 网络时,其路由设置正确的是 ?",
      "prompt": "局域网的网络地址 192.168.1.0/24 ,局域网络连接其他网络的网关地址是 192.168.1.1 。主机\n192.168.1.20 访问 172.16.1.0/24 网络时,其路由设置正确的是 ?\nA.route add -net 172.16.1.0 gw 192.168.1.1 netmask 255.255.255.0 metric 1\nB.route add -net 192.168.1.0 gw 192.168.1.1 netmask 255.255.255.0 metric 1\nC.route add default 192.168.1.0 netmask 172.16.1.1 metric 1\nD. route add -net 172.16.1.0 gw 172.16.1.1 netmask 255.255.255.0 metric 1",
      "choices": [
        {
          "key": "A",
          "text": "route add -net 172.16.1.0 gw 192.168.1.1 netmask 255.255.255.0 metric 1"
        },
        {
          "key": "B",
          "text": "route add -net 192.168.1.0 gw 192.168.1.1 netmask 255.255.255.0 metric 1"
        },
        {
          "key": "C",
          "text": "route add default 192.168.1.0 netmask 172.16.1.1 metric 1"
        },
        {
          "key": "D",
          "text": "route add -net 172.16.1.0 gw 172.16.1.1 netmask 255.255.255.0 metric 1"
        }
      ],
      "answer": {
        "display": "A",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "目标网段是 172.16.1.0/24，下一跳必须是本地可达网关 192.168.1.1。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "A"
        ]
      },
      "route": "#/doc/doc-e08505ae48/section/b837f5a610/q/q-edc5c3e5be1c",
      "parseWarnings": [],
      "searchText": "计算机网络 笔试选择与填空 192.168.1.20 访问 172.16.1.0/24 网络时,其路由设置正确的是 ? 局域网的网络地址 192.168.1.0/24 ,局域网络连接其他网络的网关地址是 192.168.1.1 。主机 192.168.1.20 访问 172.16.1.0/24 网络时,其路由设置正确的是 ? a.route add -net 172.16.1.0 gw 192.168.1.1 netmask 255.255.255.0 metric 1 b.route add -net 192.168.1.0 gw 192.168.1.1 netmask 255.255.255.0 metric 1 c.route add default 192.168.1.0 netmask 172.16.1.1 metric 1 d. route add -net 172.16.1.0 gw 172.16.1.1 netmask 255.255.255.0 metric 1 a 目标网段是 172.16.1.0/24,下一跳必须是本地可达网关 192.168.1.1。"
    },
    {
      "id": "q-37e93021545f",
      "source": {
        "file": "4.凌云笔试自查--计算机网络.pdf",
        "page": 4,
        "anchor": null
      },
      "topic": "计算机网络",
      "section": "笔试选择与填空",
      "number": null,
      "title": ". 以下不是 DNS 服务的作用的是 ()",
      "stem": ". 以下不是 DNS 服务的作用的是 ()",
      "prompt": ". 以下不是 DNS 服务的作用的是 ()\nA. 将 IP 地址反解成主机名\nB. 解析特定类型的服务的地址,如 MX , NS\nC. 将主机名翻译到指定的 IP 地址\nD. 将 IP 解析成 MAC 地址",
      "choices": [
        {
          "key": "A",
          "text": "将 IP 地址反解成主机名"
        },
        {
          "key": "B",
          "text": "解析特定类型的服务的地址,如 MX , NS"
        },
        {
          "key": "C",
          "text": "将主机名翻译到指定的 IP 地址"
        },
        {
          "key": "D",
          "text": "将 IP 解析成 MAC 地址"
        }
      ],
      "answer": {
        "display": "D",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "IP 到 MAC 的本地解析由 ARP/邻居发现完成，不是 DNS；DNS 可做正向、反向及 MX/NS 等记录查询。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "D"
        ]
      },
      "route": "#/doc/doc-e08505ae48/section/b837f5a610/q/q-37e93021545f",
      "parseWarnings": [],
      "searchText": "计算机网络 笔试选择与填空 . 以下不是 dns 服务的作用的是 () . 以下不是 dns 服务的作用的是 () a. 将 ip 地址反解成主机名 b. 解析特定类型的服务的地址,如 mx , ns c. 将主机名翻译到指定的 ip 地址 d. 将 ip 解析成 mac 地址 d ip 到 mac 的本地解析由 arp/邻居发现完成,不是 dns;dns 可做正向、反向及 mx/ns 等记录查询。"
    },
    {
      "id": "q-e35fc7294ca7",
      "source": {
        "file": "4.凌云笔试自查--计算机网络.pdf",
        "page": 5,
        "anchor": null
      },
      "topic": "计算机网络",
      "section": "笔试选择与填空",
      "number": null,
      "title": "HTTPS 的用途是( )",
      "stem": "现在有很多网站都开始选择 HTTPs 作为默认的协议,\nHTTPS 的用途是( )",
      "prompt": "现在有很多网站都开始选择 HTTPs 作为默认的协议,\nHTTPS 的用途是( )\nA. 可以加速页面的加载,提高响应速度\nB. 可以确保传输数据的安全性和防篡改\nC. 可以让服务器端主动推送消息到客户端\nD. 为了提高浏览器兼容性",
      "choices": [
        {
          "key": "A",
          "text": "可以加速页面的加载,提高响应速度"
        },
        {
          "key": "B",
          "text": "可以确保传输数据的安全性和防篡改"
        },
        {
          "key": "C",
          "text": "可以让服务器端主动推送消息到客户端"
        },
        {
          "key": "D",
          "text": "为了提高浏览器兼容性"
        }
      ],
      "answer": {
        "display": "B",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "HTTPS 用 TLS 提供机密性、完整性和身份认证；它不天然保证更快或服务端推送。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "B"
        ]
      },
      "route": "#/doc/doc-e08505ae48/section/b837f5a610/q/q-e35fc7294ca7",
      "parseWarnings": [],
      "searchText": "计算机网络 笔试选择与填空 https 的用途是( ) 现在有很多网站都开始选择 https 作为默认的协议, https 的用途是( ) a. 可以加速页面的加载,提高响应速度 b. 可以确保传输数据的安全性和防篡改 c. 可以让服务器端主动推送消息到客户端 d. 为了提高浏览器兼容性 b https 用 tls 提供机密性、完整性和身份认证;它不天然保证更快或服务端推送。"
    },
    {
      "id": "q-d64240d1f431",
      "source": {
        "file": "4.凌云笔试自查--计算机网络.pdf",
        "page": 5,
        "anchor": null
      },
      "topic": "计算机网络",
      "section": "笔试选择与填空",
      "number": null,
      "title": "和处理的 ?",
      "stem": "当使用 TCP 协议编程时,下列问题哪个是必须由程序员考虑\n和处理的 ?",
      "prompt": "当使用 TCP 协议编程时,下列问题哪个是必须由程序员考虑\n和处理的 ?\nA. 乱序数据包的重传\nB. 网络拥塞处理\nC. 数据传输过程中的纠错\nD. 发送数据的格式和应用层协议",
      "choices": [
        {
          "key": "A",
          "text": "乱序数据包的重传"
        },
        {
          "key": "B",
          "text": "网络拥塞处理"
        },
        {
          "key": "C",
          "text": "数据传输过程中的纠错"
        },
        {
          "key": "D",
          "text": "发送数据的格式和应用层协议"
        }
      ],
      "answer": {
        "display": "D",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "TCP 处理重传、乱序、差错检测与拥塞控制；应用必须定义消息格式、边界和业务协议。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "D"
        ]
      },
      "route": "#/doc/doc-e08505ae48/section/b837f5a610/q/q-d64240d1f431",
      "parseWarnings": [],
      "searchText": "计算机网络 笔试选择与填空 和处理的 ? 当使用 tcp 协议编程时,下列问题哪个是必须由程序员考虑 和处理的 ? a. 乱序数据包的重传 b. 网络拥塞处理 c. 数据传输过程中的纠错 d. 发送数据的格式和应用层协议 d tcp 处理重传、乱序、差错检测与拥塞控制;应用必须定义消息格式、边界和业务协议。"
    },
    {
      "id": "q-74f4060c8f40",
      "source": {
        "file": "4.凌云笔试自查--计算机网络.pdf",
        "page": 5,
        "anchor": null
      },
      "topic": "计算机网络",
      "section": "笔试选择与填空",
      "number": null,
      "title": "标记,最正确的描述是 ?",
      "stem": "TCP 建立连接的三次握手中,第二次握手发送的包会包含的\n标记,最正确的描述是 ?",
      "prompt": "TCP 建立连接的三次握手中,第二次握手发送的包会包含的\n标记,最正确的描述是 ?\nA.ACK\nB.SYN,PSH\nC.SYN , ACK\nD.SYN",
      "choices": [
        {
          "key": "A",
          "text": "ACK"
        },
        {
          "key": "B",
          "text": "SYN,PSH"
        },
        {
          "key": "C",
          "text": "SYN , ACK"
        },
        {
          "key": "D",
          "text": "SYN"
        }
      ],
      "answer": {
        "display": "C（SYN、ACK）",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "服务端第二次握手既确认客户端 SYN，又发送自己的 SYN。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "C"
        ]
      },
      "route": "#/doc/doc-e08505ae48/section/b837f5a610/q/q-74f4060c8f40",
      "parseWarnings": [],
      "searchText": "计算机网络 笔试选择与填空 标记,最正确的描述是 ? tcp 建立连接的三次握手中,第二次握手发送的包会包含的 标记,最正确的描述是 ? a.ack b.syn,psh c.syn , ack d.syn c(syn、ack) 服务端第二次握手既确认客户端 syn,又发送自己的 syn。"
    },
    {
      "id": "q-2890a1f45f03",
      "source": {
        "file": "4.凌云笔试自查--计算机网络.pdf",
        "page": 5,
        "anchor": null
      },
      "topic": "计算机网络",
      "section": "笔试选择与填空",
      "number": null,
      "title": "III通过差错校验,保障可靠数据传输",
      "stem": "下列关于 UDP 协议的叙述中,正确的是 ()\nI提供无连接服务\nII提供复用 / 分用服务\nIII通过差错校验,保障可靠数据传输",
      "prompt": "下列关于 UDP 协议的叙述中,正确的是 ()\nI提供无连接服务\nII提供复用 / 分用服务\nIII通过差错校验,保障可靠数据传输\nA. 仅I\nB. 仅II、 III\nC. 仅I、 II\nD.l 、 II 、 Ill",
      "choices": [
        {
          "key": "A",
          "text": "仅I"
        },
        {
          "key": "B",
          "text": "仅II、 III"
        },
        {
          "key": "C",
          "text": "仅I、 II"
        },
        {
          "key": "D",
          "text": "l 、 II 、 Ill"
        }
      ],
      "answer": {
        "display": "C（仅 I、II）",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "UDP 无连接并按端口复用/分用；校验和只能检测部分错误，UDP 不提供重传、按序和可靠交付。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "C"
        ]
      },
      "route": "#/doc/doc-e08505ae48/section/b837f5a610/q/q-2890a1f45f03",
      "parseWarnings": [],
      "searchText": "计算机网络 笔试选择与填空 iii通过差错校验,保障可靠数据传输 下列关于 udp 协议的叙述中,正确的是 () i提供无连接服务 ii提供复用 / 分用服务 iii通过差错校验,保障可靠数据传输 a. 仅i b. 仅ii、 iii c. 仅i、 ii d.l 、 ii 、 ill c(仅 i、ii) udp 无连接并按端口复用/分用;校验和只能检测部分错误,udp 不提供重传、按序和可靠交付。"
    },
    {
      "id": "q-2211d63592bd",
      "source": {
        "file": "4.凌云笔试自查--计算机网络.pdf",
        "page": 6,
        "anchor": null
      },
      "topic": "计算机网络",
      "section": "笔试选择与填空",
      "number": null,
      "title": "别是( ) 。",
      "stem": "主机甲与主机乙之间已建立一个 TCP 连接,双方持续有数据\n传输,且数据无差错与丢失。若甲收到 1 个来自乙的 TCP\n段,该段的序号为 1913 、确认序号为 2046 、有效载荷为\n100 字节,则甲立即发送给乙的 TCP 段的序号和确认序号分\n别是( ) 。",
      "prompt": "主机甲与主机乙之间已建立一个 TCP 连接,双方持续有数据\n传输,且数据无差错与丢失。若甲收到 1 个来自乙的 TCP\n段,该段的序号为 1913 、确认序号为 2046 、有效载荷为\n100 字节,则甲立即发送给乙的 TCP 段的序号和确认序号分\n别是( ) 。\nA.2046 、 2012\nB.2047 、 2012\nC.2046 、 2013\nD.2047 、 2013",
      "choices": [
        {
          "key": "A",
          "text": "2046 、 2012"
        },
        {
          "key": "B",
          "text": "2047 、 2012"
        },
        {
          "key": "C",
          "text": "2046 、 2013"
        },
        {
          "key": "D",
          "text": "2047 、 2013"
        }
      ],
      "answer": {
        "display": "C（2046，2013）",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "乙确认到 2045，所以甲下一序号为 2046；乙从 1913 发 100 字节，甲应确认下一字节 2013。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "C"
        ]
      },
      "route": "#/doc/doc-e08505ae48/section/b837f5a610/q/q-2211d63592bd",
      "parseWarnings": [],
      "searchText": "计算机网络 笔试选择与填空 别是( ) 。 主机甲与主机乙之间已建立一个 tcp 连接,双方持续有数据 传输,且数据无差错与丢失。若甲收到 1 个来自乙的 tcp 段,该段的序号为 1913 、确认序号为 2046 、有效载荷为 100 字节,则甲立即发送给乙的 tcp 段的序号和确认序号分 别是( ) 。 a.2046 、 2012 b.2047 、 2012 c.2046 、 2013 d.2047 、 2013 c(2046,2013) 乙确认到 2045,所以甲下一序号为 2046;乙从 1913 发 100 字节,甲应确认下一字节 2013。"
    },
    {
      "id": "q-c3148a739ccc",
      "source": {
        "file": "4.凌云笔试自查--计算机网络.pdf",
        "page": 6,
        "anchor": null
      },
      "topic": "计算机网络",
      "section": "笔试选择与填空",
      "number": null,
      "title": "目的地址可以是()。",
      "stem": "某主机的 IP 地址为 180.80.77.55 ,子网码为\n255.255.252.0 。若该主机向其所在子网发送广播分组,则\n目的地址可以是()。",
      "prompt": "某主机的 IP 地址为 180.80.77.55 ,子网码为\n255.255.252.0 。若该主机向其所在子网发送广播分组,则\n目的地址可以是()。\nA.180.80.76.0\nB.180.80.77.255\nC.180.80.76.255\nD.180.80.79.255",
      "choices": [
        {
          "key": "A",
          "text": "180.80.76.0"
        },
        {
          "key": "B",
          "text": "180.80.77.255"
        },
        {
          "key": "C",
          "text": "180.80.76.255"
        },
        {
          "key": "D",
          "text": "180.80.79.255"
        }
      ],
      "answer": {
        "display": "D（180.80.79.255）",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "255.255.252.0 是 /22，第三个八位组范围 76-79，广播地址为 180.80.79.255。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "D"
        ]
      },
      "route": "#/doc/doc-e08505ae48/section/b837f5a610/q/q-c3148a739ccc",
      "parseWarnings": [],
      "searchText": "计算机网络 笔试选择与填空 目的地址可以是()。 某主机的 ip 地址为 180.80.77.55 ,子网码为 255.255.252.0 。若该主机向其所在子网发送广播分组,则 目的地址可以是()。 a.180.80.76.0 b.180.80.77.255 c.180.80.76.255 d.180.80.79.255 d(180.80.79.255) 255.255.252.0 是 /22,第三个八位组范围 76-79,广播地址为 180.80.79.255。"
    },
    {
      "id": "q-a9a1be02d962",
      "source": {
        "file": "4.凌云笔试自查--计算机网络.pdf",
        "page": 6,
        "anchor": null
      },
      "topic": "计算机网络",
      "section": "笔试选择与填空",
      "number": null,
      "title": "以太网的 MAC 协议提供的是 () 。",
      "stem": "以太网的 MAC 协议提供的是 () 。",
      "prompt": "以太网的 MAC 协议提供的是 () 。\nA. 无连接不可靠服务\nB. 有连接不可靠服务\nC. 无连接可靠服务\nD. 有连接可靠服务",
      "choices": [
        {
          "key": "A",
          "text": "无连接不可靠服务"
        },
        {
          "key": "B",
          "text": "有连接不可靠服务"
        },
        {
          "key": "C",
          "text": "无连接可靠服务"
        },
        {
          "key": "D",
          "text": "有连接可靠服务"
        }
      ],
      "answer": {
        "display": "A",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "经典以太网 MAC 提供无连接、不保证交付的服务；可靠性由上层协议按需实现。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "A"
        ]
      },
      "route": "#/doc/doc-e08505ae48/section/b837f5a610/q/q-a9a1be02d962",
      "parseWarnings": [],
      "searchText": "计算机网络 笔试选择与填空 以太网的 mac 协议提供的是 () 。 以太网的 mac 协议提供的是 () 。 a. 无连接不可靠服务 b. 有连接不可靠服务 c. 无连接可靠服务 d. 有连接可靠服务 a 经典以太网 mac 提供无连接、不保证交付的服务;可靠性由上层协议按需实现。"
    },
    {
      "id": "q-b6d8e1d8ac3e",
      "source": {
        "file": "4.凌云笔试自查--计算机网络.pdf",
        "page": 6,
        "anchor": null
      },
      "topic": "计算机网络",
      "section": "笔试选择与填空",
      "number": null,
      "title": "___ 。",
      "stem": "在 TCP/IP 体系结构中,直接为 ICMP 提供服务的协议是\n___ 。",
      "prompt": "在 TCP/IP 体系结构中,直接为 ICMP 提供服务的协议是\n___ 。\nA.PPP\nB.IP\nU.DP\nD.TCP",
      "choices": [
        {
          "key": "A",
          "text": "PPP"
        },
        {
          "key": "B",
          "text": "IP\nU.DP"
        },
        {
          "key": "D",
          "text": "TCP"
        }
      ],
      "answer": {
        "display": "B（IP）",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "ICMP 直接封装在 IP 数据报中，由 IP 层承载。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "B"
        ]
      },
      "route": "#/doc/doc-e08505ae48/section/b837f5a610/q/q-b6d8e1d8ac3e",
      "parseWarnings": [],
      "searchText": "计算机网络 笔试选择与填空 ___ 。 在 tcp/ip 体系结构中,直接为 icmp 提供服务的协议是 ___ 。 a.ppp b.ip u.dp d.tcp b(ip) icmp 直接封装在 ip 数据报中,由 ip 层承载。"
    },
    {
      "id": "q-ab767471966b",
      "source": {
        "file": "4.凌云面试自查--计算机网络.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "计算机网络",
      "section": "面试自测",
      "number": "1",
      "title": "HTTP 回复状态码都代表什么?",
      "stem": "HTTP 回复状态码都代表什么?",
      "prompt": "HTTP 回复状态码都代表什么?",
      "choices": [],
      "answer": {
        "display": "1xx 信息；2xx 成功；3xx 重定向；4xx 客户端问题；5xx 服务端问题。高频：200 成功、201 创建、204 无正文、301/308 永久跳转、302/307 临时跳转、304 缓存可用、400、401、403、404、409、429、500、502、503、504。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-3b77458a8d/section/cd56d7e6db/q/q-ab767471966b",
      "parseWarnings": [],
      "searchText": "计算机网络 面试自测 http 回复状态码都代表什么? http 回复状态码都代表什么? 1xx 信息;2xx 成功;3xx 重定向;4xx 客户端问题;5xx 服务端问题。高频:200 成功、201 创建、204 无正文、301/308 永久跳转、302/307 临时跳转、304 缓存可用、400、401、403、404、409、429、500、502、503、504。"
    },
    {
      "id": "q-1404fecc675a",
      "source": {
        "file": "4.凌云面试自查--计算机网络.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "计算机网络",
      "section": "面试自测",
      "number": "2",
      "title": "HTTP 请求报文格式是什么?",
      "stem": "HTTP 请求报文格式是什么?",
      "prompt": "HTTP 请求报文格式是什么?",
      "choices": [],
      "answer": {
        "display": "请求行（方法、目标、HTTP 版本）+ 请求头 + 空行 + 可选消息体。HTTP/2/3 改为二进制帧传输，但语义仍是方法、头字段和内容。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-3b77458a8d/section/cd56d7e6db/q/q-1404fecc675a",
      "parseWarnings": [],
      "searchText": "计算机网络 面试自测 http 请求报文格式是什么? http 请求报文格式是什么? 请求行(方法、目标、http 版本)+ 请求头 + 空行 + 可选消息体。http/2/3 改为二进制帧传输,但语义仍是方法、头字段和内容。"
    },
    {
      "id": "q-b8fde3ef0591",
      "source": {
        "file": "4.凌云面试自查--计算机网络.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "计算机网络",
      "section": "面试自测",
      "number": "3",
      "title": "HTTP 响应报文都有什么?",
      "stem": "HTTP 响应报文都有什么?",
      "prompt": "HTTP 响应报文都有什么?",
      "choices": [],
      "answer": {
        "display": "状态行（版本、状态码、原因短语，HTTP/2 后无原因短语）+ 响应头 + 空行 + 可选响应体。长度/边界由 Content-Length、分块编码或协议帧确定。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-3b77458a8d/section/cd56d7e6db/q/q-b8fde3ef0591",
      "parseWarnings": [],
      "searchText": "计算机网络 面试自测 http 响应报文都有什么? http 响应报文都有什么? 状态行(版本、状态码、原因短语,http/2 后无原因短语)+ 响应头 + 空行 + 可选响应体。长度/边界由 content-length、分块编码或协议帧确定。"
    },
    {
      "id": "q-720d2f1a574f",
      "source": {
        "file": "4.凌云面试自查--计算机网络.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "计算机网络",
      "section": "面试自测",
      "number": "4",
      "title": "TCP 如何保证可靠传输的。",
      "stem": "TCP 如何保证可靠传输的。",
      "prompt": "TCP 如何保证可靠传输的。",
      "choices": [],
      "answer": {
        "display": "TCP 通过序号与 ACK、校验和、超时/快速重传、滑动窗口、流量控制、拥塞控制及按序重组提供可靠字节流。可靠不等于消息边界或业务数据绝不丢失，应用仍需协议和超时。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-3b77458a8d/section/cd56d7e6db/q/q-720d2f1a574f",
      "parseWarnings": [],
      "searchText": "计算机网络 面试自测 tcp 如何保证可靠传输的。 tcp 如何保证可靠传输的。 tcp 通过序号与 ack、校验和、超时/快速重传、滑动窗口、流量控制、拥塞控制及按序重组提供可靠字节流。可靠不等于消息边界或业务数据绝不丢失,应用仍需协议和超时。"
    },
    {
      "id": "q-4ea8c1dfa462",
      "source": {
        "file": "4.凌云面试自查--计算机网络.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "计算机网络",
      "section": "面试自测",
      "number": "5",
      "title": "TCP 的半关闭是什么。",
      "stem": "TCP 的半关闭是什么。",
      "prompt": "TCP 的半关闭是什么。",
      "choices": [],
      "answer": {
        "display": "半关闭指一端发送 FIN 后不再发送数据，但仍可继续接收对端数据；shutdown(fd,SHUT_WR) 可主动关闭写方向，直到对端也结束。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-3b77458a8d/section/cd56d7e6db/q/q-4ea8c1dfa462",
      "parseWarnings": [],
      "searchText": "计算机网络 面试自测 tcp 的半关闭是什么。 tcp 的半关闭是什么。 半关闭指一端发送 fin 后不再发送数据,但仍可继续接收对端数据;shutdown(fd,shut_wr) 可主动关闭写方向,直到对端也结束。"
    },
    {
      "id": "q-2e523d426a49",
      "source": {
        "file": "4.凌云面试自查--计算机网络.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "计算机网络",
      "section": "面试自测",
      "number": "6",
      "title": "OSI 七层是哪些",
      "stem": "OSI 七层是哪些:",
      "prompt": "OSI 七层是哪些:",
      "choices": [],
      "answer": {
        "display": "物理层、数据链路层、网络层、传输层、会话层、表示层、应用层。TCP/IP 实际常按链路层、网际层、传输层、应用层理解。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-3b77458a8d/section/cd56d7e6db/q/q-2e523d426a49",
      "parseWarnings": [],
      "searchText": "计算机网络 面试自测 osi 七层是哪些 osi 七层是哪些: 物理层、数据链路层、网络层、传输层、会话层、表示层、应用层。tcp/ip 实际常按链路层、网际层、传输层、应用层理解。"
    },
    {
      "id": "q-ac1bf572b138",
      "source": {
        "file": "4.凌云面试自查--计算机网络.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "计算机网络",
      "section": "面试自测",
      "number": "7",
      "title": "IP 分类有哪些,怎么区分的?",
      "stem": "IP 分类有哪些,怎么区分的?",
      "prompt": "IP 分类有哪些,怎么区分的?",
      "choices": [],
      "answer": {
        "display": "历史有 A/B/C/D/E 类地址，但现代网络按 CIDR 前缀划分。IPv4 还要区分私网、环回、链路本地、组播和保留地址，不能再按有类网络做实际规划。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-3b77458a8d/section/cd56d7e6db/q/q-ac1bf572b138",
      "parseWarnings": [],
      "searchText": "计算机网络 面试自测 ip 分类有哪些,怎么区分的? ip 分类有哪些,怎么区分的? 历史有 a/b/c/d/e 类地址,但现代网络按 cidr 前缀划分。ipv4 还要区分私网、环回、链路本地、组播和保留地址,不能再按有类网络做实际规划。"
    },
    {
      "id": "q-6bb3d705ff09",
      "source": {
        "file": "4.凌云面试自查--计算机网络.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "计算机网络",
      "section": "面试自测",
      "number": "8",
      "title": "TCP 是怎么建立三次握手,关闭四次挥手?(重点)",
      "stem": "TCP 是怎么建立三次握手,关闭四次挥手?(重点)",
      "prompt": "TCP 是怎么建立三次握手,关闭四次挥手?(重点)",
      "choices": [],
      "answer": {
        "display": "建立：SYN → SYN+ACK → ACK；关闭通常一端 FIN → ACK，另一端完成发送后 FIN → ACK。四次是因为 TCP 全双工的两个方向可独立关闭，ACK 和 FIN 不一定同时发送。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-3b77458a8d/section/cd56d7e6db/q/q-6bb3d705ff09",
      "parseWarnings": [],
      "searchText": "计算机网络 面试自测 tcp 是怎么建立三次握手,关闭四次挥手?(重点) tcp 是怎么建立三次握手,关闭四次挥手?(重点) 建立:syn → syn+ack → ack;关闭通常一端 fin → ack,另一端完成发送后 fin → ack。四次是因为 tcp 全双工的两个方向可独立关闭,ack 和 fin 不一定同时发送。"
    },
    {
      "id": "q-6c033b4655e5",
      "source": {
        "file": "4.凌云面试自查--计算机网络.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "计算机网络",
      "section": "面试自测",
      "number": "9",
      "title": "TCP 报文格式是怎么样的?",
      "stem": "TCP 报文格式是怎么样的?",
      "prompt": "TCP 报文格式是怎么样的?",
      "choices": [],
      "answer": {
        "display": "TCP 首部含源/目的端口、序号、确认号、首部长度、标志位、窗口、校验和、紧急指针和选项；最小 20 字节。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-3b77458a8d/section/cd56d7e6db/q/q-6c033b4655e5",
      "parseWarnings": [],
      "searchText": "计算机网络 面试自测 tcp 报文格式是怎么样的? tcp 报文格式是怎么样的? tcp 首部含源/目的端口、序号、确认号、首部长度、标志位、窗口、校验和、紧急指针和选项;最小 20 字节。"
    },
    {
      "id": "q-a27937dff59b",
      "source": {
        "file": "4.凌云面试自查--计算机网络.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "计算机网络",
      "section": "面试自测",
      "number": "10",
      "title": "什么 TCP 粘包 , 怎么解决 ? UDP 会不会产生粘包问题呢 ? (重点)",
      "stem": "什么 TCP 粘包 , 怎么解决 ? UDP 会不会产生粘包问题呢 ?\n(重点)",
      "prompt": "什么 TCP 粘包 , 怎么解决 ? UDP 会不会产生粘包问题呢 ?\n(重点)",
      "choices": [],
      "answer": {
        "display": "TCP 是字节流，没有消息边界，因此一次 send 与 recv 不一一对应；应用用定长、分隔符或“长度字段+正文”拆包。UDP 每个数据报保留边界，不会粘包，但仍可能丢失、乱序、重复或被截断。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-3b77458a8d/section/cd56d7e6db/q/q-a27937dff59b",
      "parseWarnings": [],
      "searchText": "计算机网络 面试自测 什么 tcp 粘包 , 怎么解决 ? udp 会不会产生粘包问题呢 ? (重点) 什么 tcp 粘包 , 怎么解决 ? udp 会不会产生粘包问题呢 ? (重点) tcp 是字节流,没有消息边界,因此一次 send 与 recv 不一一对应;应用用定长、分隔符或“长度字段+正文”拆包。udp 每个数据报保留边界,不会粘包,但仍可能丢失、乱序、重复或被截断。"
    },
    {
      "id": "q-6d7cc01008a9",
      "source": {
        "file": "4.凌云面试自查--计算机网络.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "计算机网络",
      "section": "面试自测",
      "number": "11",
      "title": "在浏览器输入www.baidu.com后执行过程(重点)。",
      "stem": "在浏览器输入www.baidu.com后执行过程(重点)。",
      "prompt": "在浏览器输入www.baidu.com后执行过程(重点)。",
      "choices": [],
      "answer": {
        "display": "浏览器解析 URL/检查缓存和策略，DNS 解析，选择路由并经 ARP/ND 找下一跳，建立 TCP；HTTPS 再做 TLS；发送 HTTP 请求，接收资源，解析 HTML/CSS、执行脚本、布局绘制，并并发获取子资源。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-3b77458a8d/section/cd56d7e6db/q/q-6d7cc01008a9",
      "parseWarnings": [],
      "searchText": "计算机网络 面试自测 在浏览器输入www.baidu.com后执行过程(重点)。 在浏览器输入www.baidu.com后执行过程(重点)。 浏览器解析 url/检查缓存和策略,dns 解析,选择路由并经 arp/nd 找下一跳,建立 tcp;https 再做 tls;发送 http 请求,接收资源,解析 html/css、执行脚本、布局绘制,并并发获取子资源。"
    },
    {
      "id": "q-e1bfc2a14d26",
      "source": {
        "file": "4.凌云面试自查--计算机网络.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "计算机网络",
      "section": "面试自测",
      "number": "12",
      "title": "TCP 和 UDP 对应的协议 ( TCP 和 UDP 的区别 ? 什么时候 用 TCP? 什么时候用 UDP? )",
      "stem": "TCP 和 UDP 对应的协议 ( TCP 和 UDP 的区别 ? 什么时候\n用 TCP? 什么时候用 UDP? )",
      "prompt": "TCP 和 UDP 对应的协议 ( TCP 和 UDP 的区别 ? 什么时候\n用 TCP? 什么时候用 UDP? )",
      "choices": [],
      "answer": {
        "display": "TCP 面向连接、可靠有序字节流，适合文件、网页、控制；UDP 无连接、保留数据报边界、开销低，适合实时音视频、DNS、广播或应用自建可靠机制。HTTP/3 的 QUIC 在 UDP 之上实现可靠传输。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-3b77458a8d/section/cd56d7e6db/q/q-e1bfc2a14d26",
      "parseWarnings": [],
      "searchText": "计算机网络 面试自测 tcp 和 udp 对应的协议 ( tcp 和 udp 的区别 ? 什么时候 用 tcp? 什么时候用 udp? ) tcp 和 udp 对应的协议 ( tcp 和 udp 的区别 ? 什么时候 用 tcp? 什么时候用 udp? ) tcp 面向连接、可靠有序字节流,适合文件、网页、控制;udp 无连接、保留数据报边界、开销低,适合实时音视频、dns、广播或应用自建可靠机制。http/3 的 quic 在 udp 之上实现可靠传输。"
    },
    {
      "id": "q-3e8a890f3e08",
      "source": {
        "file": "4.凌云面试自查--计算机网络.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "计算机网络",
      "section": "面试自测",
      "number": "13",
      "title": "DNS 是什么?",
      "stem": "DNS 是什么?",
      "prompt": "DNS 是什么?",
      "choices": [],
      "answer": {
        "display": "DNS 是分层分布式命名系统，把域名解析为 IP，也承载 MX、TXT、SRV、NS 等记录。递归解析器会查询根、顶级域和权威服务器并缓存结果。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-3b77458a8d/section/cd56d7e6db/q/q-3e8a890f3e08",
      "parseWarnings": [],
      "searchText": "计算机网络 面试自测 dns 是什么? dns 是什么? dns 是分层分布式命名系统,把域名解析为 ip,也承载 mx、txt、srv、ns 等记录。递归解析器会查询根、顶级域和权威服务器并缓存结果。"
    },
    {
      "id": "q-564cb18b677c",
      "source": {
        "file": "4.凌云面试自查--计算机网络.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "计算机网络",
      "section": "面试自测",
      "number": "14",
      "title": "IP 数据报有哪些内容?",
      "stem": "IP 数据报有哪些内容?",
      "prompt": "IP 数据报有哪些内容?",
      "choices": [],
      "answer": {
        "display": "IPv4 首部包含版本、首部长度、总长度、标识/分片、TTL、协议、首部校验和、源/目的地址及选项，后接负载。IPv6 基本首部固定 40 字节并用扩展首部。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-3b77458a8d/section/cd56d7e6db/q/q-564cb18b677c",
      "parseWarnings": [],
      "searchText": "计算机网络 面试自测 ip 数据报有哪些内容? ip 数据报有哪些内容? ipv4 首部包含版本、首部长度、总长度、标识/分片、ttl、协议、首部校验和、源/目的地址及选项,后接负载。ipv6 基本首部固定 40 字节并用扩展首部。"
    },
    {
      "id": "q-e042f0d7779f",
      "source": {
        "file": "4.凌云面试自查--计算机网络.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "计算机网络",
      "section": "面试自测",
      "number": "15",
      "title": "以太网首部有哪些?",
      "stem": "以太网首部有哪些?",
      "prompt": "以太网首部有哪些?",
      "choices": [],
      "answer": {
        "display": "以太网帧包含目的 MAC、源 MAC、EtherType/长度、负载和 FCS；线上还有前导码与 SFD，可能插入 802.1Q VLAN 标签。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-3b77458a8d/section/cd56d7e6db/q/q-e042f0d7779f",
      "parseWarnings": [],
      "searchText": "计算机网络 面试自测 以太网首部有哪些? 以太网首部有哪些? 以太网帧包含目的 mac、源 mac、ethertype/长度、负载和 fcs;线上还有前导码与 sfd,可能插入 802.1q vlan 标签。"
    },
    {
      "id": "q-7554b61a3a4b",
      "source": {
        "file": "4.凌云面试自查--计算机网络.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "计算机网络",
      "section": "面试自测",
      "number": "16",
      "title": "何时收到 RST 包",
      "stem": "何时收到 RST 包:",
      "prompt": "何时收到 RST 包:",
      "choices": [],
      "answer": {
        "display": "常见 RST：连接不存在的端口收到段、对端进程异常/强制关闭、收到不符合当前连接状态的段，或用带未读数据的异常关闭策略。RST 立即终止连接，不走正常 FIN。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-3b77458a8d/section/cd56d7e6db/q/q-7554b61a3a4b",
      "parseWarnings": [],
      "searchText": "计算机网络 面试自测 何时收到 rst 包 何时收到 rst 包: 常见 rst:连接不存在的端口收到段、对端进程异常/强制关闭、收到不符合当前连接状态的段,或用带未读数据的异常关闭策略。rst 立即终止连接,不走正常 fin。"
    },
    {
      "id": "q-9347866d4400",
      "source": {
        "file": "4.凌云面试自查--计算机网络.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "计算机网络",
      "section": "面试自测",
      "number": "17",
      "title": "TCP 的流量控制是什么?",
      "stem": "TCP 的流量控制是什么?",
      "prompt": "TCP 的流量控制是什么?",
      "choices": [],
      "answer": {
        "display": "流量控制用接收窗口 rwnd 告知发送方可接收空间，发送方未确认数据不能超过窗口；窗口为 0 时用持续计时器探测，避免把接收端压垮。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-3b77458a8d/section/cd56d7e6db/q/q-9347866d4400",
      "parseWarnings": [],
      "searchText": "计算机网络 面试自测 tcp 的流量控制是什么? tcp 的流量控制是什么? 流量控制用接收窗口 rwnd 告知发送方可接收空间,发送方未确认数据不能超过窗口;窗口为 0 时用持续计时器探测,避免把接收端压垮。"
    },
    {
      "id": "q-d8737de53b28",
      "source": {
        "file": "4.凌云面试自查--计算机网络.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "计算机网络",
      "section": "面试自测",
      "number": "18",
      "title": "TCP 的拥塞控制?",
      "stem": "TCP 的拥塞控制?",
      "prompt": "TCP 的拥塞控制?",
      "choices": [],
      "answer": {
        "display": "拥塞控制根据网络拥塞调整发送窗口，经典机制包括慢启动、拥塞避免、快速重传和快速恢复；实际 Linux 还可能使用 CUBIC、BBR 等算法。最终可发送量受 min(cwnd,rwnd) 限制。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-3b77458a8d/section/cd56d7e6db/q/q-d8737de53b28",
      "parseWarnings": [],
      "searchText": "计算机网络 面试自测 tcp 的拥塞控制? tcp 的拥塞控制? 拥塞控制根据网络拥塞调整发送窗口,经典机制包括慢启动、拥塞避免、快速重传和快速恢复;实际 linux 还可能使用 cubic、bbr 等算法。最终可发送量受 min(cwnd,rwnd) 限制。"
    },
    {
      "id": "q-2b7f213b7ebf",
      "source": {
        "file": "4.凌云面试自查--计算机网络.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "计算机网络",
      "section": "面试自测",
      "number": "19",
      "title": "IP 数据包校验和算法和 TCP 数据包校验和算法都包括哪 些。",
      "stem": "IP 数据包校验和算法和 TCP 数据包校验和算法都包括哪\n些。",
      "prompt": "IP 数据包校验和算法和 TCP 数据包校验和算法都包括哪\n些。",
      "choices": [],
      "answer": {
        "display": "IPv4 首部校验和只覆盖 IPv4 首部；TCP 校验和覆盖 TCP 首部、数据和含源/目的 IP、协议、长度的伪首部。二者都用 16 位反码和，IPv6 无 IP 首部校验和。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-3b77458a8d/section/cd56d7e6db/q/q-2b7f213b7ebf",
      "parseWarnings": [],
      "searchText": "计算机网络 面试自测 ip 数据包校验和算法和 tcp 数据包校验和算法都包括哪 些。 ip 数据包校验和算法和 tcp 数据包校验和算法都包括哪 些。 ipv4 首部校验和只覆盖 ipv4 首部;tcp 校验和覆盖 tcp 首部、数据和含源/目的 ip、协议、长度的伪首部。二者都用 16 位反码和,ipv6 无 ip 首部校验和。"
    },
    {
      "id": "q-2570f2fbb698",
      "source": {
        "file": "4.凌云面试自查--计算机网络.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "计算机网络",
      "section": "面试自测",
      "number": "20",
      "title": "SSL/TLS 和 HTTPS 是什么?",
      "stem": "SSL/TLS 和 HTTPS 是什么?",
      "prompt": "SSL/TLS 和 HTTPS 是什么?",
      "choices": [],
      "answer": {
        "display": "TLS 提供身份认证、机密性和完整性；HTTPS 是 HTTP 运行在 TLS 之上。典型握手协商版本/算法、验证证书并建立会话密钥，之后用对称加密保护应用数据。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-3b77458a8d/section/cd56d7e6db/q/q-2570f2fbb698",
      "parseWarnings": [],
      "searchText": "计算机网络 面试自测 ssl/tls 和 https 是什么? ssl/tls 和 https 是什么? tls 提供身份认证、机密性和完整性;https 是 http 运行在 tls 之上。典型握手协商版本/算法、验证证书并建立会话密钥,之后用对称加密保护应用数据。"
    },
    {
      "id": "q-8e25f3901bad",
      "source": {
        "file": "4.凌云面试自查--计算机网络.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "计算机网络",
      "section": "面试自测",
      "number": "21",
      "title": "说一下 TCP 三次握手 , 为什么是 3 次而不是 2 次或 4 次 ?",
      "stem": "说一下 TCP 三次握手 , 为什么是 3 次而不是 2 次或 4 次 ?",
      "prompt": "说一下 TCP 三次握手 , 为什么是 3 次而不是 2 次或 4 次 ?",
      "choices": [],
      "answer": {
        "display": "三次握手让双方都确认对方的发送与接收能力，并同步双方初始序号；两次无法让服务端确认自己的 SYN 已被客户端接收，也更难区分失效请求。四次没有必要，第三个 ACK 已完成双向确认。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-3b77458a8d/section/cd56d7e6db/q/q-8e25f3901bad",
      "parseWarnings": [],
      "searchText": "计算机网络 面试自测 说一下 tcp 三次握手 , 为什么是 3 次而不是 2 次或 4 次 ? 说一下 tcp 三次握手 , 为什么是 3 次而不是 2 次或 4 次 ? 三次握手让双方都确认对方的发送与接收能力,并同步双方初始序号;两次无法让服务端确认自己的 syn 已被客户端接收,也更难区分失效请求。四次没有必要,第三个 ack 已完成双向确认。"
    },
    {
      "id": "q-7a26a84dc10e",
      "source": {
        "file": "4.凌云面试自查--计算机网络.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "计算机网络",
      "section": "面试自测",
      "number": "22",
      "title": "为什么建立连接时三次握手 , 而断开却时四次断开呢 ?",
      "stem": "为什么建立连接时三次握手 , 而断开却时四次断开呢 ?",
      "prompt": "为什么建立连接时三次握手 , 而断开却时四次断开呢 ?",
      "choices": [],
      "answer": {
        "display": "建立时服务端的确认和自己的 SYN 可合并为 SYN+ACK；关闭时收到 FIN 只表示对端不再发送，本端可能仍有数据，通常先 ACK，稍后才 FIN，所以常为四段。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-3b77458a8d/section/cd56d7e6db/q/q-7a26a84dc10e",
      "parseWarnings": [],
      "searchText": "计算机网络 面试自测 为什么建立连接时三次握手 , 而断开却时四次断开呢 ? 为什么建立连接时三次握手 , 而断开却时四次断开呢 ? 建立时服务端的确认和自己的 syn 可合并为 syn+ack;关闭时收到 fin 只表示对端不再发送,本端可能仍有数据,通常先 ack,稍后才 fin,所以常为四段。"
    },
    {
      "id": "q-dd01f4f94a26",
      "source": {
        "file": "4.凌云面试自查--计算机网络.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "计算机网络",
      "section": "面试自测",
      "number": "23",
      "title": "什么 ARP 协议 , 什么 RARP 协议 , 他们是干什么的 ?",
      "stem": "什么 ARP 协议 , 什么 RARP 协议 , 他们是干什么的 ?",
      "prompt": "什么 ARP 协议 , 什么 RARP 协议 , 他们是干什么的 ?",
      "choices": [],
      "answer": {
        "display": "ARP 在本地链路把 IPv4 地址解析为 MAC；RARP 是早期由 MAC 获取 IP 的协议，已基本被 BOOTP/DHCP 替代。IPv6 用邻居发现协议而不是 ARP。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-3b77458a8d/section/cd56d7e6db/q/q-dd01f4f94a26",
      "parseWarnings": [],
      "searchText": "计算机网络 面试自测 什么 arp 协议 , 什么 rarp 协议 , 他们是干什么的 ? 什么 arp 协议 , 什么 rarp 协议 , 他们是干什么的 ? arp 在本地链路把 ipv4 地址解析为 mac;rarp 是早期由 mac 获取 ip 的协议,已基本被 bootp/dhcp 替代。ipv6 用邻居发现协议而不是 arp。"
    },
    {
      "id": "q-fd32d5e7d324",
      "source": {
        "file": "4.凌云面试自查--计算机网络.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "计算机网络",
      "section": "面试自测",
      "number": "24",
      "title": "udp 本身是不可靠传输,如果我非要用 udp 实现可靠 传输有什么方案吗 ?",
      "stem": "udp 本身是不可靠传输,如果我非要用 udp 实现可靠\n传输有什么方案吗 ?",
      "prompt": "udp 本身是不可靠传输,如果我非要用 udp 实现可靠\n传输有什么方案吗 ?",
      "choices": [],
      "answer": {
        "display": "在 UDP 上定义序号、ACK/选择确认、超时重传、去重、乱序缓存、窗口、拥塞与流量控制，并做 MTU/分片处理；也可直接采用 QUIC、KCP 等成熟方案。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-3b77458a8d/section/cd56d7e6db/q/q-fd32d5e7d324",
      "parseWarnings": [],
      "searchText": "计算机网络 面试自测 udp 本身是不可靠传输,如果我非要用 udp 实现可靠 传输有什么方案吗 ? udp 本身是不可靠传输,如果我非要用 udp 实现可靠 传输有什么方案吗 ? 在 udp 上定义序号、ack/选择确认、超时重传、去重、乱序缓存、窗口、拥塞与流量控制,并做 mtu/分片处理;也可直接采用 quic、kcp 等成熟方案。"
    },
    {
      "id": "q-147c286ed4fd",
      "source": {
        "file": "4.凌云面试自查--计算机网络.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "计算机网络",
      "section": "面试自测",
      "number": "25",
      "title": "请你说一下长连接和短连接以及什么是心跳包?什么时 候用长连接? 短连接?",
      "stem": "请你说一下长连接和短连接以及什么是心跳包?什么时\n候用长连接? 短连接?",
      "prompt": "请你说一下长连接和短连接以及什么是心跳包?什么时\n候用长连接? 短连接?",
      "choices": [],
      "answer": {
        "display": "长连接复用一次连接，适合频繁交互但要管理空闲和断线；短连接每次业务完成即关闭，简单但握手开销大。心跳是应用层小报文，用于探活、保活和触发重连，周期要结合超时与网络成本。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-3b77458a8d/section/cd56d7e6db/q/q-147c286ed4fd",
      "parseWarnings": [],
      "searchText": "计算机网络 面试自测 请你说一下长连接和短连接以及什么是心跳包?什么时 候用长连接? 短连接? 请你说一下长连接和短连接以及什么是心跳包?什么时 候用长连接? 短连接? 长连接复用一次连接,适合频繁交互但要管理空闲和断线;短连接每次业务完成即关闭,简单但握手开销大。心跳是应用层小报文,用于探活、保活和触发重连,周期要结合超时与网络成本。"
    },
    {
      "id": "q-76af871e757b",
      "source": {
        "file": "5.凌云笔试自查--操作系统.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "笔试选择与填空",
      "number": null,
      "title": "网络字节序是为了解决 ()",
      "stem": "网络字节序是为了解决 ()",
      "prompt": "网络字节序是为了解决 ()\nA 、使数据在不同设备终端之间进行网络传输时加密\nB 、使数据在不同设备终端之间进行网络传输时更快\nC 、使数据在不同编程语言之间进行网络传输时能正确解释\nD 、使数据在不同设备终端之间进行网络传输时能被正确解释",
      "choices": [
        {
          "key": "A",
          "text": "使数据在不同设备终端之间进行网络传输时加密"
        },
        {
          "key": "B",
          "text": "使数据在不同设备终端之间进行网络传输时更快"
        },
        {
          "key": "C",
          "text": "使数据在不同编程语言之间进行网络传输时能正确解释"
        },
        {
          "key": "D",
          "text": "使数据在不同设备终端之间进行网络传输时能被正确解释"
        }
      ],
      "answer": {
        "display": "D",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "统一网络字节序让不同端序设备能一致解释多字节字段。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "D"
        ]
      },
      "route": "#/doc/doc-b9ce6863c9/section/b837f5a610/q/q-76af871e757b",
      "parseWarnings": [],
      "searchText": "操作系统 笔试选择与填空 网络字节序是为了解决 () 网络字节序是为了解决 () a 、使数据在不同设备终端之间进行网络传输时加密 b 、使数据在不同设备终端之间进行网络传输时更快 c 、使数据在不同编程语言之间进行网络传输时能正确解释 d 、使数据在不同设备终端之间进行网络传输时能被正确解释 d 统一网络字节序让不同端序设备能一致解释多字节字段。"
    },
    {
      "id": "q-80185af76464",
      "source": {
        "file": "5.凌云笔试自查--操作系统.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "笔试选择与填空",
      "number": null,
      "title": "用的子句是 ()",
      "stem": "SQL 语句 SELECT 查询时,只显示查询结果的的前 n 行,使\n用的子句是 ()",
      "prompt": "SQL 语句 SELECT 查询时,只显示查询结果的的前 n 行,使\n用的子句是 ()\nA 、 group n\nB 、 top n\nC 、 distinct n\nD 、 sortby n",
      "choices": [
        {
          "key": "A",
          "text": "group n"
        },
        {
          "key": "B",
          "text": "top n"
        },
        {
          "key": "C",
          "text": "distinct n"
        },
        {
          "key": "D",
          "text": "sortby n"
        }
      ],
      "answer": {
        "display": "B（TOP n，限 SQL Server 等方言）",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "标准/不同数据库写法不同：SQL Server 用 TOP，MySQL/PostgreSQL 常用 LIMIT，标准 SQL 可用 FETCH FIRST。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "B"
        ]
      },
      "route": "#/doc/doc-b9ce6863c9/section/b837f5a610/q/q-80185af76464",
      "parseWarnings": [],
      "searchText": "操作系统 笔试选择与填空 用的子句是 () sql 语句 select 查询时,只显示查询结果的的前 n 行,使 用的子句是 () a 、 group n b 、 top n c 、 distinct n d 、 sortby n b(top n,限 sql server 等方言) 标准/不同数据库写法不同:sql server 用 top,mysql/postgresql 常用 limit,标准 sql 可用 fetch first。"
    },
    {
      "id": "q-1afaef762387",
      "source": {
        "file": "5.凌云笔试自查--操作系统.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "笔试选择与填空",
      "number": null,
      "title": "下列关于动态链接库和静态链接库的优缺点描述错误的有 ()",
      "stem": "下列关于动态链接库和静态链接库的优缺点描述错误的有 ()",
      "prompt": "下列关于动态链接库和静态链接库的优缺点描述错误的有 ()\nA 、修改动态链接库后 , 需要重新编译引用它的应用程序\nB 、动态链接库可以共享 : 多个应用程序可以使用同一个动态库,启动多个应用程序的时候,只需要将动\n态库加载到内存一次即可\nC 、静态库,如果多个应用程序使用的话,会被装载多次,浪费内存。\nD 、静态库,代码的装载速度快",
      "choices": [
        {
          "key": "A",
          "text": "修改动态链接库后 , 需要重新编译引用它的应用程序"
        },
        {
          "key": "B",
          "text": "动态链接库可以共享 : 多个应用程序可以使用同一个动态库,启动多个应用程序的时候,只需要将动\n态库加载到内存一次即可"
        },
        {
          "key": "C",
          "text": "静态库,如果多个应用程序使用的话,会被装载多次,浪费内存。"
        },
        {
          "key": "D",
          "text": "静态库,代码的装载速度快"
        }
      ],
      "answer": {
        "display": "A",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "动态库只要保持 ABI 兼容，替换后通常无需重新编译应用；静态库更新则需要重新链接。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "A"
        ]
      },
      "route": "#/doc/doc-b9ce6863c9/section/b837f5a610/q/q-1afaef762387",
      "parseWarnings": [],
      "searchText": "操作系统 笔试选择与填空 下列关于动态链接库和静态链接库的优缺点描述错误的有 () 下列关于动态链接库和静态链接库的优缺点描述错误的有 () a 、修改动态链接库后 , 需要重新编译引用它的应用程序 b 、动态链接库可以共享 : 多个应用程序可以使用同一个动态库,启动多个应用程序的时候,只需要将动 态库加载到内存一次即可 c 、静态库,如果多个应用程序使用的话,会被装载多次,浪费内存。 d 、静态库,代码的装载速度快 a 动态库只要保持 abi 兼容,替换后通常无需重新编译应用;静态库更新则需要重新链接。"
    },
    {
      "id": "q-a861da887a95",
      "source": {
        "file": "5.凌云笔试自查--操作系统.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "笔试选择与填空",
      "number": null,
      "title": "下面关于死锁的说法中错误的是 () 。",
      "stem": "下面关于死锁的说法中错误的是 () 。",
      "prompt": "下面关于死锁的说法中错误的是 () 。\nA 、 Java 中具有检测与避免死锁的专门机制,可以防止死锁\nB 、释放锁时要按加锁的反序释放\nC 、多线程同时访问相同数据时可能造成死锁\nD 、死锁完全由程序进行控制",
      "choices": [
        {
          "key": "A",
          "text": "Java 中具有检测与避免死锁的专门机制,可以防止死锁"
        },
        {
          "key": "B",
          "text": "释放锁时要按加锁的反序释放"
        },
        {
          "key": "C",
          "text": "多线程同时访问相同数据时可能造成死锁"
        },
        {
          "key": "D",
          "text": "死锁完全由程序进行控制"
        }
      ],
      "answer": {
        "display": "A；D 的“完全”也过度绝对",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "Java 提供监视和诊断工具，但没有能自动防止所有死锁的通用机制。死锁还受调度时序影响，题面不适合严格单选。",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-b9ce6863c9/section/b837f5a610/q/q-a861da887a95",
      "parseWarnings": [],
      "searchText": "操作系统 笔试选择与填空 下面关于死锁的说法中错误的是 () 。 下面关于死锁的说法中错误的是 () 。 a 、 java 中具有检测与避免死锁的专门机制,可以防止死锁 b 、释放锁时要按加锁的反序释放 c 、多线程同时访问相同数据时可能造成死锁 d 、死锁完全由程序进行控制 a;d 的“完全”也过度绝对 java 提供监视和诊断工具,但没有能自动防止所有死锁的通用机制。死锁还受调度时序影响,题面不适合严格单选。"
    },
    {
      "id": "q-007b96f4060f",
      "source": {
        "file": "5.凌云笔试自查--操作系统.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "笔试选择与填空",
      "number": null,
      "title": "是( )",
      "stem": "下列关于 linux 中 kernel space 和 user space 描述错误的\n是( )",
      "prompt": "下列关于 linux 中 kernel space 和 user space 描述错误的\n是( )\nA 、程序代码能手动指定在哪个 space 中运行\nB 、 user space 不能直接创建进程\nC 、 user space 不能直接对文件进行写操作\nD 、 user space 和 kernel space 的运行空间是相互隔离的",
      "choices": [
        {
          "key": "A",
          "text": "程序代码能手动指定在哪个 space 中运行"
        },
        {
          "key": "B",
          "text": "user space 不能直接创建进程"
        },
        {
          "key": "C",
          "text": "user space 不能直接对文件进行写操作"
        },
        {
          "key": "D",
          "text": "user space 和 kernel space 的运行空间是相互隔离的"
        }
      ],
      "answer": {
        "display": "A、B、C",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "普通程序不能随意选择内核态执行；用户态可通过 fork/clone 等系统调用创建进程，也可通过 write 等系统调用写文件。用户/内核地址空间受保护隔离。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "A",
          "B",
          "C"
        ]
      },
      "route": "#/doc/doc-b9ce6863c9/section/b837f5a610/q/q-007b96f4060f",
      "parseWarnings": [],
      "searchText": "操作系统 笔试选择与填空 是( ) 下列关于 linux 中 kernel space 和 user space 描述错误的 是( ) a 、程序代码能手动指定在哪个 space 中运行 b 、 user space 不能直接创建进程 c 、 user space 不能直接对文件进行写操作 d 、 user space 和 kernel space 的运行空间是相互隔离的 a、b、c 普通程序不能随意选择内核态执行;用户态可通过 fork/clone 等系统调用创建进程,也可通过 write 等系统调用写文件。用户/内核地址空间受保护隔离。"
    },
    {
      "id": "q-2565c1b96b66",
      "source": {
        "file": "5.凌云笔试自查--操作系统.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "笔试选择与填空",
      "number": null,
      "title": "下列关于 Cache 的描述中 , 哪 — 个是错误的 ?()",
      "stem": "下列关于 Cache 的描述中 , 哪 — 个是错误的 ?()",
      "prompt": "下列关于 Cache 的描述中 , 哪 — 个是错误的 ?()\nA 、 Cache 中一般存放内存的一部分副本\nB 、 Cache 的主要特点之一是存储容量大\nC. Cache 是缓冲技术在存储体系中的一个具体应用\nD 、 Cache 处于内存和 CPU 之间",
      "choices": [
        {
          "key": "A",
          "text": "Cache 中一般存放内存的一部分副本"
        },
        {
          "key": "B",
          "text": "Cache 的主要特点之一是存储容量大"
        },
        {
          "key": "C",
          "text": "Cache 是缓冲技术在存储体系中的一个具体应用"
        },
        {
          "key": "D",
          "text": "Cache 处于内存和 CPU 之间"
        }
      ],
      "answer": {
        "display": "B",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "Cache 的特点是速度快、容量小、成本高，保存更低层存储的一部分副本。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "B"
        ]
      },
      "route": "#/doc/doc-b9ce6863c9/section/b837f5a610/q/q-2565c1b96b66",
      "parseWarnings": [],
      "searchText": "操作系统 笔试选择与填空 下列关于 cache 的描述中 , 哪 — 个是错误的 ?() 下列关于 cache 的描述中 , 哪 — 个是错误的 ?() a 、 cache 中一般存放内存的一部分副本 b 、 cache 的主要特点之一是存储容量大 c. cache 是缓冲技术在存储体系中的一个具体应用 d 、 cache 处于内存和 cpu 之间 b cache 的特点是速度快、容量小、成本高,保存更低层存储的一部分副本。"
    },
    {
      "id": "q-af5b0f604e4a",
      "source": {
        "file": "5.凌云笔试自查--操作系统.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "笔试选择与填空",
      "number": null,
      "title": "不定项选择题】以下说法正确的是() (3 分 )",
      "stem": "不定项选择题】以下说法正确的是() (3 分 )",
      "prompt": "不定项选择题】以下说法正确的是() (3 分 )\nA 优先调度最小剩余时间的任务 , 这种调度算法有可能导致某些任务饿死\nB. 抢占式调度算法可能会导效某些任务饿死\nC. 时间轮转调度算法( Round-Robin) 在响应时间上优于先来先服务调度算法 FCFS,\nD. 时间轮传调度算法是非抢占式",
      "choices": [
        {
          "key": "A",
          "text": "优先调度最小剩余时间的任务 , 这种调度算法有可能导致某些任务饿死"
        },
        {
          "key": "B",
          "text": "抢占式调度算法可能会导效某些任务饿死"
        },
        {
          "key": "C",
          "text": "时间轮转调度算法( Round-Robin) 在响应时间上优于先来先服务调度算法 FCFS,"
        },
        {
          "key": "D",
          "text": "时间轮传调度算法是非抢占式"
        }
      ],
      "answer": {
        "display": "A、B、C",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "最短剩余时间和某些抢占式优先级策略可能饥饿；时间片轮转通常改善交互响应且属于抢占式。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "A",
          "B",
          "C"
        ]
      },
      "route": "#/doc/doc-b9ce6863c9/section/b837f5a610/q/q-af5b0f604e4a",
      "parseWarnings": [],
      "searchText": "操作系统 笔试选择与填空 不定项选择题】以下说法正确的是() (3 分 ) 不定项选择题】以下说法正确的是() (3 分 ) a 优先调度最小剩余时间的任务 , 这种调度算法有可能导致某些任务饿死 b. 抢占式调度算法可能会导效某些任务饿死 c. 时间轮转调度算法( round-robin) 在响应时间上优于先来先服务调度算法 fcfs, d. 时间轮传调度算法是非抢占式 a、b、c 最短剩余时间和某些抢占式优先级策略可能饥饿;时间片轮转通常改善交互响应且属于抢占式。"
    },
    {
      "id": "q-3071a8216bee",
      "source": {
        "file": "5.凌云笔试自查--操作系统.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "笔试选择与填空",
      "number": null,
      "title": "【填空题】解决死锁的 4 种基本方法 : 请填写答案 请填写答案 请填写答案 请填写答案",
      "stem": "【填空题】解决死锁的 4 种基本方法 :\n请填写答案\n请填写答案\n请填写答案\n请填写答案",
      "prompt": "【填空题】解决死锁的 4 种基本方法 :\n请填写答案\n请填写答案\n请填写答案\n请填写答案",
      "choices": [],
      "answer": {
        "display": "死锁预防、死锁避免、死锁检测、检测后的解除/恢复",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "有些教材把“忽略死锁（鸵鸟算法）”另列为策略；本题按主动解决的四类回答。",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-b9ce6863c9/section/b837f5a610/q/q-3071a8216bee",
      "parseWarnings": [],
      "searchText": "操作系统 笔试选择与填空 【填空题】解决死锁的 4 种基本方法 : 请填写答案 请填写答案 请填写答案 请填写答案 【填空题】解决死锁的 4 种基本方法 : 请填写答案 请填写答案 请填写答案 请填写答案 死锁预防、死锁避免、死锁检测、检测后的解除/恢复 有些教材把“忽略死锁(鸵鸟算法)”另列为策略;本题按主动解决的四类回答。"
    },
    {
      "id": "q-143cb20f84f1",
      "source": {
        "file": "5.凌云笔试自查--操作系统.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "笔试选择与填空",
      "number": null,
      "title": "关于阻塞调用的说法 , 正确的是 :",
      "stem": "多选题 5.0 分\n关于阻塞调用的说法 , 正确的是 :",
      "prompt": "多选题 5.0 分\n关于阻塞调用的说法 , 正确的是 :\nA. 阻塞的进程不需要唤醍资源在备好后会自动唤醍\nB. 被挂起的进程进入休眠状态\nC. 没有获得资源则挂起进程\nD. 只有在获得结果才会返回",
      "choices": [
        {
          "key": "A",
          "text": "阻塞的进程不需要唤醍资源在备好后会自动唤醍"
        },
        {
          "key": "B",
          "text": "被挂起的进程进入休眠状态"
        },
        {
          "key": "C",
          "text": "没有获得资源则挂起进程"
        },
        {
          "key": "D",
          "text": "只有在获得结果才会返回"
        }
      ],
      "answer": {
        "display": "A、B、C、D（按一般阻塞 I/O 语义）",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "条件不满足时线程睡眠，资源就绪后由内核唤醒并返回结果或错误。实际调用也可能被信号中断或超时返回。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "A",
          "B",
          "C",
          "D"
        ]
      },
      "route": "#/doc/doc-b9ce6863c9/section/b837f5a610/q/q-143cb20f84f1",
      "parseWarnings": [],
      "searchText": "操作系统 笔试选择与填空 关于阻塞调用的说法 , 正确的是 : 多选题 5.0 分 关于阻塞调用的说法 , 正确的是 : a. 阻塞的进程不需要唤醍资源在备好后会自动唤醍 b. 被挂起的进程进入休眠状态 c. 没有获得资源则挂起进程 d. 只有在获得结果才会返回 a、b、c、d(按一般阻塞 i/o 语义) 条件不满足时线程睡眠,资源就绪后由内核唤醒并返回结果或错误。实际调用也可能被信号中断或超时返回。"
    },
    {
      "id": "q-42fcf5aeed7d",
      "source": {
        "file": "5.凌云笔试自查--操作系统.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "笔试选择与填空",
      "number": null,
      "title": "关于互斥锁的如下表述错误的是",
      "stem": "单选题\n关于互斥锁的如下表述错误的是",
      "prompt": "单选题\n关于互斥锁的如下表述错误的是\nA. 互斥锁的加锁和解锁必须由同一线程分别对应使用\nB. 互斥锁用于线程的互斥\nC. 互斥锁只能为 0/1\nD. 互斥锁的解锁过程不需要关心顺序 . 只需要成对使用即可",
      "choices": [
        {
          "key": "A",
          "text": "互斥锁的加锁和解锁必须由同一线程分别对应使用"
        },
        {
          "key": "B",
          "text": "互斥锁用于线程的互斥"
        },
        {
          "key": "C",
          "text": "互斥锁只能为 0/1"
        },
        {
          "key": "D",
          "text": "互斥锁的解锁过程不需要关心顺序 . 只需要成对使用即可"
        }
      ],
      "answer": {
        "display": "D",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "互斥量有所有者并要求正确的加解锁协议；多锁嵌套还要遵循稳定顺序，不能只说成对即可。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "D"
        ]
      },
      "route": "#/doc/doc-b9ce6863c9/section/b837f5a610/q/q-42fcf5aeed7d",
      "parseWarnings": [],
      "searchText": "操作系统 笔试选择与填空 关于互斥锁的如下表述错误的是 单选题 关于互斥锁的如下表述错误的是 a. 互斥锁的加锁和解锁必须由同一线程分别对应使用 b. 互斥锁用于线程的互斥 c. 互斥锁只能为 0/1 d. 互斥锁的解锁过程不需要关心顺序 . 只需要成对使用即可 d 互斥量有所有者并要求正确的加解锁协议;多锁嵌套还要遵循稳定顺序,不能只说成对即可。"
    },
    {
      "id": "q-90391b7d1540",
      "source": {
        "file": "5.凌云笔试自查--操作系统.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "笔试选择与填空",
      "number": null,
      "title": "以下 Linux 关于目录的描述错误的是 ()",
      "stem": "以下 Linux 关于目录的描述错误的是 ()",
      "prompt": "以下 Linux 关于目录的描述错误的是 ()\nA.ext2,ext3 属于 Linux 文件系统\nB.mkdir 命令可以创建目录\nC. 目录没有 inode\nD. 目录属于特殊文件",
      "choices": [
        {
          "key": "A",
          "text": "ext2,ext3 属于 Linux 文件系统"
        },
        {
          "key": "B",
          "text": "mkdir 命令可以创建目录"
        },
        {
          "key": "C",
          "text": "目录没有 inode"
        },
        {
          "key": "D",
          "text": "目录属于特殊文件"
        }
      ],
      "answer": {
        "display": "C",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "目录也是一种文件并拥有 inode，其内容是文件名到 inode 的目录项映射。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "C"
        ]
      },
      "route": "#/doc/doc-b9ce6863c9/section/b837f5a610/q/q-90391b7d1540",
      "parseWarnings": [],
      "searchText": "操作系统 笔试选择与填空 以下 linux 关于目录的描述错误的是 () 以下 linux 关于目录的描述错误的是 () a.ext2,ext3 属于 linux 文件系统 b.mkdir 命令可以创建目录 c. 目录没有 inode d. 目录属于特殊文件 c 目录也是一种文件并拥有 inode,其内容是文件名到 inode 的目录项映射。"
    },
    {
      "id": "q-1ff0fe844ac8",
      "source": {
        "file": "5.凌云笔试自查--操作系统.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "笔试选择与填空",
      "number": null,
      "title": "下面于串口中断使用描述正确的是 ()",
      "stem": "下面于串口中断使用描述正确的是 ()",
      "prompt": "下面于串口中断使用描述正确的是 ()\nA. 通过仿真器进行调试\nB. 在串口响应函数中多处添加 500ms 延时\nC. 可以使用串口监控软件\nD. 为了调试串口函数,可在串口函数执行时收集一段数据后,然后在执行非中断函数中打印",
      "choices": [
        {
          "key": "A",
          "text": "通过仿真器进行调试"
        },
        {
          "key": "B",
          "text": "在串口响应函数中多处添加 500ms 延时"
        },
        {
          "key": "C",
          "text": "可以使用串口监控软件"
        },
        {
          "key": "D",
          "text": "为了调试串口函数,可在串口函数执行时收集一段数据后,然后在执行非中断函数中打印"
        }
      ],
      "answer": {
        "display": "C、D",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "可用串口监控工具；中断中只采集必要数据，退出到非中断上下文再打印。ISR 中加入 500ms 延时会阻塞系统。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "C",
          "D"
        ]
      },
      "route": "#/doc/doc-b9ce6863c9/section/b837f5a610/q/q-1ff0fe844ac8",
      "parseWarnings": [],
      "searchText": "操作系统 笔试选择与填空 下面于串口中断使用描述正确的是 () 下面于串口中断使用描述正确的是 () a. 通过仿真器进行调试 b. 在串口响应函数中多处添加 500ms 延时 c. 可以使用串口监控软件 d. 为了调试串口函数,可在串口函数执行时收集一段数据后,然后在执行非中断函数中打印 c、d 可用串口监控工具;中断中只采集必要数据,退出到非中断上下文再打印。isr 中加入 500ms 延时会阻塞系统。"
    },
    {
      "id": "q-6e1288bd7573",
      "source": {
        "file": "5.凌云笔试自查--操作系统.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "笔试选择与填空",
      "number": null,
      "title": "进程间通信的方式有 ()",
      "stem": "多选\n进程间通信的方式有 ()",
      "prompt": "多选\n进程间通信的方式有 ()\nA. 共享内存 (shared memory)\nB. 管道( Pipe)\nC. 套接字 (socket)\nD. 息队列 (message quene)",
      "choices": [
        {
          "key": "A",
          "text": "共享内存 (shared memory)"
        },
        {
          "key": "B",
          "text": "管道( Pipe)"
        },
        {
          "key": "C",
          "text": "套接字 (socket)"
        },
        {
          "key": "D",
          "text": "息队列 (message quene)"
        }
      ],
      "answer": {
        "display": "A、B、C、D",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "共享内存、管道、socket 和消息队列都是常见进程间通信机制。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "A",
          "B",
          "C",
          "D"
        ]
      },
      "route": "#/doc/doc-b9ce6863c9/section/b837f5a610/q/q-6e1288bd7573",
      "parseWarnings": [],
      "searchText": "操作系统 笔试选择与填空 进程间通信的方式有 () 多选 进程间通信的方式有 () a. 共享内存 (shared memory) b. 管道( pipe) c. 套接字 (socket) d. 息队列 (message quene) a、b、c、d 共享内存、管道、socket 和消息队列都是常见进程间通信机制。"
    },
    {
      "id": "q-e21d2e5e3ce7",
      "source": {
        "file": "5.凌云笔试自查--操作系统.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "笔试选择与填空",
      "number": null,
      "title": "如下关于静态库和动态库的描述,错误的是 :",
      "stem": "单选题 3.0 分\n如下关于静态库和动态库的描述,错误的是 :",
      "prompt": "单选题 3.0 分\n如下关于静态库和动态库的描述,错误的是 :\nA. 静态链接库是在编译时编译到源码中的,在运行时刻和静态库就没有任何关系。\nB. 多个进程加载使用同一个动态链接库时,该动态链接库的堆栈空间是被多个进程共享的。\nC. 静态库对函数库的链接是在编译时完成的,而动态库是在程序运行期间进行的链接。\nD. 不同应用程序如果调用相同的动态库,那么内存里只有一份该动态库的实例。相比静态库,使用动态\n库更能节省空间和资源。",
      "choices": [
        {
          "key": "A",
          "text": "静态链接库是在编译时编译到源码中的,在运行时刻和静态库就没有任何关系。"
        },
        {
          "key": "B",
          "text": "多个进程加载使用同一个动态链接库时,该动态链接库的堆栈空间是被多个进程共享的。"
        },
        {
          "key": "C",
          "text": "静态库对函数库的链接是在编译时完成的,而动态库是在程序运行期间进行的链接。"
        },
        {
          "key": "D",
          "text": "不同应用程序如果调用相同的动态库,那么内存里只有一份该动态库的实例。相比静态库,使用动态\n库更能节省空间和资源。"
        }
      ],
      "answer": {
        "display": "B",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "动态库的只读代码页可跨进程共享，但各进程的栈、堆及可写数据通常独立，不能说堆栈共享。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "B"
        ]
      },
      "route": "#/doc/doc-b9ce6863c9/section/b837f5a610/q/q-e21d2e5e3ce7",
      "parseWarnings": [],
      "searchText": "操作系统 笔试选择与填空 如下关于静态库和动态库的描述,错误的是 : 单选题 3.0 分 如下关于静态库和动态库的描述,错误的是 : a. 静态链接库是在编译时编译到源码中的,在运行时刻和静态库就没有任何关系。 b. 多个进程加载使用同一个动态链接库时,该动态链接库的堆栈空间是被多个进程共享的。 c. 静态库对函数库的链接是在编译时完成的,而动态库是在程序运行期间进行的链接。 d. 不同应用程序如果调用相同的动态库,那么内存里只有一份该动态库的实例。相比静态库,使用动态 库更能节省空间和资源。 b 动态库的只读代码页可跨进程共享,但各进程的栈、堆及可写数据通常独立,不能说堆栈共享。"
    },
    {
      "id": "q-1c9a7be04106",
      "source": {
        "file": "5.凌云笔试自查--操作系统.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "笔试选择与填空",
      "number": null,
      "title": "成若干参数和 ()",
      "stem": "系统调用是操作系统向用户提供的程序一级的服务。用户\n编制程序时。调用系统调用命令,该命令经过编译后,形\n成若干参数和 ()",
      "prompt": "系统调用是操作系统向用户提供的程序一级的服务。用户\n编制程序时。调用系统调用命令,该命令经过编译后,形\n成若干参数和 ()\nA. 访管指令\nB 、屏蔽中断指令\nC 、启动 )/O 指令\nD 、通道指令",
      "choices": [
        {
          "key": "A",
          "text": "访管指令"
        },
        {
          "key": "B",
          "text": "屏蔽中断指令"
        },
        {
          "key": "C",
          "text": "启动 )/O 指令"
        },
        {
          "key": "D",
          "text": "通道指令"
        }
      ],
      "answer": {
        "display": "A（访管/陷入指令）",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "系统调用通过受控陷入指令从用户态进入内核态，并携带系统调用号和参数。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "A"
        ]
      },
      "route": "#/doc/doc-b9ce6863c9/section/b837f5a610/q/q-1c9a7be04106",
      "parseWarnings": [],
      "searchText": "操作系统 笔试选择与填空 成若干参数和 () 系统调用是操作系统向用户提供的程序一级的服务。用户 编制程序时。调用系统调用命令,该命令经过编译后,形 成若干参数和 () a. 访管指令 b 、屏蔽中断指令 c 、启动 )/o 指令 d 、通道指令 a(访管/陷入指令) 系统调用通过受控陷入指令从用户态进入内核态,并携带系统调用号和参数。"
    },
    {
      "id": "q-4f7c075ed5e6",
      "source": {
        "file": "5.凌云笔试自查--操作系统.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "笔试选择与填空",
      "number": null,
      "title": "通过 () 来实现的",
      "stem": "多进程在主存中彼此互不干扰的环境下运行,操作系统是\n通过 () 来实现的",
      "prompt": "多进程在主存中彼此互不干扰的环境下运行,操作系统是\n通过 () 来实现的\nA 内存分配\nB. 内存保护\nC. 内存扩充\nD. 地址映射",
      "choices": [
        {
          "key": "A",
          "text": "内存分配"
        },
        {
          "key": "B",
          "text": "内存保护"
        },
        {
          "key": "C",
          "text": "内存扩充"
        },
        {
          "key": "D",
          "text": "地址映射"
        }
      ],
      "answer": {
        "display": "B（内存保护）",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "页表权限和地址空间隔离防止一个进程随意访问另一个进程的内存。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "B"
        ]
      },
      "route": "#/doc/doc-b9ce6863c9/section/b837f5a610/q/q-4f7c075ed5e6",
      "parseWarnings": [],
      "searchText": "操作系统 笔试选择与填空 通过 () 来实现的 多进程在主存中彼此互不干扰的环境下运行,操作系统是 通过 () 来实现的 a 内存分配 b. 内存保护 c. 内存扩充 d. 地址映射 b(内存保护) 页表权限和地址空间隔离防止一个进程随意访问另一个进程的内存。"
    },
    {
      "id": "q-7fffdd24434e",
      "source": {
        "file": "5.凌云笔试自查--操作系统.pdf",
        "page": 4,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "笔试选择与填空",
      "number": null,
      "title": "个",
      "stem": "俩个等价线程并发的执行下列程序 , a 为全局变量 , 初始化为\n0, 假设 printf, ++, -- 操作都是原子性的 , 则输出肯定不是哪\n个",
      "prompt": "俩个等价线程并发的执行下列程序 , a 为全局变量 , 初始化为\n0, 假设 printf, ++, -- 操作都是原子性的 , 则输出肯定不是哪\n个\nA . 12\nB.01\nC.10\nD.22",
      "choices": [
        {
          "key": "A",
          "text": "12"
        },
        {
          "key": "B",
          "text": "01"
        },
        {
          "key": "C",
          "text": "10"
        },
        {
          "key": "D",
          "text": "22"
        }
      ],
      "answer": {
        "display": "题面有歧义：按提取到的代码，01 和 10 都不可能",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "两个线程都只递增再打印，可能得到 12 或 22；单选题缺少唯一答案。",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-b9ce6863c9/section/b837f5a610/q/q-7fffdd24434e",
      "parseWarnings": [],
      "searchText": "操作系统 笔试选择与填空 个 俩个等价线程并发的执行下列程序 , a 为全局变量 , 初始化为 0, 假设 printf, ++, -- 操作都是原子性的 , 则输出肯定不是哪 个 a . 12 b.01 c.10 d.22 题面有歧义:按提取到的代码,01 和 10 都不可能 两个线程都只递增再打印,可能得到 12 或 22;单选题缺少唯一答案。"
    },
    {
      "id": "q-0a7408da00f1",
      "source": {
        "file": "5.凌云笔试自查--操作系统.pdf",
        "page": 4,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "笔试选择与填空",
      "number": null,
      "title": "系统中的 ___ 目录下",
      "stem": "一般来说 , Linux 系统下的各种系统记录文件 log 主要存放在\n系统中的 ___ 目录下",
      "prompt": "一般来说 , Linux 系统下的各种系统记录文件 log 主要存放在\n系统中的 ___ 目录下\nA./tmp\nB./var\nC./usr\nD./proc",
      "choices": [
        {
          "key": "A",
          "text": "/tmp"
        },
        {
          "key": "B",
          "text": "/var"
        },
        {
          "key": "C",
          "text": "/usr"
        },
        {
          "key": "D",
          "text": "/proc"
        }
      ],
      "answer": {
        "display": "B（/var）",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "传统系统日志主要位于 /var/log；使用 systemd-journald 时也可由 journalctl 查询。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "B"
        ]
      },
      "route": "#/doc/doc-b9ce6863c9/section/b837f5a610/q/q-0a7408da00f1",
      "parseWarnings": [],
      "searchText": "操作系统 笔试选择与填空 系统中的 ___ 目录下 一般来说 , linux 系统下的各种系统记录文件 log 主要存放在 系统中的 ___ 目录下 a./tmp b./var c./usr d./proc b(/var) 传统系统日志主要位于 /var/log;使用 systemd-journald 时也可由 journalctl 查询。"
    },
    {
      "id": "q-42c73d2a0d9d",
      "source": {
        "file": "5.凌云笔试自查--操作系统.pdf",
        "page": 4,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "笔试选择与填空",
      "number": null,
      "title": "关于嵌入式中断函数，哪项不正确？",
      "stem": "关于嵌入式中断函数，哪项不正确？",
      "prompt": "关于嵌入式中断函数，哪项不正确？\nA. 中断函数可以有返回值\nB/C. 框架可向处理函数传入上下文参数\nD. 中断处理函数通常无返回值",
      "choices": [
        {
          "key": "A",
          "text": "中断函数可以有返回值\nvoid foo()\n{\nif(a <= 0)\na++;\nelse\na++;\nprintf(“%d”, a);\n}"
        },
        {
          "key": "B",
          "text": "中断函数可以传递形参"
        },
        {
          "key": "C",
          "text": "中断函数可以传递实参"
        },
        {
          "key": "D",
          "text": "中断函数不可以有返回值"
        }
      ],
      "answer": {
        "display": "A（按常见 ISR 约定）",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "ISR 的入口/返回遵循架构和框架 ABI，通常返回 void；是否有形参由注册接口决定。原题 B/C 表述不清。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "A"
        ]
      },
      "route": "#/doc/doc-b9ce6863c9/section/b837f5a610/q/q-42c73d2a0d9d",
      "parseWarnings": [
        "题面按 PDF 版面目视核对后校正"
      ],
      "searchText": "操作系统 笔试选择与填空 关于嵌入式中断函数,哪项不正确? 关于嵌入式中断函数,哪项不正确? a. 中断函数可以有返回值 b/c. 框架可向处理函数传入上下文参数 d. 中断处理函数通常无返回值 a(按常见 isr 约定) isr 的入口/返回遵循架构和框架 abi,通常返回 void;是否有形参由注册接口决定。原题 b/c 表述不清。"
    },
    {
      "id": "q-702e9fc135a1",
      "source": {
        "file": "5.凌云笔试自查--操作系统.pdf",
        "page": 5,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "笔试选择与填空",
      "number": null,
      "title": "下面关于 flash 存储器描述正确的是 ()",
      "stem": "下面关于 flash 存储器描述正确的是 ()",
      "prompt": "下面关于 flash 存储器描述正确的是 ()\nA.nand flash 数据线和地址线复用\nB.nor flash 数据线和地址线复用\nC.flash 分为 nor flash 和 nand flash\nD.nand flash 擦除和写入速度比 nor flash 快",
      "choices": [
        {
          "key": "A",
          "text": "nand flash 数据线和地址线复用"
        },
        {
          "key": "B",
          "text": "nor flash 数据线和地址线复用"
        },
        {
          "key": "C",
          "text": "flash 分为 nor flash 和 nand flash"
        },
        {
          "key": "D",
          "text": "nand flash 擦除和写入速度比 nor flash 快"
        }
      ],
      "answer": {
        "display": "A、C、D",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "NAND 通常复用地址/数据引脚且擦写快；NOR 常有独立地址/数据接口并适合随机读取/XIP。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "A",
          "C",
          "D"
        ]
      },
      "route": "#/doc/doc-b9ce6863c9/section/b837f5a610/q/q-702e9fc135a1",
      "parseWarnings": [],
      "searchText": "操作系统 笔试选择与填空 下面关于 flash 存储器描述正确的是 () 下面关于 flash 存储器描述正确的是 () a.nand flash 数据线和地址线复用 b.nor flash 数据线和地址线复用 c.flash 分为 nor flash 和 nand flash d.nand flash 擦除和写入速度比 nor flash 快 a、c、d nand 通常复用地址/数据引脚且擦写快;nor 常有独立地址/数据接口并适合随机读取/xip。"
    },
    {
      "id": "q-256582a64bf4",
      "source": {
        "file": "5.凌云笔试自查--操作系统.pdf",
        "page": 5,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "笔试选择与填空",
      "number": null,
      "title": "关于文件权限控制于所有者 , 下面说法正确的是 ()",
      "stem": "关于文件权限控制于所有者 , 下面说法正确的是 ()",
      "prompt": "关于文件权限控制于所有者 , 下面说法正确的是 ()\nA.chown 可用于更改文件所有者\nB. 执行命令 chmod 711 temp 同用户组用户有 temp 文件读权限\nC.chmod -R 递归地更改文件和目录权限\nD. 当配置 umask 为 0022, 新建文件的默认权限为 ”-rwxr--r--”",
      "choices": [
        {
          "key": "A",
          "text": "chown 可用于更改文件所有者"
        },
        {
          "key": "B",
          "text": "执行命令 chmod 711 temp 同用户组用户有 temp 文件读权限"
        },
        {
          "key": "C",
          "text": "chmod -R 递归地更改文件和目录权限"
        },
        {
          "key": "D",
          "text": "当配置 umask 为 0022, 新建文件的默认权限为 ”-rwxr--r--”"
        }
      ],
      "answer": {
        "display": "A、C",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "chown 改所有者，chmod -R 递归改权限。711 给组用户只有执行权限；umask 022 下普通新文件通常为 644，不自带执行位。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "A",
          "C"
        ]
      },
      "route": "#/doc/doc-b9ce6863c9/section/b837f5a610/q/q-256582a64bf4",
      "parseWarnings": [],
      "searchText": "操作系统 笔试选择与填空 关于文件权限控制于所有者 , 下面说法正确的是 () 关于文件权限控制于所有者 , 下面说法正确的是 () a.chown 可用于更改文件所有者 b. 执行命令 chmod 711 temp 同用户组用户有 temp 文件读权限 c.chmod -r 递归地更改文件和目录权限 d. 当配置 umask 为 0022, 新建文件的默认权限为 ”-rwxr--r--” a、c chown 改所有者,chmod -r 递归改权限。711 给组用户只有执行权限;umask 022 下普通新文件通常为 644,不自带执行位。"
    },
    {
      "id": "q-29a94d995dda",
      "source": {
        "file": "5.凌云笔试自查--操作系统.pdf",
        "page": 5,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "笔试选择与填空",
      "number": null,
      "title": "现一脚本 setVar.sh, 权限为 644, 关于其说法正确的是",
      "stem": "现一脚本 setVar.sh, 权限为 644, 关于其说法正确的是",
      "prompt": "现一脚本 setVar.sh, 权限为 644, 关于其说法正确的是\nA. 执行命令 : ./setVar.sh 可以执行脚本\nB. 执行命令 : sh ./setVar.sh 可以执行脚本\nC. 执行命令 : bash ./setVar.sh 可以执行脚本\nD. 执行命令 : chmod+x ./setVar.sh && ./setVar.sh",
      "choices": [
        {
          "key": "A",
          "text": "执行命令 : ./setVar.sh 可以执行脚本"
        },
        {
          "key": "B",
          "text": "执行命令 : sh ./setVar.sh 可以执行脚本"
        },
        {
          "key": "C",
          "text": "执行命令 : bash ./setVar.sh 可以执行脚本"
        },
        {
          "key": "D",
          "text": "执行命令 : chmod+x ./setVar.sh && ./setVar.sh"
        }
      ],
      "answer": {
        "display": "B、C、D（D 按 chmod +x 的正确空格写法）",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "644 没有执行位，不能直接 ./setVar.sh；交给 sh/bash 解释器可读执行，或先增加执行位。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "B",
          "C",
          "D"
        ]
      },
      "route": "#/doc/doc-b9ce6863c9/section/b837f5a610/q/q-29a94d995dda",
      "parseWarnings": [],
      "searchText": "操作系统 笔试选择与填空 现一脚本 setvar.sh, 权限为 644, 关于其说法正确的是 现一脚本 setvar.sh, 权限为 644, 关于其说法正确的是 a. 执行命令 : ./setvar.sh 可以执行脚本 b. 执行命令 : sh ./setvar.sh 可以执行脚本 c. 执行命令 : bash ./setvar.sh 可以执行脚本 d. 执行命令 : chmod+x ./setvar.sh && ./setvar.sh b、c、d(d 按 chmod +x 的正确空格写法) 644 没有执行位,不能直接 ./setvar.sh;交给 sh/bash 解释器可读执行,或先增加执行位。"
    },
    {
      "id": "q-f6331cf8978f",
      "source": {
        "file": "5.凌云笔试自查--操作系统.pdf",
        "page": 5,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "笔试选择与填空",
      "number": null,
      "title": "下面哪种 GPIO 口状态需要添加上拉电阻才能输出高电平",
      "stem": "下面哪种 GPIO 口状态需要添加上拉电阻才能输出高电平",
      "prompt": "下面哪种 GPIO 口状态需要添加上拉电阻才能输出高电平\nA. 推挽输出\nB. 开漏输出\nC. 输入状态\nD. 推挽复用输出",
      "choices": [
        {
          "key": "A",
          "text": "推挽输出"
        },
        {
          "key": "B",
          "text": "开漏输出"
        },
        {
          "key": "C",
          "text": "输入状态"
        },
        {
          "key": "D",
          "text": "推挽复用输出"
        }
      ],
      "answer": {
        "display": "B（开漏输出）",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "开漏只能主动拉低，释放时靠外部上拉得到高电平。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "B"
        ]
      },
      "route": "#/doc/doc-b9ce6863c9/section/b837f5a610/q/q-f6331cf8978f",
      "parseWarnings": [],
      "searchText": "操作系统 笔试选择与填空 下面哪种 gpio 口状态需要添加上拉电阻才能输出高电平 下面哪种 gpio 口状态需要添加上拉电阻才能输出高电平 a. 推挽输出 b. 开漏输出 c. 输入状态 d. 推挽复用输出 b(开漏输出) 开漏只能主动拉低,释放时靠外部上拉得到高电平。"
    },
    {
      "id": "q-67853966629d",
      "source": {
        "file": "5.凌云笔试自查--操作系统.pdf",
        "page": 5,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "笔试选择与填空",
      "number": null,
      "title": "i2c 理论上最多可挂载多少个设备",
      "stem": "i2c 理论上最多可挂载多少个设备",
      "prompt": "i2c 理论上最多可挂载多少个设备\nA.127\nB.7\nC.128\nD.8",
      "choices": [
        {
          "key": "A",
          "text": "127"
        },
        {
          "key": "B",
          "text": "7"
        },
        {
          "key": "C",
          "text": "128"
        },
        {
          "key": "D",
          "text": "8"
        }
      ],
      "answer": {
        "display": "题目选项不严谨：7 位地址空间有 128 个编码，但存在保留地址",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "不能简单说可挂 127 个普通设备；实际可用数量还受保留地址、重复地址、电容和带宽限制。若按旧教材单选常选 A。",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-b9ce6863c9/section/b837f5a610/q/q-67853966629d",
      "parseWarnings": [],
      "searchText": "操作系统 笔试选择与填空 i2c 理论上最多可挂载多少个设备 i2c 理论上最多可挂载多少个设备 a.127 b.7 c.128 d.8 题目选项不严谨:7 位地址空间有 128 个编码,但存在保留地址 不能简单说可挂 127 个普通设备;实际可用数量还受保留地址、重复地址、电容和带宽限制。若按旧教材单选常选 a。"
    },
    {
      "id": "q-30a4a80f1673",
      "source": {
        "file": "5.凌云笔试自查--操作系统.pdf",
        "page": 6,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "笔试选择与填空",
      "number": null,
      "title": "至少需要 () 位",
      "stem": "如果算机内存大小为 32M, 按字节编码 , 则表示该内存地址\n至少需要 () 位",
      "prompt": "如果算机内存大小为 32M, 按字节编码 , 则表示该内存地址\n至少需要 () 位\nA.24\nB.32\nC.16\nD.25",
      "choices": [
        {
          "key": "A",
          "text": "24"
        },
        {
          "key": "B",
          "text": "32"
        },
        {
          "key": "C",
          "text": "16"
        },
        {
          "key": "D",
          "text": "25"
        }
      ],
      "answer": {
        "display": "D（25 位）",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "32MiB=2^25 字节，按字节寻址至少需要 25 位。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "D"
        ]
      },
      "route": "#/doc/doc-b9ce6863c9/section/b837f5a610/q/q-30a4a80f1673",
      "parseWarnings": [],
      "searchText": "操作系统 笔试选择与填空 至少需要 () 位 如果算机内存大小为 32m, 按字节编码 , 则表示该内存地址 至少需要 () 位 a.24 b.32 c.16 d.25 d(25 位) 32mib=2^25 字节,按字节寻址至少需要 25 位。"
    },
    {
      "id": "q-5c62d5769706",
      "source": {
        "file": "5.凌云笔试自查--操作系统.pdf",
        "page": 6,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "笔试选择与填空",
      "number": null,
      "title": "的是",
      "stem": "select, poll, epoll 都是 IO 多路复用的机制 , 下面说法正确\n的是",
      "prompt": "select, poll, epoll 都是 IO 多路复用的机制 , 下面说法正确\n的是\nA.select, poll 每次调用都要把 fd 集合从用户态往内核态拷贝一次 , 这个开销在 fd 很多是会很大\nB.select, poll 实现需要字节不断轮询所有 fd 集合 , 直到设备就绪\nC.epoll 不需要轮询就绪链表 , 所以不需要进入睡眠和唤醒交替的状态\nD.select 支持的文件描述符数量默认是 1024, epoll 没有这个限制 , 它所支持的 FD 上限最大时可以打开的\n文件的数目",
      "choices": [
        {
          "key": "A",
          "text": "select, poll 每次调用都要把 fd 集合从用户态往内核态拷贝一次 , 这个开销在 fd 很多是会很大"
        },
        {
          "key": "B",
          "text": "select, poll 实现需要字节不断轮询所有 fd 集合 , 直到设备就绪"
        },
        {
          "key": "C",
          "text": "epoll 不需要轮询就绪链表 , 所以不需要进入睡眠和唤醒交替的状态"
        },
        {
          "key": "D",
          "text": "select 支持的文件描述符数量默认是 1024, epoll 没有这个限制 , 它所支持的 FD 上限最大时可以打开的\n文件的数目"
        }
      ],
      "answer": {
        "display": "A、B、D（按经典实现描述）",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "select/poll 每次传入关注集并线性扫描；select 常受 FD_SETSIZE=1024 限制，epoll 上限主要受系统可打开 fd 数和内存限制。C 错在 epoll 仍会睡眠/唤醒并扫描就绪结果。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "A",
          "B",
          "D"
        ]
      },
      "route": "#/doc/doc-b9ce6863c9/section/b837f5a610/q/q-5c62d5769706",
      "parseWarnings": [],
      "searchText": "操作系统 笔试选择与填空 的是 select, poll, epoll 都是 io 多路复用的机制 , 下面说法正确 的是 a.select, poll 每次调用都要把 fd 集合从用户态往内核态拷贝一次 , 这个开销在 fd 很多是会很大 b.select, poll 实现需要字节不断轮询所有 fd 集合 , 直到设备就绪 c.epoll 不需要轮询就绪链表 , 所以不需要进入睡眠和唤醒交替的状态 d.select 支持的文件描述符数量默认是 1024, epoll 没有这个限制 , 它所支持的 fd 上限最大时可以打开的 文件的数目 a、b、d(按经典实现描述) select/poll 每次传入关注集并线性扫描;select 常受 fd_setsize=1024 限制,epoll 上限主要受系统可打开 fd 数和内存限制。c 错在 epoll 仍会睡眠/唤醒并扫描就绪结果。"
    },
    {
      "id": "q-2df1cfe95014",
      "source": {
        "file": "5.凌云笔试自查--操作系统.pdf",
        "page": 6,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "笔试选择与填空",
      "number": null,
      "title": "下列哪项不是进程的标准状态 ?",
      "stem": "下列哪项不是进程的标准状态 ?",
      "prompt": "下列哪项不是进程的标准状态 ?\nA. 运行志\nB. 就绪态\nC. 调度态\nD. 等待态",
      "choices": [
        {
          "key": "A",
          "text": "运行志"
        },
        {
          "key": "B",
          "text": "就绪态"
        },
        {
          "key": "C",
          "text": "调度态"
        },
        {
          "key": "D",
          "text": "等待态"
        }
      ],
      "answer": {
        "display": "C（调度态）",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "经典进程状态有运行、就绪、等待/阻塞；“调度态”不是标准状态名。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "C"
        ]
      },
      "route": "#/doc/doc-b9ce6863c9/section/b837f5a610/q/q-2df1cfe95014",
      "parseWarnings": [],
      "searchText": "操作系统 笔试选择与填空 下列哪项不是进程的标准状态 ? 下列哪项不是进程的标准状态 ? a. 运行志 b. 就绪态 c. 调度态 d. 等待态 c(调度态) 经典进程状态有运行、就绪、等待/阻塞;“调度态”不是标准状态名。"
    },
    {
      "id": "q-a431e701fd51",
      "source": {
        "file": "5.凌云笔试自查--操作系统.pdf",
        "page": 6,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "笔试选择与填空",
      "number": null,
      "title": "哪种方式是非对称加密",
      "stem": "哪种方式是非对称加密",
      "prompt": "哪种方式是非对称加密\nA.md5\nB.rsa\nC.sha256\nD.des",
      "choices": [
        {
          "key": "A",
          "text": "md5"
        },
        {
          "key": "B",
          "text": "rsa"
        },
        {
          "key": "C",
          "text": "sha256"
        },
        {
          "key": "D",
          "text": "des"
        }
      ],
      "answer": {
        "display": "B（RSA）",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "RSA 是非对称算法；DES 是对称算法，MD5/SHA-256 是哈希。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "B"
        ]
      },
      "route": "#/doc/doc-b9ce6863c9/section/b837f5a610/q/q-a431e701fd51",
      "parseWarnings": [],
      "searchText": "操作系统 笔试选择与填空 哪种方式是非对称加密 哪种方式是非对称加密 a.md5 b.rsa c.sha256 d.des b(rsa) rsa 是非对称算法;des 是对称算法,md5/sha-256 是哈希。"
    },
    {
      "id": "q-79e7e19e0f35",
      "source": {
        "file": "5.凌云笔试自查--操作系统.pdf",
        "page": 6,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "笔试选择与填空",
      "number": null,
      "title": "低的方式是 _",
      "stem": "CPU 对外部设备的控制方式按 CPU 的介入程度 , 介入程度最\n低的方式是 _",
      "prompt": "CPU 对外部设备的控制方式按 CPU 的介入程度 , 介入程度最\n低的方式是 _\nA. 程序控制方式\nB.DMA 方式\nC. 通道方式\nD. 中断方式",
      "choices": [
        {
          "key": "A",
          "text": "程序控制方式"
        },
        {
          "key": "B",
          "text": "DMA 方式"
        },
        {
          "key": "C",
          "text": "通道方式"
        },
        {
          "key": "D",
          "text": "中断方式"
        }
      ],
      "answer": {
        "display": "C（通道方式）",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "通道可独立执行一组 I/O 控制程序，CPU 介入程度通常比 DMA 更低。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "C"
        ]
      },
      "route": "#/doc/doc-b9ce6863c9/section/b837f5a610/q/q-79e7e19e0f35",
      "parseWarnings": [],
      "searchText": "操作系统 笔试选择与填空 低的方式是 _ cpu 对外部设备的控制方式按 cpu 的介入程度 , 介入程度最 低的方式是 _ a. 程序控制方式 b.dma 方式 c. 通道方式 d. 中断方式 c(通道方式) 通道可独立执行一组 i/o 控制程序,cpu 介入程度通常比 dma 更低。"
    },
    {
      "id": "q-4822dfe9d0fd",
      "source": {
        "file": "5.凌云笔试自查--操作系统.pdf",
        "page": 7,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "笔试选择与填空",
      "number": null,
      "title": "Linux 在某目录下查找某字符串通常用如下哪个指令 ?",
      "stem": "Linux 在某目录下查找某字符串通常用如下哪个指令 ?",
      "prompt": "Linux 在某目录下查找某字符串通常用如下哪个指令 ?\nA.cat\nB.grep\nC.find\nD. 以上都不对",
      "choices": [
        {
          "key": "A",
          "text": "cat"
        },
        {
          "key": "B",
          "text": "grep"
        },
        {
          "key": "C",
          "text": "find"
        },
        {
          "key": "D",
          "text": "以上都不对"
        }
      ],
      "answer": {
        "display": "B（grep）",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "grep 搜索文件内容；find 主要按文件名、属性和目录结构查找。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "B"
        ]
      },
      "route": "#/doc/doc-b9ce6863c9/section/b837f5a610/q/q-4822dfe9d0fd",
      "parseWarnings": [],
      "searchText": "操作系统 笔试选择与填空 linux 在某目录下查找某字符串通常用如下哪个指令 ? linux 在某目录下查找某字符串通常用如下哪个指令 ? a.cat b.grep c.find d. 以上都不对 b(grep) grep 搜索文件内容;find 主要按文件名、属性和目录结构查找。"
    },
    {
      "id": "q-afb007b886ad",
      "source": {
        "file": "5.凌云笔试自查--操作系统.pdf",
        "page": 7,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "笔试选择与填空",
      "number": null,
      "title": "以下关于线程中的 PID 和 TID 的描述正确的为",
      "stem": "以下关于线程中的 PID 和 TID 的描述正确的为",
      "prompt": "以下关于线程中的 PID 和 TID 的描述正确的为\nA. 线程 PID 和线程 TID 意义相同\nB. 线程 TID 在系统内是唯一的\nC. 线程 PID 在系统内不是唯一的\nD. 以上都不对",
      "choices": [
        {
          "key": "A",
          "text": "线程 PID 和线程 TID 意义相同"
        },
        {
          "key": "B",
          "text": "线程 TID 在系统内是唯一的"
        },
        {
          "key": "C",
          "text": "线程 PID 在系统内不是唯一的"
        },
        {
          "key": "D",
          "text": "以上都不对"
        }
      ],
      "answer": {
        "display": "B、C（按 Linux 线程语义）",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "gettid 返回的 TID 在系统中唯一；同一线程组内各线程的 getpid/TGID 相同，因此把它叫“线程 PID”时并不唯一。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "B",
          "C"
        ]
      },
      "route": "#/doc/doc-b9ce6863c9/section/b837f5a610/q/q-afb007b886ad",
      "parseWarnings": [],
      "searchText": "操作系统 笔试选择与填空 以下关于线程中的 pid 和 tid 的描述正确的为 以下关于线程中的 pid 和 tid 的描述正确的为 a. 线程 pid 和线程 tid 意义相同 b. 线程 tid 在系统内是唯一的 c. 线程 pid 在系统内不是唯一的 d. 以上都不对 b、c(按 linux 线程语义) gettid 返回的 tid 在系统中唯一;同一线程组内各线程的 getpid/tgid 相同,因此把它叫“线程 pid”时并不唯一。"
    },
    {
      "id": "q-27a683307a3e",
      "source": {
        "file": "5.凌云笔试自查--操作系统.pdf",
        "page": 7,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "笔试选择与填空",
      "number": null,
      "title": "件的支持 ?",
      "stem": "在下列操作系统的各个功能组成部分中 , 哪一个不需要有硬\n件的支持 ?",
      "prompt": "在下列操作系统的各个功能组成部分中 , 哪一个不需要有硬\n件的支持 ?\nA. 时钟管理\nB. 进程调度\nC. 地址映射\nD. 中断系统",
      "choices": [
        {
          "key": "A",
          "text": "时钟管理"
        },
        {
          "key": "B",
          "text": "进程调度"
        },
        {
          "key": "C",
          "text": "地址映射"
        },
        {
          "key": "D",
          "text": "中断系统"
        }
      ],
      "answer": {
        "display": "B（进程调度）",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "调度算法本身主要是软件策略；时钟管理需定时器，中断系统需硬件中断机制，地址映射通常依赖 MMU。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "B"
        ]
      },
      "route": "#/doc/doc-b9ce6863c9/section/b837f5a610/q/q-27a683307a3e",
      "parseWarnings": [],
      "searchText": "操作系统 笔试选择与填空 件的支持 ? 在下列操作系统的各个功能组成部分中 , 哪一个不需要有硬 件的支持 ? a. 时钟管理 b. 进程调度 c. 地址映射 d. 中断系统 b(进程调度) 调度算法本身主要是软件策略;时钟管理需定时器,中断系统需硬件中断机制,地址映射通常依赖 mmu。"
    },
    {
      "id": "q-bcb1eadc010f",
      "source": {
        "file": "5.凌云笔试自查--操作系统.pdf",
        "page": 7,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "笔试选择与填空",
      "number": null,
      "title": "哪种方式 ()?",
      "stem": "要想完整测试被测设备的内核协议栈层次 , 你不会选用如下\n哪种方式 ()?",
      "prompt": "要想完整测试被测设备的内核协议栈层次 , 你不会选用如下\n哪种方式 ()?\nA.web 登录设备\nB.ping 设备\nC.telnet 设备\nD.tftp 访问设备",
      "choices": [
        {
          "key": "A",
          "text": "web 登录设备"
        },
        {
          "key": "B",
          "text": "ping 设备"
        },
        {
          "key": "C",
          "text": "telnet 设备"
        },
        {
          "key": "D",
          "text": "tftp 访问设备"
        }
      ],
      "answer": {
        "display": "B（ping）",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "ping 只覆盖到 IP/ICMP，不能完整测试 TCP/UDP 和应用层；Web、telnet、TFTP 至少会覆盖更高层协议。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "B"
        ]
      },
      "route": "#/doc/doc-b9ce6863c9/section/b837f5a610/q/q-bcb1eadc010f",
      "parseWarnings": [],
      "searchText": "操作系统 笔试选择与填空 哪种方式 ()? 要想完整测试被测设备的内核协议栈层次 , 你不会选用如下 哪种方式 ()? a.web 登录设备 b.ping 设备 c.telnet 设备 d.tftp 访问设备 b(ping) ping 只覆盖到 ip/icmp,不能完整测试 tcp/udp 和应用层;web、telnet、tftp 至少会覆盖更高层协议。"
    },
    {
      "id": "q-3f40f4ef538d",
      "source": {
        "file": "5.凌云笔试自查--操作系统.pdf",
        "page": 7,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "笔试选择与填空",
      "number": null,
      "title": "如何减少内存碎片 , 下列说法正确的是 ()?",
      "stem": "多选题\n如何减少内存碎片 , 下列说法正确的是 ()?",
      "prompt": "多选题\n如何减少内存碎片 , 下列说法正确的是 ()?\nA. 尽可能申请大块的 2 的指数次幂大小的内存空间\nB. 尽可能少开辟内存空间 , 尽量复用内存空间\nC. 尽量少使用堆上的内存空间\nD. 使用内存池来减少使用堆内存引起的内存碎片",
      "choices": [
        {
          "key": "A",
          "text": "尽可能申请大块的 2 的指数次幂大小的内存空间"
        },
        {
          "key": "B",
          "text": "尽可能少开辟内存空间 , 尽量复用内存空间"
        },
        {
          "key": "C",
          "text": "尽量少使用堆上的内存空间"
        },
        {
          "key": "D",
          "text": "使用内存池来减少使用堆内存引起的内存碎片"
        }
      ],
      "answer": {
        "display": "B、C、D",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "减少分配、复用对象、少用不确定堆分配和采用内存池都能缓解；盲目申请大块 2 的幂不是通用原则。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "B",
          "C",
          "D"
        ]
      },
      "route": "#/doc/doc-b9ce6863c9/section/b837f5a610/q/q-3f40f4ef538d",
      "parseWarnings": [],
      "searchText": "操作系统 笔试选择与填空 如何减少内存碎片 , 下列说法正确的是 ()? 多选题 如何减少内存碎片 , 下列说法正确的是 ()? a. 尽可能申请大块的 2 的指数次幂大小的内存空间 b. 尽可能少开辟内存空间 , 尽量复用内存空间 c. 尽量少使用堆上的内存空间 d. 使用内存池来减少使用堆内存引起的内存碎片 b、c、d 减少分配、复用对象、少用不确定堆分配和采用内存池都能缓解;盲目申请大块 2 的幂不是通用原则。"
    },
    {
      "id": "q-87564e8a30aa",
      "source": {
        "file": "5.凌云笔试自查--操作系统.pdf",
        "page": 7,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "笔试选择与填空",
      "number": null,
      "title": "对于信号量和自旋锁使用正确的说法有 (",
      "stem": "多选题\n对于信号量和自旋锁使用正确的说法有 (",
      "prompt": "多选题\n对于信号量和自旋锁使用正确的说法有 (\nA. 低开销加锁 , 优先使用自旋锁\nB. 长期加锁 , 优先使用信号量\nC. 中断上下文中加锁 , 使用自旋锁\nD. 需要睡眠、调度 , 使用信号量",
      "choices": [
        {
          "key": "A",
          "text": "低开销加锁 , 优先使用自旋锁"
        },
        {
          "key": "B",
          "text": "长期加锁 , 优先使用信号量"
        },
        {
          "key": "C",
          "text": "中断上下文中加锁 , 使用自旋锁"
        },
        {
          "key": "D",
          "text": "需要睡眠、调度 , 使用信号量"
        }
      ],
      "answer": {
        "display": "B、C、D",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "长临界区或需要睡眠时不能自旋，应使用可睡眠同步；中断/原子上下文使用自旋锁。A 不能仅因“低开销”就优先自旋。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "B",
          "C",
          "D"
        ]
      },
      "route": "#/doc/doc-b9ce6863c9/section/b837f5a610/q/q-87564e8a30aa",
      "parseWarnings": [],
      "searchText": "操作系统 笔试选择与填空 对于信号量和自旋锁使用正确的说法有 ( 多选题 对于信号量和自旋锁使用正确的说法有 ( a. 低开销加锁 , 优先使用自旋锁 b. 长期加锁 , 优先使用信号量 c. 中断上下文中加锁 , 使用自旋锁 d. 需要睡眠、调度 , 使用信号量 b、c、d 长临界区或需要睡眠时不能自旋,应使用可睡眠同步;中断/原子上下文使用自旋锁。a 不能仅因“低开销”就优先自旋。"
    },
    {
      "id": "q-0e6bc5e6986a",
      "source": {
        "file": "5.凌云笔试自查--操作系统.pdf",
        "page": 8,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "笔试选择与填空",
      "number": null,
      "title": "的区别描述正确的是( )",
      "stem": "Linux 系统中,对普通文件的操作,关于对 fopen 和 open\n的区别描述正确的是( )",
      "prompt": "Linux 系统中,对普通文件的操作,关于对 fopen 和 open\n的区别描述正确的是( )\nA.fopen 是带缓冲的文件系统,文件系统中内存中开辟一定的缓冲区,读写操作先操作缓冲区 ;open 是非\n缓冲文件系统 : 依赖操作系统功能对文件读写 ;\nB.open 属于低级 IO,fopen 属于高级 IO\nC.open 是系统函数 , 不可移植 ;fopen 是标准 C 函数 , 可移植\nD. 般情况下,顺序访问和随机访问文件 ,fopen 都比 open 快",
      "choices": [
        {
          "key": "A",
          "text": "fopen 是带缓冲的文件系统,文件系统中内存中开辟一定的缓冲区,读写操作先操作缓冲区 ;open 是非\n缓冲文件系统 : 依赖操作系统功能对文件读写 ;"
        },
        {
          "key": "B",
          "text": "open 属于低级 IO,fopen 属于高级 IO"
        },
        {
          "key": "C",
          "text": "open 是系统函数 , 不可移植 ;fopen 是标准 C 函数 , 可移植"
        },
        {
          "key": "D",
          "text": "般情况下,顺序访问和随机访问文件 ,fopen 都比 open 快"
        }
      ],
      "answer": {
        "display": "A、B、C",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "fopen 是带用户态缓冲的标准 C 接口，open 是 POSIX 低层系统调用接口；D 的性能结论不保证。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "A",
          "B",
          "C"
        ]
      },
      "route": "#/doc/doc-b9ce6863c9/section/b837f5a610/q/q-0e6bc5e6986a",
      "parseWarnings": [],
      "searchText": "操作系统 笔试选择与填空 的区别描述正确的是( ) linux 系统中,对普通文件的操作,关于对 fopen 和 open 的区别描述正确的是( ) a.fopen 是带缓冲的文件系统,文件系统中内存中开辟一定的缓冲区,读写操作先操作缓冲区 ;open 是非 缓冲文件系统 : 依赖操作系统功能对文件读写 ; b.open 属于低级 io,fopen 属于高级 io c.open 是系统函数 , 不可移植 ;fopen 是标准 c 函数 , 可移植 d. 般情况下,顺序访问和随机访问文件 ,fopen 都比 open 快 a、b、c fopen 是带用户态缓冲的标准 c 接口,open 是 posix 低层系统调用接口;d 的性能结论不保证。"
    },
    {
      "id": "q-acde37949bf2",
      "source": {
        "file": "5.凌云笔试自查--操作系统.pdf",
        "page": 8,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "笔试选择与填空",
      "number": null,
      "title": "CPU 的 Cache 包括哪几类 ?",
      "stem": "CPU 的 Cache 包括哪几类 ?",
      "prompt": "CPU 的 Cache 包括哪几类 ?\nA.L1 指令 cache\nB.L1 数据 cache\nC.L2cache\nD.L3cache",
      "choices": [
        {
          "key": "A",
          "text": "L1 指令 cache"
        },
        {
          "key": "B",
          "text": "L1 数据 cache"
        },
        {
          "key": "C",
          "text": "L2cache"
        },
        {
          "key": "D",
          "text": "L3cache"
        }
      ],
      "answer": {
        "display": "A、B、C、D",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "现代处理器可能有分离 L1 指令/数据 Cache，以及统一或分级的 L2、L3；具体层级依 CPU。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "A",
          "B",
          "C",
          "D"
        ]
      },
      "route": "#/doc/doc-b9ce6863c9/section/b837f5a610/q/q-acde37949bf2",
      "parseWarnings": [],
      "searchText": "操作系统 笔试选择与填空 cpu 的 cache 包括哪几类 ? cpu 的 cache 包括哪几类 ? a.l1 指令 cache b.l1 数据 cache c.l2cache d.l3cache a、b、c、d 现代处理器可能有分离 l1 指令/数据 cache,以及统一或分级的 l2、l3;具体层级依 cpu。"
    },
    {
      "id": "q-d1bbef113ac0",
      "source": {
        "file": "5.凌云笔试自查--操作系统.pdf",
        "page": 8,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "笔试选择与填空",
      "number": null,
      "title": "让你写一个操作系统,你觉得如下哪些模块是必不可少的 ?",
      "stem": "让你写一个操作系统,你觉得如下哪些模块是必不可少的 ?",
      "prompt": "让你写一个操作系统,你觉得如下哪些模块是必不可少的 ?\nA. 内存管理\nB. 进程管理\nC. 库\nD. 调度",
      "choices": [
        {
          "key": "A",
          "text": "内存管理"
        },
        {
          "key": "B",
          "text": "进程管理"
        },
        {
          "key": "C",
          "text": "库"
        },
        {
          "key": "D",
          "text": "调度"
        }
      ],
      "answer": {
        "display": "A、B、D",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "内存管理、进程管理和调度属于 OS 核心；用户态库很重要但不是内核必需模块。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "A",
          "B",
          "D"
        ]
      },
      "route": "#/doc/doc-b9ce6863c9/section/b837f5a610/q/q-d1bbef113ac0",
      "parseWarnings": [],
      "searchText": "操作系统 笔试选择与填空 让你写一个操作系统,你觉得如下哪些模块是必不可少的 ? 让你写一个操作系统,你觉得如下哪些模块是必不可少的 ? a. 内存管理 b. 进程管理 c. 库 d. 调度 a、b、d 内存管理、进程管理和调度属于 os 核心;用户态库很重要但不是内核必需模块。"
    },
    {
      "id": "q-ba47a63bcba0",
      "source": {
        "file": "5.凌云笔试自查--操作系统.pdf",
        "page": 8,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "笔试选择与填空",
      "number": null,
      "title": "CPU 中存储下一条指令单元地址的寄存器是 ()",
      "stem": "CPU 中存储下一条指令单元地址的寄存器是 ()",
      "prompt": "CPU 中存储下一条指令单元地址的寄存器是 ()\nA.SP\nB.stack\nC.BP\nD.PC",
      "choices": [
        {
          "key": "A",
          "text": "SP"
        },
        {
          "key": "B",
          "text": "stack"
        },
        {
          "key": "C",
          "text": "BP"
        },
        {
          "key": "D",
          "text": "PC"
        }
      ],
      "answer": {
        "display": "D（PC）",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "程序计数器 PC 保存当前/下一条将执行指令的地址，具体可见语义依架构流水线。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "D"
        ]
      },
      "route": "#/doc/doc-b9ce6863c9/section/b837f5a610/q/q-ba47a63bcba0",
      "parseWarnings": [],
      "searchText": "操作系统 笔试选择与填空 cpu 中存储下一条指令单元地址的寄存器是 () cpu 中存储下一条指令单元地址的寄存器是 () a.sp b.stack c.bp d.pc d(pc) 程序计数器 pc 保存当前/下一条将执行指令的地址,具体可见语义依架构流水线。"
    },
    {
      "id": "q-f308ce51686c",
      "source": {
        "file": "5.凌云笔试自查--操作系统.pdf",
        "page": 8,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "笔试选择与填空",
      "number": null,
      "title": "如下减少内存碎片的措施中错误的是 ()",
      "stem": "如下减少内存碎片的措施中错误的是 ()",
      "prompt": "如下减少内存碎片的措施中错误的是 ()\nA. 内存开销不大且空间消耗固定的情况下 , 少用动态内存分配 , 使用栈空间。\nB. 使用多少,分配多少,不需要对齐 , 减少内存消耗\nC.— 次性申请较大的内存 , 而避免反复申请小内存 C 减少内存分割】\nD. 使用内存池",
      "choices": [
        {
          "key": "A",
          "text": "内存开销不大且空间消耗固定的情况下 , 少用动态内存分配 , 使用栈空间。"
        },
        {
          "key": "B",
          "text": "使用多少,分配多少,不需要对齐 , 减少内存消耗"
        },
        {
          "key": "C",
          "text": "— 次性申请较大的内存 , 而避免反复申请小内存 C 减少内存分割】"
        },
        {
          "key": "D",
          "text": "使用内存池"
        }
      ],
      "answer": {
        "display": "B",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "对象分配仍应满足对齐要求；无视对齐可能造成性能下降甚至硬件异常。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "B"
        ]
      },
      "route": "#/doc/doc-b9ce6863c9/section/b837f5a610/q/q-f308ce51686c",
      "parseWarnings": [],
      "searchText": "操作系统 笔试选择与填空 如下减少内存碎片的措施中错误的是 () 如下减少内存碎片的措施中错误的是 () a. 内存开销不大且空间消耗固定的情况下 , 少用动态内存分配 , 使用栈空间。 b. 使用多少,分配多少,不需要对齐 , 减少内存消耗 c.— 次性申请较大的内存 , 而避免反复申请小内存 c 减少内存分割】 d. 使用内存池 b 对象分配仍应满足对齐要求;无视对齐可能造成性能下降甚至硬件异常。"
    },
    {
      "id": "q-7f293f9b9728",
      "source": {
        "file": "5.凌云笔试自查--操作系统.pdf",
        "page": 9,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "笔试选择与填空",
      "number": null,
      "title": "以下关于内存以及变量所在位置的,描述错误的是 :()",
      "stem": "以下关于内存以及变量所在位置的,描述错误的是 :()",
      "prompt": "以下关于内存以及变量所在位置的,描述错误的是 :()\nA.malloc 在堆上内分配内存\nB. 运行时的局部变量存在于栈内中\nC. 全局变量以及静态变是存在于堆中\nD.mmap 在堆上内分配内存",
      "choices": [
        {
          "key": "A",
          "text": "malloc 在堆上内分配内存"
        },
        {
          "key": "B",
          "text": "运行时的局部变量存在于栈内中"
        },
        {
          "key": "C",
          "text": "全局变量以及静态变是存在于堆中"
        },
        {
          "key": "D",
          "text": "mmap 在堆上内分配内存"
        }
      ],
      "answer": {
        "display": "C、D",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "全局/静态变量位于 data/bss；mmap 是独立映射区，不等同 malloc 堆。原题按单选出题不严谨。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "C",
          "D"
        ]
      },
      "route": "#/doc/doc-b9ce6863c9/section/b837f5a610/q/q-7f293f9b9728",
      "parseWarnings": [],
      "searchText": "操作系统 笔试选择与填空 以下关于内存以及变量所在位置的,描述错误的是 :() 以下关于内存以及变量所在位置的,描述错误的是 :() a.malloc 在堆上内分配内存 b. 运行时的局部变量存在于栈内中 c. 全局变量以及静态变是存在于堆中 d.mmap 在堆上内分配内存 c、d 全局/静态变量位于 data/bss;mmap 是独立映射区,不等同 malloc 堆。原题按单选出题不严谨。"
    },
    {
      "id": "q-4e3906cade77",
      "source": {
        "file": "5.凌云笔试自查--操作系统.pdf",
        "page": 9,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "笔试选择与填空",
      "number": null,
      "title": "操作系统实现按名存取的关键在于解决 ()",
      "stem": "操作系统实现按名存取的关键在于解决 ()",
      "prompt": "操作系统实现按名存取的关键在于解决 ()\nA. 文件名称到文件逻辑地址的转换\nB. 文件逻辑结构到文件名称转换\nC. 文得罗辑地址究文件具体的存储地址的转换\nD. 文件的符号名与文件具体的存储地址的转换和映射",
      "choices": [
        {
          "key": "A",
          "text": "文件名称到文件逻辑地址的转换"
        },
        {
          "key": "B",
          "text": "文件逻辑结构到文件名称转换"
        },
        {
          "key": "C",
          "text": "文得罗辑地址究文件具体的存储地址的转换"
        },
        {
          "key": "D",
          "text": "文件的符号名与文件具体的存储地址的转换和映射"
        }
      ],
      "answer": {
        "display": "D",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "按名存取的核心是把文件符号名经目录结构映射到对应 inode/文件控制信息及实际存储位置。",
      "related": "",
      "grading": {
        "mode": "choice",
        "accepted": [
          "D"
        ]
      },
      "route": "#/doc/doc-b9ce6863c9/section/b837f5a610/q/q-4e3906cade77",
      "parseWarnings": [],
      "searchText": "操作系统 笔试选择与填空 操作系统实现按名存取的关键在于解决 () 操作系统实现按名存取的关键在于解决 () a. 文件名称到文件逻辑地址的转换 b. 文件逻辑结构到文件名称转换 c. 文得罗辑地址究文件具体的存储地址的转换 d. 文件的符号名与文件具体的存储地址的转换和映射 d 按名存取的核心是把文件符号名经目录结构映射到对应 inode/文件控制信息及实际存储位置。"
    },
    {
      "id": "q-d38b0f3b606a",
      "source": {
        "file": "5.凌云笔试自查--操作系统.pdf",
        "page": 9,
        "anchor": null
      },
      "topic": "操作系统",
      "section": "笔试选择与填空",
      "number": null,
      "title": "操作系统中处理异常、硬中断、软中断的顺序是 ?",
      "stem": "操作系统中处理异常、硬中断、软中断的顺序是 ?",
      "prompt": "操作系统中处理异常、硬中断、软中断的顺序是 ?\nA. 硬中断、软中断、异常\nB. 硬中断、异常、软中断\nC. 异常、硬中断、软中断\nD. 软中断、异常、硬中断",
      "choices": [
        {
          "key": "A",
          "text": "硬中断、软中断、异常"
        },
        {
          "key": "B",
          "text": "硬中断、异常、软中断"
        },
        {
          "key": "C",
          "text": "异常、硬中断、软中断"
        },
        {
          "key": "D",
          "text": "软中断、异常、硬中断"
        }
      ],
      "answer": {
        "display": "没有跨平台固定总顺序；若按常见教材优先级可选 C",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "异常是同步事件，硬中断异步且可有不同优先级，软中断是内核延后机制；真实先后取决于架构、屏蔽状态和内核抢占点，不能作为普适规则死记。",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-b9ce6863c9/section/b837f5a610/q/q-d38b0f3b606a",
      "parseWarnings": [],
      "searchText": "操作系统 笔试选择与填空 操作系统中处理异常、硬中断、软中断的顺序是 ? 操作系统中处理异常、硬中断、软中断的顺序是 ? a. 硬中断、软中断、异常 b. 硬中断、异常、软中断 c. 异常、硬中断、软中断 d. 软中断、异常、硬中断 没有跨平台固定总顺序;若按常见教材优先级可选 c 异常是同步事件,硬中断异步且可有不同优先级,软中断是内核延后机制;真实先后取决于架构、屏蔽状态和内核抢占点,不能作为普适规则死记。"
    },
    {
      "id": "q-49d544526cc4",
      "source": {
        "file": "5.凌云面试自查--硬件接口.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "硬件接口",
      "section": "面试自测",
      "number": "1",
      "title": "讲一下同步与异步通信?",
      "stem": "讲一下同步与异步通信?",
      "prompt": "讲一下同步与异步通信?",
      "choices": [],
      "answer": {
        "display": "同步通信共享或嵌入时钟，接收方按时钟采样，如 SPI/I2C；异步通信不共享连续时钟，双方约定波特率并靠起始/停止位定界，如 UART。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-fdb0b1a243/section/cd56d7e6db/q/q-49d544526cc4",
      "parseWarnings": [],
      "searchText": "硬件接口 面试自测 讲一下同步与异步通信? 讲一下同步与异步通信? 同步通信共享或嵌入时钟,接收方按时钟采样,如 spi/i2c;异步通信不共享连续时钟,双方约定波特率并靠起始/停止位定界,如 uart。"
    },
    {
      "id": "q-64b1514a1f3d",
      "source": {
        "file": "5.凌云面试自查--硬件接口.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "硬件接口",
      "section": "面试自测",
      "number": "2",
      "title": "讲一下并行与串行通信",
      "stem": "讲一下并行与串行通信",
      "prompt": "讲一下并行与串行通信",
      "choices": [],
      "answer": {
        "display": "并行同时用多根线传多个位，短距离吞吐高但引脚多、偏斜和串扰明显；串行用少量线按时间传位，引脚少、易做高速差分和长距离。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-fdb0b1a243/section/cd56d7e6db/q/q-64b1514a1f3d",
      "parseWarnings": [],
      "searchText": "硬件接口 面试自测 讲一下并行与串行通信 讲一下并行与串行通信 并行同时用多根线传多个位,短距离吞吐高但引脚多、偏斜和串扰明显;串行用少量线按时间传位,引脚少、易做高速差分和长距离。"
    },
    {
      "id": "q-fe689eed023d",
      "source": {
        "file": "5.凌云面试自查--硬件接口.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "硬件接口",
      "section": "面试自测",
      "number": "3",
      "title": "讲一下全双工 , 半双工 , 单工的区别?",
      "stem": "讲一下全双工 , 半双工 , 单工的区别?",
      "prompt": "讲一下全双工 , 半双工 , 单工的区别?",
      "choices": [],
      "answer": {
        "display": "单工只能单向；半双工双向但同一时刻只能一个方向；全双工可同时双向，例如独立 TX/RX 的 UART。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-fdb0b1a243/section/cd56d7e6db/q/q-fe689eed023d",
      "parseWarnings": [],
      "searchText": "硬件接口 面试自测 讲一下全双工 , 半双工 , 单工的区别? 讲一下全双工 , 半双工 , 单工的区别? 单工只能单向;半双工双向但同一时刻只能一个方向;全双工可同时双向,例如独立 tx/rx 的 uart。"
    },
    {
      "id": "q-a199c9c3d387",
      "source": {
        "file": "5.凌云面试自查--硬件接口.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "硬件接口",
      "section": "面试自测",
      "number": "4",
      "title": "讲一下电平信号和差分信号。",
      "stem": "讲一下电平信号和差分信号。",
      "prompt": "讲一下电平信号和差分信号。",
      "choices": [],
      "answer": {
        "display": "单端电平信号相对公共地判断高低，简单但抗共模干扰较弱；差分信号按两线电压差判断，抗共模干扰和 EMI 更好，适合高速/长距离，但需匹配阻抗与终端。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-fdb0b1a243/section/cd56d7e6db/q/q-a199c9c3d387",
      "parseWarnings": [],
      "searchText": "硬件接口 面试自测 讲一下电平信号和差分信号。 讲一下电平信号和差分信号。 单端电平信号相对公共地判断高低,简单但抗共模干扰较弱;差分信号按两线电压差判断,抗共模干扰和 emi 更好,适合高速/长距离,但需匹配阻抗与终端。"
    },
    {
      "id": "q-b52ad2538e51",
      "source": {
        "file": "5.凌云面试自查--硬件接口.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "硬件接口",
      "section": "面试自测",
      "number": "5",
      "title": "讲一下一线协议",
      "stem": "讲一下一线协议",
      "prompt": "讲一下一线协议",
      "choices": [],
      "answer": {
        "display": "一线协议用一根数据线加地完成双向通信，常为开漏加上拉并用严格时隙表示复位、存在脉冲和数据位；典型如 Dallas 1-Wire。设备可用唯一 ROM ID 寻址。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-fdb0b1a243/section/cd56d7e6db/q/q-b52ad2538e51",
      "parseWarnings": [],
      "searchText": "硬件接口 面试自测 讲一下一线协议 讲一下一线协议 一线协议用一根数据线加地完成双向通信,常为开漏加上拉并用严格时隙表示复位、存在脉冲和数据位;典型如 dallas 1-wire。设备可用唯一 rom id 寻址。"
    },
    {
      "id": "q-86b69849a8e7",
      "source": {
        "file": "5.凌云面试自查--硬件接口.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "硬件接口",
      "section": "面试自测",
      "number": "6",
      "title": "讲一下 IIC 协议",
      "stem": "讲一下 IIC 协议",
      "prompt": "讲一下 IIC 协议",
      "choices": [],
      "answer": {
        "display": "I2C 是两线同步开漏总线：SCL 时钟、SDA 数据，均需上拉。主机产生 START、地址+读写位、ACK/NACK、数据和 STOP；支持多主仲裁及标准/快速等速率。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-fdb0b1a243/section/cd56d7e6db/q/q-86b69849a8e7",
      "parseWarnings": [],
      "searchText": "硬件接口 面试自测 讲一下 iic 协议 讲一下 iic 协议 i2c 是两线同步开漏总线:scl 时钟、sda 数据,均需上拉。主机产生 start、地址+读写位、ack/nack、数据和 stop;支持多主仲裁及标准/快速等速率。"
    },
    {
      "id": "q-f8b8682ddb5c",
      "source": {
        "file": "5.凌云面试自查--硬件接口.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "硬件接口",
      "section": "面试自测",
      "number": "7",
      "title": "IIC 如何同时挂载多个同一种器件(地址相同的器件) ?",
      "stem": "IIC 如何同时挂载多个同一种器件(地址相同的器件) ?",
      "prompt": "IIC 如何同时挂载多个同一种器件(地址相同的器件) ?",
      "choices": [],
      "answer": {
        "display": "优先使用器件可配置的地址脚；否则用 I2C 多路复用器/开关把同地址器件隔离到不同通道，也可用多个控制器或控制各器件电源/使能逐个配置。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-fdb0b1a243/section/cd56d7e6db/q/q-f8b8682ddb5c",
      "parseWarnings": [],
      "searchText": "硬件接口 面试自测 iic 如何同时挂载多个同一种器件(地址相同的器件) ? iic 如何同时挂载多个同一种器件(地址相同的器件) ? 优先使用器件可配置的地址脚;否则用 i2c 多路复用器/开关把同地址器件隔离到不同通道,也可用多个控制器或控制各器件电源/使能逐个配置。"
    },
    {
      "id": "q-0b3791c24f09",
      "source": {
        "file": "5.凌云面试自查--硬件接口.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "硬件接口",
      "section": "面试自测",
      "number": "8",
      "title": "上下拉电阻的区别?",
      "stem": "上下拉电阻的区别?",
      "prompt": "上下拉电阻的区别?",
      "choices": [],
      "answer": {
        "display": "上拉把无人驱动时的节点偏置为高，下拉偏置为低，防止输入悬空并确定复位默认状态。阻值要在功耗、上升时间、漏电流和抗干扰之间折中。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-fdb0b1a243/section/cd56d7e6db/q/q-0b3791c24f09",
      "parseWarnings": [],
      "searchText": "硬件接口 面试自测 上下拉电阻的区别? 上下拉电阻的区别? 上拉把无人驱动时的节点偏置为高,下拉偏置为低,防止输入悬空并确定复位默认状态。阻值要在功耗、上升时间、漏电流和抗干扰之间折中。"
    },
    {
      "id": "q-a759e2d2cad1",
      "source": {
        "file": "5.凌云面试自查--硬件接口.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "硬件接口",
      "section": "面试自测",
      "number": "9",
      "title": "IIC 或 SPI 传输浮点数怎么传输?",
      "stem": "IIC 或 SPI 传输浮点数怎么传输?",
      "prompt": "IIC 或 SPI 传输浮点数怎么传输?",
      "choices": [],
      "answer": {
        "display": "把 float 当作 4 个字节传输，使用 memcpy 在 float 与 uint8_t[4] 间复制，协议中明确 IEEE-754 格式、字节序和长度；不要用指针强转造成别名/对齐问题。跨平台也可改传定点整数。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-fdb0b1a243/section/cd56d7e6db/q/q-a759e2d2cad1",
      "parseWarnings": [],
      "searchText": "硬件接口 面试自测 iic 或 spi 传输浮点数怎么传输? iic 或 spi 传输浮点数怎么传输? 把 float 当作 4 个字节传输,使用 memcpy 在 float 与 uint8_t[4] 间复制,协议中明确 ieee-754 格式、字节序和长度;不要用指针强转造成别名/对齐问题。跨平台也可改传定点整数。"
    },
    {
      "id": "q-b8a44bf22651",
      "source": {
        "file": "5.凌云面试自查--硬件接口.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "硬件接口",
      "section": "面试自测",
      "number": "10",
      "title": "讲一下串口通信 (UART 协议 )",
      "stem": "讲一下串口通信 (UART 协议 )",
      "prompt": "讲一下串口通信 (UART 协议 )",
      "choices": [],
      "answer": {
        "display": "UART 异步串行帧通常含起始位、5-9 数据位、可选奇偶校验和停止位；双方需一致的波特率、数据位、校验和停止位。TTL UART 与 RS-232/RS-485 是不同电气层。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-fdb0b1a243/section/cd56d7e6db/q/q-b8a44bf22651",
      "parseWarnings": [],
      "searchText": "硬件接口 面试自测 讲一下串口通信 (uart 协议 ) 讲一下串口通信 (uart 协议 ) uart 异步串行帧通常含起始位、5-9 数据位、可选奇偶校验和停止位;双方需一致的波特率、数据位、校验和停止位。ttl uart 与 rs-232/rs-485 是不同电气层。"
    },
    {
      "id": "q-56651c7a5557",
      "source": {
        "file": "5.凌云面试自查--硬件接口.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "硬件接口",
      "section": "面试自测",
      "number": "11",
      "title": "串口 DB9 有几根线 , 哪几根 , 别是多少? 每根线是干嘛 的? 串口通信最少要几根线?",
      "stem": "串口 DB9 有几根线 , 哪几根 , 别是多少? 每根线是干嘛\n的? 串口通信最少要几根线?",
      "prompt": "串口 DB9 有几根线 , 哪几根 , 别是多少? 每根线是干嘛\n的? 串口通信最少要几根线?",
      "choices": [],
      "answer": {
        "display": "DB9 常见 RS-232 DTE 引脚：1 DCD、2 RXD、3 TXD、4 DTR、5 GND、6 DSR、7 RTS、8 CTS、9 RI。最少单向 TX+GND 两根，双向通常 TX、RX、GND 三根；硬件流控再加 RTS/CTS。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-fdb0b1a243/section/cd56d7e6db/q/q-56651c7a5557",
      "parseWarnings": [],
      "searchText": "硬件接口 面试自测 串口 db9 有几根线 , 哪几根 , 别是多少? 每根线是干嘛 的? 串口通信最少要几根线? 串口 db9 有几根线 , 哪几根 , 别是多少? 每根线是干嘛 的? 串口通信最少要几根线? db9 常见 rs-232 dte 引脚:1 dcd、2 rxd、3 txd、4 dtr、5 gnd、6 dsr、7 rts、8 cts、9 ri。最少单向 tx+gnd 两根,双向通常 tx、rx、gnd 三根;硬件流控再加 rts/cts。"
    },
    {
      "id": "q-5d2b6589f862",
      "source": {
        "file": "5.凌云面试自查--硬件接口.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "硬件接口",
      "section": "面试自测",
      "number": "12",
      "title": "讲 一下 SPI 协议",
      "stem": "讲 一下 SPI 协议",
      "prompt": "讲 一下 SPI 协议",
      "choices": [],
      "answer": {
        "display": "SPI 是同步主从总线，常用 SCLK、MOSI、MISO、CS；全双工、无统一地址和 ACK。时钟极性 CPOL 与相位 CPHA 组成四种模式，多从机通常各有独立 CS。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-fdb0b1a243/section/cd56d7e6db/q/q-5d2b6589f862",
      "parseWarnings": [],
      "searchText": "硬件接口 面试自测 讲 一下 spi 协议 讲 一下 spi 协议 spi 是同步主从总线,常用 sclk、mosi、miso、cs;全双工、无统一地址和 ack。时钟极性 cpol 与相位 cpha 组成四种模式,多从机通常各有独立 cs。"
    },
    {
      "id": "q-6ee1c254b59b",
      "source": {
        "file": "5.凌云面试自查--硬件接口.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "硬件接口",
      "section": "面试自测",
      "number": "13",
      "title": "中断流程是什么?",
      "stem": "中断流程是什么?",
      "prompt": "中断流程是什么?",
      "choices": [],
      "answer": {
        "display": "外设产生中断请求，控制器仲裁并向 CPU 报告；CPU 保存现场、切到异常入口，内核/裸机分发到 ISR；ISR 确认并清中断源、处理紧急数据，把耗时工作延后，最后恢复现场返回。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-fdb0b1a243/section/cd56d7e6db/q/q-6ee1c254b59b",
      "parseWarnings": [],
      "searchText": "硬件接口 面试自测 中断流程是什么? 中断流程是什么? 外设产生中断请求,控制器仲裁并向 cpu 报告;cpu 保存现场、切到异常入口,内核/裸机分发到 isr;isr 确认并清中断源、处理紧急数据,把耗时工作延后,最后恢复现场返回。"
    },
    {
      "id": "q-57eecf989546",
      "source": {
        "file": "5.凌云面试自查--硬件接口.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "硬件接口",
      "section": "面试自测",
      "number": "14",
      "title": "arm 和 dsp 有什么区别?",
      "stem": "arm 和 dsp 有什么区别?",
      "prompt": "arm 和 dsp 有什么区别?",
      "choices": [],
      "answer": {
        "display": "ARM 是通用处理器架构，擅长控制、OS 和复杂分支；DSP 针对乘加、饱和、循环和并行数据通路优化，擅长实时信号处理。现代 SoC 常让 ARM 负责控制、DSP/向量单元负责计算。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-fdb0b1a243/section/cd56d7e6db/q/q-57eecf989546",
      "parseWarnings": [],
      "searchText": "硬件接口 面试自测 arm 和 dsp 有什么区别? arm 和 dsp 有什么区别? arm 是通用处理器架构,擅长控制、os 和复杂分支;dsp 针对乘加、饱和、循环和并行数据通路优化,擅长实时信号处理。现代 soc 常让 arm 负责控制、dsp/向量单元负责计算。"
    },
    {
      "id": "q-3767afbd9db5",
      "source": {
        "file": "5.凌云面试自查--硬件接口.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "硬件接口",
      "section": "面试自测",
      "number": "15",
      "title": "什么是中断的水平触发和边沿触发?",
      "stem": "什么是中断的水平触发和边沿触发?",
      "prompt": "什么是中断的水平触发和边沿触发?",
      "choices": [],
      "answer": {
        "display": "边沿触发在电平变化瞬间产生事件，若处理不及时可能丢边沿；电平触发在有效电平保持期间持续为待处理，ISR 必须清除外设原因后再退出，否则会重复进入。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-fdb0b1a243/section/cd56d7e6db/q/q-3767afbd9db5",
      "parseWarnings": [],
      "searchText": "硬件接口 面试自测 什么是中断的水平触发和边沿触发? 什么是中断的水平触发和边沿触发? 边沿触发在电平变化瞬间产生事件,若处理不及时可能丢边沿;电平触发在有效电平保持期间持续为待处理,isr 必须清除外设原因后再退出,否则会重复进入。"
    },
    {
      "id": "q-68553df24025",
      "source": {
        "file": "5.凌云面试自查--硬件接口.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "硬件接口",
      "section": "面试自测",
      "number": "16",
      "title": "GPIO 几种模式,用于哪些场景?",
      "stem": "GPIO 几种模式,用于哪些场景?",
      "prompt": "GPIO 几种模式,用于哪些场景?",
      "choices": [],
      "answer": {
        "display": "常见 GPIO 模式有输入（浮空/上拉/下拉）、推挽输出、开漏输出、复用功能和模拟/高阻。推挽驱动高低，开漏适合线与和电平转换，复用交给 UART/SPI 等外设。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-fdb0b1a243/section/cd56d7e6db/q/q-68553df24025",
      "parseWarnings": [],
      "searchText": "硬件接口 面试自测 gpio 几种模式,用于哪些场景? gpio 几种模式,用于哪些场景? 常见 gpio 模式有输入(浮空/上拉/下拉)、推挽输出、开漏输出、复用功能和模拟/高阻。推挽驱动高低,开漏适合线与和电平转换,复用交给 uart/spi 等外设。"
    },
    {
      "id": "q-5985fa1bd37f",
      "source": {
        "file": "5.凌云面试自查--硬件接口.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "硬件接口",
      "section": "面试自测",
      "number": "17",
      "title": "晶振的作用是什么?",
      "stem": "晶振的作用是什么?",
      "prompt": "晶振的作用是什么?",
      "choices": [],
      "answer": {
        "display": "晶振/振荡器提供稳定参考时钟，PLL 可据此倍频生成 CPU、总线和外设时钟。频率精度、温漂、负载电容和启动时间会影响通信、计时与系统稳定性。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-fdb0b1a243/section/cd56d7e6db/q/q-5985fa1bd37f",
      "parseWarnings": [],
      "searchText": "硬件接口 面试自测 晶振的作用是什么? 晶振的作用是什么? 晶振/振荡器提供稳定参考时钟,pll 可据此倍频生成 cpu、总线和外设时钟。频率精度、温漂、负载电容和启动时间会影响通信、计时与系统稳定性。"
    },
    {
      "id": "q-effc3c0b2009",
      "source": {
        "file": "5.凌云面试自查--硬件接口.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "硬件接口",
      "section": "面试自测",
      "number": "18",
      "title": "如何用 GPIO 模拟 IIC ,为什么要模拟?",
      "stem": "如何用 GPIO 模拟 IIC ,为什么要模拟?",
      "prompt": "如何用 GPIO 模拟 IIC ,为什么要模拟?",
      "choices": [],
      "answer": {
        "display": "GPIO 模拟 I2C 通过软件控制 SDA/SCL 的开漏输出与输入采样，按 START、位时序、ACK 和 STOP 翻转。用于无硬件控制器、引脚受限或特殊时序，但 CPU 占用高且时序/仲裁/时钟拉伸更难保证。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-fdb0b1a243/section/cd56d7e6db/q/q-effc3c0b2009",
      "parseWarnings": [],
      "searchText": "硬件接口 面试自测 如何用 gpio 模拟 iic ,为什么要模拟? 如何用 gpio 模拟 iic ,为什么要模拟? gpio 模拟 i2c 通过软件控制 sda/scl 的开漏输出与输入采样,按 start、位时序、ack 和 stop 翻转。用于无硬件控制器、引脚受限或特殊时序,但 cpu 占用高且时序/仲裁/时钟拉伸更难保证。"
    },
    {
      "id": "q-d665143825c9",
      "source": {
        "file": "6.凌云面试自查--项目问题.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "项目问题",
      "section": "4G",
      "number": null,
      "title": "什么是 PPP 协议 (PAP, CHAP 验证协议 ) ?",
      "stem": "什么是 PPP 协议 (PAP, CHAP 验证协议 ) ?",
      "prompt": "什么是 PPP 协议 (PAP, CHAP 验证协议 ) ?",
      "choices": [],
      "answer": {
        "display": "PPP 是点到点链路层协议，可在串口等链路上承载网络层数据。它用 LCP 建链/协商，用可选 PAP 或 CHAP 认证，再用 NCP（如 IPCP）配置网络层。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-5d1de0886a/section/6c9283ad63/q/q-d665143825c9",
      "parseWarnings": [],
      "searchText": "项目问题 4g 什么是 ppp 协议 (pap, chap 验证协议 ) ? 什么是 ppp 协议 (pap, chap 验证协议 ) ? ppp 是点到点链路层协议,可在串口等链路上承载网络层数据。它用 lcp 建链/协商,用可选 pap 或 chap 认证,再用 ncp(如 ipcp)配置网络层。"
    },
    {
      "id": "q-6f8632235354",
      "source": {
        "file": "6.凌云面试自查--项目问题.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "项目问题",
      "section": "4G",
      "number": null,
      "title": "怎么封装成帧?",
      "stem": "怎么封装成帧?",
      "prompt": "怎么封装成帧?",
      "choices": [],
      "answer": {
        "display": "PPP 帧典型为 Flag 0x7E、Address、Control、Protocol、Information、FCS、Flag；数据中的特殊字节要做转义/字节填充，接收端校验 FCS 后按 Protocol 分发。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-5d1de0886a/section/6c9283ad63/q/q-6f8632235354",
      "parseWarnings": [],
      "searchText": "项目问题 4g 怎么封装成帧? 怎么封装成帧? ppp 帧典型为 flag 0x7e、address、control、protocol、information、fcs、flag;数据中的特殊字节要做转义/字节填充,接收端校验 fcs 后按 protocol 分发。"
    },
    {
      "id": "q-f4c769feeaf7",
      "source": {
        "file": "6.凌云面试自查--项目问题.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "项目问题",
      "section": "4G",
      "number": null,
      "title": "链路建立过程 , 管理和维护 (LCP, NCP) 是什么?",
      "stem": "链路建立过程 , 管理和维护 (LCP, NCP) 是什么?",
      "prompt": "链路建立过程 , 管理和维护 (LCP, NCP) 是什么?",
      "choices": [],
      "answer": {
        "display": "LCP 负责建立、配置、测试和终止数据链路；认证通过后，NCP 分别为 IPv4/IPv6 等网络层协议协商参数。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-5d1de0886a/section/6c9283ad63/q/q-f4c769feeaf7",
      "parseWarnings": [],
      "searchText": "项目问题 4g 链路建立过程 , 管理和维护 (lcp, ncp) 是什么? 链路建立过程 , 管理和维护 (lcp, ncp) 是什么? lcp 负责建立、配置、测试和终止数据链路;认证通过后,ncp 分别为 ipv4/ipv6 等网络层协议协商参数。"
    },
    {
      "id": "q-a70b6bf9960d",
      "source": {
        "file": "6.凌云面试自查--项目问题.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "项目问题",
      "section": "4G",
      "number": null,
      "title": "完成的 PPP 会话过程是什么?",
      "stem": "完成的 PPP 会话过程是什么?",
      "prompt": "完成的 PPP 会话过程是什么?",
      "choices": [],
      "answer": {
        "display": "典型状态：链路不可用 → LCP 建立与参数协商 → 可选 PAP/CHAP 认证 → NCP/IPCP 配置网络层 → 数据传输 → NCP/LCP 终止。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-5d1de0886a/section/6c9283ad63/q/q-a70b6bf9960d",
      "parseWarnings": [],
      "searchText": "项目问题 4g 完成的 ppp 会话过程是什么? 完成的 ppp 会话过程是什么? 典型状态:链路不可用 → lcp 建立与参数协商 → 可选 pap/chap 认证 → ncp/ipcp 配置网络层 → 数据传输 → ncp/lcp 终止。"
    },
    {
      "id": "q-e38c42c034f5",
      "source": {
        "file": "6.凌云面试自查--项目问题.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "项目问题",
      "section": "4G",
      "number": null,
      "title": "链路层参数协商 (LCP) 是什么?",
      "stem": "链路层参数协商 (LCP) 是什么?",
      "prompt": "链路层参数协商 (LCP) 是什么?",
      "choices": [],
      "answer": {
        "display": "LCP 通过 Configure-Request/Ack/Nak/Reject 协商 MRU、认证协议、Magic Number、压缩等，并用 Terminate 和 Echo 报文维护/结束链路。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-5d1de0886a/section/6c9283ad63/q/q-e38c42c034f5",
      "parseWarnings": [],
      "searchText": "项目问题 4g 链路层参数协商 (lcp) 是什么? 链路层参数协商 (lcp) 是什么? lcp 通过 configure-request/ack/nak/reject 协商 mru、认证协议、magic number、压缩等,并用 terminate 和 echo 报文维护/结束链路。"
    },
    {
      "id": "q-32d8bdbb3f41",
      "source": {
        "file": "6.凌云面试自查--项目问题.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "项目问题",
      "section": "4G",
      "number": null,
      "title": "PPP 安全认证 (PAP, CHAP) 是什么?",
      "stem": "PPP 安全认证 (PAP, CHAP) 是什么?",
      "prompt": "PPP 安全认证 (PAP, CHAP) 是什么?",
      "choices": [],
      "answer": {
        "display": "PAP 发送用户名/密码，简单但需依赖链路保护；CHAP 用挑战-响应验证共享秘密，口令不直接传输且可重复挑战，更安全。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-5d1de0886a/section/6c9283ad63/q/q-32d8bdbb3f41",
      "parseWarnings": [],
      "searchText": "项目问题 4g ppp 安全认证 (pap, chap) 是什么? ppp 安全认证 (pap, chap) 是什么? pap 发送用户名/密码,简单但需依赖链路保护;chap 用挑战-响应验证共享秘密,口令不直接传输且可重复挑战,更安全。"
    },
    {
      "id": "q-fc21f6a16fe2",
      "source": {
        "file": "6.凌云面试自查--项目问题.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "项目问题",
      "section": "4G",
      "number": null,
      "title": "PPP 网络层协商 (NCP) 是什么?",
      "stem": "PPP 网络层协商 (NCP) 是什么?",
      "prompt": "PPP 网络层协商 (NCP) 是什么?",
      "choices": [],
      "answer": {
        "display": "NCP 是一组网络控制协议，为不同三层协议完成启用和参数协商；IPv4 对应 IPCP，IPv6 常用 IPv6CP。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-5d1de0886a/section/6c9283ad63/q/q-fc21f6a16fe2",
      "parseWarnings": [],
      "searchText": "项目问题 4g ppp 网络层协商 (ncp) 是什么? ppp 网络层协商 (ncp) 是什么? ncp 是一组网络控制协议,为不同三层协议完成启用和参数协商;ipv4 对应 ipcp,ipv6 常用 ipv6cp。"
    },
    {
      "id": "q-dd1904a953d1",
      "source": {
        "file": "6.凌云面试自查--项目问题.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "项目问题",
      "section": "4G",
      "number": null,
      "title": "IPCP 控制协议是什么?",
      "stem": "IPCP 控制协议是什么?",
      "prompt": "IPCP 控制协议是什么?",
      "choices": [],
      "answer": {
        "display": "IPCP 是 PPP 的 IPv4 控制协议，用于协商 IPv4 地址、DNS 等参数；协商成功后才能在 PPP 链路上传 IPv4 数据。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-5d1de0886a/section/6c9283ad63/q/q-dd1904a953d1",
      "parseWarnings": [],
      "searchText": "项目问题 4g ipcp 控制协议是什么? ipcp 控制协议是什么? ipcp 是 ppp 的 ipv4 控制协议,用于协商 ipv4 地址、dns 等参数;协商成功后才能在 ppp 链路上传 ipv4 数据。"
    },
    {
      "id": "q-e447a87d856c",
      "source": {
        "file": "6.凌云面试自查--项目问题.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "项目问题",
      "section": "4G",
      "number": null,
      "title": "4G 模块 , 串口通信是谁和谁在通信 ?",
      "stem": "4G 模块 , 串口通信是谁和谁在通信 ?",
      "prompt": "4G 模块 , 串口通信是谁和谁在通信 ?",
      "choices": [],
      "answer": {
        "display": "通常是主控/开发板的 UART 控制器与 4G 模块的 UART 口通信；Linux 下应用通过对应 tty 设备节点读写，模块侧 AT 解析器返回响应和 URC。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-5d1de0886a/section/6c9283ad63/q/q-e447a87d856c",
      "parseWarnings": [],
      "searchText": "项目问题 4g 4g 模块 , 串口通信是谁和谁在通信 ? 4g 模块 , 串口通信是谁和谁在通信 ? 通常是主控/开发板的 uart 控制器与 4g 模块的 uart 口通信;linux 下应用通过对应 tty 设备节点读写,模块侧 at 解析器返回响应和 urc。"
    },
    {
      "id": "q-5611ae386cdc",
      "source": {
        "file": "6.凌云面试自查--项目问题.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "项目问题",
      "section": "4G",
      "number": null,
      "title": "封装串口函数中的封装是什么意思 ?",
      "stem": "封装串口函数中的封装是什么意思 ?",
      "prompt": "封装串口函数中的封装是什么意思 ?",
      "choices": [],
      "answer": {
        "display": "封装是把 open/termios/read/write、超时、完整帧接收、错误码、重试和并发保护藏在统一接口后，使上层只调用 send_command/read_response 等语义 API。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-5d1de0886a/section/6c9283ad63/q/q-5611ae386cdc",
      "parseWarnings": [],
      "searchText": "项目问题 4g 封装串口函数中的封装是什么意思 ? 封装串口函数中的封装是什么意思 ? 封装是把 open/termios/read/write、超时、完整帧接收、错误码、重试和并发保护藏在统一接口后,使上层只调用 send_command/read_response 等语义 api。"
    },
    {
      "id": "q-6a9b0d9cd4f4",
      "source": {
        "file": "6.凌云面试自查--项目问题.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "项目问题",
      "section": "4G",
      "number": null,
      "title": "AT 是什么的缩写 ? AT 是什么意思 ? 终端和 PC 之间通信是自 动做的吗 ?",
      "stem": "AT 是什么的缩写 ? AT 是什么意思 ? 终端和 PC 之间通信是自 动做的吗 ?\n( 开发板上面 /dev 下有一个节点 , 然后给这个设备节点发送指令 , 4G 模块对这个指令做解析 , 然后给一个反\n馈 , 代表什么意思 )",
      "prompt": "AT 是什么的缩写 ? AT 是什么意思 ? 终端和 PC 之间通信是自 动做的吗 ?\n( 开发板上面 /dev 下有一个节点 , 然后给这个设备节点发送指令 , 4G 模块对这个指令做解析 , 然后给一个反\n馈 , 代表什么意思 )",
      "choices": [],
      "answer": {
        "display": "AT 源自 Attention，用于唤起并控制调制解调器。通信不是自动完成：主机按手册通过串口发送命令和结束符，模块解析后返回 OK/ERROR、数据或异步 URC。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-5d1de0886a/section/6c9283ad63/q/q-6a9b0d9cd4f4",
      "parseWarnings": [],
      "searchText": "项目问题 4g at 是什么的缩写 ? at 是什么意思 ? 终端和 pc 之间通信是自 动做的吗 ? at 是什么的缩写 ? at 是什么意思 ? 终端和 pc 之间通信是自 动做的吗 ? ( 开发板上面 /dev 下有一个节点 , 然后给这个设备节点发送指令 , 4g 模块对这个指令做解析 , 然后给一个反 馈 , 代表什么意思 ) at 源自 attention,用于唤起并控制调制解调器。通信不是自动完成:主机按手册通过串口发送命令和结束符,模块解析后返回 ok/error、数据或异步 urc。"
    },
    {
      "id": "q-0a72e02d0321",
      "source": {
        "file": "6.凌云面试自查--项目问题.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "项目问题",
      "section": "4G",
      "number": null,
      "title": "如果 AT 要传一个二进制文件怎么办 ? 现在 AT 在传字符串 , 如 果传二进制文件怎么做 ?",
      "stem": "如果 AT 要传一个二进制文件怎么办 ? 现在 AT 在传字符串 , 如 果传二进制文件怎么做 ?",
      "prompt": "如果 AT 要传一个二进制文件怎么办 ? 现在 AT 在传字符串 , 如 果传二进制文件怎么做 ?",
      "choices": [],
      "answer": {
        "display": "按模块协议进入透明传输或使用“长度+原始字节”命令，缓冲区必须带显式长度，不能用 strlen/字符串结束符判断；处理分包、流控、超时和模块提示符。具体命令依模块手册。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-5d1de0886a/section/6c9283ad63/q/q-0a72e02d0321",
      "parseWarnings": [],
      "searchText": "项目问题 4g 如果 at 要传一个二进制文件怎么办 ? 现在 at 在传字符串 , 如 果传二进制文件怎么做 ? 如果 at 要传一个二进制文件怎么办 ? 现在 at 在传字符串 , 如 果传二进制文件怎么做 ? 按模块协议进入透明传输或使用“长度+原始字节”命令,缓冲区必须带显式长度,不能用 strlen/字符串结束符判断;处理分包、流控、超时和模块提示符。具体命令依模块手册。"
    },
    {
      "id": "q-6706daea4ebe",
      "source": {
        "file": "6.凌云面试自查--项目问题.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "项目问题",
      "section": "4G",
      "number": null,
      "title": "讲一讲 Lora, LoRa 的缩写是什么意思 ?",
      "stem": "讲一讲 Lora, LoRa 的缩写是什么意思 ?",
      "prompt": "讲一讲 Lora, LoRa 的缩写是什么意思 ?",
      "choices": [],
      "answer": {
        "display": "LoRa 是 Long Range，指低功耗远距离扩频调制；LoRa 主要是物理层，LoRaWAN 才定义网络接入、设备类别、安全和 MAC 层。不要把二者混为一个协议。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-5d1de0886a/section/6c9283ad63/q/q-6706daea4ebe",
      "parseWarnings": [],
      "searchText": "项目问题 4g 讲一讲 lora, lora 的缩写是什么意思 ? 讲一讲 lora, lora 的缩写是什么意思 ? lora 是 long range,指低功耗远距离扩频调制;lora 主要是物理层,lorawan 才定义网络接入、设备类别、安全和 mac 层。不要把二者混为一个协议。"
    },
    {
      "id": "q-06314a9644eb",
      "source": {
        "file": "6.凌云面试自查--项目问题.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "项目问题",
      "section": "4G",
      "number": null,
      "title": "你是怎么检测以太网和 WiFi 都连不上 ?",
      "stem": "你是怎么检测以太网和 WiFi 都连不上 ?",
      "prompt": "你是怎么检测以太网和 WiFi 都连不上 ?",
      "choices": [],
      "answer": {
        "display": "分层排查：网口 carrier/Wi-Fi 关联 → 接口是否有 IP → 路由/默认网关 → ping 网关 → ping 公网 IP → DNS 解析 → 应用端口。结合 ip addr/route、ethtool、iw、dmesg 和抓包定位。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-5d1de0886a/section/6c9283ad63/q/q-06314a9644eb",
      "parseWarnings": [],
      "searchText": "项目问题 4g 你是怎么检测以太网和 wifi 都连不上 ? 你是怎么检测以太网和 wifi 都连不上 ? 分层排查:网口 carrier/wi-fi 关联 → 接口是否有 ip → 路由/默认网关 → ping 网关 → ping 公网 ip → dns 解析 → 应用端口。结合 ip addr/route、ethtool、iw、dmesg 和抓包定位。"
    },
    {
      "id": "q-ba13401f793c",
      "source": {
        "file": "6.凌云面试自查--项目问题.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "项目问题",
      "section": "4G",
      "number": null,
      "title": "4G 模块是哪家的 ?",
      "stem": "4G 模块是哪家的 ?",
      "prompt": "4G 模块是哪家的 ?",
      "choices": [],
      "answer": {
        "display": "必须按真实项目回答模块厂商与型号，并说明选择依据、所用驱动/拨号方式和实际验证。资料本身没有给出型号，不能虚构。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-5d1de0886a/section/6c9283ad63/q/q-ba13401f793c",
      "parseWarnings": [],
      "searchText": "项目问题 4g 4g 模块是哪家的 ? 4g 模块是哪家的 ? 必须按真实项目回答模块厂商与型号,并说明选择依据、所用驱动/拨号方式和实际验证。资料本身没有给出型号,不能虚构。"
    },
    {
      "id": "q-8303ce85882d",
      "source": {
        "file": "6.凌云面试自查--项目问题.pdf",
        "page": 1,
        "anchor": null
      },
      "topic": "项目问题",
      "section": "4G",
      "number": null,
      "title": "最后拨号后是整个通信之后 , 是 AT 指令来通信 , 还是变成网 卡的设备 ?",
      "stem": "最后拨号后是整个通信之后 , 是 AT 指令来通信 , 还是变成网 卡的设备 ?",
      "prompt": "最后拨号后是整个通信之后 , 是 AT 指令来通信 , 还是变成网 卡的设备 ?",
      "choices": [],
      "answer": {
        "display": "拨号后通常出现网络接口并由内核协议栈正常收发 IP 数据，例如 PPP、QMI/MBIM、ECM/RNDIS；AT 口仍可保留用于注册状态、短信和配置，但业务数据一般不再逐条用 AT 字符串传。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-5d1de0886a/section/6c9283ad63/q/q-8303ce85882d",
      "parseWarnings": [],
      "searchText": "项目问题 4g 最后拨号后是整个通信之后 , 是 at 指令来通信 , 还是变成网 卡的设备 ? 最后拨号后是整个通信之后 , 是 at 指令来通信 , 还是变成网 卡的设备 ? 拨号后通常出现网络接口并由内核协议栈正常收发 ip 数据,例如 ppp、qmi/mbim、ecm/rndis;at 口仍可保留用于注册状态、短信和配置,但业务数据一般不再逐条用 at 字符串传。"
    },
    {
      "id": "q-82693bf2c3cb",
      "source": {
        "file": "6.凌云面试自查--项目问题.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "项目问题",
      "section": "NB-iot",
      "number": null,
      "title": "你查找串口的函数是怎么实现的?",
      "stem": "你查找串口的函数是怎么实现的?",
      "prompt": "你查找串口的函数是怎么实现的?",
      "choices": [],
      "answer": {
        "display": "在 Linux 可枚举 /dev/ttyUSB*、/dev/ttyACM* 并结合 sysfs/udev 的 VID、PID、接口号确认；逐个按 termios 打开后发送 AT 探测并校验响应，不能仅靠节点序号硬编码。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-5d1de0886a/section/9e4b3fc628/q/q-82693bf2c3cb",
      "parseWarnings": [],
      "searchText": "项目问题 nb-iot 你查找串口的函数是怎么实现的? 你查找串口的函数是怎么实现的? 在 linux 可枚举 /dev/ttyusb*、/dev/ttyacm* 并结合 sysfs/udev 的 vid、pid、接口号确认;逐个按 termios 打开后发送 at 探测并校验响应,不能仅靠节点序号硬编码。"
    },
    {
      "id": "q-7c5913c936d0",
      "source": {
        "file": "6.凌云面试自查--项目问题.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "项目问题",
      "section": "NB-iot",
      "number": null,
      "title": "说一下你的上报流程和都用了什么 AT 命令?",
      "stem": "说一下你的上报流程和都用了什么 AT 命令?",
      "prompt": "说一下你的上报流程和都用了什么 AT 命令?",
      "choices": [],
      "answer": {
        "display": "通用流程：检查 SIM/信号和网络注册，配置 APN/PDP，激活数据上下文，建立 socket 或 MQTT 连接，发送带序号/时间戳的数据并等待确认，失败按状态机退避重试。AT 命令必须按实际模块手册列出。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-5d1de0886a/section/9e4b3fc628/q/q-7c5913c936d0",
      "parseWarnings": [],
      "searchText": "项目问题 nb-iot 说一下你的上报流程和都用了什么 at 命令? 说一下你的上报流程和都用了什么 at 命令? 通用流程:检查 sim/信号和网络注册,配置 apn/pdp,激活数据上下文,建立 socket 或 mqtt 连接,发送带序号/时间戳的数据并等待确认,失败按状态机退避重试。at 命令必须按实际模块手册列出。"
    },
    {
      "id": "q-3dfe24bd9e90",
      "source": {
        "file": "6.凌云面试自查--项目问题.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "项目问题",
      "section": "NB-iot",
      "number": null,
      "title": "知道 PDP 吗?",
      "stem": "知道 PDP 吗?",
      "prompt": "知道 PDP 吗?",
      "choices": [],
      "answer": {
        "display": "PDP context 是蜂窝分组数据上下文，关联 APN、PDP 类型（IPv4/IPv6）、分配地址和 QoS；激活后终端才获得到数据网络的承载。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-5d1de0886a/section/9e4b3fc628/q/q-3dfe24bd9e90",
      "parseWarnings": [],
      "searchText": "项目问题 nb-iot 知道 pdp 吗? 知道 pdp 吗? pdp context 是蜂窝分组数据上下文,关联 apn、pdp 类型(ipv4/ipv6)、分配地址和 qos;激活后终端才获得到数据网络的承载。"
    },
    {
      "id": "q-7145c64bac9d",
      "source": {
        "file": "6.凌云面试自查--项目问题.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "项目问题",
      "section": "NB-iot",
      "number": null,
      "title": "封装串口函数中的封装是什么意思 ?",
      "stem": "封装串口函数中的封装是什么意思 ?",
      "prompt": "封装串口函数中的封装是什么意思 ?",
      "choices": [],
      "answer": {
        "display": "把串口配置、带长度读写、超时、缓存、完整响应解析、URC 分流和错误恢复封装成模块；上层只处理“执行命令/发送数据”的结果。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-5d1de0886a/section/9e4b3fc628/q/q-7145c64bac9d",
      "parseWarnings": [],
      "searchText": "项目问题 nb-iot 封装串口函数中的封装是什么意思 ? 封装串口函数中的封装是什么意思 ? 把串口配置、带长度读写、超时、缓存、完整响应解析、urc 分流和错误恢复封装成模块;上层只处理“执行命令/发送数据”的结果。"
    },
    {
      "id": "q-70f13a379067",
      "source": {
        "file": "6.凌云面试自查--项目问题.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "项目问题",
      "section": "NB-iot",
      "number": null,
      "title": "AT 是什么的缩写 ? AT 是什么意思 ? 终端和 PC 之间通信是自 动做的吗 ?",
      "stem": "AT 是什么的缩写 ? AT 是什么意思 ? 终端和 PC 之间通信是自 动做的吗 ?\n( 开发板上面 /dev 下有一个节点 , 然后给这个设备节点发送指令 , 4G 模块对这个指令做解析 , 然后给一个反\n馈 , 代表什么意思 )",
      "prompt": "AT 是什么的缩写 ? AT 是什么意思 ? 终端和 PC 之间通信是自 动做的吗 ?\n( 开发板上面 /dev 下有一个节点 , 然后给这个设备节点发送指令 , 4G 模块对这个指令做解析 , 然后给一个反\n馈 , 代表什么意思 )",
      "choices": [],
      "answer": {
        "display": "AT 是 Attention 命令集。主控必须显式发送命令，模块返回同步响应并可能异步上报 URC；需要接收线程或状态机正确区分二者。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-5d1de0886a/section/9e4b3fc628/q/q-70f13a379067",
      "parseWarnings": [],
      "searchText": "项目问题 nb-iot at 是什么的缩写 ? at 是什么意思 ? 终端和 pc 之间通信是自 动做的吗 ? at 是什么的缩写 ? at 是什么意思 ? 终端和 pc 之间通信是自 动做的吗 ? ( 开发板上面 /dev 下有一个节点 , 然后给这个设备节点发送指令 , 4g 模块对这个指令做解析 , 然后给一个反 馈 , 代表什么意思 ) at 是 attention 命令集。主控必须显式发送命令,模块返回同步响应并可能异步上报 urc;需要接收线程或状态机正确区分二者。"
    },
    {
      "id": "q-c680ef721886",
      "source": {
        "file": "6.凌云面试自查--项目问题.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "项目问题",
      "section": "NB-iot",
      "number": null,
      "title": "如果 AT 要传一个二进制文件怎么办 ? 现在 AT 在传字符串 , 如 果传二进制文件怎么做 ?",
      "stem": "如果 AT 要传一个二进制文件怎么办 ? 现在 AT 在传字符串 , 如 果传二进制文件怎么做 ?",
      "prompt": "如果 AT 要传一个二进制文件怎么办 ? 现在 AT 在传字符串 , 如 果传二进制文件怎么做 ?",
      "choices": [],
      "answer": {
        "display": "二进制数据要用显式长度和字节缓冲，按模块要求走透明模式或带长度发送命令；不能假设可打印字符，也不能被 0 字节截断。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-5d1de0886a/section/9e4b3fc628/q/q-c680ef721886",
      "parseWarnings": [],
      "searchText": "项目问题 nb-iot 如果 at 要传一个二进制文件怎么办 ? 现在 at 在传字符串 , 如 果传二进制文件怎么做 ? 如果 at 要传一个二进制文件怎么办 ? 现在 at 在传字符串 , 如 果传二进制文件怎么做 ? 二进制数据要用显式长度和字节缓冲,按模块要求走透明模式或带长度发送命令;不能假设可打印字符,也不能被 0 字节截断。"
    },
    {
      "id": "q-e865c4d6ecba",
      "source": {
        "file": "6.凌云面试自查--项目问题.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "项目问题",
      "section": "MQTT",
      "number": null,
      "title": "mqtt 的遗嘱机制,什么时候会触发遗嘱?",
      "stem": "mqtt 的遗嘱机制,什么时候会触发遗嘱?",
      "prompt": "mqtt 的遗嘱机制,什么时候会触发遗嘱?",
      "choices": [],
      "answer": {
        "display": "客户端在 CONNECT 中设置遗嘱主题、载荷、QoS 和 retain；当代理判断客户端非正常断线或 keepalive 超时，才代发遗嘱。客户端正常发送 DISCONNECT 时不会触发。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-5d1de0886a/section/c0dd2f70ab/q/q-e865c4d6ecba",
      "parseWarnings": [],
      "searchText": "项目问题 mqtt mqtt 的遗嘱机制,什么时候会触发遗嘱? mqtt 的遗嘱机制,什么时候会触发遗嘱? 客户端在 connect 中设置遗嘱主题、载荷、qos 和 retain;当代理判断客户端非正常断线或 keepalive 超时,才代发遗嘱。客户端正常发送 disconnect 时不会触发。"
    },
    {
      "id": "q-e693dc4e7bfa",
      "source": {
        "file": "6.凌云面试自查--项目问题.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "项目问题",
      "section": "MQTT",
      "number": null,
      "title": "项目在应用时出现了故障,比如数据传输不到怎么处理?",
      "stem": "项目在应用时出现了故障,比如数据传输不到怎么处理?",
      "prompt": "项目在应用时出现了故障,比如数据传输不到怎么处理?",
      "choices": [],
      "answer": {
        "display": "按链路、IP/路由/DNS、TCP、MQTT 会话、业务 ACK 分层定位；记录错误码和状态，抓包核对，检查 keepalive/QoS/订阅权限，并用有上限的指数退避重连，避免无脑高频重试。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-5d1de0886a/section/c0dd2f70ab/q/q-e693dc4e7bfa",
      "parseWarnings": [],
      "searchText": "项目问题 mqtt 项目在应用时出现了故障,比如数据传输不到怎么处理? 项目在应用时出现了故障,比如数据传输不到怎么处理? 按链路、ip/路由/dns、tcp、mqtt 会话、业务 ack 分层定位;记录错误码和状态,抓包核对,检查 keepalive/qos/订阅权限,并用有上限的指数退避重连,避免无脑高频重试。"
    },
    {
      "id": "q-71585129bbf9",
      "source": {
        "file": "6.凌云面试自查--项目问题.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "项目问题",
      "section": "MQTT",
      "number": null,
      "title": "mqtt 的实现流程(就是怎么发头部,怎么建立通信)?",
      "stem": "mqtt 的实现流程(就是怎么发头部,怎么建立通信)?",
      "prompt": "mqtt 的实现流程(就是怎么发头部,怎么建立通信)?",
      "choices": [],
      "answer": {
        "display": "先建 TCP（或 TLS），发送 CONNECT，收到 CONNACK 后再 SUBSCRIBE/PUBLISH。MQTT 报文由固定头、可变长度编码的 Remaining Length、可变头和载荷组成；QoS 1/2 还要按报文标识完成确认状态机。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-5d1de0886a/section/c0dd2f70ab/q/q-71585129bbf9",
      "parseWarnings": [],
      "searchText": "项目问题 mqtt mqtt 的实现流程(就是怎么发头部,怎么建立通信)? mqtt 的实现流程(就是怎么发头部,怎么建立通信)? 先建 tcp(或 tls),发送 connect,收到 connack 后再 subscribe/publish。mqtt 报文由固定头、可变长度编码的 remaining length、可变头和载荷组成;qos 1/2 还要按报文标识完成确认状态机。"
    },
    {
      "id": "q-a8ec4d290d3d",
      "source": {
        "file": "6.凌云面试自查--项目问题.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "项目问题",
      "section": "MQTT",
      "number": null,
      "title": "你了解过用 json 实现配置文件的解析吗? json 的嵌套使用 了解过吗?",
      "stem": "你了解过用 json 实现配置文件的解析吗? json 的嵌套使用 了解过吗?",
      "prompt": "你了解过用 json 实现配置文件的解析吗? json 的嵌套使用 了解过吗?",
      "choices": [],
      "answer": {
        "display": "JSON 嵌套用对象和数组递归表示。解析时先校验类型、必填字段、范围和深度，再提取；修改后序列化并采用临时文件+fsync+rename 原子替换，避免掉电损坏。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-5d1de0886a/section/c0dd2f70ab/q/q-a8ec4d290d3d",
      "parseWarnings": [],
      "searchText": "项目问题 mqtt 你了解过用 json 实现配置文件的解析吗? json 的嵌套使用 了解过吗? 你了解过用 json 实现配置文件的解析吗? json 的嵌套使用 了解过吗? json 嵌套用对象和数组递归表示。解析时先校验类型、必填字段、范围和深度,再提取;修改后序列化并采用临时文件+fsync+rename 原子替换,避免掉电损坏。"
    },
    {
      "id": "q-e6652801f9d5",
      "source": {
        "file": "6.凌云面试自查--项目问题.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "项目问题",
      "section": "MQTT",
      "number": null,
      "title": "iniparser 有哪些库 ? 所以没有研究里面的代码 . 问里面具体 的实现",
      "stem": "iniparser 有哪些库 ? 所以没有研究里面的代码 . 问里面具体 的实现",
      "prompt": "iniparser 有哪些库 ? 所以没有研究里面的代码 . 问里面具体 的实现",
      "choices": [],
      "answer": {
        "display": "常见 iniparser 把 INI 的 section:key 存进 dictionary/哈希表；解析器逐行去空白、跳过注释、识别 [section] 和 key=value，再提供 get/set/unset 与序列化接口。若没读过源码，应坦白并说明已理解到哪层。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-5d1de0886a/section/c0dd2f70ab/q/q-e6652801f9d5",
      "parseWarnings": [
        "章节切换前题面未以问号结束，需人工核对"
      ],
      "searchText": "项目问题 mqtt iniparser 有哪些库 ? 所以没有研究里面的代码 . 问里面具体 的实现 iniparser 有哪些库 ? 所以没有研究里面的代码 . 问里面具体 的实现 常见 iniparser 把 ini 的 section:key 存进 dictionary/哈希表;解析器逐行去空白、跳过注释、识别 [section] 和 key=value,再提供 get/set/unset 与序列化接口。若没读过源码,应坦白并说明已理解到哪层。"
    },
    {
      "id": "q-ea470db96628",
      "source": {
        "file": "6.凌云面试自查--项目问题.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "项目问题",
      "section": "上报温湿度",
      "number": null,
      "title": "你用的什么传感器?你的传感器是什么协议?时序是怎么 样的?",
      "stem": "你用的什么传感器?你的传感器是什么协议?时序是怎么 样的?",
      "prompt": "你用的什么传感器?你的传感器是什么协议?时序是怎么 样的?",
      "choices": [],
      "answer": {
        "display": "必须按真实器件回答。如果是 SHT20：它走 I2C，主机发送测量命令，等待转换后读取 2 字节原始值和 CRC，再按公式换算温湿度；只有独立改动、编译并上板验证后才把它表述为项目能力。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-5d1de0886a/section/effe1a2ddc/q/q-ea470db96628",
      "parseWarnings": [],
      "searchText": "项目问题 上报温湿度 你用的什么传感器?你的传感器是什么协议?时序是怎么 样的? 你用的什么传感器?你的传感器是什么协议?时序是怎么 样的? 必须按真实器件回答。如果是 sht20:它走 i2c,主机发送测量命令,等待转换后读取 2 字节原始值和 crc,再按公式换算温湿度;只有独立改动、编译并上板验证后才把它表述为项目能力。"
    },
    {
      "id": "q-6893800533d0",
      "source": {
        "file": "6.凌云面试自查--项目问题.pdf",
        "page": 2,
        "anchor": null
      },
      "topic": "项目问题",
      "section": "上报温湿度",
      "number": null,
      "title": "你上报的哪个云端,上报流程是什么?",
      "stem": "你上报的哪个云端,上报流程是什么?",
      "prompt": "你上报的哪个云端,上报流程是什么?",
      "choices": [],
      "answer": {
        "display": "按真实云端和协议回答：采集 → 校验/换算 → 组帧（JSON/二进制）→ 建链鉴权 → 上报 → 等待业务确认 → 失败缓存重试。资料没有给出云平台，不能虚构。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-5d1de0886a/section/effe1a2ddc/q/q-6893800533d0",
      "parseWarnings": [],
      "searchText": "项目问题 上报温湿度 你上报的哪个云端,上报流程是什么? 你上报的哪个云端,上报流程是什么? 按真实云端和协议回答:采集 → 校验/换算 → 组帧(json/二进制)→ 建链鉴权 → 上报 → 等待业务确认 → 失败缓存重试。资料没有给出云平台,不能虚构。"
    },
    {
      "id": "q-c31353d553bc",
      "source": {
        "file": "6.凌云面试自查--项目问题.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "项目问题",
      "section": "上报温湿度",
      "number": null,
      "title": "socket 流程是什么?( C/S 模型)",
      "stem": "socket 流程是什么?( C/S 模型)",
      "prompt": "socket 流程是什么?( C/S 模型)",
      "choices": [],
      "answer": {
        "display": "TCP 服务端：socket→setsockopt→bind→listen→accept→recv/send→close；客户端：socket→connect→recv/send→close。UDP 使用 bind 后 sendto/recvfrom，无 listen/accept/connect 握手要求。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-5d1de0886a/section/effe1a2ddc/q/q-c31353d553bc",
      "parseWarnings": [],
      "searchText": "项目问题 上报温湿度 socket 流程是什么?( c/s 模型) socket 流程是什么?( c/s 模型) tcp 服务端:socket→setsockopt→bind→listen→accept→recv/send→close;客户端:socket→connect→recv/send→close。udp 使用 bind 后 sendto/recvfrom,无 listen/accept/connect 握手要求。"
    },
    {
      "id": "q-edff38f39a11",
      "source": {
        "file": "6.凌云面试自查--项目问题.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "项目问题",
      "section": "上报温湿度",
      "number": null,
      "title": "如果 socket 突然中断,你是怎么处理的?",
      "stem": "如果 socket 突然中断,你是怎么处理的?",
      "prompt": "如果 socket 突然中断,你是怎么处理的?",
      "choices": [],
      "answer": {
        "display": "把连接管理做成状态机：检测 recv=0、错误、心跳/业务超时，关闭旧 fd，清理半包状态，按指数退避重新解析地址并连接；重连后恢复鉴权/订阅并对未确认消息去重重发。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-5d1de0886a/section/effe1a2ddc/q/q-edff38f39a11",
      "parseWarnings": [],
      "searchText": "项目问题 上报温湿度 如果 socket 突然中断,你是怎么处理的? 如果 socket 突然中断,你是怎么处理的? 把连接管理做成状态机:检测 recv=0、错误、心跳/业务超时,关闭旧 fd,清理半包状态,按指数退避重新解析地址并连接;重连后恢复鉴权/订阅并对未确认消息去重重发。"
    },
    {
      "id": "q-b2f0eb97537d",
      "source": {
        "file": "6.凌云面试自查--项目问题.pdf",
        "page": 3,
        "anchor": null
      },
      "topic": "项目问题",
      "section": "上报温湿度",
      "number": null,
      "title": "假如现没网,你怎么存数据?",
      "stem": "假如现没网,你怎么存数据?",
      "prompt": "假如现没网,你怎么存数据?",
      "choices": [],
      "answer": {
        "display": "建立有界持久队列，记录时间戳、序号、载荷和校验；可用追加日志、SQLite 或 Flash 环形区。联网后按序补传并在服务端确认后删除，同时设置容量、过期和掉电一致性策略。",
        "origin": "supplemental",
        "sourceDisplay": null
      },
      "explanation": "",
      "related": "",
      "grading": {
        "mode": "self",
        "accepted": []
      },
      "route": "#/doc/doc-5d1de0886a/section/effe1a2ddc/q/q-b2f0eb97537d",
      "parseWarnings": [],
      "searchText": "项目问题 上报温湿度 假如现没网,你怎么存数据? 假如现没网,你怎么存数据? 建立有界持久队列,记录时间戳、序号、载荷和校验;可用追加日志、sqlite 或 flash 环形区。联网后按序补传并在服务端确认后删除,同时设置容量、过期和掉电一致性策略。"
    }
  ]
};
