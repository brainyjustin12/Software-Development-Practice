export type MCQ = { id: string; prompt: string; options: string[]; answerIndex: number; explanation: string };
export type OpenEnded = { id: string; kind: 'descriptive' | 'code'; prompt: string; sampleAnswer: string; markingGuide: string };
export type Subject = { slug: string; name: string; shortName: string; description: string; themeColor: string; multipleChoice: MCQ[]; openEnded: OpenEnded[] };

export const subjects: Subject[] = [
  {
    "slug": "algorithm-programming-fundamentals",
    "name": "Algorithm and Programming Fundamentals",
    "shortName": "APF",
    "description": "Logic building, flow control, data types, algorithms, pseudocode, and core programming concepts.",
    "themeColor": "#2563eb",
    "multipleChoice": [
      {
        "id": "algorithm-programming-fundamentals-mcq-1",
        "prompt": "What best defines algorithm?",
        "options": [
          "a finite sequence of ordered steps used to solve a problem",
          "a tool mainly used for flowchart",
          "a concept mainly concerned with pseudocode",
          "an item best described as variable"
        ],
        "answerIndex": 0,
        "explanation": "It should be clear, ordered, and finite"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-2",
        "prompt": "Which option is the best example of algorithm?",
        "options": [
          "writing step-by-step instructions before coding",
          "using flowchart instead of planning logic",
          "avoiding pseudocode completely",
          "treating variable as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It should be clear, ordered, and finite"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-3",
        "prompt": "Which statement about algorithm is correct?",
        "options": [
          "It should be clear, ordered, and finite",
          "algorithm is mainly used to replace every other topic in the subject",
          "algorithm is only relevant after deployment and never during learning",
          "algorithm always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a finite sequence of ordered steps used to solve a problem"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-4",
        "prompt": "A learner is writing step-by-step instructions before coding. Which concept is most relevant?",
        "options": [
          "algorithm",
          "flowchart",
          "pseudocode",
          "variable"
        ],
        "answerIndex": 0,
        "explanation": "a finite sequence of ordered steps used to solve a problem"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-5",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "algorithm — a finite sequence of ordered steps used to solve a problem",
          "flowchart — a finite sequence of ordered steps used to solve a problem",
          "pseudocode — a finite sequence of ordered steps used to solve a problem",
          "variable — a finite sequence of ordered steps used to solve a problem"
        ],
        "answerIndex": 0,
        "explanation": "It should be clear, ordered, and finite"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-6",
        "prompt": "What best defines flowchart?",
        "options": [
          "a diagram that uses symbols and arrows to show the logic of an algorithm",
          "a tool mainly used for algorithm",
          "a concept mainly concerned with pseudocode",
          "an item best described as variable"
        ],
        "answerIndex": 0,
        "explanation": "It helps visualize control flow"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-7",
        "prompt": "Which option is the best example of flowchart?",
        "options": [
          "drawing a process with start, decision, and output symbols",
          "using algorithm instead of planning logic",
          "avoiding pseudocode completely",
          "treating variable as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It helps visualize control flow"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-8",
        "prompt": "Which statement about flowchart is correct?",
        "options": [
          "It helps visualize control flow",
          "flowchart is mainly used to replace every other topic in the subject",
          "flowchart is only relevant after deployment and never during learning",
          "flowchart always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a diagram that uses symbols and arrows to show the logic of an algorithm"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-9",
        "prompt": "A learner is drawing a process with start, decision, and output symbols. Which concept is most relevant?",
        "options": [
          "flowchart",
          "algorithm",
          "pseudocode",
          "variable"
        ],
        "answerIndex": 0,
        "explanation": "a diagram that uses symbols and arrows to show the logic of an algorithm"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-10",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "flowchart — a diagram that uses symbols and arrows to show the logic of an algorithm",
          "algorithm — a diagram that uses symbols and arrows to show the logic of an algorithm",
          "pseudocode — a diagram that uses symbols and arrows to show the logic of an algorithm",
          "variable — a diagram that uses symbols and arrows to show the logic of an algorithm"
        ],
        "answerIndex": 0,
        "explanation": "It helps visualize control flow"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-11",
        "prompt": "What best defines pseudocode?",
        "options": [
          "a language-independent description of program logic written in structured plain language",
          "a tool mainly used for algorithm",
          "a concept mainly concerned with flowchart",
          "an item best described as variable"
        ],
        "answerIndex": 0,
        "explanation": "It focuses on logic rather than exact syntax"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-12",
        "prompt": "Which option is the best example of pseudocode?",
        "options": [
          "outlining IF, WHILE, and INPUT steps before implementation",
          "using algorithm instead of planning logic",
          "avoiding flowchart completely",
          "treating variable as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It focuses on logic rather than exact syntax"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-13",
        "prompt": "Which statement about pseudocode is correct?",
        "options": [
          "It focuses on logic rather than exact syntax",
          "pseudocode is mainly used to replace every other topic in the subject",
          "pseudocode is only relevant after deployment and never during learning",
          "pseudocode always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a language-independent description of program logic written in structured plain language"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-14",
        "prompt": "A learner is outlining IF, WHILE, and INPUT steps before implementation. Which concept is most relevant?",
        "options": [
          "pseudocode",
          "algorithm",
          "flowchart",
          "variable"
        ],
        "answerIndex": 0,
        "explanation": "a language-independent description of program logic written in structured plain language"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-15",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "pseudocode — a language-independent description of program logic written in structured plain language",
          "algorithm — a language-independent description of program logic written in structured plain language",
          "flowchart — a language-independent description of program logic written in structured plain language",
          "variable — a language-independent description of program logic written in structured plain language"
        ],
        "answerIndex": 0,
        "explanation": "It focuses on logic rather than exact syntax"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-16",
        "prompt": "What best defines variable?",
        "options": [
          "a named memory location used to store a value that may change",
          "a tool mainly used for algorithm",
          "a concept mainly concerned with flowchart",
          "an item best described as pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "Variables should be meaningful and initialized properly"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-17",
        "prompt": "Which option is the best example of variable?",
        "options": [
          "saving a learner's score in a program",
          "using algorithm instead of planning logic",
          "avoiding flowchart completely",
          "treating pseudocode as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Variables should be meaningful and initialized properly"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-18",
        "prompt": "Which statement about variable is correct?",
        "options": [
          "Variables should be meaningful and initialized properly",
          "variable is mainly used to replace every other topic in the subject",
          "variable is only relevant after deployment and never during learning",
          "variable always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a named memory location used to store a value that may change"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-19",
        "prompt": "A learner is saving a learner's score in a program. Which concept is most relevant?",
        "options": [
          "variable",
          "algorithm",
          "flowchart",
          "pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "a named memory location used to store a value that may change"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-20",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "variable — a named memory location used to store a value that may change",
          "algorithm — a named memory location used to store a value that may change",
          "flowchart — a named memory location used to store a value that may change",
          "pseudocode — a named memory location used to store a value that may change"
        ],
        "answerIndex": 0,
        "explanation": "Variables should be meaningful and initialized properly"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-21",
        "prompt": "What best defines constant?",
        "options": [
          "a named value that does not change during program execution",
          "a tool mainly used for algorithm",
          "a concept mainly concerned with flowchart",
          "an item best described as pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "Use constants for fixed values"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-22",
        "prompt": "Which option is the best example of constant?",
        "options": [
          "defining VAT_RATE once and reusing it",
          "using algorithm instead of planning logic",
          "avoiding flowchart completely",
          "treating pseudocode as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Use constants for fixed values"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-23",
        "prompt": "Which statement about constant is correct?",
        "options": [
          "Use constants for fixed values",
          "constant is mainly used to replace every other topic in the subject",
          "constant is only relevant after deployment and never during learning",
          "constant always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a named value that does not change during program execution"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-24",
        "prompt": "A learner is defining VAT_RATE once and reusing it. Which concept is most relevant?",
        "options": [
          "constant",
          "algorithm",
          "flowchart",
          "pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "a named value that does not change during program execution"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-25",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "constant — a named value that does not change during program execution",
          "algorithm — a named value that does not change during program execution",
          "flowchart — a named value that does not change during program execution",
          "pseudocode — a named value that does not change during program execution"
        ],
        "answerIndex": 0,
        "explanation": "Use constants for fixed values"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-26",
        "prompt": "What best defines integer data type?",
        "options": [
          "a data type used to store whole numbers without decimals",
          "a tool mainly used for algorithm",
          "a concept mainly concerned with flowchart",
          "an item best described as pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "Integers exclude fractional parts"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-27",
        "prompt": "Which option is the best example of integer data type?",
        "options": [
          "storing age or quantity of books",
          "using algorithm instead of planning logic",
          "avoiding flowchart completely",
          "treating pseudocode as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Integers exclude fractional parts"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-28",
        "prompt": "Which statement about integer data type is correct?",
        "options": [
          "Integers exclude fractional parts",
          "integer data type is mainly used to replace every other topic in the subject",
          "integer data type is only relevant after deployment and never during learning",
          "integer data type always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a data type used to store whole numbers without decimals"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-29",
        "prompt": "A learner is storing age or quantity of books. Which concept is most relevant?",
        "options": [
          "integer data type",
          "algorithm",
          "flowchart",
          "pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "a data type used to store whole numbers without decimals"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-30",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "integer data type — a data type used to store whole numbers without decimals",
          "algorithm — a data type used to store whole numbers without decimals",
          "flowchart — a data type used to store whole numbers without decimals",
          "pseudocode — a data type used to store whole numbers without decimals"
        ],
        "answerIndex": 0,
        "explanation": "Integers exclude fractional parts"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-31",
        "prompt": "What best defines float data type?",
        "options": [
          "a data type used to store numbers with decimal points",
          "a tool mainly used for algorithm",
          "a concept mainly concerned with flowchart",
          "an item best described as pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "Floats support fractional values"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-32",
        "prompt": "Which option is the best example of float data type?",
        "options": [
          "storing 12.5 kilograms",
          "using algorithm instead of planning logic",
          "avoiding flowchart completely",
          "treating pseudocode as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Floats support fractional values"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-33",
        "prompt": "Which statement about float data type is correct?",
        "options": [
          "Floats support fractional values",
          "float data type is mainly used to replace every other topic in the subject",
          "float data type is only relevant after deployment and never during learning",
          "float data type always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a data type used to store numbers with decimal points"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-34",
        "prompt": "A learner is storing 12.5 kilograms. Which concept is most relevant?",
        "options": [
          "float data type",
          "algorithm",
          "flowchart",
          "pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "a data type used to store numbers with decimal points"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-35",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "float data type — a data type used to store numbers with decimal points",
          "algorithm — a data type used to store numbers with decimal points",
          "flowchart — a data type used to store numbers with decimal points",
          "pseudocode — a data type used to store numbers with decimal points"
        ],
        "answerIndex": 0,
        "explanation": "Floats support fractional values"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-36",
        "prompt": "What best defines string data type?",
        "options": [
          "a data type used to store text",
          "a tool mainly used for algorithm",
          "a concept mainly concerned with flowchart",
          "an item best described as pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "Strings are sequences of characters"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-37",
        "prompt": "Which option is the best example of string data type?",
        "options": [
          "saving a student's name",
          "using algorithm instead of planning logic",
          "avoiding flowchart completely",
          "treating pseudocode as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Strings are sequences of characters"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-38",
        "prompt": "Which statement about string data type is correct?",
        "options": [
          "Strings are sequences of characters",
          "string data type is mainly used to replace every other topic in the subject",
          "string data type is only relevant after deployment and never during learning",
          "string data type always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a data type used to store text"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-39",
        "prompt": "A learner is saving a student's name. Which concept is most relevant?",
        "options": [
          "string data type",
          "algorithm",
          "flowchart",
          "pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "a data type used to store text"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-40",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "string data type — a data type used to store text",
          "algorithm — a data type used to store text",
          "flowchart — a data type used to store text",
          "pseudocode — a data type used to store text"
        ],
        "answerIndex": 0,
        "explanation": "Strings are sequences of characters"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-41",
        "prompt": "What best defines boolean data type?",
        "options": [
          "a data type that stores TRUE or FALSE",
          "a tool mainly used for algorithm",
          "a concept mainly concerned with flowchart",
          "an item best described as pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "Boolean values drive decisions"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-42",
        "prompt": "Which option is the best example of boolean data type?",
        "options": [
          "checking whether a user is logged in",
          "using algorithm instead of planning logic",
          "avoiding flowchart completely",
          "treating pseudocode as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Boolean values drive decisions"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-43",
        "prompt": "Which statement about boolean data type is correct?",
        "options": [
          "Boolean values drive decisions",
          "boolean data type is mainly used to replace every other topic in the subject",
          "boolean data type is only relevant after deployment and never during learning",
          "boolean data type always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a data type that stores TRUE or FALSE"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-44",
        "prompt": "A learner is checking whether a user is logged in. Which concept is most relevant?",
        "options": [
          "boolean data type",
          "algorithm",
          "flowchart",
          "pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "a data type that stores TRUE or FALSE"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-45",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "boolean data type — a data type that stores TRUE or FALSE",
          "algorithm — a data type that stores TRUE or FALSE",
          "flowchart — a data type that stores TRUE or FALSE",
          "pseudocode — a data type that stores TRUE or FALSE"
        ],
        "answerIndex": 0,
        "explanation": "Boolean values drive decisions"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-46",
        "prompt": "What best defines operator?",
        "options": [
          "a symbol used to perform an action on one or more operands",
          "a tool mainly used for algorithm",
          "a concept mainly concerned with flowchart",
          "an item best described as pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "Operators can be arithmetic, relational, logical, and more"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-47",
        "prompt": "Which option is the best example of operator?",
        "options": [
          "using + to add two marks",
          "using algorithm instead of planning logic",
          "avoiding flowchart completely",
          "treating pseudocode as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Operators can be arithmetic, relational, logical, and more"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-48",
        "prompt": "Which statement about operator is correct?",
        "options": [
          "Operators can be arithmetic, relational, logical, and more",
          "operator is mainly used to replace every other topic in the subject",
          "operator is only relevant after deployment and never during learning",
          "operator always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a symbol used to perform an action on one or more operands"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-49",
        "prompt": "A learner is using + to add two marks. Which concept is most relevant?",
        "options": [
          "operator",
          "algorithm",
          "flowchart",
          "pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "a symbol used to perform an action on one or more operands"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-50",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "operator — a symbol used to perform an action on one or more operands",
          "algorithm — a symbol used to perform an action on one or more operands",
          "flowchart — a symbol used to perform an action on one or more operands",
          "pseudocode — a symbol used to perform an action on one or more operands"
        ],
        "answerIndex": 0,
        "explanation": "Operators can be arithmetic, relational, logical, and more"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-51",
        "prompt": "What best defines arithmetic operator?",
        "options": [
          "an operator used for calculations such as addition and multiplication",
          "a tool mainly used for algorithm",
          "a concept mainly concerned with flowchart",
          "an item best described as pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "Examples include +, -, *, /, %"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-52",
        "prompt": "Which option is the best example of arithmetic operator?",
        "options": [
          "using * to calculate total price",
          "using algorithm instead of planning logic",
          "avoiding flowchart completely",
          "treating pseudocode as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Examples include +, -, *, /, %"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-53",
        "prompt": "Which statement about arithmetic operator is correct?",
        "options": [
          "Examples include +, -, *, /, %",
          "arithmetic operator is mainly used to replace every other topic in the subject",
          "arithmetic operator is only relevant after deployment and never during learning",
          "arithmetic operator always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "an operator used for calculations such as addition and multiplication"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-54",
        "prompt": "A learner is using * to calculate total price. Which concept is most relevant?",
        "options": [
          "arithmetic operator",
          "algorithm",
          "flowchart",
          "pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "an operator used for calculations such as addition and multiplication"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-55",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "arithmetic operator — an operator used for calculations such as addition and multiplication",
          "algorithm — an operator used for calculations such as addition and multiplication",
          "flowchart — an operator used for calculations such as addition and multiplication",
          "pseudocode — an operator used for calculations such as addition and multiplication"
        ],
        "answerIndex": 0,
        "explanation": "Examples include +, -, *, /, %"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-56",
        "prompt": "What best defines relational operator?",
        "options": [
          "an operator used to compare two values",
          "a tool mainly used for algorithm",
          "a concept mainly concerned with flowchart",
          "an item best described as pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "Comparison results are usually boolean"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-57",
        "prompt": "Which option is the best example of relational operator?",
        "options": [
          "checking whether score >= 50",
          "using algorithm instead of planning logic",
          "avoiding flowchart completely",
          "treating pseudocode as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Comparison results are usually boolean"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-58",
        "prompt": "Which statement about relational operator is correct?",
        "options": [
          "Comparison results are usually boolean",
          "relational operator is mainly used to replace every other topic in the subject",
          "relational operator is only relevant after deployment and never during learning",
          "relational operator always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "an operator used to compare two values"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-59",
        "prompt": "A learner is checking whether score >= 50. Which concept is most relevant?",
        "options": [
          "relational operator",
          "algorithm",
          "flowchart",
          "pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "an operator used to compare two values"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-60",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "relational operator — an operator used to compare two values",
          "algorithm — an operator used to compare two values",
          "flowchart — an operator used to compare two values",
          "pseudocode — an operator used to compare two values"
        ],
        "answerIndex": 0,
        "explanation": "Comparison results are usually boolean"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-61",
        "prompt": "What best defines logical operator?",
        "options": [
          "an operator used to combine or invert conditions",
          "a tool mainly used for algorithm",
          "a concept mainly concerned with flowchart",
          "an item best described as pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "Examples include AND, OR, NOT"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-62",
        "prompt": "Which option is the best example of logical operator?",
        "options": [
          "using AND to check username and password validity",
          "using algorithm instead of planning logic",
          "avoiding flowchart completely",
          "treating pseudocode as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Examples include AND, OR, NOT"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-63",
        "prompt": "Which statement about logical operator is correct?",
        "options": [
          "Examples include AND, OR, NOT",
          "logical operator is mainly used to replace every other topic in the subject",
          "logical operator is only relevant after deployment and never during learning",
          "logical operator always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "an operator used to combine or invert conditions"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-64",
        "prompt": "A learner is using AND to check username and password validity. Which concept is most relevant?",
        "options": [
          "logical operator",
          "algorithm",
          "flowchart",
          "pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "an operator used to combine or invert conditions"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-65",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "logical operator — an operator used to combine or invert conditions",
          "algorithm — an operator used to combine or invert conditions",
          "flowchart — an operator used to combine or invert conditions",
          "pseudocode — an operator used to combine or invert conditions"
        ],
        "answerIndex": 0,
        "explanation": "Examples include AND, OR, NOT"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-66",
        "prompt": "What best defines assignment operator?",
        "options": [
          "an operator used to assign a value to a variable",
          "a tool mainly used for algorithm",
          "a concept mainly concerned with flowchart",
          "an item best described as pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "The equals sign often performs assignment"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-67",
        "prompt": "Which option is the best example of assignment operator?",
        "options": [
          "setting total = price * quantity",
          "using algorithm instead of planning logic",
          "avoiding flowchart completely",
          "treating pseudocode as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "The equals sign often performs assignment"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-68",
        "prompt": "Which statement about assignment operator is correct?",
        "options": [
          "The equals sign often performs assignment",
          "assignment operator is mainly used to replace every other topic in the subject",
          "assignment operator is only relevant after deployment and never during learning",
          "assignment operator always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "an operator used to assign a value to a variable"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-69",
        "prompt": "A learner is setting total = price * quantity. Which concept is most relevant?",
        "options": [
          "assignment operator",
          "algorithm",
          "flowchart",
          "pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "an operator used to assign a value to a variable"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-70",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "assignment operator — an operator used to assign a value to a variable",
          "algorithm — an operator used to assign a value to a variable",
          "flowchart — an operator used to assign a value to a variable",
          "pseudocode — an operator used to assign a value to a variable"
        ],
        "answerIndex": 0,
        "explanation": "The equals sign often performs assignment"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-71",
        "prompt": "What best defines selection structure?",
        "options": [
          "a control structure that chooses between alternatives based on a condition",
          "a tool mainly used for algorithm",
          "a concept mainly concerned with flowchart",
          "an item best described as pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "Selection changes the program path"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-72",
        "prompt": "Which option is the best example of selection structure?",
        "options": [
          "using IF...ELSE to determine pass or fail",
          "using algorithm instead of planning logic",
          "avoiding flowchart completely",
          "treating pseudocode as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Selection changes the program path"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-73",
        "prompt": "Which statement about selection structure is correct?",
        "options": [
          "Selection changes the program path",
          "selection structure is mainly used to replace every other topic in the subject",
          "selection structure is only relevant after deployment and never during learning",
          "selection structure always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a control structure that chooses between alternatives based on a condition"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-74",
        "prompt": "A learner is using IF...ELSE to determine pass or fail. Which concept is most relevant?",
        "options": [
          "selection structure",
          "algorithm",
          "flowchart",
          "pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "a control structure that chooses between alternatives based on a condition"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-75",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "selection structure — a control structure that chooses between alternatives based on a condition",
          "algorithm — a control structure that chooses between alternatives based on a condition",
          "flowchart — a control structure that chooses between alternatives based on a condition",
          "pseudocode — a control structure that chooses between alternatives based on a condition"
        ],
        "answerIndex": 0,
        "explanation": "Selection changes the program path"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-76",
        "prompt": "What best defines iteration structure?",
        "options": [
          "a control structure that repeats statements while a condition holds",
          "a tool mainly used for algorithm",
          "a concept mainly concerned with flowchart",
          "an item best described as pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "Iteration avoids repeated code"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-77",
        "prompt": "Which option is the best example of iteration structure?",
        "options": [
          "using a loop to print 1 to 10",
          "using algorithm instead of planning logic",
          "avoiding flowchart completely",
          "treating pseudocode as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Iteration avoids repeated code"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-78",
        "prompt": "Which statement about iteration structure is correct?",
        "options": [
          "Iteration avoids repeated code",
          "iteration structure is mainly used to replace every other topic in the subject",
          "iteration structure is only relevant after deployment and never during learning",
          "iteration structure always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a control structure that repeats statements while a condition holds"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-79",
        "prompt": "A learner is using a loop to print 1 to 10. Which concept is most relevant?",
        "options": [
          "iteration structure",
          "algorithm",
          "flowchart",
          "pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "a control structure that repeats statements while a condition holds"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-80",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "iteration structure — a control structure that repeats statements while a condition holds",
          "algorithm — a control structure that repeats statements while a condition holds",
          "flowchart — a control structure that repeats statements while a condition holds",
          "pseudocode — a control structure that repeats statements while a condition holds"
        ],
        "answerIndex": 0,
        "explanation": "Iteration avoids repeated code"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-81",
        "prompt": "What best defines sequence structure?",
        "options": [
          "a control structure where instructions are executed in order",
          "a tool mainly used for algorithm",
          "a concept mainly concerned with flowchart",
          "an item best described as pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "It is the simplest control structure"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-82",
        "prompt": "Which option is the best example of sequence structure?",
        "options": [
          "input mark, process grade, display result",
          "using algorithm instead of planning logic",
          "avoiding flowchart completely",
          "treating pseudocode as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It is the simplest control structure"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-83",
        "prompt": "Which statement about sequence structure is correct?",
        "options": [
          "It is the simplest control structure",
          "sequence structure is mainly used to replace every other topic in the subject",
          "sequence structure is only relevant after deployment and never during learning",
          "sequence structure always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a control structure where instructions are executed in order"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-84",
        "prompt": "A learner is input mark, process grade, display result. Which concept is most relevant?",
        "options": [
          "sequence structure",
          "algorithm",
          "flowchart",
          "pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "a control structure where instructions are executed in order"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-85",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "sequence structure — a control structure where instructions are executed in order",
          "algorithm — a control structure where instructions are executed in order",
          "flowchart — a control structure where instructions are executed in order",
          "pseudocode — a control structure where instructions are executed in order"
        ],
        "answerIndex": 0,
        "explanation": "It is the simplest control structure"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-86",
        "prompt": "What best defines if statement?",
        "options": [
          "a selection statement that runs code when a condition is true",
          "a tool mainly used for algorithm",
          "a concept mainly concerned with flowchart",
          "an item best described as pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "It may exist with or without else"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-87",
        "prompt": "Which option is the best example of if statement?",
        "options": [
          "showing 'Pass' when score >= 50",
          "using algorithm instead of planning logic",
          "avoiding flowchart completely",
          "treating pseudocode as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It may exist with or without else"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-88",
        "prompt": "Which statement about if statement is correct?",
        "options": [
          "It may exist with or without else",
          "if statement is mainly used to replace every other topic in the subject",
          "if statement is only relevant after deployment and never during learning",
          "if statement always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a selection statement that runs code when a condition is true"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-89",
        "prompt": "A learner is showing 'Pass' when score >= 50. Which concept is most relevant?",
        "options": [
          "if statement",
          "algorithm",
          "flowchart",
          "pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "a selection statement that runs code when a condition is true"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-90",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "if statement — a selection statement that runs code when a condition is true",
          "algorithm — a selection statement that runs code when a condition is true",
          "flowchart — a selection statement that runs code when a condition is true",
          "pseudocode — a selection statement that runs code when a condition is true"
        ],
        "answerIndex": 0,
        "explanation": "It may exist with or without else"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-91",
        "prompt": "What best defines nested if?",
        "options": [
          "an if statement placed inside another if statement",
          "a tool mainly used for algorithm",
          "a concept mainly concerned with flowchart",
          "an item best described as pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "Useful for multi-level decisions"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-92",
        "prompt": "Which option is the best example of nested if?",
        "options": [
          "checking admission only after a student passes",
          "using algorithm instead of planning logic",
          "avoiding flowchart completely",
          "treating pseudocode as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Useful for multi-level decisions"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-93",
        "prompt": "Which statement about nested if is correct?",
        "options": [
          "Useful for multi-level decisions",
          "nested if is mainly used to replace every other topic in the subject",
          "nested if is only relevant after deployment and never during learning",
          "nested if always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "an if statement placed inside another if statement"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-94",
        "prompt": "A learner is checking admission only after a student passes. Which concept is most relevant?",
        "options": [
          "nested if",
          "algorithm",
          "flowchart",
          "pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "an if statement placed inside another if statement"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-95",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "nested if — an if statement placed inside another if statement",
          "algorithm — an if statement placed inside another if statement",
          "flowchart — an if statement placed inside another if statement",
          "pseudocode — an if statement placed inside another if statement"
        ],
        "answerIndex": 0,
        "explanation": "Useful for multi-level decisions"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-96",
        "prompt": "What best defines switch statement?",
        "options": [
          "a multi-way selection statement based on matching cases",
          "a tool mainly used for algorithm",
          "a concept mainly concerned with flowchart",
          "an item best described as pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "It simplifies many equality checks"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-97",
        "prompt": "Which option is the best example of switch statement?",
        "options": [
          "displaying day names for numbers 1 to 7",
          "using algorithm instead of planning logic",
          "avoiding flowchart completely",
          "treating pseudocode as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It simplifies many equality checks"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-98",
        "prompt": "Which statement about switch statement is correct?",
        "options": [
          "It simplifies many equality checks",
          "switch statement is mainly used to replace every other topic in the subject",
          "switch statement is only relevant after deployment and never during learning",
          "switch statement always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a multi-way selection statement based on matching cases"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-99",
        "prompt": "A learner is displaying day names for numbers 1 to 7. Which concept is most relevant?",
        "options": [
          "switch statement",
          "algorithm",
          "flowchart",
          "pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "a multi-way selection statement based on matching cases"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-100",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "switch statement — a multi-way selection statement based on matching cases",
          "algorithm — a multi-way selection statement based on matching cases",
          "flowchart — a multi-way selection statement based on matching cases",
          "pseudocode — a multi-way selection statement based on matching cases"
        ],
        "answerIndex": 0,
        "explanation": "It simplifies many equality checks"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-101",
        "prompt": "What best defines for loop?",
        "options": [
          "a loop best used when the number of repetitions is known",
          "a tool mainly used for algorithm",
          "a concept mainly concerned with flowchart",
          "an item best described as pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "It usually has initialization, condition, and update"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-102",
        "prompt": "Which option is the best example of for loop?",
        "options": [
          "printing the first ten integers",
          "using algorithm instead of planning logic",
          "avoiding flowchart completely",
          "treating pseudocode as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It usually has initialization, condition, and update"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-103",
        "prompt": "Which statement about for loop is correct?",
        "options": [
          "It usually has initialization, condition, and update",
          "for loop is mainly used to replace every other topic in the subject",
          "for loop is only relevant after deployment and never during learning",
          "for loop always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a loop best used when the number of repetitions is known"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-104",
        "prompt": "A learner is printing the first ten integers. Which concept is most relevant?",
        "options": [
          "for loop",
          "algorithm",
          "flowchart",
          "pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "a loop best used when the number of repetitions is known"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-105",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "for loop — a loop best used when the number of repetitions is known",
          "algorithm — a loop best used when the number of repetitions is known",
          "flowchart — a loop best used when the number of repetitions is known",
          "pseudocode — a loop best used when the number of repetitions is known"
        ],
        "answerIndex": 0,
        "explanation": "It usually has initialization, condition, and update"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-106",
        "prompt": "What best defines while loop?",
        "options": [
          "a loop that repeats while a condition remains true",
          "a tool mainly used for algorithm",
          "a concept mainly concerned with flowchart",
          "an item best described as pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "The condition is tested before the loop body"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-107",
        "prompt": "Which option is the best example of while loop?",
        "options": [
          "reading marks until a sentinel value appears",
          "using algorithm instead of planning logic",
          "avoiding flowchart completely",
          "treating pseudocode as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "The condition is tested before the loop body"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-108",
        "prompt": "Which statement about while loop is correct?",
        "options": [
          "The condition is tested before the loop body",
          "while loop is mainly used to replace every other topic in the subject",
          "while loop is only relevant after deployment and never during learning",
          "while loop always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a loop that repeats while a condition remains true"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-109",
        "prompt": "A learner is reading marks until a sentinel value appears. Which concept is most relevant?",
        "options": [
          "while loop",
          "algorithm",
          "flowchart",
          "pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "a loop that repeats while a condition remains true"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-110",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "while loop — a loop that repeats while a condition remains true",
          "algorithm — a loop that repeats while a condition remains true",
          "flowchart — a loop that repeats while a condition remains true",
          "pseudocode — a loop that repeats while a condition remains true"
        ],
        "answerIndex": 0,
        "explanation": "The condition is tested before the loop body"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-111",
        "prompt": "What best defines do while loop?",
        "options": [
          "a loop that executes at least once before testing the condition",
          "a tool mainly used for algorithm",
          "a concept mainly concerned with flowchart",
          "an item best described as pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "The condition is tested after the loop body"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-112",
        "prompt": "Which option is the best example of do while loop?",
        "options": [
          "showing a menu once before checking user choice",
          "using algorithm instead of planning logic",
          "avoiding flowchart completely",
          "treating pseudocode as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "The condition is tested after the loop body"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-113",
        "prompt": "Which statement about do while loop is correct?",
        "options": [
          "The condition is tested after the loop body",
          "do while loop is mainly used to replace every other topic in the subject",
          "do while loop is only relevant after deployment and never during learning",
          "do while loop always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a loop that executes at least once before testing the condition"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-114",
        "prompt": "A learner is showing a menu once before checking user choice. Which concept is most relevant?",
        "options": [
          "do while loop",
          "algorithm",
          "flowchart",
          "pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "a loop that executes at least once before testing the condition"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-115",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "do while loop — a loop that executes at least once before testing the condition",
          "algorithm — a loop that executes at least once before testing the condition",
          "flowchart — a loop that executes at least once before testing the condition",
          "pseudocode — a loop that executes at least once before testing the condition"
        ],
        "answerIndex": 0,
        "explanation": "The condition is tested after the loop body"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-116",
        "prompt": "What best defines array?",
        "options": [
          "a structure that stores multiple related values under one name",
          "a tool mainly used for algorithm",
          "a concept mainly concerned with flowchart",
          "an item best described as pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "Arrays use indexes or keys"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-117",
        "prompt": "Which option is the best example of array?",
        "options": [
          "storing five exam scores in one variable",
          "using algorithm instead of planning logic",
          "avoiding flowchart completely",
          "treating pseudocode as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Arrays use indexes or keys"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-118",
        "prompt": "Which statement about array is correct?",
        "options": [
          "Arrays use indexes or keys",
          "array is mainly used to replace every other topic in the subject",
          "array is only relevant after deployment and never during learning",
          "array always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a structure that stores multiple related values under one name"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-119",
        "prompt": "A learner is storing five exam scores in one variable. Which concept is most relevant?",
        "options": [
          "array",
          "algorithm",
          "flowchart",
          "pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "a structure that stores multiple related values under one name"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-120",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "array — a structure that stores multiple related values under one name",
          "algorithm — a structure that stores multiple related values under one name",
          "flowchart — a structure that stores multiple related values under one name",
          "pseudocode — a structure that stores multiple related values under one name"
        ],
        "answerIndex": 0,
        "explanation": "Arrays use indexes or keys"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-121",
        "prompt": "What best defines one-dimensional array?",
        "options": [
          "an array arranged in a single list",
          "a tool mainly used for algorithm",
          "a concept mainly concerned with flowchart",
          "an item best described as pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "It stores values in one sequence"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-122",
        "prompt": "Which option is the best example of one-dimensional array?",
        "options": [
          "marks[0], marks[1], marks[2]",
          "using algorithm instead of planning logic",
          "avoiding flowchart completely",
          "treating pseudocode as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It stores values in one sequence"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-123",
        "prompt": "Which statement about one-dimensional array is correct?",
        "options": [
          "It stores values in one sequence",
          "one-dimensional array is mainly used to replace every other topic in the subject",
          "one-dimensional array is only relevant after deployment and never during learning",
          "one-dimensional array always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "an array arranged in a single list"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-124",
        "prompt": "A learner is marks[0], marks[1], marks[2]. Which concept is most relevant?",
        "options": [
          "one-dimensional array",
          "algorithm",
          "flowchart",
          "pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "an array arranged in a single list"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-125",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "one-dimensional array — an array arranged in a single list",
          "algorithm — an array arranged in a single list",
          "flowchart — an array arranged in a single list",
          "pseudocode — an array arranged in a single list"
        ],
        "answerIndex": 0,
        "explanation": "It stores values in one sequence"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-126",
        "prompt": "What best defines two-dimensional array?",
        "options": [
          "an array organized in rows and columns",
          "a tool mainly used for algorithm",
          "a concept mainly concerned with flowchart",
          "an item best described as pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "It is useful for tabular data"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-127",
        "prompt": "Which option is the best example of two-dimensional array?",
        "options": [
          "storing marks for several students and subjects",
          "using algorithm instead of planning logic",
          "avoiding flowchart completely",
          "treating pseudocode as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It is useful for tabular data"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-128",
        "prompt": "Which statement about two-dimensional array is correct?",
        "options": [
          "It is useful for tabular data",
          "two-dimensional array is mainly used to replace every other topic in the subject",
          "two-dimensional array is only relevant after deployment and never during learning",
          "two-dimensional array always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "an array organized in rows and columns"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-129",
        "prompt": "A learner is storing marks for several students and subjects. Which concept is most relevant?",
        "options": [
          "two-dimensional array",
          "algorithm",
          "flowchart",
          "pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "an array organized in rows and columns"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-130",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "two-dimensional array — an array organized in rows and columns",
          "algorithm — an array organized in rows and columns",
          "flowchart — an array organized in rows and columns",
          "pseudocode — an array organized in rows and columns"
        ],
        "answerIndex": 0,
        "explanation": "It is useful for tabular data"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-131",
        "prompt": "What best defines function?",
        "options": [
          "a reusable block of code that performs a task",
          "a tool mainly used for algorithm",
          "a concept mainly concerned with flowchart",
          "an item best described as pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "Functions improve reuse and readability"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-132",
        "prompt": "Which option is the best example of function?",
        "options": [
          "creating calculateAverage() and calling it many times",
          "using algorithm instead of planning logic",
          "avoiding flowchart completely",
          "treating pseudocode as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Functions improve reuse and readability"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-133",
        "prompt": "Which statement about function is correct?",
        "options": [
          "Functions improve reuse and readability",
          "function is mainly used to replace every other topic in the subject",
          "function is only relevant after deployment and never during learning",
          "function always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a reusable block of code that performs a task"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-134",
        "prompt": "A learner is creating calculateAverage() and calling it many times. Which concept is most relevant?",
        "options": [
          "function",
          "algorithm",
          "flowchart",
          "pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "a reusable block of code that performs a task"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-135",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "function — a reusable block of code that performs a task",
          "algorithm — a reusable block of code that performs a task",
          "flowchart — a reusable block of code that performs a task",
          "pseudocode — a reusable block of code that performs a task"
        ],
        "answerIndex": 0,
        "explanation": "Functions improve reuse and readability"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-136",
        "prompt": "What best defines parameter?",
        "options": [
          "a variable listed in a function definition",
          "a tool mainly used for algorithm",
          "a concept mainly concerned with flowchart",
          "an item best described as pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "Parameters receive input values"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-137",
        "prompt": "Which option is the best example of parameter?",
        "options": [
          "function add(a, b)",
          "using algorithm instead of planning logic",
          "avoiding flowchart completely",
          "treating pseudocode as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Parameters receive input values"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-138",
        "prompt": "Which statement about parameter is correct?",
        "options": [
          "Parameters receive input values",
          "parameter is mainly used to replace every other topic in the subject",
          "parameter is only relevant after deployment and never during learning",
          "parameter always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a variable listed in a function definition"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-139",
        "prompt": "A learner is function add(a, b). Which concept is most relevant?",
        "options": [
          "parameter",
          "algorithm",
          "flowchart",
          "pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "a variable listed in a function definition"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-140",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "parameter — a variable listed in a function definition",
          "algorithm — a variable listed in a function definition",
          "flowchart — a variable listed in a function definition",
          "pseudocode — a variable listed in a function definition"
        ],
        "answerIndex": 0,
        "explanation": "Parameters receive input values"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-141",
        "prompt": "What best defines argument?",
        "options": [
          "the actual value passed into a function call",
          "a tool mainly used for algorithm",
          "a concept mainly concerned with flowchart",
          "an item best described as pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "Arguments are supplied when invoking a function"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-142",
        "prompt": "Which option is the best example of argument?",
        "options": [
          "calling add(2, 3)",
          "using algorithm instead of planning logic",
          "avoiding flowchart completely",
          "treating pseudocode as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Arguments are supplied when invoking a function"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-143",
        "prompt": "Which statement about argument is correct?",
        "options": [
          "Arguments are supplied when invoking a function",
          "argument is mainly used to replace every other topic in the subject",
          "argument is only relevant after deployment and never during learning",
          "argument always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "the actual value passed into a function call"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-144",
        "prompt": "A learner is calling add(2, 3). Which concept is most relevant?",
        "options": [
          "argument",
          "algorithm",
          "flowchart",
          "pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "the actual value passed into a function call"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-145",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "argument — the actual value passed into a function call",
          "algorithm — the actual value passed into a function call",
          "flowchart — the actual value passed into a function call",
          "pseudocode — the actual value passed into a function call"
        ],
        "answerIndex": 0,
        "explanation": "Arguments are supplied when invoking a function"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-146",
        "prompt": "What best defines recursion?",
        "options": [
          "a technique where a function calls itself to solve a smaller version of a problem",
          "a tool mainly used for algorithm",
          "a concept mainly concerned with flowchart",
          "an item best described as pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "A base case is essential"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-147",
        "prompt": "Which option is the best example of recursion?",
        "options": [
          "calculating factorial by repeated self-calls",
          "using algorithm instead of planning logic",
          "avoiding flowchart completely",
          "treating pseudocode as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "A base case is essential"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-148",
        "prompt": "Which statement about recursion is correct?",
        "options": [
          "A base case is essential",
          "recursion is mainly used to replace every other topic in the subject",
          "recursion is only relevant after deployment and never during learning",
          "recursion always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a technique where a function calls itself to solve a smaller version of a problem"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-149",
        "prompt": "A learner is calculating factorial by repeated self-calls. Which concept is most relevant?",
        "options": [
          "recursion",
          "algorithm",
          "flowchart",
          "pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "a technique where a function calls itself to solve a smaller version of a problem"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-150",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "recursion — a technique where a function calls itself to solve a smaller version of a problem",
          "algorithm — a technique where a function calls itself to solve a smaller version of a problem",
          "flowchart — a technique where a function calls itself to solve a smaller version of a problem",
          "pseudocode — a technique where a function calls itself to solve a smaller version of a problem"
        ],
        "answerIndex": 0,
        "explanation": "A base case is essential"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-151",
        "prompt": "What best defines debugging?",
        "options": [
          "the process of finding and fixing program errors",
          "a tool mainly used for algorithm",
          "a concept mainly concerned with flowchart",
          "an item best described as pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "It improves correctness"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-152",
        "prompt": "Which option is the best example of debugging?",
        "options": [
          "tracing why a loop never stops",
          "using algorithm instead of planning logic",
          "avoiding flowchart completely",
          "treating pseudocode as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It improves correctness"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-153",
        "prompt": "Which statement about debugging is correct?",
        "options": [
          "It improves correctness",
          "debugging is mainly used to replace every other topic in the subject",
          "debugging is only relevant after deployment and never during learning",
          "debugging always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "the process of finding and fixing program errors"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-154",
        "prompt": "A learner is tracing why a loop never stops. Which concept is most relevant?",
        "options": [
          "debugging",
          "algorithm",
          "flowchart",
          "pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "the process of finding and fixing program errors"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-155",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "debugging — the process of finding and fixing program errors",
          "algorithm — the process of finding and fixing program errors",
          "flowchart — the process of finding and fixing program errors",
          "pseudocode — the process of finding and fixing program errors"
        ],
        "answerIndex": 0,
        "explanation": "It improves correctness"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-156",
        "prompt": "What best defines syntax error?",
        "options": [
          "an error caused by breaking the rules of a programming language",
          "a tool mainly used for algorithm",
          "a concept mainly concerned with flowchart",
          "an item best described as pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "The program often fails before execution"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-157",
        "prompt": "Which option is the best example of syntax error?",
        "options": [
          "missing a semicolon or bracket",
          "using algorithm instead of planning logic",
          "avoiding flowchart completely",
          "treating pseudocode as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "The program often fails before execution"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-158",
        "prompt": "Which statement about syntax error is correct?",
        "options": [
          "The program often fails before execution",
          "syntax error is mainly used to replace every other topic in the subject",
          "syntax error is only relevant after deployment and never during learning",
          "syntax error always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "an error caused by breaking the rules of a programming language"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-159",
        "prompt": "A learner is missing a semicolon or bracket. Which concept is most relevant?",
        "options": [
          "syntax error",
          "algorithm",
          "flowchart",
          "pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "an error caused by breaking the rules of a programming language"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-160",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "syntax error — an error caused by breaking the rules of a programming language",
          "algorithm — an error caused by breaking the rules of a programming language",
          "flowchart — an error caused by breaking the rules of a programming language",
          "pseudocode — an error caused by breaking the rules of a programming language"
        ],
        "answerIndex": 0,
        "explanation": "The program often fails before execution"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-161",
        "prompt": "What best defines runtime error?",
        "options": [
          "an error that occurs while the program is running",
          "a tool mainly used for algorithm",
          "a concept mainly concerned with flowchart",
          "an item best described as pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "It appears only when the faulty statement runs"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-162",
        "prompt": "Which option is the best example of runtime error?",
        "options": [
          "dividing by zero during execution",
          "using algorithm instead of planning logic",
          "avoiding flowchart completely",
          "treating pseudocode as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It appears only when the faulty statement runs"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-163",
        "prompt": "Which statement about runtime error is correct?",
        "options": [
          "It appears only when the faulty statement runs",
          "runtime error is mainly used to replace every other topic in the subject",
          "runtime error is only relevant after deployment and never during learning",
          "runtime error always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "an error that occurs while the program is running"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-164",
        "prompt": "A learner is dividing by zero during execution. Which concept is most relevant?",
        "options": [
          "runtime error",
          "algorithm",
          "flowchart",
          "pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "an error that occurs while the program is running"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-165",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "runtime error — an error that occurs while the program is running",
          "algorithm — an error that occurs while the program is running",
          "flowchart — an error that occurs while the program is running",
          "pseudocode — an error that occurs while the program is running"
        ],
        "answerIndex": 0,
        "explanation": "It appears only when the faulty statement runs"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-166",
        "prompt": "What best defines logic error?",
        "options": [
          "an error where the program runs but gives the wrong result",
          "a tool mainly used for algorithm",
          "a concept mainly concerned with flowchart",
          "an item best described as pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "These errors require reasoning and testing"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-167",
        "prompt": "Which option is the best example of logic error?",
        "options": [
          "using + instead of * in an area formula",
          "using algorithm instead of planning logic",
          "avoiding flowchart completely",
          "treating pseudocode as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "These errors require reasoning and testing"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-168",
        "prompt": "Which statement about logic error is correct?",
        "options": [
          "These errors require reasoning and testing",
          "logic error is mainly used to replace every other topic in the subject",
          "logic error is only relevant after deployment and never during learning",
          "logic error always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "an error where the program runs but gives the wrong result"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-169",
        "prompt": "A learner is using + instead of * in an area formula. Which concept is most relevant?",
        "options": [
          "logic error",
          "algorithm",
          "flowchart",
          "pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "an error where the program runs but gives the wrong result"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-170",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "logic error — an error where the program runs but gives the wrong result",
          "algorithm — an error where the program runs but gives the wrong result",
          "flowchart — an error where the program runs but gives the wrong result",
          "pseudocode — an error where the program runs but gives the wrong result"
        ],
        "answerIndex": 0,
        "explanation": "These errors require reasoning and testing"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-171",
        "prompt": "What best defines test case?",
        "options": [
          "a specific input and expected output used to verify a program",
          "a tool mainly used for algorithm",
          "a concept mainly concerned with flowchart",
          "an item best described as pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "Good test cases include normal and boundary values"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-172",
        "prompt": "Which option is the best example of test case?",
        "options": [
          "checking that 2 and 3 give 5 in an addition program",
          "using algorithm instead of planning logic",
          "avoiding flowchart completely",
          "treating pseudocode as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Good test cases include normal and boundary values"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-173",
        "prompt": "Which statement about test case is correct?",
        "options": [
          "Good test cases include normal and boundary values",
          "test case is mainly used to replace every other topic in the subject",
          "test case is only relevant after deployment and never during learning",
          "test case always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a specific input and expected output used to verify a program"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-174",
        "prompt": "A learner is checking that 2 and 3 give 5 in an addition program. Which concept is most relevant?",
        "options": [
          "test case",
          "algorithm",
          "flowchart",
          "pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "a specific input and expected output used to verify a program"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-175",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "test case — a specific input and expected output used to verify a program",
          "algorithm — a specific input and expected output used to verify a program",
          "flowchart — a specific input and expected output used to verify a program",
          "pseudocode — a specific input and expected output used to verify a program"
        ],
        "answerIndex": 0,
        "explanation": "Good test cases include normal and boundary values"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-176",
        "prompt": "What best defines trace table?",
        "options": [
          "a table used to follow how variables change during execution",
          "a tool mainly used for algorithm",
          "a concept mainly concerned with flowchart",
          "an item best described as pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "It is useful for dry-running algorithms"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-177",
        "prompt": "Which option is the best example of trace table?",
        "options": [
          "recording i and sum in each loop cycle",
          "using algorithm instead of planning logic",
          "avoiding flowchart completely",
          "treating pseudocode as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It is useful for dry-running algorithms"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-178",
        "prompt": "Which statement about trace table is correct?",
        "options": [
          "It is useful for dry-running algorithms",
          "trace table is mainly used to replace every other topic in the subject",
          "trace table is only relevant after deployment and never during learning",
          "trace table always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a table used to follow how variables change during execution"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-179",
        "prompt": "A learner is recording i and sum in each loop cycle. Which concept is most relevant?",
        "options": [
          "trace table",
          "algorithm",
          "flowchart",
          "pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "a table used to follow how variables change during execution"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-180",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "trace table — a table used to follow how variables change during execution",
          "algorithm — a table used to follow how variables change during execution",
          "flowchart — a table used to follow how variables change during execution",
          "pseudocode — a table used to follow how variables change during execution"
        ],
        "answerIndex": 0,
        "explanation": "It is useful for dry-running algorithms"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-181",
        "prompt": "What best defines input?",
        "options": [
          "data supplied to a program for processing",
          "a tool mainly used for algorithm",
          "a concept mainly concerned with flowchart",
          "an item best described as pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "Input enters the system"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-182",
        "prompt": "Which option is the best example of input?",
        "options": [
          "typing a student's age",
          "using algorithm instead of planning logic",
          "avoiding flowchart completely",
          "treating pseudocode as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Input enters the system"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-183",
        "prompt": "Which statement about input is correct?",
        "options": [
          "Input enters the system",
          "input is mainly used to replace every other topic in the subject",
          "input is only relevant after deployment and never during learning",
          "input always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "data supplied to a program for processing"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-184",
        "prompt": "A learner is typing a student's age. Which concept is most relevant?",
        "options": [
          "input",
          "algorithm",
          "flowchart",
          "pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "data supplied to a program for processing"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-185",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "input — data supplied to a program for processing",
          "algorithm — data supplied to a program for processing",
          "flowchart — data supplied to a program for processing",
          "pseudocode — data supplied to a program for processing"
        ],
        "answerIndex": 0,
        "explanation": "Input enters the system"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-186",
        "prompt": "What best defines process?",
        "options": [
          "the manipulation of input data to produce results",
          "a tool mainly used for algorithm",
          "a concept mainly concerned with flowchart",
          "an item best described as pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "Processing transforms data"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-187",
        "prompt": "Which option is the best example of process?",
        "options": [
          "computing total marks from subject scores",
          "using algorithm instead of planning logic",
          "avoiding flowchart completely",
          "treating pseudocode as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Processing transforms data"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-188",
        "prompt": "Which statement about process is correct?",
        "options": [
          "Processing transforms data",
          "process is mainly used to replace every other topic in the subject",
          "process is only relevant after deployment and never during learning",
          "process always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "the manipulation of input data to produce results"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-189",
        "prompt": "A learner is computing total marks from subject scores. Which concept is most relevant?",
        "options": [
          "process",
          "algorithm",
          "flowchart",
          "pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "the manipulation of input data to produce results"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-190",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "process — the manipulation of input data to produce results",
          "algorithm — the manipulation of input data to produce results",
          "flowchart — the manipulation of input data to produce results",
          "pseudocode — the manipulation of input data to produce results"
        ],
        "answerIndex": 0,
        "explanation": "Processing transforms data"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-191",
        "prompt": "What best defines output?",
        "options": [
          "the information produced by a program after processing",
          "a tool mainly used for algorithm",
          "a concept mainly concerned with flowchart",
          "an item best described as pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "Output communicates results"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-192",
        "prompt": "Which option is the best example of output?",
        "options": [
          "displaying the final grade",
          "using algorithm instead of planning logic",
          "avoiding flowchart completely",
          "treating pseudocode as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Output communicates results"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-193",
        "prompt": "Which statement about output is correct?",
        "options": [
          "Output communicates results",
          "output is mainly used to replace every other topic in the subject",
          "output is only relevant after deployment and never during learning",
          "output always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "the information produced by a program after processing"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-194",
        "prompt": "A learner is displaying the final grade. Which concept is most relevant?",
        "options": [
          "output",
          "algorithm",
          "flowchart",
          "pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "the information produced by a program after processing"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-195",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "output — the information produced by a program after processing",
          "algorithm — the information produced by a program after processing",
          "flowchart — the information produced by a program after processing",
          "pseudocode — the information produced by a program after processing"
        ],
        "answerIndex": 0,
        "explanation": "Output communicates results"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-196",
        "prompt": "What best defines modulus operator?",
        "options": [
          "an arithmetic operator that returns the remainder after division",
          "a tool mainly used for algorithm",
          "a concept mainly concerned with flowchart",
          "an item best described as pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "It is common in validation and patterns"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-197",
        "prompt": "Which option is the best example of modulus operator?",
        "options": [
          "using n % 2 to test even numbers",
          "using algorithm instead of planning logic",
          "avoiding flowchart completely",
          "treating pseudocode as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It is common in validation and patterns"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-198",
        "prompt": "Which statement about modulus operator is correct?",
        "options": [
          "It is common in validation and patterns",
          "modulus operator is mainly used to replace every other topic in the subject",
          "modulus operator is only relevant after deployment and never during learning",
          "modulus operator always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "an arithmetic operator that returns the remainder after division"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-199",
        "prompt": "A learner is using n % 2 to test even numbers. Which concept is most relevant?",
        "options": [
          "modulus operator",
          "algorithm",
          "flowchart",
          "pseudocode"
        ],
        "answerIndex": 0,
        "explanation": "an arithmetic operator that returns the remainder after division"
      },
      {
        "id": "algorithm-programming-fundamentals-mcq-200",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "modulus operator — an arithmetic operator that returns the remainder after division",
          "algorithm — an arithmetic operator that returns the remainder after division",
          "flowchart — an arithmetic operator that returns the remainder after division",
          "pseudocode — an arithmetic operator that returns the remainder after division"
        ],
        "answerIndex": 0,
        "explanation": "It is common in validation and patterns"
      }
    ],
    "openEnded": [
      {
        "id": "algorithm-programming-fundamentals-open-1",
        "kind": "descriptive",
        "prompt": "Define algorithm and give one practical example.",
        "sampleAnswer": "algorithm: a finite sequence of ordered steps used to solve a problem. Example: writing step-by-step instructions before coding. It should be clear, ordered, and finite.",
        "markingGuide": "Award marks for a clear definition and a relevant example."
      },
      {
        "id": "algorithm-programming-fundamentals-open-2",
        "kind": "descriptive",
        "prompt": "Differentiate between flowchart and pseudocode.",
        "sampleAnswer": "flowchart: a diagram that uses symbols and arrows to show the logic of an algorithm. Example: drawing a process with start, decision, and output symbols. It helps visualize control flow.",
        "markingGuide": "Look for at least two clear differences with correct terminology."
      },
      {
        "id": "algorithm-programming-fundamentals-open-3",
        "kind": "descriptive",
        "prompt": "Explain the importance of pseudocode in Algorithm and Programming Fundamentals.",
        "sampleAnswer": "pseudocode: a language-independent description of program logic written in structured plain language. Example: outlining IF, WHILE, and INPUT steps before implementation. It focuses on logic rather than exact syntax.",
        "markingGuide": "Credit explanation of purpose, benefits, and one application."
      },
      {
        "id": "algorithm-programming-fundamentals-open-4",
        "kind": "descriptive",
        "prompt": "List and explain three key points a student should remember about variable.",
        "sampleAnswer": "variable: a named memory location used to store a value that may change. Example: saving a learner's score in a program. Variables should be meaningful and initialized properly.",
        "markingGuide": "Any three correct explained points earn marks."
      },
      {
        "id": "algorithm-programming-fundamentals-open-5",
        "kind": "descriptive",
        "prompt": "Describe a short scenario where constant should be applied.",
        "sampleAnswer": "constant: a named value that does not change during program execution. Example: defining VAT_RATE once and reusing it. Use constants for fixed values.",
        "markingGuide": "Marks for a realistic scenario and correct application."
      },
      {
        "id": "algorithm-programming-fundamentals-open-6",
        "kind": "descriptive",
        "prompt": "Define integer data type and give one practical example.",
        "sampleAnswer": "integer data type: a data type used to store whole numbers without decimals. Example: storing age or quantity of books. Integers exclude fractional parts.",
        "markingGuide": "Award marks for a clear definition and a relevant example."
      },
      {
        "id": "algorithm-programming-fundamentals-open-7",
        "kind": "descriptive",
        "prompt": "Differentiate between float data type and string data type.",
        "sampleAnswer": "float data type: a data type used to store numbers with decimal points. Example: storing 12.5 kilograms. Floats support fractional values.",
        "markingGuide": "Look for at least two clear differences with correct terminology."
      },
      {
        "id": "algorithm-programming-fundamentals-open-8",
        "kind": "descriptive",
        "prompt": "Explain the importance of string data type in Algorithm and Programming Fundamentals.",
        "sampleAnswer": "string data type: a data type used to store text. Example: saving a student's name. Strings are sequences of characters.",
        "markingGuide": "Credit explanation of purpose, benefits, and one application."
      },
      {
        "id": "algorithm-programming-fundamentals-open-9",
        "kind": "descriptive",
        "prompt": "List and explain three key points a student should remember about boolean data type.",
        "sampleAnswer": "boolean data type: a data type that stores TRUE or FALSE. Example: checking whether a user is logged in. Boolean values drive decisions.",
        "markingGuide": "Any three correct explained points earn marks."
      },
      {
        "id": "algorithm-programming-fundamentals-open-10",
        "kind": "descriptive",
        "prompt": "Describe a short scenario where operator should be applied.",
        "sampleAnswer": "operator: a symbol used to perform an action on one or more operands. Example: using + to add two marks. Operators can be arithmetic, relational, logical, and more.",
        "markingGuide": "Marks for a realistic scenario and correct application."
      },
      {
        "id": "algorithm-programming-fundamentals-open-11",
        "kind": "descriptive",
        "prompt": "Define arithmetic operator and give one practical example.",
        "sampleAnswer": "arithmetic operator: an operator used for calculations such as addition and multiplication. Example: using * to calculate total price. Examples include +, -, *, /, %.",
        "markingGuide": "Award marks for a clear definition and a relevant example."
      },
      {
        "id": "algorithm-programming-fundamentals-open-12",
        "kind": "descriptive",
        "prompt": "Differentiate between relational operator and logical operator.",
        "sampleAnswer": "relational operator: an operator used to compare two values. Example: checking whether score >= 50. Comparison results are usually boolean.",
        "markingGuide": "Look for at least two clear differences with correct terminology."
      },
      {
        "id": "algorithm-programming-fundamentals-open-13",
        "kind": "descriptive",
        "prompt": "Explain the importance of logical operator in Algorithm and Programming Fundamentals.",
        "sampleAnswer": "logical operator: an operator used to combine or invert conditions. Example: using AND to check username and password validity. Examples include AND, OR, NOT.",
        "markingGuide": "Credit explanation of purpose, benefits, and one application."
      },
      {
        "id": "algorithm-programming-fundamentals-open-14",
        "kind": "descriptive",
        "prompt": "List and explain three key points a student should remember about assignment operator.",
        "sampleAnswer": "assignment operator: an operator used to assign a value to a variable. Example: setting total = price * quantity. The equals sign often performs assignment.",
        "markingGuide": "Any three correct explained points earn marks."
      },
      {
        "id": "algorithm-programming-fundamentals-open-15",
        "kind": "descriptive",
        "prompt": "Describe a short scenario where selection structure should be applied.",
        "sampleAnswer": "selection structure: a control structure that chooses between alternatives based on a condition. Example: using IF...ELSE to determine pass or fail. Selection changes the program path.",
        "markingGuide": "Marks for a realistic scenario and correct application."
      },
      {
        "id": "algorithm-programming-fundamentals-open-16",
        "kind": "descriptive",
        "prompt": "Define iteration structure and give one practical example.",
        "sampleAnswer": "iteration structure: a control structure that repeats statements while a condition holds. Example: using a loop to print 1 to 10. Iteration avoids repeated code.",
        "markingGuide": "Award marks for a clear definition and a relevant example."
      },
      {
        "id": "algorithm-programming-fundamentals-open-17",
        "kind": "descriptive",
        "prompt": "Differentiate between sequence structure and if statement.",
        "sampleAnswer": "sequence structure: a control structure where instructions are executed in order. Example: input mark, process grade, display result. It is the simplest control structure.",
        "markingGuide": "Look for at least two clear differences with correct terminology."
      },
      {
        "id": "algorithm-programming-fundamentals-open-18",
        "kind": "descriptive",
        "prompt": "Explain the importance of if statement in Algorithm and Programming Fundamentals.",
        "sampleAnswer": "if statement: a selection statement that runs code when a condition is true. Example: showing 'Pass' when score >= 50. It may exist with or without else.",
        "markingGuide": "Credit explanation of purpose, benefits, and one application."
      },
      {
        "id": "algorithm-programming-fundamentals-open-19",
        "kind": "descriptive",
        "prompt": "List and explain three key points a student should remember about nested if.",
        "sampleAnswer": "nested if: an if statement placed inside another if statement. Example: checking admission only after a student passes. Useful for multi-level decisions.",
        "markingGuide": "Any three correct explained points earn marks."
      },
      {
        "id": "algorithm-programming-fundamentals-open-20",
        "kind": "descriptive",
        "prompt": "Describe a short scenario where switch statement should be applied.",
        "sampleAnswer": "switch statement: a multi-way selection statement based on matching cases. Example: displaying day names for numbers 1 to 7. It simplifies many equality checks.",
        "markingGuide": "Marks for a realistic scenario and correct application."
      },
      {
        "id": "algorithm-programming-fundamentals-open-21",
        "kind": "descriptive",
        "prompt": "Define for loop and give one practical example.",
        "sampleAnswer": "for loop: a loop best used when the number of repetitions is known. Example: printing the first ten integers. It usually has initialization, condition, and update.",
        "markingGuide": "Award marks for a clear definition and a relevant example."
      },
      {
        "id": "algorithm-programming-fundamentals-open-22",
        "kind": "descriptive",
        "prompt": "Differentiate between while loop and do while loop.",
        "sampleAnswer": "while loop: a loop that repeats while a condition remains true. Example: reading marks until a sentinel value appears. The condition is tested before the loop body.",
        "markingGuide": "Look for at least two clear differences with correct terminology."
      },
      {
        "id": "algorithm-programming-fundamentals-open-23",
        "kind": "descriptive",
        "prompt": "Explain the importance of do while loop in Algorithm and Programming Fundamentals.",
        "sampleAnswer": "do while loop: a loop that executes at least once before testing the condition. Example: showing a menu once before checking user choice. The condition is tested after the loop body.",
        "markingGuide": "Credit explanation of purpose, benefits, and one application."
      },
      {
        "id": "algorithm-programming-fundamentals-open-24",
        "kind": "descriptive",
        "prompt": "List and explain three key points a student should remember about array.",
        "sampleAnswer": "array: a structure that stores multiple related values under one name. Example: storing five exam scores in one variable. Arrays use indexes or keys.",
        "markingGuide": "Any three correct explained points earn marks."
      },
      {
        "id": "algorithm-programming-fundamentals-open-25",
        "kind": "descriptive",
        "prompt": "Describe a short scenario where one-dimensional array should be applied.",
        "sampleAnswer": "one-dimensional array: an array arranged in a single list. Example: marks[0], marks[1], marks[2]. It stores values in one sequence.",
        "markingGuide": "Marks for a realistic scenario and correct application."
      },
      {
        "id": "algorithm-programming-fundamentals-open-26",
        "kind": "code",
        "prompt": "Write pseudocode to read two numbers and display the larger one.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "algorithm-programming-fundamentals-open-27",
        "kind": "code",
        "prompt": "Draw or describe a flowchart that checks whether a number is even or odd.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "algorithm-programming-fundamentals-open-28",
        "kind": "code",
        "prompt": "Write a program that prints numbers 1 to 10 using a for loop.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "algorithm-programming-fundamentals-open-29",
        "kind": "code",
        "prompt": "Write a program that sums values stored in an array.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "algorithm-programming-fundamentals-open-30",
        "kind": "code",
        "prompt": "Write a function that returns the square of a number.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "algorithm-programming-fundamentals-open-31",
        "kind": "code",
        "prompt": "Trace a loop that calculates factorial of 5.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "algorithm-programming-fundamentals-open-32",
        "kind": "code",
        "prompt": "Write a switch-based program that displays weekday names.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "algorithm-programming-fundamentals-open-33",
        "kind": "code",
        "prompt": "Write a while-loop program that reads scores until -1 is entered.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "algorithm-programming-fundamentals-open-34",
        "kind": "code",
        "prompt": "Write a program that counts how many even numbers appear in a list.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "algorithm-programming-fundamentals-open-35",
        "kind": "code",
        "prompt": "Write a program that swaps the values of two variables.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "algorithm-programming-fundamentals-open-36",
        "kind": "code",
        "prompt": "Write pseudocode for a login check using username and password.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "algorithm-programming-fundamentals-open-37",
        "kind": "code",
        "prompt": "Write a recursive algorithm for factorial.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "algorithm-programming-fundamentals-open-38",
        "kind": "code",
        "prompt": "Write a program that finds the maximum value in an array.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "algorithm-programming-fundamentals-open-39",
        "kind": "code",
        "prompt": "Write a program that calculates average marks and prints pass/fail.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "algorithm-programming-fundamentals-open-40",
        "kind": "code",
        "prompt": "Write a simple menu-driven program with do...while.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "algorithm-programming-fundamentals-open-41",
        "kind": "code",
        "prompt": "Write pseudocode to read two numbers and display the larger one. Add brief comments to explain each major step.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "algorithm-programming-fundamentals-open-42",
        "kind": "code",
        "prompt": "Draw or describe a flowchart that checks whether a number is even or odd. Add brief comments to explain each major step.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "algorithm-programming-fundamentals-open-43",
        "kind": "code",
        "prompt": "Write a program that prints numbers 1 to 10 using a for loop. Add brief comments to explain each major step.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "algorithm-programming-fundamentals-open-44",
        "kind": "code",
        "prompt": "Write a program that sums values stored in an array. Add brief comments to explain each major step.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "algorithm-programming-fundamentals-open-45",
        "kind": "code",
        "prompt": "Write a function that returns the square of a number. Add brief comments to explain each major step.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "algorithm-programming-fundamentals-open-46",
        "kind": "code",
        "prompt": "Trace a loop that calculates factorial of 5. Add brief comments to explain each major step.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "algorithm-programming-fundamentals-open-47",
        "kind": "code",
        "prompt": "Write a switch-based program that displays weekday names. Add brief comments to explain each major step.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "algorithm-programming-fundamentals-open-48",
        "kind": "code",
        "prompt": "Write a while-loop program that reads scores until -1 is entered. Add brief comments to explain each major step.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "algorithm-programming-fundamentals-open-49",
        "kind": "code",
        "prompt": "Write a program that counts how many even numbers appear in a list. Add brief comments to explain each major step.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "algorithm-programming-fundamentals-open-50",
        "kind": "code",
        "prompt": "Write a program that swaps the values of two variables. Add brief comments to explain each major step.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      }
    ]
  },
  {
    "slug": "website-development-maintenance",
    "name": "Website Development and Maintenance",
    "shortName": "WDM",
    "description": "Website structure, front-end essentials, usability, accessibility, maintenance, hosting, and publishing.",
    "themeColor": "#0891b2",
    "multipleChoice": [
      {
        "id": "website-development-maintenance-mcq-1",
        "prompt": "What best defines HTML?",
        "options": [
          "the standard markup language used to structure web pages",
          "a tool mainly used for CSS",
          "a concept mainly concerned with JavaScript",
          "an item best described as responsive design"
        ],
        "answerIndex": 0,
        "explanation": "HTML gives structure to a page"
      },
      {
        "id": "website-development-maintenance-mcq-2",
        "prompt": "Which option is the best example of HTML?",
        "options": [
          "creating headings, paragraphs, links, and forms",
          "using CSS instead of planning logic",
          "avoiding JavaScript completely",
          "treating responsive design as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "HTML gives structure to a page"
      },
      {
        "id": "website-development-maintenance-mcq-3",
        "prompt": "Which statement about HTML is correct?",
        "options": [
          "HTML gives structure to a page",
          "HTML is mainly used to replace every other topic in the subject",
          "HTML is only relevant after deployment and never during learning",
          "HTML always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "the standard markup language used to structure web pages"
      },
      {
        "id": "website-development-maintenance-mcq-4",
        "prompt": "A learner is creating headings, paragraphs, links, and forms. Which concept is most relevant?",
        "options": [
          "HTML",
          "CSS",
          "JavaScript",
          "responsive design"
        ],
        "answerIndex": 0,
        "explanation": "the standard markup language used to structure web pages"
      },
      {
        "id": "website-development-maintenance-mcq-5",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "HTML — the standard markup language used to structure web pages",
          "CSS — the standard markup language used to structure web pages",
          "JavaScript — the standard markup language used to structure web pages",
          "responsive design — the standard markup language used to structure web pages"
        ],
        "answerIndex": 0,
        "explanation": "HTML gives structure to a page"
      },
      {
        "id": "website-development-maintenance-mcq-6",
        "prompt": "What best defines CSS?",
        "options": [
          "a style sheet language used to control the presentation of web pages",
          "a tool mainly used for HTML",
          "a concept mainly concerned with JavaScript",
          "an item best described as responsive design"
        ],
        "answerIndex": 0,
        "explanation": "CSS focuses on appearance"
      },
      {
        "id": "website-development-maintenance-mcq-7",
        "prompt": "Which option is the best example of CSS?",
        "options": [
          "changing colors, spacing, and layouts",
          "using HTML instead of planning logic",
          "avoiding JavaScript completely",
          "treating responsive design as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "CSS focuses on appearance"
      },
      {
        "id": "website-development-maintenance-mcq-8",
        "prompt": "Which statement about CSS is correct?",
        "options": [
          "CSS focuses on appearance",
          "CSS is mainly used to replace every other topic in the subject",
          "CSS is only relevant after deployment and never during learning",
          "CSS always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a style sheet language used to control the presentation of web pages"
      },
      {
        "id": "website-development-maintenance-mcq-9",
        "prompt": "A learner is changing colors, spacing, and layouts. Which concept is most relevant?",
        "options": [
          "CSS",
          "HTML",
          "JavaScript",
          "responsive design"
        ],
        "answerIndex": 0,
        "explanation": "a style sheet language used to control the presentation of web pages"
      },
      {
        "id": "website-development-maintenance-mcq-10",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "CSS — a style sheet language used to control the presentation of web pages",
          "HTML — a style sheet language used to control the presentation of web pages",
          "JavaScript — a style sheet language used to control the presentation of web pages",
          "responsive design — a style sheet language used to control the presentation of web pages"
        ],
        "answerIndex": 0,
        "explanation": "CSS focuses on appearance"
      },
      {
        "id": "website-development-maintenance-mcq-11",
        "prompt": "What best defines JavaScript?",
        "options": [
          "a scripting language used to add interactivity to web pages",
          "a tool mainly used for HTML",
          "a concept mainly concerned with CSS",
          "an item best described as responsive design"
        ],
        "answerIndex": 0,
        "explanation": "It runs in the browser"
      },
      {
        "id": "website-development-maintenance-mcq-12",
        "prompt": "Which option is the best example of JavaScript?",
        "options": [
          "validating a form before submission",
          "using HTML instead of planning logic",
          "avoiding CSS completely",
          "treating responsive design as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It runs in the browser"
      },
      {
        "id": "website-development-maintenance-mcq-13",
        "prompt": "Which statement about JavaScript is correct?",
        "options": [
          "It runs in the browser",
          "JavaScript is mainly used to replace every other topic in the subject",
          "JavaScript is only relevant after deployment and never during learning",
          "JavaScript always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a scripting language used to add interactivity to web pages"
      },
      {
        "id": "website-development-maintenance-mcq-14",
        "prompt": "A learner is validating a form before submission. Which concept is most relevant?",
        "options": [
          "JavaScript",
          "HTML",
          "CSS",
          "responsive design"
        ],
        "answerIndex": 0,
        "explanation": "a scripting language used to add interactivity to web pages"
      },
      {
        "id": "website-development-maintenance-mcq-15",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "JavaScript — a scripting language used to add interactivity to web pages",
          "HTML — a scripting language used to add interactivity to web pages",
          "CSS — a scripting language used to add interactivity to web pages",
          "responsive design — a scripting language used to add interactivity to web pages"
        ],
        "answerIndex": 0,
        "explanation": "It runs in the browser"
      },
      {
        "id": "website-development-maintenance-mcq-16",
        "prompt": "What best defines responsive design?",
        "options": [
          "an approach that makes pages adapt well to different screen sizes",
          "a tool mainly used for HTML",
          "a concept mainly concerned with CSS",
          "an item best described as JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "Media queries are often used"
      },
      {
        "id": "website-development-maintenance-mcq-17",
        "prompt": "Which option is the best example of responsive design?",
        "options": [
          "a layout that works on phone and desktop",
          "using HTML instead of planning logic",
          "avoiding CSS completely",
          "treating JavaScript as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Media queries are often used"
      },
      {
        "id": "website-development-maintenance-mcq-18",
        "prompt": "Which statement about responsive design is correct?",
        "options": [
          "Media queries are often used",
          "responsive design is mainly used to replace every other topic in the subject",
          "responsive design is only relevant after deployment and never during learning",
          "responsive design always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "an approach that makes pages adapt well to different screen sizes"
      },
      {
        "id": "website-development-maintenance-mcq-19",
        "prompt": "A learner is a layout that works on phone and desktop. Which concept is most relevant?",
        "options": [
          "responsive design",
          "HTML",
          "CSS",
          "JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "an approach that makes pages adapt well to different screen sizes"
      },
      {
        "id": "website-development-maintenance-mcq-20",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "responsive design — an approach that makes pages adapt well to different screen sizes",
          "HTML — an approach that makes pages adapt well to different screen sizes",
          "CSS — an approach that makes pages adapt well to different screen sizes",
          "JavaScript — an approach that makes pages adapt well to different screen sizes"
        ],
        "answerIndex": 0,
        "explanation": "Media queries are often used"
      },
      {
        "id": "website-development-maintenance-mcq-21",
        "prompt": "What best defines navigation menu?",
        "options": [
          "a set of links that helps users move through a website",
          "a tool mainly used for HTML",
          "a concept mainly concerned with CSS",
          "an item best described as JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "Navigation supports usability"
      },
      {
        "id": "website-development-maintenance-mcq-22",
        "prompt": "Which option is the best example of navigation menu?",
        "options": [
          "top bar links for Home, About, and Contact",
          "using HTML instead of planning logic",
          "avoiding CSS completely",
          "treating JavaScript as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Navigation supports usability"
      },
      {
        "id": "website-development-maintenance-mcq-23",
        "prompt": "Which statement about navigation menu is correct?",
        "options": [
          "Navigation supports usability",
          "navigation menu is mainly used to replace every other topic in the subject",
          "navigation menu is only relevant after deployment and never during learning",
          "navigation menu always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a set of links that helps users move through a website"
      },
      {
        "id": "website-development-maintenance-mcq-24",
        "prompt": "A learner is top bar links for Home, About, and Contact. Which concept is most relevant?",
        "options": [
          "navigation menu",
          "HTML",
          "CSS",
          "JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "a set of links that helps users move through a website"
      },
      {
        "id": "website-development-maintenance-mcq-25",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "navigation menu — a set of links that helps users move through a website",
          "HTML — a set of links that helps users move through a website",
          "CSS — a set of links that helps users move through a website",
          "JavaScript — a set of links that helps users move through a website"
        ],
        "answerIndex": 0,
        "explanation": "Navigation supports usability"
      },
      {
        "id": "website-development-maintenance-mcq-26",
        "prompt": "What best defines homepage?",
        "options": [
          "the main entry page of a website",
          "a tool mainly used for HTML",
          "a concept mainly concerned with CSS",
          "an item best described as JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "It often introduces the site"
      },
      {
        "id": "website-development-maintenance-mcq-27",
        "prompt": "Which option is the best example of homepage?",
        "options": [
          "the first page visitors see when opening a site",
          "using HTML instead of planning logic",
          "avoiding CSS completely",
          "treating JavaScript as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It often introduces the site"
      },
      {
        "id": "website-development-maintenance-mcq-28",
        "prompt": "Which statement about homepage is correct?",
        "options": [
          "It often introduces the site",
          "homepage is mainly used to replace every other topic in the subject",
          "homepage is only relevant after deployment and never during learning",
          "homepage always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "the main entry page of a website"
      },
      {
        "id": "website-development-maintenance-mcq-29",
        "prompt": "A learner is the first page visitors see when opening a site. Which concept is most relevant?",
        "options": [
          "homepage",
          "HTML",
          "CSS",
          "JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "the main entry page of a website"
      },
      {
        "id": "website-development-maintenance-mcq-30",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "homepage — the main entry page of a website",
          "HTML — the main entry page of a website",
          "CSS — the main entry page of a website",
          "JavaScript — the main entry page of a website"
        ],
        "answerIndex": 0,
        "explanation": "It often introduces the site"
      },
      {
        "id": "website-development-maintenance-mcq-31",
        "prompt": "What best defines hyperlink?",
        "options": [
          "a clickable reference that opens another page or resource",
          "a tool mainly used for HTML",
          "a concept mainly concerned with CSS",
          "an item best described as JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "Links connect web resources"
      },
      {
        "id": "website-development-maintenance-mcq-32",
        "prompt": "Which option is the best example of hyperlink?",
        "options": [
          "an anchor tag pointing to contact.html",
          "using HTML instead of planning logic",
          "avoiding CSS completely",
          "treating JavaScript as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Links connect web resources"
      },
      {
        "id": "website-development-maintenance-mcq-33",
        "prompt": "Which statement about hyperlink is correct?",
        "options": [
          "Links connect web resources",
          "hyperlink is mainly used to replace every other topic in the subject",
          "hyperlink is only relevant after deployment and never during learning",
          "hyperlink always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a clickable reference that opens another page or resource"
      },
      {
        "id": "website-development-maintenance-mcq-34",
        "prompt": "A learner is an anchor tag pointing to contact.html. Which concept is most relevant?",
        "options": [
          "hyperlink",
          "HTML",
          "CSS",
          "JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "a clickable reference that opens another page or resource"
      },
      {
        "id": "website-development-maintenance-mcq-35",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "hyperlink — a clickable reference that opens another page or resource",
          "HTML — a clickable reference that opens another page or resource",
          "CSS — a clickable reference that opens another page or resource",
          "JavaScript — a clickable reference that opens another page or resource"
        ],
        "answerIndex": 0,
        "explanation": "Links connect web resources"
      },
      {
        "id": "website-development-maintenance-mcq-36",
        "prompt": "What best defines domain name?",
        "options": [
          "the human-readable address used to access a website",
          "a tool mainly used for HTML",
          "a concept mainly concerned with CSS",
          "an item best described as JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "It maps to a server address"
      },
      {
        "id": "website-development-maintenance-mcq-37",
        "prompt": "Which option is the best example of domain name?",
        "options": [
          "example.com",
          "using HTML instead of planning logic",
          "avoiding CSS completely",
          "treating JavaScript as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It maps to a server address"
      },
      {
        "id": "website-development-maintenance-mcq-38",
        "prompt": "Which statement about domain name is correct?",
        "options": [
          "It maps to a server address",
          "domain name is mainly used to replace every other topic in the subject",
          "domain name is only relevant after deployment and never during learning",
          "domain name always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "the human-readable address used to access a website"
      },
      {
        "id": "website-development-maintenance-mcq-39",
        "prompt": "A learner is example.com. Which concept is most relevant?",
        "options": [
          "domain name",
          "HTML",
          "CSS",
          "JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "the human-readable address used to access a website"
      },
      {
        "id": "website-development-maintenance-mcq-40",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "domain name — the human-readable address used to access a website",
          "HTML — the human-readable address used to access a website",
          "CSS — the human-readable address used to access a website",
          "JavaScript — the human-readable address used to access a website"
        ],
        "answerIndex": 0,
        "explanation": "It maps to a server address"
      },
      {
        "id": "website-development-maintenance-mcq-41",
        "prompt": "What best defines web hosting?",
        "options": [
          "a service that stores website files and makes them available online",
          "a tool mainly used for HTML",
          "a concept mainly concerned with CSS",
          "an item best described as JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "Hosting keeps the site reachable"
      },
      {
        "id": "website-development-maintenance-mcq-42",
        "prompt": "Which option is the best example of web hosting?",
        "options": [
          "uploading project files to a hosting server",
          "using HTML instead of planning logic",
          "avoiding CSS completely",
          "treating JavaScript as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Hosting keeps the site reachable"
      },
      {
        "id": "website-development-maintenance-mcq-43",
        "prompt": "Which statement about web hosting is correct?",
        "options": [
          "Hosting keeps the site reachable",
          "web hosting is mainly used to replace every other topic in the subject",
          "web hosting is only relevant after deployment and never during learning",
          "web hosting always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a service that stores website files and makes them available online"
      },
      {
        "id": "website-development-maintenance-mcq-44",
        "prompt": "A learner is uploading project files to a hosting server. Which concept is most relevant?",
        "options": [
          "web hosting",
          "HTML",
          "CSS",
          "JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "a service that stores website files and makes them available online"
      },
      {
        "id": "website-development-maintenance-mcq-45",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "web hosting — a service that stores website files and makes them available online",
          "HTML — a service that stores website files and makes them available online",
          "CSS — a service that stores website files and makes them available online",
          "JavaScript — a service that stores website files and makes them available online"
        ],
        "answerIndex": 0,
        "explanation": "Hosting keeps the site reachable"
      },
      {
        "id": "website-development-maintenance-mcq-46",
        "prompt": "What best defines web server?",
        "options": [
          "software or hardware that delivers website content to clients",
          "a tool mainly used for HTML",
          "a concept mainly concerned with CSS",
          "an item best described as JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "Servers respond to HTTP requests"
      },
      {
        "id": "website-development-maintenance-mcq-47",
        "prompt": "Which option is the best example of web server?",
        "options": [
          "Apache or Nginx serving pages",
          "using HTML instead of planning logic",
          "avoiding CSS completely",
          "treating JavaScript as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Servers respond to HTTP requests"
      },
      {
        "id": "website-development-maintenance-mcq-48",
        "prompt": "Which statement about web server is correct?",
        "options": [
          "Servers respond to HTTP requests",
          "web server is mainly used to replace every other topic in the subject",
          "web server is only relevant after deployment and never during learning",
          "web server always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "software or hardware that delivers website content to clients"
      },
      {
        "id": "website-development-maintenance-mcq-49",
        "prompt": "A learner is Apache or Nginx serving pages. Which concept is most relevant?",
        "options": [
          "web server",
          "HTML",
          "CSS",
          "JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "software or hardware that delivers website content to clients"
      },
      {
        "id": "website-development-maintenance-mcq-50",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "web server — software or hardware that delivers website content to clients",
          "HTML — software or hardware that delivers website content to clients",
          "CSS — software or hardware that delivers website content to clients",
          "JavaScript — software or hardware that delivers website content to clients"
        ],
        "answerIndex": 0,
        "explanation": "Servers respond to HTTP requests"
      },
      {
        "id": "website-development-maintenance-mcq-51",
        "prompt": "What best defines FTP?",
        "options": [
          "a file transfer protocol used to move files between systems",
          "a tool mainly used for HTML",
          "a concept mainly concerned with CSS",
          "an item best described as JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "It supports website deployment"
      },
      {
        "id": "website-development-maintenance-mcq-52",
        "prompt": "Which option is the best example of FTP?",
        "options": [
          "uploading site files from a laptop to a server",
          "using HTML instead of planning logic",
          "avoiding CSS completely",
          "treating JavaScript as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It supports website deployment"
      },
      {
        "id": "website-development-maintenance-mcq-53",
        "prompt": "Which statement about FTP is correct?",
        "options": [
          "It supports website deployment",
          "FTP is mainly used to replace every other topic in the subject",
          "FTP is only relevant after deployment and never during learning",
          "FTP always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a file transfer protocol used to move files between systems"
      },
      {
        "id": "website-development-maintenance-mcq-54",
        "prompt": "A learner is uploading site files from a laptop to a server. Which concept is most relevant?",
        "options": [
          "FTP",
          "HTML",
          "CSS",
          "JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "a file transfer protocol used to move files between systems"
      },
      {
        "id": "website-development-maintenance-mcq-55",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "FTP — a file transfer protocol used to move files between systems",
          "HTML — a file transfer protocol used to move files between systems",
          "CSS — a file transfer protocol used to move files between systems",
          "JavaScript — a file transfer protocol used to move files between systems"
        ],
        "answerIndex": 0,
        "explanation": "It supports website deployment"
      },
      {
        "id": "website-development-maintenance-mcq-56",
        "prompt": "What best defines SFTP?",
        "options": [
          "a secure file transfer protocol that encrypts transferred data",
          "a tool mainly used for HTML",
          "a concept mainly concerned with CSS",
          "an item best described as JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "It is safer than plain FTP"
      },
      {
        "id": "website-development-maintenance-mcq-57",
        "prompt": "Which option is the best example of SFTP?",
        "options": [
          "sending updated site files safely to a host",
          "using HTML instead of planning logic",
          "avoiding CSS completely",
          "treating JavaScript as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It is safer than plain FTP"
      },
      {
        "id": "website-development-maintenance-mcq-58",
        "prompt": "Which statement about SFTP is correct?",
        "options": [
          "It is safer than plain FTP",
          "SFTP is mainly used to replace every other topic in the subject",
          "SFTP is only relevant after deployment and never during learning",
          "SFTP always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a secure file transfer protocol that encrypts transferred data"
      },
      {
        "id": "website-development-maintenance-mcq-59",
        "prompt": "A learner is sending updated site files safely to a host. Which concept is most relevant?",
        "options": [
          "SFTP",
          "HTML",
          "CSS",
          "JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "a secure file transfer protocol that encrypts transferred data"
      },
      {
        "id": "website-development-maintenance-mcq-60",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "SFTP — a secure file transfer protocol that encrypts transferred data",
          "HTML — a secure file transfer protocol that encrypts transferred data",
          "CSS — a secure file transfer protocol that encrypts transferred data",
          "JavaScript — a secure file transfer protocol that encrypts transferred data"
        ],
        "answerIndex": 0,
        "explanation": "It is safer than plain FTP"
      },
      {
        "id": "website-development-maintenance-mcq-61",
        "prompt": "What best defines content management system?",
        "options": [
          "software used to create and manage website content more easily",
          "a tool mainly used for HTML",
          "a concept mainly concerned with CSS",
          "an item best described as JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "A CMS reduces manual coding"
      },
      {
        "id": "website-development-maintenance-mcq-62",
        "prompt": "Which option is the best example of content management system?",
        "options": [
          "using WordPress to update pages",
          "using HTML instead of planning logic",
          "avoiding CSS completely",
          "treating JavaScript as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "A CMS reduces manual coding"
      },
      {
        "id": "website-development-maintenance-mcq-63",
        "prompt": "Which statement about content management system is correct?",
        "options": [
          "A CMS reduces manual coding",
          "content management system is mainly used to replace every other topic in the subject",
          "content management system is only relevant after deployment and never during learning",
          "content management system always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "software used to create and manage website content more easily"
      },
      {
        "id": "website-development-maintenance-mcq-64",
        "prompt": "A learner is using WordPress to update pages. Which concept is most relevant?",
        "options": [
          "content management system",
          "HTML",
          "CSS",
          "JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "software used to create and manage website content more easily"
      },
      {
        "id": "website-development-maintenance-mcq-65",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "content management system — software used to create and manage website content more easily",
          "HTML — software used to create and manage website content more easily",
          "CSS — software used to create and manage website content more easily",
          "JavaScript — software used to create and manage website content more easily"
        ],
        "answerIndex": 0,
        "explanation": "A CMS reduces manual coding"
      },
      {
        "id": "website-development-maintenance-mcq-66",
        "prompt": "What best defines wireframe?",
        "options": [
          "a low-detail layout sketch of a web page",
          "a tool mainly used for HTML",
          "a concept mainly concerned with CSS",
          "an item best described as JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "Wireframes focus on structure"
      },
      {
        "id": "website-development-maintenance-mcq-67",
        "prompt": "Which option is the best example of wireframe?",
        "options": [
          "planning where the banner, menu, and form will go",
          "using HTML instead of planning logic",
          "avoiding CSS completely",
          "treating JavaScript as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Wireframes focus on structure"
      },
      {
        "id": "website-development-maintenance-mcq-68",
        "prompt": "Which statement about wireframe is correct?",
        "options": [
          "Wireframes focus on structure",
          "wireframe is mainly used to replace every other topic in the subject",
          "wireframe is only relevant after deployment and never during learning",
          "wireframe always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a low-detail layout sketch of a web page"
      },
      {
        "id": "website-development-maintenance-mcq-69",
        "prompt": "A learner is planning where the banner, menu, and form will go. Which concept is most relevant?",
        "options": [
          "wireframe",
          "HTML",
          "CSS",
          "JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "a low-detail layout sketch of a web page"
      },
      {
        "id": "website-development-maintenance-mcq-70",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "wireframe — a low-detail layout sketch of a web page",
          "HTML — a low-detail layout sketch of a web page",
          "CSS — a low-detail layout sketch of a web page",
          "JavaScript — a low-detail layout sketch of a web page"
        ],
        "answerIndex": 0,
        "explanation": "Wireframes focus on structure"
      },
      {
        "id": "website-development-maintenance-mcq-71",
        "prompt": "What best defines prototype?",
        "options": [
          "a working model used to test ideas before full development",
          "a tool mainly used for HTML",
          "a concept mainly concerned with CSS",
          "an item best described as JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "Prototypes help gather feedback"
      },
      {
        "id": "website-development-maintenance-mcq-72",
        "prompt": "Which option is the best example of prototype?",
        "options": [
          "clickable sample pages for review",
          "using HTML instead of planning logic",
          "avoiding CSS completely",
          "treating JavaScript as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Prototypes help gather feedback"
      },
      {
        "id": "website-development-maintenance-mcq-73",
        "prompt": "Which statement about prototype is correct?",
        "options": [
          "Prototypes help gather feedback",
          "prototype is mainly used to replace every other topic in the subject",
          "prototype is only relevant after deployment and never during learning",
          "prototype always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a working model used to test ideas before full development"
      },
      {
        "id": "website-development-maintenance-mcq-74",
        "prompt": "A learner is clickable sample pages for review. Which concept is most relevant?",
        "options": [
          "prototype",
          "HTML",
          "CSS",
          "JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "a working model used to test ideas before full development"
      },
      {
        "id": "website-development-maintenance-mcq-75",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "prototype — a working model used to test ideas before full development",
          "HTML — a working model used to test ideas before full development",
          "CSS — a working model used to test ideas before full development",
          "JavaScript — a working model used to test ideas before full development"
        ],
        "answerIndex": 0,
        "explanation": "Prototypes help gather feedback"
      },
      {
        "id": "website-development-maintenance-mcq-76",
        "prompt": "What best defines usability?",
        "options": [
          "the ease with which users can learn and use a website",
          "a tool mainly used for HTML",
          "a concept mainly concerned with CSS",
          "an item best described as JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "Good usability reduces confusion"
      },
      {
        "id": "website-development-maintenance-mcq-77",
        "prompt": "Which option is the best example of usability?",
        "options": [
          "clear labels and predictable navigation",
          "using HTML instead of planning logic",
          "avoiding CSS completely",
          "treating JavaScript as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Good usability reduces confusion"
      },
      {
        "id": "website-development-maintenance-mcq-78",
        "prompt": "Which statement about usability is correct?",
        "options": [
          "Good usability reduces confusion",
          "usability is mainly used to replace every other topic in the subject",
          "usability is only relevant after deployment and never during learning",
          "usability always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "the ease with which users can learn and use a website"
      },
      {
        "id": "website-development-maintenance-mcq-79",
        "prompt": "A learner is clear labels and predictable navigation. Which concept is most relevant?",
        "options": [
          "usability",
          "HTML",
          "CSS",
          "JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "the ease with which users can learn and use a website"
      },
      {
        "id": "website-development-maintenance-mcq-80",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "usability — the ease with which users can learn and use a website",
          "HTML — the ease with which users can learn and use a website",
          "CSS — the ease with which users can learn and use a website",
          "JavaScript — the ease with which users can learn and use a website"
        ],
        "answerIndex": 0,
        "explanation": "Good usability reduces confusion"
      },
      {
        "id": "website-development-maintenance-mcq-81",
        "prompt": "What best defines accessibility?",
        "options": [
          "designing websites so that people with disabilities can use them",
          "a tool mainly used for HTML",
          "a concept mainly concerned with CSS",
          "an item best described as JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "Accessibility broadens access"
      },
      {
        "id": "website-development-maintenance-mcq-82",
        "prompt": "Which option is the best example of accessibility?",
        "options": [
          "providing alt text and keyboard navigation",
          "using HTML instead of planning logic",
          "avoiding CSS completely",
          "treating JavaScript as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Accessibility broadens access"
      },
      {
        "id": "website-development-maintenance-mcq-83",
        "prompt": "Which statement about accessibility is correct?",
        "options": [
          "Accessibility broadens access",
          "accessibility is mainly used to replace every other topic in the subject",
          "accessibility is only relevant after deployment and never during learning",
          "accessibility always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "designing websites so that people with disabilities can use them"
      },
      {
        "id": "website-development-maintenance-mcq-84",
        "prompt": "A learner is providing alt text and keyboard navigation. Which concept is most relevant?",
        "options": [
          "accessibility",
          "HTML",
          "CSS",
          "JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "designing websites so that people with disabilities can use them"
      },
      {
        "id": "website-development-maintenance-mcq-85",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "accessibility — designing websites so that people with disabilities can use them",
          "HTML — designing websites so that people with disabilities can use them",
          "CSS — designing websites so that people with disabilities can use them",
          "JavaScript — designing websites so that people with disabilities can use them"
        ],
        "answerIndex": 0,
        "explanation": "Accessibility broadens access"
      },
      {
        "id": "website-development-maintenance-mcq-86",
        "prompt": "What best defines alt text?",
        "options": [
          "descriptive text attached to an image for screen readers and fallback display",
          "a tool mainly used for HTML",
          "a concept mainly concerned with CSS",
          "an item best described as JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "Alt text improves accessibility"
      },
      {
        "id": "website-development-maintenance-mcq-87",
        "prompt": "Which option is the best example of alt text?",
        "options": [
          "describing a school logo image",
          "using HTML instead of planning logic",
          "avoiding CSS completely",
          "treating JavaScript as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Alt text improves accessibility"
      },
      {
        "id": "website-development-maintenance-mcq-88",
        "prompt": "Which statement about alt text is correct?",
        "options": [
          "Alt text improves accessibility",
          "alt text is mainly used to replace every other topic in the subject",
          "alt text is only relevant after deployment and never during learning",
          "alt text always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "descriptive text attached to an image for screen readers and fallback display"
      },
      {
        "id": "website-development-maintenance-mcq-89",
        "prompt": "A learner is describing a school logo image. Which concept is most relevant?",
        "options": [
          "alt text",
          "HTML",
          "CSS",
          "JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "descriptive text attached to an image for screen readers and fallback display"
      },
      {
        "id": "website-development-maintenance-mcq-90",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "alt text — descriptive text attached to an image for screen readers and fallback display",
          "HTML — descriptive text attached to an image for screen readers and fallback display",
          "CSS — descriptive text attached to an image for screen readers and fallback display",
          "JavaScript — descriptive text attached to an image for screen readers and fallback display"
        ],
        "answerIndex": 0,
        "explanation": "Alt text improves accessibility"
      },
      {
        "id": "website-development-maintenance-mcq-91",
        "prompt": "What best defines broken link?",
        "options": [
          "a link that points to a missing or unavailable resource",
          "a tool mainly used for HTML",
          "a concept mainly concerned with CSS",
          "an item best described as JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "Broken links harm user experience"
      },
      {
        "id": "website-development-maintenance-mcq-92",
        "prompt": "Which option is the best example of broken link?",
        "options": [
          "clicking a page link and getting 404",
          "using HTML instead of planning logic",
          "avoiding CSS completely",
          "treating JavaScript as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Broken links harm user experience"
      },
      {
        "id": "website-development-maintenance-mcq-93",
        "prompt": "Which statement about broken link is correct?",
        "options": [
          "Broken links harm user experience",
          "broken link is mainly used to replace every other topic in the subject",
          "broken link is only relevant after deployment and never during learning",
          "broken link always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a link that points to a missing or unavailable resource"
      },
      {
        "id": "website-development-maintenance-mcq-94",
        "prompt": "A learner is clicking a page link and getting 404. Which concept is most relevant?",
        "options": [
          "broken link",
          "HTML",
          "CSS",
          "JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "a link that points to a missing or unavailable resource"
      },
      {
        "id": "website-development-maintenance-mcq-95",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "broken link — a link that points to a missing or unavailable resource",
          "HTML — a link that points to a missing or unavailable resource",
          "CSS — a link that points to a missing or unavailable resource",
          "JavaScript — a link that points to a missing or unavailable resource"
        ],
        "answerIndex": 0,
        "explanation": "Broken links harm user experience"
      },
      {
        "id": "website-development-maintenance-mcq-96",
        "prompt": "What best defines browser compatibility?",
        "options": [
          "the ability of a website to work correctly in different browsers",
          "a tool mainly used for HTML",
          "a concept mainly concerned with CSS",
          "an item best described as JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "Testing across browsers is important"
      },
      {
        "id": "website-development-maintenance-mcq-97",
        "prompt": "Which option is the best example of browser compatibility?",
        "options": [
          "a page displaying well in Chrome and Firefox",
          "using HTML instead of planning logic",
          "avoiding CSS completely",
          "treating JavaScript as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Testing across browsers is important"
      },
      {
        "id": "website-development-maintenance-mcq-98",
        "prompt": "Which statement about browser compatibility is correct?",
        "options": [
          "Testing across browsers is important",
          "browser compatibility is mainly used to replace every other topic in the subject",
          "browser compatibility is only relevant after deployment and never during learning",
          "browser compatibility always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "the ability of a website to work correctly in different browsers"
      },
      {
        "id": "website-development-maintenance-mcq-99",
        "prompt": "A learner is a page displaying well in Chrome and Firefox. Which concept is most relevant?",
        "options": [
          "browser compatibility",
          "HTML",
          "CSS",
          "JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "the ability of a website to work correctly in different browsers"
      },
      {
        "id": "website-development-maintenance-mcq-100",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "browser compatibility — the ability of a website to work correctly in different browsers",
          "HTML — the ability of a website to work correctly in different browsers",
          "CSS — the ability of a website to work correctly in different browsers",
          "JavaScript — the ability of a website to work correctly in different browsers"
        ],
        "answerIndex": 0,
        "explanation": "Testing across browsers is important"
      },
      {
        "id": "website-development-maintenance-mcq-101",
        "prompt": "What best defines maintenance?",
        "options": [
          "the ongoing process of updating, fixing, and improving a website after launch",
          "a tool mainly used for HTML",
          "a concept mainly concerned with CSS",
          "an item best described as JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "Maintenance keeps a site useful"
      },
      {
        "id": "website-development-maintenance-mcq-102",
        "prompt": "Which option is the best example of maintenance?",
        "options": [
          "changing outdated content and patching issues",
          "using HTML instead of planning logic",
          "avoiding CSS completely",
          "treating JavaScript as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Maintenance keeps a site useful"
      },
      {
        "id": "website-development-maintenance-mcq-103",
        "prompt": "Which statement about maintenance is correct?",
        "options": [
          "Maintenance keeps a site useful",
          "maintenance is mainly used to replace every other topic in the subject",
          "maintenance is only relevant after deployment and never during learning",
          "maintenance always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "the ongoing process of updating, fixing, and improving a website after launch"
      },
      {
        "id": "website-development-maintenance-mcq-104",
        "prompt": "A learner is changing outdated content and patching issues. Which concept is most relevant?",
        "options": [
          "maintenance",
          "HTML",
          "CSS",
          "JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "the ongoing process of updating, fixing, and improving a website after launch"
      },
      {
        "id": "website-development-maintenance-mcq-105",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "maintenance — the ongoing process of updating, fixing, and improving a website after launch",
          "HTML — the ongoing process of updating, fixing, and improving a website after launch",
          "CSS — the ongoing process of updating, fixing, and improving a website after launch",
          "JavaScript — the ongoing process of updating, fixing, and improving a website after launch"
        ],
        "answerIndex": 0,
        "explanation": "Maintenance keeps a site useful"
      },
      {
        "id": "website-development-maintenance-mcq-106",
        "prompt": "What best defines backup?",
        "options": [
          "a saved copy of website files or data used for recovery",
          "a tool mainly used for HTML",
          "a concept mainly concerned with CSS",
          "an item best described as JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "Backups reduce data loss risk"
      },
      {
        "id": "website-development-maintenance-mcq-107",
        "prompt": "Which option is the best example of backup?",
        "options": [
          "restoring content after accidental deletion",
          "using HTML instead of planning logic",
          "avoiding CSS completely",
          "treating JavaScript as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Backups reduce data loss risk"
      },
      {
        "id": "website-development-maintenance-mcq-108",
        "prompt": "Which statement about backup is correct?",
        "options": [
          "Backups reduce data loss risk",
          "backup is mainly used to replace every other topic in the subject",
          "backup is only relevant after deployment and never during learning",
          "backup always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a saved copy of website files or data used for recovery"
      },
      {
        "id": "website-development-maintenance-mcq-109",
        "prompt": "A learner is restoring content after accidental deletion. Which concept is most relevant?",
        "options": [
          "backup",
          "HTML",
          "CSS",
          "JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "a saved copy of website files or data used for recovery"
      },
      {
        "id": "website-development-maintenance-mcq-110",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "backup — a saved copy of website files or data used for recovery",
          "HTML — a saved copy of website files or data used for recovery",
          "CSS — a saved copy of website files or data used for recovery",
          "JavaScript — a saved copy of website files or data used for recovery"
        ],
        "answerIndex": 0,
        "explanation": "Backups reduce data loss risk"
      },
      {
        "id": "website-development-maintenance-mcq-111",
        "prompt": "What best defines SEO?",
        "options": [
          "search engine optimization used to improve visibility in search results",
          "a tool mainly used for HTML",
          "a concept mainly concerned with CSS",
          "an item best described as JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "It helps users find the site"
      },
      {
        "id": "website-development-maintenance-mcq-112",
        "prompt": "Which option is the best example of SEO?",
        "options": [
          "using descriptive titles and headings",
          "using HTML instead of planning logic",
          "avoiding CSS completely",
          "treating JavaScript as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It helps users find the site"
      },
      {
        "id": "website-development-maintenance-mcq-113",
        "prompt": "Which statement about SEO is correct?",
        "options": [
          "It helps users find the site",
          "SEO is mainly used to replace every other topic in the subject",
          "SEO is only relevant after deployment and never during learning",
          "SEO always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "search engine optimization used to improve visibility in search results"
      },
      {
        "id": "website-development-maintenance-mcq-114",
        "prompt": "A learner is using descriptive titles and headings. Which concept is most relevant?",
        "options": [
          "SEO",
          "HTML",
          "CSS",
          "JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "search engine optimization used to improve visibility in search results"
      },
      {
        "id": "website-development-maintenance-mcq-115",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "SEO — search engine optimization used to improve visibility in search results",
          "HTML — search engine optimization used to improve visibility in search results",
          "CSS — search engine optimization used to improve visibility in search results",
          "JavaScript — search engine optimization used to improve visibility in search results"
        ],
        "answerIndex": 0,
        "explanation": "It helps users find the site"
      },
      {
        "id": "website-development-maintenance-mcq-116",
        "prompt": "What best defines meta description?",
        "options": [
          "a short summary placed in page metadata",
          "a tool mainly used for HTML",
          "a concept mainly concerned with CSS",
          "an item best described as JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "It supports SEO and sharing"
      },
      {
        "id": "website-development-maintenance-mcq-117",
        "prompt": "Which option is the best example of meta description?",
        "options": [
          "a brief summary shown in search results",
          "using HTML instead of planning logic",
          "avoiding CSS completely",
          "treating JavaScript as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It supports SEO and sharing"
      },
      {
        "id": "website-development-maintenance-mcq-118",
        "prompt": "Which statement about meta description is correct?",
        "options": [
          "It supports SEO and sharing",
          "meta description is mainly used to replace every other topic in the subject",
          "meta description is only relevant after deployment and never during learning",
          "meta description always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a short summary placed in page metadata"
      },
      {
        "id": "website-development-maintenance-mcq-119",
        "prompt": "A learner is a brief summary shown in search results. Which concept is most relevant?",
        "options": [
          "meta description",
          "HTML",
          "CSS",
          "JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "a short summary placed in page metadata"
      },
      {
        "id": "website-development-maintenance-mcq-120",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "meta description — a short summary placed in page metadata",
          "HTML — a short summary placed in page metadata",
          "CSS — a short summary placed in page metadata",
          "JavaScript — a short summary placed in page metadata"
        ],
        "answerIndex": 0,
        "explanation": "It supports SEO and sharing"
      },
      {
        "id": "website-development-maintenance-mcq-121",
        "prompt": "What best defines favicon?",
        "options": [
          "the small icon shown in browser tabs for a site",
          "a tool mainly used for HTML",
          "a concept mainly concerned with CSS",
          "an item best described as JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "It improves branding"
      },
      {
        "id": "website-development-maintenance-mcq-122",
        "prompt": "Which option is the best example of favicon?",
        "options": [
          "a tiny school logo near the page title",
          "using HTML instead of planning logic",
          "avoiding CSS completely",
          "treating JavaScript as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It improves branding"
      },
      {
        "id": "website-development-maintenance-mcq-123",
        "prompt": "Which statement about favicon is correct?",
        "options": [
          "It improves branding",
          "favicon is mainly used to replace every other topic in the subject",
          "favicon is only relevant after deployment and never during learning",
          "favicon always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "the small icon shown in browser tabs for a site"
      },
      {
        "id": "website-development-maintenance-mcq-124",
        "prompt": "A learner is a tiny school logo near the page title. Which concept is most relevant?",
        "options": [
          "favicon",
          "HTML",
          "CSS",
          "JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "the small icon shown in browser tabs for a site"
      },
      {
        "id": "website-development-maintenance-mcq-125",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "favicon — the small icon shown in browser tabs for a site",
          "HTML — the small icon shown in browser tabs for a site",
          "CSS — the small icon shown in browser tabs for a site",
          "JavaScript — the small icon shown in browser tabs for a site"
        ],
        "answerIndex": 0,
        "explanation": "It improves branding"
      },
      {
        "id": "website-development-maintenance-mcq-126",
        "prompt": "What best defines website audit?",
        "options": [
          "a structured review of a site's performance, content, links, and issues",
          "a tool mainly used for HTML",
          "a concept mainly concerned with CSS",
          "an item best described as JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "Audits guide improvement"
      },
      {
        "id": "website-development-maintenance-mcq-127",
        "prompt": "Which option is the best example of website audit?",
        "options": [
          "checking speed, errors, and usability on a live site",
          "using HTML instead of planning logic",
          "avoiding CSS completely",
          "treating JavaScript as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Audits guide improvement"
      },
      {
        "id": "website-development-maintenance-mcq-128",
        "prompt": "Which statement about website audit is correct?",
        "options": [
          "Audits guide improvement",
          "website audit is mainly used to replace every other topic in the subject",
          "website audit is only relevant after deployment and never during learning",
          "website audit always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a structured review of a site's performance, content, links, and issues"
      },
      {
        "id": "website-development-maintenance-mcq-129",
        "prompt": "A learner is checking speed, errors, and usability on a live site. Which concept is most relevant?",
        "options": [
          "website audit",
          "HTML",
          "CSS",
          "JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "a structured review of a site's performance, content, links, and issues"
      },
      {
        "id": "website-development-maintenance-mcq-130",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "website audit — a structured review of a site's performance, content, links, and issues",
          "HTML — a structured review of a site's performance, content, links, and issues",
          "CSS — a structured review of a site's performance, content, links, and issues",
          "JavaScript — a structured review of a site's performance, content, links, and issues"
        ],
        "answerIndex": 0,
        "explanation": "Audits guide improvement"
      },
      {
        "id": "website-development-maintenance-mcq-131",
        "prompt": "What best defines landing page?",
        "options": [
          "a page designed around a specific campaign or action",
          "a tool mainly used for HTML",
          "a concept mainly concerned with CSS",
          "an item best described as JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "It has a focused purpose"
      },
      {
        "id": "website-development-maintenance-mcq-132",
        "prompt": "Which option is the best example of landing page?",
        "options": [
          "a page encouraging users to register for training",
          "using HTML instead of planning logic",
          "avoiding CSS completely",
          "treating JavaScript as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It has a focused purpose"
      },
      {
        "id": "website-development-maintenance-mcq-133",
        "prompt": "Which statement about landing page is correct?",
        "options": [
          "It has a focused purpose",
          "landing page is mainly used to replace every other topic in the subject",
          "landing page is only relevant after deployment and never during learning",
          "landing page always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a page designed around a specific campaign or action"
      },
      {
        "id": "website-development-maintenance-mcq-134",
        "prompt": "A learner is a page encouraging users to register for training. Which concept is most relevant?",
        "options": [
          "landing page",
          "HTML",
          "CSS",
          "JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "a page designed around a specific campaign or action"
      },
      {
        "id": "website-development-maintenance-mcq-135",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "landing page — a page designed around a specific campaign or action",
          "HTML — a page designed around a specific campaign or action",
          "CSS — a page designed around a specific campaign or action",
          "JavaScript — a page designed around a specific campaign or action"
        ],
        "answerIndex": 0,
        "explanation": "It has a focused purpose"
      },
      {
        "id": "website-development-maintenance-mcq-136",
        "prompt": "What best defines header?",
        "options": [
          "the top section of a page containing branding or navigation",
          "a tool mainly used for HTML",
          "a concept mainly concerned with CSS",
          "an item best described as JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "Headers aid orientation"
      },
      {
        "id": "website-development-maintenance-mcq-137",
        "prompt": "Which option is the best example of header?",
        "options": [
          "logo and menu at the top",
          "using HTML instead of planning logic",
          "avoiding CSS completely",
          "treating JavaScript as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Headers aid orientation"
      },
      {
        "id": "website-development-maintenance-mcq-138",
        "prompt": "Which statement about header is correct?",
        "options": [
          "Headers aid orientation",
          "header is mainly used to replace every other topic in the subject",
          "header is only relevant after deployment and never during learning",
          "header always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "the top section of a page containing branding or navigation"
      },
      {
        "id": "website-development-maintenance-mcq-139",
        "prompt": "A learner is logo and menu at the top. Which concept is most relevant?",
        "options": [
          "header",
          "HTML",
          "CSS",
          "JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "the top section of a page containing branding or navigation"
      },
      {
        "id": "website-development-maintenance-mcq-140",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "header — the top section of a page containing branding or navigation",
          "HTML — the top section of a page containing branding or navigation",
          "CSS — the top section of a page containing branding or navigation",
          "JavaScript — the top section of a page containing branding or navigation"
        ],
        "answerIndex": 0,
        "explanation": "Headers aid orientation"
      },
      {
        "id": "website-development-maintenance-mcq-141",
        "prompt": "What best defines footer?",
        "options": [
          "the bottom section of a page containing secondary information",
          "a tool mainly used for HTML",
          "a concept mainly concerned with CSS",
          "an item best described as JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "Footers close the page consistently"
      },
      {
        "id": "website-development-maintenance-mcq-142",
        "prompt": "Which option is the best example of footer?",
        "options": [
          "copyright and contact links",
          "using HTML instead of planning logic",
          "avoiding CSS completely",
          "treating JavaScript as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Footers close the page consistently"
      },
      {
        "id": "website-development-maintenance-mcq-143",
        "prompt": "Which statement about footer is correct?",
        "options": [
          "Footers close the page consistently",
          "footer is mainly used to replace every other topic in the subject",
          "footer is only relevant after deployment and never during learning",
          "footer always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "the bottom section of a page containing secondary information"
      },
      {
        "id": "website-development-maintenance-mcq-144",
        "prompt": "A learner is copyright and contact links. Which concept is most relevant?",
        "options": [
          "footer",
          "HTML",
          "CSS",
          "JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "the bottom section of a page containing secondary information"
      },
      {
        "id": "website-development-maintenance-mcq-145",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "footer — the bottom section of a page containing secondary information",
          "HTML — the bottom section of a page containing secondary information",
          "CSS — the bottom section of a page containing secondary information",
          "JavaScript — the bottom section of a page containing secondary information"
        ],
        "answerIndex": 0,
        "explanation": "Footers close the page consistently"
      },
      {
        "id": "website-development-maintenance-mcq-146",
        "prompt": "What best defines form validation?",
        "options": [
          "checking user input before accepting it",
          "a tool mainly used for HTML",
          "a concept mainly concerned with CSS",
          "an item best described as JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "Validation improves data quality"
      },
      {
        "id": "website-development-maintenance-mcq-147",
        "prompt": "Which option is the best example of form validation?",
        "options": [
          "ensuring email is entered before submit",
          "using HTML instead of planning logic",
          "avoiding CSS completely",
          "treating JavaScript as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Validation improves data quality"
      },
      {
        "id": "website-development-maintenance-mcq-148",
        "prompt": "Which statement about form validation is correct?",
        "options": [
          "Validation improves data quality",
          "form validation is mainly used to replace every other topic in the subject",
          "form validation is only relevant after deployment and never during learning",
          "form validation always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "checking user input before accepting it"
      },
      {
        "id": "website-development-maintenance-mcq-149",
        "prompt": "A learner is ensuring email is entered before submit. Which concept is most relevant?",
        "options": [
          "form validation",
          "HTML",
          "CSS",
          "JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "checking user input before accepting it"
      },
      {
        "id": "website-development-maintenance-mcq-150",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "form validation — checking user input before accepting it",
          "HTML — checking user input before accepting it",
          "CSS — checking user input before accepting it",
          "JavaScript — checking user input before accepting it"
        ],
        "answerIndex": 0,
        "explanation": "Validation improves data quality"
      },
      {
        "id": "website-development-maintenance-mcq-151",
        "prompt": "What best defines media query?",
        "options": [
          "a CSS rule that applies styles based on screen conditions",
          "a tool mainly used for HTML",
          "a concept mainly concerned with CSS",
          "an item best described as JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "It supports responsive design"
      },
      {
        "id": "website-development-maintenance-mcq-152",
        "prompt": "Which option is the best example of media query?",
        "options": [
          "changing layout below 768px width",
          "using HTML instead of planning logic",
          "avoiding CSS completely",
          "treating JavaScript as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It supports responsive design"
      },
      {
        "id": "website-development-maintenance-mcq-153",
        "prompt": "Which statement about media query is correct?",
        "options": [
          "It supports responsive design",
          "media query is mainly used to replace every other topic in the subject",
          "media query is only relevant after deployment and never during learning",
          "media query always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a CSS rule that applies styles based on screen conditions"
      },
      {
        "id": "website-development-maintenance-mcq-154",
        "prompt": "A learner is changing layout below 768px width. Which concept is most relevant?",
        "options": [
          "media query",
          "HTML",
          "CSS",
          "JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "a CSS rule that applies styles based on screen conditions"
      },
      {
        "id": "website-development-maintenance-mcq-155",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "media query — a CSS rule that applies styles based on screen conditions",
          "HTML — a CSS rule that applies styles based on screen conditions",
          "CSS — a CSS rule that applies styles based on screen conditions",
          "JavaScript — a CSS rule that applies styles based on screen conditions"
        ],
        "answerIndex": 0,
        "explanation": "It supports responsive design"
      },
      {
        "id": "website-development-maintenance-mcq-156",
        "prompt": "What best defines semantic HTML?",
        "options": [
          "using elements that describe meaning, such as header, nav, and article",
          "a tool mainly used for HTML",
          "a concept mainly concerned with CSS",
          "an item best described as JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "It improves structure and accessibility"
      },
      {
        "id": "website-development-maintenance-mcq-157",
        "prompt": "Which option is the best example of semantic HTML?",
        "options": [
          "building a page with proper semantic tags",
          "using HTML instead of planning logic",
          "avoiding CSS completely",
          "treating JavaScript as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It improves structure and accessibility"
      },
      {
        "id": "website-development-maintenance-mcq-158",
        "prompt": "Which statement about semantic HTML is correct?",
        "options": [
          "It improves structure and accessibility",
          "semantic HTML is mainly used to replace every other topic in the subject",
          "semantic HTML is only relevant after deployment and never during learning",
          "semantic HTML always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "using elements that describe meaning, such as header, nav, and article"
      },
      {
        "id": "website-development-maintenance-mcq-159",
        "prompt": "A learner is building a page with proper semantic tags. Which concept is most relevant?",
        "options": [
          "semantic HTML",
          "HTML",
          "CSS",
          "JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "using elements that describe meaning, such as header, nav, and article"
      },
      {
        "id": "website-development-maintenance-mcq-160",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "semantic HTML — using elements that describe meaning, such as header, nav, and article",
          "HTML — using elements that describe meaning, such as header, nav, and article",
          "CSS — using elements that describe meaning, such as header, nav, and article",
          "JavaScript — using elements that describe meaning, such as header, nav, and article"
        ],
        "answerIndex": 0,
        "explanation": "It improves structure and accessibility"
      },
      {
        "id": "website-development-maintenance-mcq-161",
        "prompt": "What best defines version control?",
        "options": [
          "tracking changes to website files over time",
          "a tool mainly used for HTML",
          "a concept mainly concerned with CSS",
          "an item best described as JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "It supports teamwork and recovery"
      },
      {
        "id": "website-development-maintenance-mcq-162",
        "prompt": "Which option is the best example of version control?",
        "options": [
          "using Git to manage updates",
          "using HTML instead of planning logic",
          "avoiding CSS completely",
          "treating JavaScript as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It supports teamwork and recovery"
      },
      {
        "id": "website-development-maintenance-mcq-163",
        "prompt": "Which statement about version control is correct?",
        "options": [
          "It supports teamwork and recovery",
          "version control is mainly used to replace every other topic in the subject",
          "version control is only relevant after deployment and never during learning",
          "version control always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "tracking changes to website files over time"
      },
      {
        "id": "website-development-maintenance-mcq-164",
        "prompt": "A learner is using Git to manage updates. Which concept is most relevant?",
        "options": [
          "version control",
          "HTML",
          "CSS",
          "JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "tracking changes to website files over time"
      },
      {
        "id": "website-development-maintenance-mcq-165",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "version control — tracking changes to website files over time",
          "HTML — tracking changes to website files over time",
          "CSS — tracking changes to website files over time",
          "JavaScript — tracking changes to website files over time"
        ],
        "answerIndex": 0,
        "explanation": "It supports teamwork and recovery"
      },
      {
        "id": "website-development-maintenance-mcq-166",
        "prompt": "What best defines deployment?",
        "options": [
          "the process of moving a finished site to a live server",
          "a tool mainly used for HTML",
          "a concept mainly concerned with CSS",
          "an item best described as JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "Deployment makes the site public"
      },
      {
        "id": "website-development-maintenance-mcq-167",
        "prompt": "Which option is the best example of deployment?",
        "options": [
          "publishing a website from local machine to hosting",
          "using HTML instead of planning logic",
          "avoiding CSS completely",
          "treating JavaScript as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Deployment makes the site public"
      },
      {
        "id": "website-development-maintenance-mcq-168",
        "prompt": "Which statement about deployment is correct?",
        "options": [
          "Deployment makes the site public",
          "deployment is mainly used to replace every other topic in the subject",
          "deployment is only relevant after deployment and never during learning",
          "deployment always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "the process of moving a finished site to a live server"
      },
      {
        "id": "website-development-maintenance-mcq-169",
        "prompt": "A learner is publishing a website from local machine to hosting. Which concept is most relevant?",
        "options": [
          "deployment",
          "HTML",
          "CSS",
          "JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "the process of moving a finished site to a live server"
      },
      {
        "id": "website-development-maintenance-mcq-170",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "deployment — the process of moving a finished site to a live server",
          "HTML — the process of moving a finished site to a live server",
          "CSS — the process of moving a finished site to a live server",
          "JavaScript — the process of moving a finished site to a live server"
        ],
        "answerIndex": 0,
        "explanation": "Deployment makes the site public"
      },
      {
        "id": "website-development-maintenance-mcq-171",
        "prompt": "What best defines uptime?",
        "options": [
          "the amount of time a website remains available to users",
          "a tool mainly used for HTML",
          "a concept mainly concerned with CSS",
          "an item best described as JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "Higher uptime means better reliability"
      },
      {
        "id": "website-development-maintenance-mcq-172",
        "prompt": "Which option is the best example of uptime?",
        "options": [
          "a host promising 99.9% availability",
          "using HTML instead of planning logic",
          "avoiding CSS completely",
          "treating JavaScript as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Higher uptime means better reliability"
      },
      {
        "id": "website-development-maintenance-mcq-173",
        "prompt": "Which statement about uptime is correct?",
        "options": [
          "Higher uptime means better reliability",
          "uptime is mainly used to replace every other topic in the subject",
          "uptime is only relevant after deployment and never during learning",
          "uptime always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "the amount of time a website remains available to users"
      },
      {
        "id": "website-development-maintenance-mcq-174",
        "prompt": "A learner is a host promising 99.9% availability. Which concept is most relevant?",
        "options": [
          "uptime",
          "HTML",
          "CSS",
          "JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "the amount of time a website remains available to users"
      },
      {
        "id": "website-development-maintenance-mcq-175",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "uptime — the amount of time a website remains available to users",
          "HTML — the amount of time a website remains available to users",
          "CSS — the amount of time a website remains available to users",
          "JavaScript — the amount of time a website remains available to users"
        ],
        "answerIndex": 0,
        "explanation": "Higher uptime means better reliability"
      },
      {
        "id": "website-development-maintenance-mcq-176",
        "prompt": "What best defines bandwidth?",
        "options": [
          "the amount of data that can be transferred for site traffic",
          "a tool mainly used for HTML",
          "a concept mainly concerned with CSS",
          "an item best described as JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "It affects performance and cost"
      },
      {
        "id": "website-development-maintenance-mcq-177",
        "prompt": "Which option is the best example of bandwidth?",
        "options": [
          "hosting plan limits on monthly data transfer",
          "using HTML instead of planning logic",
          "avoiding CSS completely",
          "treating JavaScript as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It affects performance and cost"
      },
      {
        "id": "website-development-maintenance-mcq-178",
        "prompt": "Which statement about bandwidth is correct?",
        "options": [
          "It affects performance and cost",
          "bandwidth is mainly used to replace every other topic in the subject",
          "bandwidth is only relevant after deployment and never during learning",
          "bandwidth always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "the amount of data that can be transferred for site traffic"
      },
      {
        "id": "website-development-maintenance-mcq-179",
        "prompt": "A learner is hosting plan limits on monthly data transfer. Which concept is most relevant?",
        "options": [
          "bandwidth",
          "HTML",
          "CSS",
          "JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "the amount of data that can be transferred for site traffic"
      },
      {
        "id": "website-development-maintenance-mcq-180",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "bandwidth — the amount of data that can be transferred for site traffic",
          "HTML — the amount of data that can be transferred for site traffic",
          "CSS — the amount of data that can be transferred for site traffic",
          "JavaScript — the amount of data that can be transferred for site traffic"
        ],
        "answerIndex": 0,
        "explanation": "It affects performance and cost"
      },
      {
        "id": "website-development-maintenance-mcq-181",
        "prompt": "What best defines SSL certificate?",
        "options": [
          "a digital certificate that enables HTTPS and secure communication",
          "a tool mainly used for HTML",
          "a concept mainly concerned with CSS",
          "an item best described as JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "It protects data in transit"
      },
      {
        "id": "website-development-maintenance-mcq-182",
        "prompt": "Which option is the best example of SSL certificate?",
        "options": [
          "showing a padlock in the browser",
          "using HTML instead of planning logic",
          "avoiding CSS completely",
          "treating JavaScript as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It protects data in transit"
      },
      {
        "id": "website-development-maintenance-mcq-183",
        "prompt": "Which statement about SSL certificate is correct?",
        "options": [
          "It protects data in transit",
          "SSL certificate is mainly used to replace every other topic in the subject",
          "SSL certificate is only relevant after deployment and never during learning",
          "SSL certificate always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a digital certificate that enables HTTPS and secure communication"
      },
      {
        "id": "website-development-maintenance-mcq-184",
        "prompt": "A learner is showing a padlock in the browser. Which concept is most relevant?",
        "options": [
          "SSL certificate",
          "HTML",
          "CSS",
          "JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "a digital certificate that enables HTTPS and secure communication"
      },
      {
        "id": "website-development-maintenance-mcq-185",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "SSL certificate — a digital certificate that enables HTTPS and secure communication",
          "HTML — a digital certificate that enables HTTPS and secure communication",
          "CSS — a digital certificate that enables HTTPS and secure communication",
          "JavaScript — a digital certificate that enables HTTPS and secure communication"
        ],
        "answerIndex": 0,
        "explanation": "It protects data in transit"
      },
      {
        "id": "website-development-maintenance-mcq-186",
        "prompt": "What best defines HTTP status code?",
        "options": [
          "a numeric code returned by a server to describe a response",
          "a tool mainly used for HTML",
          "a concept mainly concerned with CSS",
          "an item best described as JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "Codes help diagnose issues"
      },
      {
        "id": "website-development-maintenance-mcq-187",
        "prompt": "Which option is the best example of HTTP status code?",
        "options": [
          "404 for not found",
          "using HTML instead of planning logic",
          "avoiding CSS completely",
          "treating JavaScript as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Codes help diagnose issues"
      },
      {
        "id": "website-development-maintenance-mcq-188",
        "prompt": "Which statement about HTTP status code is correct?",
        "options": [
          "Codes help diagnose issues",
          "HTTP status code is mainly used to replace every other topic in the subject",
          "HTTP status code is only relevant after deployment and never during learning",
          "HTTP status code always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a numeric code returned by a server to describe a response"
      },
      {
        "id": "website-development-maintenance-mcq-189",
        "prompt": "A learner is 404 for not found. Which concept is most relevant?",
        "options": [
          "HTTP status code",
          "HTML",
          "CSS",
          "JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "a numeric code returned by a server to describe a response"
      },
      {
        "id": "website-development-maintenance-mcq-190",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "HTTP status code — a numeric code returned by a server to describe a response",
          "HTML — a numeric code returned by a server to describe a response",
          "CSS — a numeric code returned by a server to describe a response",
          "JavaScript — a numeric code returned by a server to describe a response"
        ],
        "answerIndex": 0,
        "explanation": "Codes help diagnose issues"
      },
      {
        "id": "website-development-maintenance-mcq-191",
        "prompt": "What best defines cache?",
        "options": [
          "stored data used to load content faster on repeated visits",
          "a tool mainly used for HTML",
          "a concept mainly concerned with CSS",
          "an item best described as JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "Caching improves speed"
      },
      {
        "id": "website-development-maintenance-mcq-192",
        "prompt": "Which option is the best example of cache?",
        "options": [
          "browser reusing images instead of downloading again",
          "using HTML instead of planning logic",
          "avoiding CSS completely",
          "treating JavaScript as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Caching improves speed"
      },
      {
        "id": "website-development-maintenance-mcq-193",
        "prompt": "Which statement about cache is correct?",
        "options": [
          "Caching improves speed",
          "cache is mainly used to replace every other topic in the subject",
          "cache is only relevant after deployment and never during learning",
          "cache always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "stored data used to load content faster on repeated visits"
      },
      {
        "id": "website-development-maintenance-mcq-194",
        "prompt": "A learner is browser reusing images instead of downloading again. Which concept is most relevant?",
        "options": [
          "cache",
          "HTML",
          "CSS",
          "JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "stored data used to load content faster on repeated visits"
      },
      {
        "id": "website-development-maintenance-mcq-195",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "cache — stored data used to load content faster on repeated visits",
          "HTML — stored data used to load content faster on repeated visits",
          "CSS — stored data used to load content faster on repeated visits",
          "JavaScript — stored data used to load content faster on repeated visits"
        ],
        "answerIndex": 0,
        "explanation": "Caching improves speed"
      },
      {
        "id": "website-development-maintenance-mcq-196",
        "prompt": "What best defines content update?",
        "options": [
          "the act of revising text, media, or information on a website",
          "a tool mainly used for HTML",
          "a concept mainly concerned with CSS",
          "an item best described as JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "Fresh content keeps a site relevant"
      },
      {
        "id": "website-development-maintenance-mcq-197",
        "prompt": "Which option is the best example of content update?",
        "options": [
          "changing the academic calendar on a school site",
          "using HTML instead of planning logic",
          "avoiding CSS completely",
          "treating JavaScript as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Fresh content keeps a site relevant"
      },
      {
        "id": "website-development-maintenance-mcq-198",
        "prompt": "Which statement about content update is correct?",
        "options": [
          "Fresh content keeps a site relevant",
          "content update is mainly used to replace every other topic in the subject",
          "content update is only relevant after deployment and never during learning",
          "content update always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "the act of revising text, media, or information on a website"
      },
      {
        "id": "website-development-maintenance-mcq-199",
        "prompt": "A learner is changing the academic calendar on a school site. Which concept is most relevant?",
        "options": [
          "content update",
          "HTML",
          "CSS",
          "JavaScript"
        ],
        "answerIndex": 0,
        "explanation": "the act of revising text, media, or information on a website"
      },
      {
        "id": "website-development-maintenance-mcq-200",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "content update — the act of revising text, media, or information on a website",
          "HTML — the act of revising text, media, or information on a website",
          "CSS — the act of revising text, media, or information on a website",
          "JavaScript — the act of revising text, media, or information on a website"
        ],
        "answerIndex": 0,
        "explanation": "Fresh content keeps a site relevant"
      }
    ],
    "openEnded": [
      {
        "id": "website-development-maintenance-open-1",
        "kind": "descriptive",
        "prompt": "Define HTML and give one practical example.",
        "sampleAnswer": "HTML: the standard markup language used to structure web pages. Example: creating headings, paragraphs, links, and forms. HTML gives structure to a page.",
        "markingGuide": "Award marks for a clear definition and a relevant example."
      },
      {
        "id": "website-development-maintenance-open-2",
        "kind": "descriptive",
        "prompt": "Differentiate between CSS and JavaScript.",
        "sampleAnswer": "CSS: a style sheet language used to control the presentation of web pages. Example: changing colors, spacing, and layouts. CSS focuses on appearance.",
        "markingGuide": "Look for at least two clear differences with correct terminology."
      },
      {
        "id": "website-development-maintenance-open-3",
        "kind": "descriptive",
        "prompt": "Explain the importance of JavaScript in Website Development and Maintenance.",
        "sampleAnswer": "JavaScript: a scripting language used to add interactivity to web pages. Example: validating a form before submission. It runs in the browser.",
        "markingGuide": "Credit explanation of purpose, benefits, and one application."
      },
      {
        "id": "website-development-maintenance-open-4",
        "kind": "descriptive",
        "prompt": "List and explain three key points a student should remember about responsive design.",
        "sampleAnswer": "responsive design: an approach that makes pages adapt well to different screen sizes. Example: a layout that works on phone and desktop. Media queries are often used.",
        "markingGuide": "Any three correct explained points earn marks."
      },
      {
        "id": "website-development-maintenance-open-5",
        "kind": "descriptive",
        "prompt": "Describe a short scenario where navigation menu should be applied.",
        "sampleAnswer": "navigation menu: a set of links that helps users move through a website. Example: top bar links for Home, About, and Contact. Navigation supports usability.",
        "markingGuide": "Marks for a realistic scenario and correct application."
      },
      {
        "id": "website-development-maintenance-open-6",
        "kind": "descriptive",
        "prompt": "Define homepage and give one practical example.",
        "sampleAnswer": "homepage: the main entry page of a website. Example: the first page visitors see when opening a site. It often introduces the site.",
        "markingGuide": "Award marks for a clear definition and a relevant example."
      },
      {
        "id": "website-development-maintenance-open-7",
        "kind": "descriptive",
        "prompt": "Differentiate between hyperlink and domain name.",
        "sampleAnswer": "hyperlink: a clickable reference that opens another page or resource. Example: an anchor tag pointing to contact.html. Links connect web resources.",
        "markingGuide": "Look for at least two clear differences with correct terminology."
      },
      {
        "id": "website-development-maintenance-open-8",
        "kind": "descriptive",
        "prompt": "Explain the importance of domain name in Website Development and Maintenance.",
        "sampleAnswer": "domain name: the human-readable address used to access a website. Example: example.com. It maps to a server address.",
        "markingGuide": "Credit explanation of purpose, benefits, and one application."
      },
      {
        "id": "website-development-maintenance-open-9",
        "kind": "descriptive",
        "prompt": "List and explain three key points a student should remember about web hosting.",
        "sampleAnswer": "web hosting: a service that stores website files and makes them available online. Example: uploading project files to a hosting server. Hosting keeps the site reachable.",
        "markingGuide": "Any three correct explained points earn marks."
      },
      {
        "id": "website-development-maintenance-open-10",
        "kind": "descriptive",
        "prompt": "Describe a short scenario where web server should be applied.",
        "sampleAnswer": "web server: software or hardware that delivers website content to clients. Example: Apache or Nginx serving pages. Servers respond to HTTP requests.",
        "markingGuide": "Marks for a realistic scenario and correct application."
      },
      {
        "id": "website-development-maintenance-open-11",
        "kind": "descriptive",
        "prompt": "Define FTP and give one practical example.",
        "sampleAnswer": "FTP: a file transfer protocol used to move files between systems. Example: uploading site files from a laptop to a server. It supports website deployment.",
        "markingGuide": "Award marks for a clear definition and a relevant example."
      },
      {
        "id": "website-development-maintenance-open-12",
        "kind": "descriptive",
        "prompt": "Differentiate between SFTP and content management system.",
        "sampleAnswer": "SFTP: a secure file transfer protocol that encrypts transferred data. Example: sending updated site files safely to a host. It is safer than plain FTP.",
        "markingGuide": "Look for at least two clear differences with correct terminology."
      },
      {
        "id": "website-development-maintenance-open-13",
        "kind": "descriptive",
        "prompt": "Explain the importance of content management system in Website Development and Maintenance.",
        "sampleAnswer": "content management system: software used to create and manage website content more easily. Example: using WordPress to update pages. A CMS reduces manual coding.",
        "markingGuide": "Credit explanation of purpose, benefits, and one application."
      },
      {
        "id": "website-development-maintenance-open-14",
        "kind": "descriptive",
        "prompt": "List and explain three key points a student should remember about wireframe.",
        "sampleAnswer": "wireframe: a low-detail layout sketch of a web page. Example: planning where the banner, menu, and form will go. Wireframes focus on structure.",
        "markingGuide": "Any three correct explained points earn marks."
      },
      {
        "id": "website-development-maintenance-open-15",
        "kind": "descriptive",
        "prompt": "Describe a short scenario where prototype should be applied.",
        "sampleAnswer": "prototype: a working model used to test ideas before full development. Example: clickable sample pages for review. Prototypes help gather feedback.",
        "markingGuide": "Marks for a realistic scenario and correct application."
      },
      {
        "id": "website-development-maintenance-open-16",
        "kind": "descriptive",
        "prompt": "Define usability and give one practical example.",
        "sampleAnswer": "usability: the ease with which users can learn and use a website. Example: clear labels and predictable navigation. Good usability reduces confusion.",
        "markingGuide": "Award marks for a clear definition and a relevant example."
      },
      {
        "id": "website-development-maintenance-open-17",
        "kind": "descriptive",
        "prompt": "Differentiate between accessibility and alt text.",
        "sampleAnswer": "accessibility: designing websites so that people with disabilities can use them. Example: providing alt text and keyboard navigation. Accessibility broadens access.",
        "markingGuide": "Look for at least two clear differences with correct terminology."
      },
      {
        "id": "website-development-maintenance-open-18",
        "kind": "descriptive",
        "prompt": "Explain the importance of alt text in Website Development and Maintenance.",
        "sampleAnswer": "alt text: descriptive text attached to an image for screen readers and fallback display. Example: describing a school logo image. Alt text improves accessibility.",
        "markingGuide": "Credit explanation of purpose, benefits, and one application."
      },
      {
        "id": "website-development-maintenance-open-19",
        "kind": "descriptive",
        "prompt": "List and explain three key points a student should remember about broken link.",
        "sampleAnswer": "broken link: a link that points to a missing or unavailable resource. Example: clicking a page link and getting 404. Broken links harm user experience.",
        "markingGuide": "Any three correct explained points earn marks."
      },
      {
        "id": "website-development-maintenance-open-20",
        "kind": "descriptive",
        "prompt": "Describe a short scenario where browser compatibility should be applied.",
        "sampleAnswer": "browser compatibility: the ability of a website to work correctly in different browsers. Example: a page displaying well in Chrome and Firefox. Testing across browsers is important.",
        "markingGuide": "Marks for a realistic scenario and correct application."
      },
      {
        "id": "website-development-maintenance-open-21",
        "kind": "descriptive",
        "prompt": "Define maintenance and give one practical example.",
        "sampleAnswer": "maintenance: the ongoing process of updating, fixing, and improving a website after launch. Example: changing outdated content and patching issues. Maintenance keeps a site useful.",
        "markingGuide": "Award marks for a clear definition and a relevant example."
      },
      {
        "id": "website-development-maintenance-open-22",
        "kind": "descriptive",
        "prompt": "Differentiate between backup and SEO.",
        "sampleAnswer": "backup: a saved copy of website files or data used for recovery. Example: restoring content after accidental deletion. Backups reduce data loss risk.",
        "markingGuide": "Look for at least two clear differences with correct terminology."
      },
      {
        "id": "website-development-maintenance-open-23",
        "kind": "descriptive",
        "prompt": "Explain the importance of SEO in Website Development and Maintenance.",
        "sampleAnswer": "SEO: search engine optimization used to improve visibility in search results. Example: using descriptive titles and headings. It helps users find the site.",
        "markingGuide": "Credit explanation of purpose, benefits, and one application."
      },
      {
        "id": "website-development-maintenance-open-24",
        "kind": "descriptive",
        "prompt": "List and explain three key points a student should remember about meta description.",
        "sampleAnswer": "meta description: a short summary placed in page metadata. Example: a brief summary shown in search results. It supports SEO and sharing.",
        "markingGuide": "Any three correct explained points earn marks."
      },
      {
        "id": "website-development-maintenance-open-25",
        "kind": "descriptive",
        "prompt": "Describe a short scenario where favicon should be applied.",
        "sampleAnswer": "favicon: the small icon shown in browser tabs for a site. Example: a tiny school logo near the page title. It improves branding.",
        "markingGuide": "Marks for a realistic scenario and correct application."
      },
      {
        "id": "website-development-maintenance-open-26",
        "kind": "code",
        "prompt": "Create a basic HTML page with header, navigation, main section, and footer.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "website-development-maintenance-open-27",
        "kind": "code",
        "prompt": "Write CSS that makes a three-column layout stack on small screens.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "website-development-maintenance-open-28",
        "kind": "code",
        "prompt": "Create a contact form with name, email, and message fields.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "website-development-maintenance-open-29",
        "kind": "code",
        "prompt": "Add client-side validation that checks empty fields before submit.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "website-development-maintenance-open-30",
        "kind": "code",
        "prompt": "Write HTML code for an accessible image with alt text.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "website-development-maintenance-open-31",
        "kind": "code",
        "prompt": "Create a navigation bar with links to four pages.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "website-development-maintenance-open-32",
        "kind": "code",
        "prompt": "Write CSS for a responsive card component.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "website-development-maintenance-open-33",
        "kind": "code",
        "prompt": "Create a page section using semantic HTML tags.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "website-development-maintenance-open-34",
        "kind": "code",
        "prompt": "Write code that displays a custom 404 message area.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "website-development-maintenance-open-35",
        "kind": "code",
        "prompt": "Add a favicon link to an HTML document.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "website-development-maintenance-open-36",
        "kind": "code",
        "prompt": "Write HTML and CSS for a landing page hero section.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "website-development-maintenance-open-37",
        "kind": "code",
        "prompt": "Create a footer with copyright and social links.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "website-development-maintenance-open-38",
        "kind": "code",
        "prompt": "Build a simple FAQ accordion using basic JavaScript.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "website-development-maintenance-open-39",
        "kind": "code",
        "prompt": "Write meta tags for title, description, and viewport.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "website-development-maintenance-open-40",
        "kind": "code",
        "prompt": "Create a maintenance checklist page using HTML lists.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "website-development-maintenance-open-41",
        "kind": "code",
        "prompt": "Create a basic HTML page with header, navigation, main section, and footer. Add brief comments to explain each major step.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "website-development-maintenance-open-42",
        "kind": "code",
        "prompt": "Write CSS that makes a three-column layout stack on small screens. Add brief comments to explain each major step.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "website-development-maintenance-open-43",
        "kind": "code",
        "prompt": "Create a contact form with name, email, and message fields. Add brief comments to explain each major step.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "website-development-maintenance-open-44",
        "kind": "code",
        "prompt": "Add client-side validation that checks empty fields before submit. Add brief comments to explain each major step.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "website-development-maintenance-open-45",
        "kind": "code",
        "prompt": "Write HTML code for an accessible image with alt text. Add brief comments to explain each major step.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "website-development-maintenance-open-46",
        "kind": "code",
        "prompt": "Create a navigation bar with links to four pages. Add brief comments to explain each major step.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "website-development-maintenance-open-47",
        "kind": "code",
        "prompt": "Write CSS for a responsive card component. Add brief comments to explain each major step.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "website-development-maintenance-open-48",
        "kind": "code",
        "prompt": "Create a page section using semantic HTML tags. Add brief comments to explain each major step.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "website-development-maintenance-open-49",
        "kind": "code",
        "prompt": "Write code that displays a custom 404 message area. Add brief comments to explain each major step.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "website-development-maintenance-open-50",
        "kind": "code",
        "prompt": "Add a favicon link to an HTML document. Add brief comments to explain each major step.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      }
    ]
  },
  {
    "slug": "system-analysis-design",
    "name": "System Analysis and Design",
    "shortName": "SAD",
    "description": "Requirements, feasibility, modelling, UML, documentation, testing, and system implementation planning.",
    "themeColor": "#7c3aed",
    "multipleChoice": [
      {
        "id": "system-analysis-design-mcq-1",
        "prompt": "What best defines system?",
        "options": [
          "a set of related components working together to achieve a purpose",
          "a tool mainly used for analysis",
          "a concept mainly concerned with design",
          "an item best described as feasibility study"
        ],
        "answerIndex": 0,
        "explanation": "Systems have inputs, processes, and outputs"
      },
      {
        "id": "system-analysis-design-mcq-2",
        "prompt": "Which option is the best example of system?",
        "options": [
          "a school management solution handling registration and reports",
          "using analysis instead of planning logic",
          "avoiding design completely",
          "treating feasibility study as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Systems have inputs, processes, and outputs"
      },
      {
        "id": "system-analysis-design-mcq-3",
        "prompt": "Which statement about system is correct?",
        "options": [
          "Systems have inputs, processes, and outputs",
          "system is mainly used to replace every other topic in the subject",
          "system is only relevant after deployment and never during learning",
          "system always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a set of related components working together to achieve a purpose"
      },
      {
        "id": "system-analysis-design-mcq-4",
        "prompt": "A learner is a school management solution handling registration and reports. Which concept is most relevant?",
        "options": [
          "system",
          "analysis",
          "design",
          "feasibility study"
        ],
        "answerIndex": 0,
        "explanation": "a set of related components working together to achieve a purpose"
      },
      {
        "id": "system-analysis-design-mcq-5",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "system — a set of related components working together to achieve a purpose",
          "analysis — a set of related components working together to achieve a purpose",
          "design — a set of related components working together to achieve a purpose",
          "feasibility study — a set of related components working together to achieve a purpose"
        ],
        "answerIndex": 0,
        "explanation": "Systems have inputs, processes, and outputs"
      },
      {
        "id": "system-analysis-design-mcq-6",
        "prompt": "What best defines analysis?",
        "options": [
          "the study of a current problem and user needs before building a solution",
          "a tool mainly used for system",
          "a concept mainly concerned with design",
          "an item best described as feasibility study"
        ],
        "answerIndex": 0,
        "explanation": "Analysis focuses on understanding requirements"
      },
      {
        "id": "system-analysis-design-mcq-7",
        "prompt": "Which option is the best example of analysis?",
        "options": [
          "examining how marks are recorded today",
          "using system instead of planning logic",
          "avoiding design completely",
          "treating feasibility study as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Analysis focuses on understanding requirements"
      },
      {
        "id": "system-analysis-design-mcq-8",
        "prompt": "Which statement about analysis is correct?",
        "options": [
          "Analysis focuses on understanding requirements",
          "analysis is mainly used to replace every other topic in the subject",
          "analysis is only relevant after deployment and never during learning",
          "analysis always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "the study of a current problem and user needs before building a solution"
      },
      {
        "id": "system-analysis-design-mcq-9",
        "prompt": "A learner is examining how marks are recorded today. Which concept is most relevant?",
        "options": [
          "analysis",
          "system",
          "design",
          "feasibility study"
        ],
        "answerIndex": 0,
        "explanation": "the study of a current problem and user needs before building a solution"
      },
      {
        "id": "system-analysis-design-mcq-10",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "analysis — the study of a current problem and user needs before building a solution",
          "system — the study of a current problem and user needs before building a solution",
          "design — the study of a current problem and user needs before building a solution",
          "feasibility study — the study of a current problem and user needs before building a solution"
        ],
        "answerIndex": 0,
        "explanation": "Analysis focuses on understanding requirements"
      },
      {
        "id": "system-analysis-design-mcq-11",
        "prompt": "What best defines design?",
        "options": [
          "planning how a new system will be structured and implemented",
          "a tool mainly used for system",
          "a concept mainly concerned with analysis",
          "an item best described as feasibility study"
        ],
        "answerIndex": 0,
        "explanation": "Design turns requirements into a blueprint"
      },
      {
        "id": "system-analysis-design-mcq-12",
        "prompt": "Which option is the best example of design?",
        "options": [
          "choosing modules, database tables, and interfaces",
          "using system instead of planning logic",
          "avoiding analysis completely",
          "treating feasibility study as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Design turns requirements into a blueprint"
      },
      {
        "id": "system-analysis-design-mcq-13",
        "prompt": "Which statement about design is correct?",
        "options": [
          "Design turns requirements into a blueprint",
          "design is mainly used to replace every other topic in the subject",
          "design is only relevant after deployment and never during learning",
          "design always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "planning how a new system will be structured and implemented"
      },
      {
        "id": "system-analysis-design-mcq-14",
        "prompt": "A learner is choosing modules, database tables, and interfaces. Which concept is most relevant?",
        "options": [
          "design",
          "system",
          "analysis",
          "feasibility study"
        ],
        "answerIndex": 0,
        "explanation": "planning how a new system will be structured and implemented"
      },
      {
        "id": "system-analysis-design-mcq-15",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "design — planning how a new system will be structured and implemented",
          "system — planning how a new system will be structured and implemented",
          "analysis — planning how a new system will be structured and implemented",
          "feasibility study — planning how a new system will be structured and implemented"
        ],
        "answerIndex": 0,
        "explanation": "Design turns requirements into a blueprint"
      },
      {
        "id": "system-analysis-design-mcq-16",
        "prompt": "What best defines feasibility study?",
        "options": [
          "an investigation that checks whether a proposed system is practical and worthwhile",
          "a tool mainly used for system",
          "a concept mainly concerned with analysis",
          "an item best described as design"
        ],
        "answerIndex": 0,
        "explanation": "It reduces project risk"
      },
      {
        "id": "system-analysis-design-mcq-17",
        "prompt": "Which option is the best example of feasibility study?",
        "options": [
          "estimating cost, time, and technical capacity before development",
          "using system instead of planning logic",
          "avoiding analysis completely",
          "treating design as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It reduces project risk"
      },
      {
        "id": "system-analysis-design-mcq-18",
        "prompt": "Which statement about feasibility study is correct?",
        "options": [
          "It reduces project risk",
          "feasibility study is mainly used to replace every other topic in the subject",
          "feasibility study is only relevant after deployment and never during learning",
          "feasibility study always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "an investigation that checks whether a proposed system is practical and worthwhile"
      },
      {
        "id": "system-analysis-design-mcq-19",
        "prompt": "A learner is estimating cost, time, and technical capacity before development. Which concept is most relevant?",
        "options": [
          "feasibility study",
          "system",
          "analysis",
          "design"
        ],
        "answerIndex": 0,
        "explanation": "an investigation that checks whether a proposed system is practical and worthwhile"
      },
      {
        "id": "system-analysis-design-mcq-20",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "feasibility study — an investigation that checks whether a proposed system is practical and worthwhile",
          "system — an investigation that checks whether a proposed system is practical and worthwhile",
          "analysis — an investigation that checks whether a proposed system is practical and worthwhile",
          "design — an investigation that checks whether a proposed system is practical and worthwhile"
        ],
        "answerIndex": 0,
        "explanation": "It reduces project risk"
      },
      {
        "id": "system-analysis-design-mcq-21",
        "prompt": "What best defines technical feasibility?",
        "options": [
          "checking whether required technology, tools, and skills are available",
          "a tool mainly used for system",
          "a concept mainly concerned with analysis",
          "an item best described as design"
        ],
        "answerIndex": 0,
        "explanation": "It focuses on technical possibility"
      },
      {
        "id": "system-analysis-design-mcq-22",
        "prompt": "Which option is the best example of technical feasibility?",
        "options": [
          "verifying internet, servers, and developers exist",
          "using system instead of planning logic",
          "avoiding analysis completely",
          "treating design as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It focuses on technical possibility"
      },
      {
        "id": "system-analysis-design-mcq-23",
        "prompt": "Which statement about technical feasibility is correct?",
        "options": [
          "It focuses on technical possibility",
          "technical feasibility is mainly used to replace every other topic in the subject",
          "technical feasibility is only relevant after deployment and never during learning",
          "technical feasibility always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "checking whether required technology, tools, and skills are available"
      },
      {
        "id": "system-analysis-design-mcq-24",
        "prompt": "A learner is verifying internet, servers, and developers exist. Which concept is most relevant?",
        "options": [
          "technical feasibility",
          "system",
          "analysis",
          "design"
        ],
        "answerIndex": 0,
        "explanation": "checking whether required technology, tools, and skills are available"
      },
      {
        "id": "system-analysis-design-mcq-25",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "technical feasibility — checking whether required technology, tools, and skills are available",
          "system — checking whether required technology, tools, and skills are available",
          "analysis — checking whether required technology, tools, and skills are available",
          "design — checking whether required technology, tools, and skills are available"
        ],
        "answerIndex": 0,
        "explanation": "It focuses on technical possibility"
      },
      {
        "id": "system-analysis-design-mcq-26",
        "prompt": "What best defines economic feasibility?",
        "options": [
          "checking whether expected benefits justify project costs",
          "a tool mainly used for system",
          "a concept mainly concerned with analysis",
          "an item best described as design"
        ],
        "answerIndex": 0,
        "explanation": "It focuses on cost and value"
      },
      {
        "id": "system-analysis-design-mcq-27",
        "prompt": "Which option is the best example of economic feasibility?",
        "options": [
          "comparing software benefits against budget",
          "using system instead of planning logic",
          "avoiding analysis completely",
          "treating design as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It focuses on cost and value"
      },
      {
        "id": "system-analysis-design-mcq-28",
        "prompt": "Which statement about economic feasibility is correct?",
        "options": [
          "It focuses on cost and value",
          "economic feasibility is mainly used to replace every other topic in the subject",
          "economic feasibility is only relevant after deployment and never during learning",
          "economic feasibility always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "checking whether expected benefits justify project costs"
      },
      {
        "id": "system-analysis-design-mcq-29",
        "prompt": "A learner is comparing software benefits against budget. Which concept is most relevant?",
        "options": [
          "economic feasibility",
          "system",
          "analysis",
          "design"
        ],
        "answerIndex": 0,
        "explanation": "checking whether expected benefits justify project costs"
      },
      {
        "id": "system-analysis-design-mcq-30",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "economic feasibility — checking whether expected benefits justify project costs",
          "system — checking whether expected benefits justify project costs",
          "analysis — checking whether expected benefits justify project costs",
          "design — checking whether expected benefits justify project costs"
        ],
        "answerIndex": 0,
        "explanation": "It focuses on cost and value"
      },
      {
        "id": "system-analysis-design-mcq-31",
        "prompt": "What best defines operational feasibility?",
        "options": [
          "checking whether the new system will work well in the organization",
          "a tool mainly used for system",
          "a concept mainly concerned with analysis",
          "an item best described as design"
        ],
        "answerIndex": 0,
        "explanation": "It considers people and procedures"
      },
      {
        "id": "system-analysis-design-mcq-32",
        "prompt": "Which option is the best example of operational feasibility?",
        "options": [
          "ensuring staff can use the system in daily work",
          "using system instead of planning logic",
          "avoiding analysis completely",
          "treating design as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It considers people and procedures"
      },
      {
        "id": "system-analysis-design-mcq-33",
        "prompt": "Which statement about operational feasibility is correct?",
        "options": [
          "It considers people and procedures",
          "operational feasibility is mainly used to replace every other topic in the subject",
          "operational feasibility is only relevant after deployment and never during learning",
          "operational feasibility always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "checking whether the new system will work well in the organization"
      },
      {
        "id": "system-analysis-design-mcq-34",
        "prompt": "A learner is ensuring staff can use the system in daily work. Which concept is most relevant?",
        "options": [
          "operational feasibility",
          "system",
          "analysis",
          "design"
        ],
        "answerIndex": 0,
        "explanation": "checking whether the new system will work well in the organization"
      },
      {
        "id": "system-analysis-design-mcq-35",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "operational feasibility — checking whether the new system will work well in the organization",
          "system — checking whether the new system will work well in the organization",
          "analysis — checking whether the new system will work well in the organization",
          "design — checking whether the new system will work well in the organization"
        ],
        "answerIndex": 0,
        "explanation": "It considers people and procedures"
      },
      {
        "id": "system-analysis-design-mcq-36",
        "prompt": "What best defines schedule feasibility?",
        "options": [
          "checking whether the project can be completed on time",
          "a tool mainly used for system",
          "a concept mainly concerned with analysis",
          "an item best described as design"
        ],
        "answerIndex": 0,
        "explanation": "It focuses on deadlines"
      },
      {
        "id": "system-analysis-design-mcq-37",
        "prompt": "Which option is the best example of schedule feasibility?",
        "options": [
          "asking if the team can finish before exams",
          "using system instead of planning logic",
          "avoiding analysis completely",
          "treating design as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It focuses on deadlines"
      },
      {
        "id": "system-analysis-design-mcq-38",
        "prompt": "Which statement about schedule feasibility is correct?",
        "options": [
          "It focuses on deadlines",
          "schedule feasibility is mainly used to replace every other topic in the subject",
          "schedule feasibility is only relevant after deployment and never during learning",
          "schedule feasibility always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "checking whether the project can be completed on time"
      },
      {
        "id": "system-analysis-design-mcq-39",
        "prompt": "A learner is asking if the team can finish before exams. Which concept is most relevant?",
        "options": [
          "schedule feasibility",
          "system",
          "analysis",
          "design"
        ],
        "answerIndex": 0,
        "explanation": "checking whether the project can be completed on time"
      },
      {
        "id": "system-analysis-design-mcq-40",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "schedule feasibility — checking whether the project can be completed on time",
          "system — checking whether the project can be completed on time",
          "analysis — checking whether the project can be completed on time",
          "design — checking whether the project can be completed on time"
        ],
        "answerIndex": 0,
        "explanation": "It focuses on deadlines"
      },
      {
        "id": "system-analysis-design-mcq-41",
        "prompt": "What best defines requirement?",
        "options": [
          "a statement describing what the system must do or the constraints it must meet",
          "a tool mainly used for system",
          "a concept mainly concerned with analysis",
          "an item best described as design"
        ],
        "answerIndex": 0,
        "explanation": "Requirements guide development"
      },
      {
        "id": "system-analysis-design-mcq-42",
        "prompt": "Which option is the best example of requirement?",
        "options": [
          "the system must allow teacher login",
          "using system instead of planning logic",
          "avoiding analysis completely",
          "treating design as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Requirements guide development"
      },
      {
        "id": "system-analysis-design-mcq-43",
        "prompt": "Which statement about requirement is correct?",
        "options": [
          "Requirements guide development",
          "requirement is mainly used to replace every other topic in the subject",
          "requirement is only relevant after deployment and never during learning",
          "requirement always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a statement describing what the system must do or the constraints it must meet"
      },
      {
        "id": "system-analysis-design-mcq-44",
        "prompt": "A learner is the system must allow teacher login. Which concept is most relevant?",
        "options": [
          "requirement",
          "system",
          "analysis",
          "design"
        ],
        "answerIndex": 0,
        "explanation": "a statement describing what the system must do or the constraints it must meet"
      },
      {
        "id": "system-analysis-design-mcq-45",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "requirement — a statement describing what the system must do or the constraints it must meet",
          "system — a statement describing what the system must do or the constraints it must meet",
          "analysis — a statement describing what the system must do or the constraints it must meet",
          "design — a statement describing what the system must do or the constraints it must meet"
        ],
        "answerIndex": 0,
        "explanation": "Requirements guide development"
      },
      {
        "id": "system-analysis-design-mcq-46",
        "prompt": "What best defines functional requirement?",
        "options": [
          "a requirement describing a service or behavior of the system",
          "a tool mainly used for system",
          "a concept mainly concerned with analysis",
          "an item best described as design"
        ],
        "answerIndex": 0,
        "explanation": "It explains what the system does"
      },
      {
        "id": "system-analysis-design-mcq-47",
        "prompt": "Which option is the best example of functional requirement?",
        "options": [
          "the system shall calculate total marks",
          "using system instead of planning logic",
          "avoiding analysis completely",
          "treating design as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It explains what the system does"
      },
      {
        "id": "system-analysis-design-mcq-48",
        "prompt": "Which statement about functional requirement is correct?",
        "options": [
          "It explains what the system does",
          "functional requirement is mainly used to replace every other topic in the subject",
          "functional requirement is only relevant after deployment and never during learning",
          "functional requirement always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a requirement describing a service or behavior of the system"
      },
      {
        "id": "system-analysis-design-mcq-49",
        "prompt": "A learner is the system shall calculate total marks. Which concept is most relevant?",
        "options": [
          "functional requirement",
          "system",
          "analysis",
          "design"
        ],
        "answerIndex": 0,
        "explanation": "a requirement describing a service or behavior of the system"
      },
      {
        "id": "system-analysis-design-mcq-50",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "functional requirement — a requirement describing a service or behavior of the system",
          "system — a requirement describing a service or behavior of the system",
          "analysis — a requirement describing a service or behavior of the system",
          "design — a requirement describing a service or behavior of the system"
        ],
        "answerIndex": 0,
        "explanation": "It explains what the system does"
      },
      {
        "id": "system-analysis-design-mcq-51",
        "prompt": "What best defines non-functional requirement?",
        "options": [
          "a requirement describing quality attributes or constraints",
          "a tool mainly used for system",
          "a concept mainly concerned with analysis",
          "an item best described as design"
        ],
        "answerIndex": 0,
        "explanation": "It explains how well the system performs"
      },
      {
        "id": "system-analysis-design-mcq-52",
        "prompt": "Which option is the best example of non-functional requirement?",
        "options": [
          "the page should load within 3 seconds",
          "using system instead of planning logic",
          "avoiding analysis completely",
          "treating design as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It explains how well the system performs"
      },
      {
        "id": "system-analysis-design-mcq-53",
        "prompt": "Which statement about non-functional requirement is correct?",
        "options": [
          "It explains how well the system performs",
          "non-functional requirement is mainly used to replace every other topic in the subject",
          "non-functional requirement is only relevant after deployment and never during learning",
          "non-functional requirement always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a requirement describing quality attributes or constraints"
      },
      {
        "id": "system-analysis-design-mcq-54",
        "prompt": "A learner is the page should load within 3 seconds. Which concept is most relevant?",
        "options": [
          "non-functional requirement",
          "system",
          "analysis",
          "design"
        ],
        "answerIndex": 0,
        "explanation": "a requirement describing quality attributes or constraints"
      },
      {
        "id": "system-analysis-design-mcq-55",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "non-functional requirement — a requirement describing quality attributes or constraints",
          "system — a requirement describing quality attributes or constraints",
          "analysis — a requirement describing quality attributes or constraints",
          "design — a requirement describing quality attributes or constraints"
        ],
        "answerIndex": 0,
        "explanation": "It explains how well the system performs"
      },
      {
        "id": "system-analysis-design-mcq-56",
        "prompt": "What best defines fact finding?",
        "options": [
          "methods used to collect information about the current system and user needs",
          "a tool mainly used for system",
          "a concept mainly concerned with analysis",
          "an item best described as design"
        ],
        "answerIndex": 0,
        "explanation": "Good facts lead to better requirements"
      },
      {
        "id": "system-analysis-design-mcq-57",
        "prompt": "Which option is the best example of fact finding?",
        "options": [
          "using interviews and observation",
          "using system instead of planning logic",
          "avoiding analysis completely",
          "treating design as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Good facts lead to better requirements"
      },
      {
        "id": "system-analysis-design-mcq-58",
        "prompt": "Which statement about fact finding is correct?",
        "options": [
          "Good facts lead to better requirements",
          "fact finding is mainly used to replace every other topic in the subject",
          "fact finding is only relevant after deployment and never during learning",
          "fact finding always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "methods used to collect information about the current system and user needs"
      },
      {
        "id": "system-analysis-design-mcq-59",
        "prompt": "A learner is using interviews and observation. Which concept is most relevant?",
        "options": [
          "fact finding",
          "system",
          "analysis",
          "design"
        ],
        "answerIndex": 0,
        "explanation": "methods used to collect information about the current system and user needs"
      },
      {
        "id": "system-analysis-design-mcq-60",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "fact finding — methods used to collect information about the current system and user needs",
          "system — methods used to collect information about the current system and user needs",
          "analysis — methods used to collect information about the current system and user needs",
          "design — methods used to collect information about the current system and user needs"
        ],
        "answerIndex": 0,
        "explanation": "Good facts lead to better requirements"
      },
      {
        "id": "system-analysis-design-mcq-61",
        "prompt": "What best defines interview?",
        "options": [
          "a fact-finding technique that gathers information through direct questioning",
          "a tool mainly used for system",
          "a concept mainly concerned with analysis",
          "an item best described as design"
        ],
        "answerIndex": 0,
        "explanation": "It provides detailed insights"
      },
      {
        "id": "system-analysis-design-mcq-62",
        "prompt": "Which option is the best example of interview?",
        "options": [
          "meeting the bursar to ask about fee records",
          "using system instead of planning logic",
          "avoiding analysis completely",
          "treating design as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It provides detailed insights"
      },
      {
        "id": "system-analysis-design-mcq-63",
        "prompt": "Which statement about interview is correct?",
        "options": [
          "It provides detailed insights",
          "interview is mainly used to replace every other topic in the subject",
          "interview is only relevant after deployment and never during learning",
          "interview always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a fact-finding technique that gathers information through direct questioning"
      },
      {
        "id": "system-analysis-design-mcq-64",
        "prompt": "A learner is meeting the bursar to ask about fee records. Which concept is most relevant?",
        "options": [
          "interview",
          "system",
          "analysis",
          "design"
        ],
        "answerIndex": 0,
        "explanation": "a fact-finding technique that gathers information through direct questioning"
      },
      {
        "id": "system-analysis-design-mcq-65",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "interview — a fact-finding technique that gathers information through direct questioning",
          "system — a fact-finding technique that gathers information through direct questioning",
          "analysis — a fact-finding technique that gathers information through direct questioning",
          "design — a fact-finding technique that gathers information through direct questioning"
        ],
        "answerIndex": 0,
        "explanation": "It provides detailed insights"
      },
      {
        "id": "system-analysis-design-mcq-66",
        "prompt": "What best defines questionnaire?",
        "options": [
          "a fact-finding tool that collects responses from many people using prepared questions",
          "a tool mainly used for system",
          "a concept mainly concerned with analysis",
          "an item best described as design"
        ],
        "answerIndex": 0,
        "explanation": "It reaches many respondents quickly"
      },
      {
        "id": "system-analysis-design-mcq-67",
        "prompt": "Which option is the best example of questionnaire?",
        "options": [
          "surveying teachers about report generation",
          "using system instead of planning logic",
          "avoiding analysis completely",
          "treating design as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It reaches many respondents quickly"
      },
      {
        "id": "system-analysis-design-mcq-68",
        "prompt": "Which statement about questionnaire is correct?",
        "options": [
          "It reaches many respondents quickly",
          "questionnaire is mainly used to replace every other topic in the subject",
          "questionnaire is only relevant after deployment and never during learning",
          "questionnaire always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a fact-finding tool that collects responses from many people using prepared questions"
      },
      {
        "id": "system-analysis-design-mcq-69",
        "prompt": "A learner is surveying teachers about report generation. Which concept is most relevant?",
        "options": [
          "questionnaire",
          "system",
          "analysis",
          "design"
        ],
        "answerIndex": 0,
        "explanation": "a fact-finding tool that collects responses from many people using prepared questions"
      },
      {
        "id": "system-analysis-design-mcq-70",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "questionnaire — a fact-finding tool that collects responses from many people using prepared questions",
          "system — a fact-finding tool that collects responses from many people using prepared questions",
          "analysis — a fact-finding tool that collects responses from many people using prepared questions",
          "design — a fact-finding tool that collects responses from many people using prepared questions"
        ],
        "answerIndex": 0,
        "explanation": "It reaches many respondents quickly"
      },
      {
        "id": "system-analysis-design-mcq-71",
        "prompt": "What best defines observation?",
        "options": [
          "a fact-finding method where the analyst watches work being done",
          "a tool mainly used for system",
          "a concept mainly concerned with analysis",
          "an item best described as design"
        ],
        "answerIndex": 0,
        "explanation": "It captures real practices"
      },
      {
        "id": "system-analysis-design-mcq-72",
        "prompt": "Which option is the best example of observation?",
        "options": [
          "seeing how the secretary records applications",
          "using system instead of planning logic",
          "avoiding analysis completely",
          "treating design as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It captures real practices"
      },
      {
        "id": "system-analysis-design-mcq-73",
        "prompt": "Which statement about observation is correct?",
        "options": [
          "It captures real practices",
          "observation is mainly used to replace every other topic in the subject",
          "observation is only relevant after deployment and never during learning",
          "observation always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a fact-finding method where the analyst watches work being done"
      },
      {
        "id": "system-analysis-design-mcq-74",
        "prompt": "A learner is seeing how the secretary records applications. Which concept is most relevant?",
        "options": [
          "observation",
          "system",
          "analysis",
          "design"
        ],
        "answerIndex": 0,
        "explanation": "a fact-finding method where the analyst watches work being done"
      },
      {
        "id": "system-analysis-design-mcq-75",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "observation — a fact-finding method where the analyst watches work being done",
          "system — a fact-finding method where the analyst watches work being done",
          "analysis — a fact-finding method where the analyst watches work being done",
          "design — a fact-finding method where the analyst watches work being done"
        ],
        "answerIndex": 0,
        "explanation": "It captures real practices"
      },
      {
        "id": "system-analysis-design-mcq-76",
        "prompt": "What best defines document review?",
        "options": [
          "studying existing forms, reports, and procedures to understand a system",
          "a tool mainly used for system",
          "a concept mainly concerned with analysis",
          "an item best described as design"
        ],
        "answerIndex": 0,
        "explanation": "Existing documents reveal current needs"
      },
      {
        "id": "system-analysis-design-mcq-77",
        "prompt": "Which option is the best example of document review?",
        "options": [
          "examining admission forms and reports",
          "using system instead of planning logic",
          "avoiding analysis completely",
          "treating design as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Existing documents reveal current needs"
      },
      {
        "id": "system-analysis-design-mcq-78",
        "prompt": "Which statement about document review is correct?",
        "options": [
          "Existing documents reveal current needs",
          "document review is mainly used to replace every other topic in the subject",
          "document review is only relevant after deployment and never during learning",
          "document review always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "studying existing forms, reports, and procedures to understand a system"
      },
      {
        "id": "system-analysis-design-mcq-79",
        "prompt": "A learner is examining admission forms and reports. Which concept is most relevant?",
        "options": [
          "document review",
          "system",
          "analysis",
          "design"
        ],
        "answerIndex": 0,
        "explanation": "studying existing forms, reports, and procedures to understand a system"
      },
      {
        "id": "system-analysis-design-mcq-80",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "document review — studying existing forms, reports, and procedures to understand a system",
          "system — studying existing forms, reports, and procedures to understand a system",
          "analysis — studying existing forms, reports, and procedures to understand a system",
          "design — studying existing forms, reports, and procedures to understand a system"
        ],
        "answerIndex": 0,
        "explanation": "Existing documents reveal current needs"
      },
      {
        "id": "system-analysis-design-mcq-81",
        "prompt": "What best defines DFD?",
        "options": [
          "a data flow diagram that shows movement of data through a system",
          "a tool mainly used for system",
          "a concept mainly concerned with analysis",
          "an item best described as design"
        ],
        "answerIndex": 0,
        "explanation": "It models data movement"
      },
      {
        "id": "system-analysis-design-mcq-82",
        "prompt": "Which option is the best example of DFD?",
        "options": [
          "processes, data stores, and external entities on a diagram",
          "using system instead of planning logic",
          "avoiding analysis completely",
          "treating design as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It models data movement"
      },
      {
        "id": "system-analysis-design-mcq-83",
        "prompt": "Which statement about DFD is correct?",
        "options": [
          "It models data movement",
          "DFD is mainly used to replace every other topic in the subject",
          "DFD is only relevant after deployment and never during learning",
          "DFD always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a data flow diagram that shows movement of data through a system"
      },
      {
        "id": "system-analysis-design-mcq-84",
        "prompt": "A learner is processes, data stores, and external entities on a diagram. Which concept is most relevant?",
        "options": [
          "DFD",
          "system",
          "analysis",
          "design"
        ],
        "answerIndex": 0,
        "explanation": "a data flow diagram that shows movement of data through a system"
      },
      {
        "id": "system-analysis-design-mcq-85",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "DFD — a data flow diagram that shows movement of data through a system",
          "system — a data flow diagram that shows movement of data through a system",
          "analysis — a data flow diagram that shows movement of data through a system",
          "design — a data flow diagram that shows movement of data through a system"
        ],
        "answerIndex": 0,
        "explanation": "It models data movement"
      },
      {
        "id": "system-analysis-design-mcq-86",
        "prompt": "What best defines context diagram?",
        "options": [
          "the highest-level DFD showing the system as one process with external entities",
          "a tool mainly used for system",
          "a concept mainly concerned with analysis",
          "an item best described as design"
        ],
        "answerIndex": 0,
        "explanation": "It defines system boundaries"
      },
      {
        "id": "system-analysis-design-mcq-87",
        "prompt": "Which option is the best example of context diagram?",
        "options": [
          "drawing a school system and outside actors",
          "using system instead of planning logic",
          "avoiding analysis completely",
          "treating design as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It defines system boundaries"
      },
      {
        "id": "system-analysis-design-mcq-88",
        "prompt": "Which statement about context diagram is correct?",
        "options": [
          "It defines system boundaries",
          "context diagram is mainly used to replace every other topic in the subject",
          "context diagram is only relevant after deployment and never during learning",
          "context diagram always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "the highest-level DFD showing the system as one process with external entities"
      },
      {
        "id": "system-analysis-design-mcq-89",
        "prompt": "A learner is drawing a school system and outside actors. Which concept is most relevant?",
        "options": [
          "context diagram",
          "system",
          "analysis",
          "design"
        ],
        "answerIndex": 0,
        "explanation": "the highest-level DFD showing the system as one process with external entities"
      },
      {
        "id": "system-analysis-design-mcq-90",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "context diagram — the highest-level DFD showing the system as one process with external entities",
          "system — the highest-level DFD showing the system as one process with external entities",
          "analysis — the highest-level DFD showing the system as one process with external entities",
          "design — the highest-level DFD showing the system as one process with external entities"
        ],
        "answerIndex": 0,
        "explanation": "It defines system boundaries"
      },
      {
        "id": "system-analysis-design-mcq-91",
        "prompt": "What best defines entity relationship diagram?",
        "options": [
          "a model showing entities, attributes, and relationships in data design",
          "a tool mainly used for system",
          "a concept mainly concerned with analysis",
          "an item best described as design"
        ],
        "answerIndex": 0,
        "explanation": "It supports database planning"
      },
      {
        "id": "system-analysis-design-mcq-92",
        "prompt": "Which option is the best example of entity relationship diagram?",
        "options": [
          "Student linked to Class and Payment",
          "using system instead of planning logic",
          "avoiding analysis completely",
          "treating design as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It supports database planning"
      },
      {
        "id": "system-analysis-design-mcq-93",
        "prompt": "Which statement about entity relationship diagram is correct?",
        "options": [
          "It supports database planning",
          "entity relationship diagram is mainly used to replace every other topic in the subject",
          "entity relationship diagram is only relevant after deployment and never during learning",
          "entity relationship diagram always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a model showing entities, attributes, and relationships in data design"
      },
      {
        "id": "system-analysis-design-mcq-94",
        "prompt": "A learner is Student linked to Class and Payment. Which concept is most relevant?",
        "options": [
          "entity relationship diagram",
          "system",
          "analysis",
          "design"
        ],
        "answerIndex": 0,
        "explanation": "a model showing entities, attributes, and relationships in data design"
      },
      {
        "id": "system-analysis-design-mcq-95",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "entity relationship diagram — a model showing entities, attributes, and relationships in data design",
          "system — a model showing entities, attributes, and relationships in data design",
          "analysis — a model showing entities, attributes, and relationships in data design",
          "design — a model showing entities, attributes, and relationships in data design"
        ],
        "answerIndex": 0,
        "explanation": "It supports database planning"
      },
      {
        "id": "system-analysis-design-mcq-96",
        "prompt": "What best defines use case?",
        "options": [
          "a description of how an actor interacts with a system to achieve a goal",
          "a tool mainly used for system",
          "a concept mainly concerned with analysis",
          "an item best described as design"
        ],
        "answerIndex": 0,
        "explanation": "Use cases capture user interactions"
      },
      {
        "id": "system-analysis-design-mcq-97",
        "prompt": "Which option is the best example of use case?",
        "options": [
          "student logs in to view results",
          "using system instead of planning logic",
          "avoiding analysis completely",
          "treating design as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Use cases capture user interactions"
      },
      {
        "id": "system-analysis-design-mcq-98",
        "prompt": "Which statement about use case is correct?",
        "options": [
          "Use cases capture user interactions",
          "use case is mainly used to replace every other topic in the subject",
          "use case is only relevant after deployment and never during learning",
          "use case always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a description of how an actor interacts with a system to achieve a goal"
      },
      {
        "id": "system-analysis-design-mcq-99",
        "prompt": "A learner is student logs in to view results. Which concept is most relevant?",
        "options": [
          "use case",
          "system",
          "analysis",
          "design"
        ],
        "answerIndex": 0,
        "explanation": "a description of how an actor interacts with a system to achieve a goal"
      },
      {
        "id": "system-analysis-design-mcq-100",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "use case — a description of how an actor interacts with a system to achieve a goal",
          "system — a description of how an actor interacts with a system to achieve a goal",
          "analysis — a description of how an actor interacts with a system to achieve a goal",
          "design — a description of how an actor interacts with a system to achieve a goal"
        ],
        "answerIndex": 0,
        "explanation": "Use cases capture user interactions"
      },
      {
        "id": "system-analysis-design-mcq-101",
        "prompt": "What best defines actor?",
        "options": [
          "a person or external system that interacts with the system",
          "a tool mainly used for system",
          "a concept mainly concerned with analysis",
          "an item best described as design"
        ],
        "answerIndex": 0,
        "explanation": "Actors initiate or participate in use cases"
      },
      {
        "id": "system-analysis-design-mcq-102",
        "prompt": "Which option is the best example of actor?",
        "options": [
          "teacher, administrator, or payment gateway",
          "using system instead of planning logic",
          "avoiding analysis completely",
          "treating design as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Actors initiate or participate in use cases"
      },
      {
        "id": "system-analysis-design-mcq-103",
        "prompt": "Which statement about actor is correct?",
        "options": [
          "Actors initiate or participate in use cases",
          "actor is mainly used to replace every other topic in the subject",
          "actor is only relevant after deployment and never during learning",
          "actor always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a person or external system that interacts with the system"
      },
      {
        "id": "system-analysis-design-mcq-104",
        "prompt": "A learner is teacher, administrator, or payment gateway. Which concept is most relevant?",
        "options": [
          "actor",
          "system",
          "analysis",
          "design"
        ],
        "answerIndex": 0,
        "explanation": "a person or external system that interacts with the system"
      },
      {
        "id": "system-analysis-design-mcq-105",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "actor — a person or external system that interacts with the system",
          "system — a person or external system that interacts with the system",
          "analysis — a person or external system that interacts with the system",
          "design — a person or external system that interacts with the system"
        ],
        "answerIndex": 0,
        "explanation": "Actors initiate or participate in use cases"
      },
      {
        "id": "system-analysis-design-mcq-106",
        "prompt": "What best defines class diagram?",
        "options": [
          "a UML diagram showing classes, attributes, methods, and relationships",
          "a tool mainly used for system",
          "a concept mainly concerned with analysis",
          "an item best described as design"
        ],
        "answerIndex": 0,
        "explanation": "It models static structure"
      },
      {
        "id": "system-analysis-design-mcq-107",
        "prompt": "Which option is the best example of class diagram?",
        "options": [
          "Student class with name and register()",
          "using system instead of planning logic",
          "avoiding analysis completely",
          "treating design as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It models static structure"
      },
      {
        "id": "system-analysis-design-mcq-108",
        "prompt": "Which statement about class diagram is correct?",
        "options": [
          "It models static structure",
          "class diagram is mainly used to replace every other topic in the subject",
          "class diagram is only relevant after deployment and never during learning",
          "class diagram always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a UML diagram showing classes, attributes, methods, and relationships"
      },
      {
        "id": "system-analysis-design-mcq-109",
        "prompt": "A learner is Student class with name and register(). Which concept is most relevant?",
        "options": [
          "class diagram",
          "system",
          "analysis",
          "design"
        ],
        "answerIndex": 0,
        "explanation": "a UML diagram showing classes, attributes, methods, and relationships"
      },
      {
        "id": "system-analysis-design-mcq-110",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "class diagram — a UML diagram showing classes, attributes, methods, and relationships",
          "system — a UML diagram showing classes, attributes, methods, and relationships",
          "analysis — a UML diagram showing classes, attributes, methods, and relationships",
          "design — a UML diagram showing classes, attributes, methods, and relationships"
        ],
        "answerIndex": 0,
        "explanation": "It models static structure"
      },
      {
        "id": "system-analysis-design-mcq-111",
        "prompt": "What best defines sequence diagram?",
        "options": [
          "a UML diagram showing message flow over time between objects",
          "a tool mainly used for system",
          "a concept mainly concerned with analysis",
          "an item best described as design"
        ],
        "answerIndex": 0,
        "explanation": "It models interaction timing"
      },
      {
        "id": "system-analysis-design-mcq-112",
        "prompt": "Which option is the best example of sequence diagram?",
        "options": [
          "login request moving from user to auth service",
          "using system instead of planning logic",
          "avoiding analysis completely",
          "treating design as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It models interaction timing"
      },
      {
        "id": "system-analysis-design-mcq-113",
        "prompt": "Which statement about sequence diagram is correct?",
        "options": [
          "It models interaction timing",
          "sequence diagram is mainly used to replace every other topic in the subject",
          "sequence diagram is only relevant after deployment and never during learning",
          "sequence diagram always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a UML diagram showing message flow over time between objects"
      },
      {
        "id": "system-analysis-design-mcq-114",
        "prompt": "A learner is login request moving from user to auth service. Which concept is most relevant?",
        "options": [
          "sequence diagram",
          "system",
          "analysis",
          "design"
        ],
        "answerIndex": 0,
        "explanation": "a UML diagram showing message flow over time between objects"
      },
      {
        "id": "system-analysis-design-mcq-115",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "sequence diagram — a UML diagram showing message flow over time between objects",
          "system — a UML diagram showing message flow over time between objects",
          "analysis — a UML diagram showing message flow over time between objects",
          "design — a UML diagram showing message flow over time between objects"
        ],
        "answerIndex": 0,
        "explanation": "It models interaction timing"
      },
      {
        "id": "system-analysis-design-mcq-116",
        "prompt": "What best defines activity diagram?",
        "options": [
          "a UML diagram showing workflow or business process steps",
          "a tool mainly used for system",
          "a concept mainly concerned with analysis",
          "an item best described as design"
        ],
        "answerIndex": 0,
        "explanation": "It models activities and decisions"
      },
      {
        "id": "system-analysis-design-mcq-117",
        "prompt": "Which option is the best example of activity diagram?",
        "options": [
          "steps of course registration",
          "using system instead of planning logic",
          "avoiding analysis completely",
          "treating design as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It models activities and decisions"
      },
      {
        "id": "system-analysis-design-mcq-118",
        "prompt": "Which statement about activity diagram is correct?",
        "options": [
          "It models activities and decisions",
          "activity diagram is mainly used to replace every other topic in the subject",
          "activity diagram is only relevant after deployment and never during learning",
          "activity diagram always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a UML diagram showing workflow or business process steps"
      },
      {
        "id": "system-analysis-design-mcq-119",
        "prompt": "A learner is steps of course registration. Which concept is most relevant?",
        "options": [
          "activity diagram",
          "system",
          "analysis",
          "design"
        ],
        "answerIndex": 0,
        "explanation": "a UML diagram showing workflow or business process steps"
      },
      {
        "id": "system-analysis-design-mcq-120",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "activity diagram — a UML diagram showing workflow or business process steps",
          "system — a UML diagram showing workflow or business process steps",
          "analysis — a UML diagram showing workflow or business process steps",
          "design — a UML diagram showing workflow or business process steps"
        ],
        "answerIndex": 0,
        "explanation": "It models activities and decisions"
      },
      {
        "id": "system-analysis-design-mcq-121",
        "prompt": "What best defines flow of events?",
        "options": [
          "a written description of steps in a use case",
          "a tool mainly used for system",
          "a concept mainly concerned with analysis",
          "an item best described as design"
        ],
        "answerIndex": 0,
        "explanation": "It clarifies use cases"
      },
      {
        "id": "system-analysis-design-mcq-122",
        "prompt": "Which option is the best example of flow of events?",
        "options": [
          "normal login steps and alternative failures",
          "using system instead of planning logic",
          "avoiding analysis completely",
          "treating design as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It clarifies use cases"
      },
      {
        "id": "system-analysis-design-mcq-123",
        "prompt": "Which statement about flow of events is correct?",
        "options": [
          "It clarifies use cases",
          "flow of events is mainly used to replace every other topic in the subject",
          "flow of events is only relevant after deployment and never during learning",
          "flow of events always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a written description of steps in a use case"
      },
      {
        "id": "system-analysis-design-mcq-124",
        "prompt": "A learner is normal login steps and alternative failures. Which concept is most relevant?",
        "options": [
          "flow of events",
          "system",
          "analysis",
          "design"
        ],
        "answerIndex": 0,
        "explanation": "a written description of steps in a use case"
      },
      {
        "id": "system-analysis-design-mcq-125",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "flow of events — a written description of steps in a use case",
          "system — a written description of steps in a use case",
          "analysis — a written description of steps in a use case",
          "design — a written description of steps in a use case"
        ],
        "answerIndex": 0,
        "explanation": "It clarifies use cases"
      },
      {
        "id": "system-analysis-design-mcq-126",
        "prompt": "What best defines prototype?",
        "options": [
          "a trial version of a system used to gather feedback",
          "a tool mainly used for system",
          "a concept mainly concerned with analysis",
          "an item best described as design"
        ],
        "answerIndex": 0,
        "explanation": "Prototypes reduce misunderstanding"
      },
      {
        "id": "system-analysis-design-mcq-127",
        "prompt": "Which option is the best example of prototype?",
        "options": [
          "sample screens shown to the head teacher",
          "using system instead of planning logic",
          "avoiding analysis completely",
          "treating design as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Prototypes reduce misunderstanding"
      },
      {
        "id": "system-analysis-design-mcq-128",
        "prompt": "Which statement about prototype is correct?",
        "options": [
          "Prototypes reduce misunderstanding",
          "prototype is mainly used to replace every other topic in the subject",
          "prototype is only relevant after deployment and never during learning",
          "prototype always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a trial version of a system used to gather feedback"
      },
      {
        "id": "system-analysis-design-mcq-129",
        "prompt": "A learner is sample screens shown to the head teacher. Which concept is most relevant?",
        "options": [
          "prototype",
          "system",
          "analysis",
          "design"
        ],
        "answerIndex": 0,
        "explanation": "a trial version of a system used to gather feedback"
      },
      {
        "id": "system-analysis-design-mcq-130",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "prototype — a trial version of a system used to gather feedback",
          "system — a trial version of a system used to gather feedback",
          "analysis — a trial version of a system used to gather feedback",
          "design — a trial version of a system used to gather feedback"
        ],
        "answerIndex": 0,
        "explanation": "Prototypes reduce misunderstanding"
      },
      {
        "id": "system-analysis-design-mcq-131",
        "prompt": "What best defines waterfall model?",
        "options": [
          "a development approach with sequential phases",
          "a tool mainly used for system",
          "a concept mainly concerned with analysis",
          "an item best described as design"
        ],
        "answerIndex": 0,
        "explanation": "It suits stable requirements"
      },
      {
        "id": "system-analysis-design-mcq-132",
        "prompt": "Which option is the best example of waterfall model?",
        "options": [
          "requirements then design then coding then testing",
          "using system instead of planning logic",
          "avoiding analysis completely",
          "treating design as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It suits stable requirements"
      },
      {
        "id": "system-analysis-design-mcq-133",
        "prompt": "Which statement about waterfall model is correct?",
        "options": [
          "It suits stable requirements",
          "waterfall model is mainly used to replace every other topic in the subject",
          "waterfall model is only relevant after deployment and never during learning",
          "waterfall model always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a development approach with sequential phases"
      },
      {
        "id": "system-analysis-design-mcq-134",
        "prompt": "A learner is requirements then design then coding then testing. Which concept is most relevant?",
        "options": [
          "waterfall model",
          "system",
          "analysis",
          "design"
        ],
        "answerIndex": 0,
        "explanation": "a development approach with sequential phases"
      },
      {
        "id": "system-analysis-design-mcq-135",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "waterfall model — a development approach with sequential phases",
          "system — a development approach with sequential phases",
          "analysis — a development approach with sequential phases",
          "design — a development approach with sequential phases"
        ],
        "answerIndex": 0,
        "explanation": "It suits stable requirements"
      },
      {
        "id": "system-analysis-design-mcq-136",
        "prompt": "What best defines agile model?",
        "options": [
          "an iterative approach delivering work in small increments",
          "a tool mainly used for system",
          "a concept mainly concerned with analysis",
          "an item best described as design"
        ],
        "answerIndex": 0,
        "explanation": "It adapts to change"
      },
      {
        "id": "system-analysis-design-mcq-137",
        "prompt": "Which option is the best example of agile model?",
        "options": [
          "building and reviewing features sprint by sprint",
          "using system instead of planning logic",
          "avoiding analysis completely",
          "treating design as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It adapts to change"
      },
      {
        "id": "system-analysis-design-mcq-138",
        "prompt": "Which statement about agile model is correct?",
        "options": [
          "It adapts to change",
          "agile model is mainly used to replace every other topic in the subject",
          "agile model is only relevant after deployment and never during learning",
          "agile model always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "an iterative approach delivering work in small increments"
      },
      {
        "id": "system-analysis-design-mcq-139",
        "prompt": "A learner is building and reviewing features sprint by sprint. Which concept is most relevant?",
        "options": [
          "agile model",
          "system",
          "analysis",
          "design"
        ],
        "answerIndex": 0,
        "explanation": "an iterative approach delivering work in small increments"
      },
      {
        "id": "system-analysis-design-mcq-140",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "agile model — an iterative approach delivering work in small increments",
          "system — an iterative approach delivering work in small increments",
          "analysis — an iterative approach delivering work in small increments",
          "design — an iterative approach delivering work in small increments"
        ],
        "answerIndex": 0,
        "explanation": "It adapts to change"
      },
      {
        "id": "system-analysis-design-mcq-141",
        "prompt": "What best defines SDLC?",
        "options": [
          "the system development life cycle covering planning through maintenance",
          "a tool mainly used for system",
          "a concept mainly concerned with analysis",
          "an item best described as design"
        ],
        "answerIndex": 0,
        "explanation": "It organizes development phases"
      },
      {
        "id": "system-analysis-design-mcq-142",
        "prompt": "Which option is the best example of SDLC?",
        "options": [
          "moving from feasibility to maintenance",
          "using system instead of planning logic",
          "avoiding analysis completely",
          "treating design as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It organizes development phases"
      },
      {
        "id": "system-analysis-design-mcq-143",
        "prompt": "Which statement about SDLC is correct?",
        "options": [
          "It organizes development phases",
          "SDLC is mainly used to replace every other topic in the subject",
          "SDLC is only relevant after deployment and never during learning",
          "SDLC always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "the system development life cycle covering planning through maintenance"
      },
      {
        "id": "system-analysis-design-mcq-144",
        "prompt": "A learner is moving from feasibility to maintenance. Which concept is most relevant?",
        "options": [
          "SDLC",
          "system",
          "analysis",
          "design"
        ],
        "answerIndex": 0,
        "explanation": "the system development life cycle covering planning through maintenance"
      },
      {
        "id": "system-analysis-design-mcq-145",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "SDLC — the system development life cycle covering planning through maintenance",
          "system — the system development life cycle covering planning through maintenance",
          "analysis — the system development life cycle covering planning through maintenance",
          "design — the system development life cycle covering planning through maintenance"
        ],
        "answerIndex": 0,
        "explanation": "It organizes development phases"
      },
      {
        "id": "system-analysis-design-mcq-146",
        "prompt": "What best defines test plan?",
        "options": [
          "a document stating what will be tested, how, and by whom",
          "a tool mainly used for system",
          "a concept mainly concerned with analysis",
          "an item best described as design"
        ],
        "answerIndex": 0,
        "explanation": "It structures verification"
      },
      {
        "id": "system-analysis-design-mcq-147",
        "prompt": "Which option is the best example of test plan?",
        "options": [
          "listing login and report test cases",
          "using system instead of planning logic",
          "avoiding analysis completely",
          "treating design as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It structures verification"
      },
      {
        "id": "system-analysis-design-mcq-148",
        "prompt": "Which statement about test plan is correct?",
        "options": [
          "It structures verification",
          "test plan is mainly used to replace every other topic in the subject",
          "test plan is only relevant after deployment and never during learning",
          "test plan always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a document stating what will be tested, how, and by whom"
      },
      {
        "id": "system-analysis-design-mcq-149",
        "prompt": "A learner is listing login and report test cases. Which concept is most relevant?",
        "options": [
          "test plan",
          "system",
          "analysis",
          "design"
        ],
        "answerIndex": 0,
        "explanation": "a document stating what will be tested, how, and by whom"
      },
      {
        "id": "system-analysis-design-mcq-150",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "test plan — a document stating what will be tested, how, and by whom",
          "system — a document stating what will be tested, how, and by whom",
          "analysis — a document stating what will be tested, how, and by whom",
          "design — a document stating what will be tested, how, and by whom"
        ],
        "answerIndex": 0,
        "explanation": "It structures verification"
      },
      {
        "id": "system-analysis-design-mcq-151",
        "prompt": "What best defines user acceptance testing?",
        "options": [
          "testing performed by users to confirm the system meets their needs",
          "a tool mainly used for system",
          "a concept mainly concerned with analysis",
          "an item best described as design"
        ],
        "answerIndex": 0,
        "explanation": "It validates business readiness"
      },
      {
        "id": "system-analysis-design-mcq-152",
        "prompt": "Which option is the best example of user acceptance testing?",
        "options": [
          "teachers approving a marks module before launch",
          "using system instead of planning logic",
          "avoiding analysis completely",
          "treating design as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It validates business readiness"
      },
      {
        "id": "system-analysis-design-mcq-153",
        "prompt": "Which statement about user acceptance testing is correct?",
        "options": [
          "It validates business readiness",
          "user acceptance testing is mainly used to replace every other topic in the subject",
          "user acceptance testing is only relevant after deployment and never during learning",
          "user acceptance testing always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "testing performed by users to confirm the system meets their needs"
      },
      {
        "id": "system-analysis-design-mcq-154",
        "prompt": "A learner is teachers approving a marks module before launch. Which concept is most relevant?",
        "options": [
          "user acceptance testing",
          "system",
          "analysis",
          "design"
        ],
        "answerIndex": 0,
        "explanation": "testing performed by users to confirm the system meets their needs"
      },
      {
        "id": "system-analysis-design-mcq-155",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "user acceptance testing — testing performed by users to confirm the system meets their needs",
          "system — testing performed by users to confirm the system meets their needs",
          "analysis — testing performed by users to confirm the system meets their needs",
          "design — testing performed by users to confirm the system meets their needs"
        ],
        "answerIndex": 0,
        "explanation": "It validates business readiness"
      },
      {
        "id": "system-analysis-design-mcq-156",
        "prompt": "What best defines documentation?",
        "options": [
          "written information that explains the system for users or developers",
          "a tool mainly used for system",
          "a concept mainly concerned with analysis",
          "an item best described as design"
        ],
        "answerIndex": 0,
        "explanation": "Good documentation supports maintenance"
      },
      {
        "id": "system-analysis-design-mcq-157",
        "prompt": "Which option is the best example of documentation?",
        "options": [
          "user manuals and technical guides",
          "using system instead of planning logic",
          "avoiding analysis completely",
          "treating design as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Good documentation supports maintenance"
      },
      {
        "id": "system-analysis-design-mcq-158",
        "prompt": "Which statement about documentation is correct?",
        "options": [
          "Good documentation supports maintenance",
          "documentation is mainly used to replace every other topic in the subject",
          "documentation is only relevant after deployment and never during learning",
          "documentation always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "written information that explains the system for users or developers"
      },
      {
        "id": "system-analysis-design-mcq-159",
        "prompt": "A learner is user manuals and technical guides. Which concept is most relevant?",
        "options": [
          "documentation",
          "system",
          "analysis",
          "design"
        ],
        "answerIndex": 0,
        "explanation": "written information that explains the system for users or developers"
      },
      {
        "id": "system-analysis-design-mcq-160",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "documentation — written information that explains the system for users or developers",
          "system — written information that explains the system for users or developers",
          "analysis — written information that explains the system for users or developers",
          "design — written information that explains the system for users or developers"
        ],
        "answerIndex": 0,
        "explanation": "Good documentation supports maintenance"
      },
      {
        "id": "system-analysis-design-mcq-161",
        "prompt": "What best defines change request?",
        "options": [
          "a formal proposal to modify system scope or features",
          "a tool mainly used for system",
          "a concept mainly concerned with analysis",
          "an item best described as design"
        ],
        "answerIndex": 0,
        "explanation": "It helps control scope"
      },
      {
        "id": "system-analysis-design-mcq-162",
        "prompt": "Which option is the best example of change request?",
        "options": [
          "asking to add SMS notifications after analysis",
          "using system instead of planning logic",
          "avoiding analysis completely",
          "treating design as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It helps control scope"
      },
      {
        "id": "system-analysis-design-mcq-163",
        "prompt": "Which statement about change request is correct?",
        "options": [
          "It helps control scope",
          "change request is mainly used to replace every other topic in the subject",
          "change request is only relevant after deployment and never during learning",
          "change request always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a formal proposal to modify system scope or features"
      },
      {
        "id": "system-analysis-design-mcq-164",
        "prompt": "A learner is asking to add SMS notifications after analysis. Which concept is most relevant?",
        "options": [
          "change request",
          "system",
          "analysis",
          "design"
        ],
        "answerIndex": 0,
        "explanation": "a formal proposal to modify system scope or features"
      },
      {
        "id": "system-analysis-design-mcq-165",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "change request — a formal proposal to modify system scope or features",
          "system — a formal proposal to modify system scope or features",
          "analysis — a formal proposal to modify system scope or features",
          "design — a formal proposal to modify system scope or features"
        ],
        "answerIndex": 0,
        "explanation": "It helps control scope"
      },
      {
        "id": "system-analysis-design-mcq-166",
        "prompt": "What best defines risk?",
        "options": [
          "an uncertain event that can negatively affect the project",
          "a tool mainly used for system",
          "a concept mainly concerned with analysis",
          "an item best described as design"
        ],
        "answerIndex": 0,
        "explanation": "Risks should be identified and managed"
      },
      {
        "id": "system-analysis-design-mcq-167",
        "prompt": "Which option is the best example of risk?",
        "options": [
          "power failure delaying deployment",
          "using system instead of planning logic",
          "avoiding analysis completely",
          "treating design as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Risks should be identified and managed"
      },
      {
        "id": "system-analysis-design-mcq-168",
        "prompt": "Which statement about risk is correct?",
        "options": [
          "Risks should be identified and managed",
          "risk is mainly used to replace every other topic in the subject",
          "risk is only relevant after deployment and never during learning",
          "risk always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "an uncertain event that can negatively affect the project"
      },
      {
        "id": "system-analysis-design-mcq-169",
        "prompt": "A learner is power failure delaying deployment. Which concept is most relevant?",
        "options": [
          "risk",
          "system",
          "analysis",
          "design"
        ],
        "answerIndex": 0,
        "explanation": "an uncertain event that can negatively affect the project"
      },
      {
        "id": "system-analysis-design-mcq-170",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "risk — an uncertain event that can negatively affect the project",
          "system — an uncertain event that can negatively affect the project",
          "analysis — an uncertain event that can negatively affect the project",
          "design — an uncertain event that can negatively affect the project"
        ],
        "answerIndex": 0,
        "explanation": "Risks should be identified and managed"
      },
      {
        "id": "system-analysis-design-mcq-171",
        "prompt": "What best defines stakeholder?",
        "options": [
          "a person or group affected by the system or project",
          "a tool mainly used for system",
          "a concept mainly concerned with analysis",
          "an item best described as design"
        ],
        "answerIndex": 0,
        "explanation": "Stakeholders influence requirements"
      },
      {
        "id": "system-analysis-design-mcq-172",
        "prompt": "Which option is the best example of stakeholder?",
        "options": [
          "students, teachers, administrators, and sponsors",
          "using system instead of planning logic",
          "avoiding analysis completely",
          "treating design as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Stakeholders influence requirements"
      },
      {
        "id": "system-analysis-design-mcq-173",
        "prompt": "Which statement about stakeholder is correct?",
        "options": [
          "Stakeholders influence requirements",
          "stakeholder is mainly used to replace every other topic in the subject",
          "stakeholder is only relevant after deployment and never during learning",
          "stakeholder always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a person or group affected by the system or project"
      },
      {
        "id": "system-analysis-design-mcq-174",
        "prompt": "A learner is students, teachers, administrators, and sponsors. Which concept is most relevant?",
        "options": [
          "stakeholder",
          "system",
          "analysis",
          "design"
        ],
        "answerIndex": 0,
        "explanation": "a person or group affected by the system or project"
      },
      {
        "id": "system-analysis-design-mcq-175",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "stakeholder — a person or group affected by the system or project",
          "system — a person or group affected by the system or project",
          "analysis — a person or group affected by the system or project",
          "design — a person or group affected by the system or project"
        ],
        "answerIndex": 0,
        "explanation": "Stakeholders influence requirements"
      },
      {
        "id": "system-analysis-design-mcq-176",
        "prompt": "What best defines module?",
        "options": [
          "a self-contained part of a larger system",
          "a tool mainly used for system",
          "a concept mainly concerned with analysis",
          "an item best described as design"
        ],
        "answerIndex": 0,
        "explanation": "Modules improve organization"
      },
      {
        "id": "system-analysis-design-mcq-177",
        "prompt": "Which option is the best example of module?",
        "options": [
          "attendance module in a school system",
          "using system instead of planning logic",
          "avoiding analysis completely",
          "treating design as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Modules improve organization"
      },
      {
        "id": "system-analysis-design-mcq-178",
        "prompt": "Which statement about module is correct?",
        "options": [
          "Modules improve organization",
          "module is mainly used to replace every other topic in the subject",
          "module is only relevant after deployment and never during learning",
          "module always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a self-contained part of a larger system"
      },
      {
        "id": "system-analysis-design-mcq-179",
        "prompt": "A learner is attendance module in a school system. Which concept is most relevant?",
        "options": [
          "module",
          "system",
          "analysis",
          "design"
        ],
        "answerIndex": 0,
        "explanation": "a self-contained part of a larger system"
      },
      {
        "id": "system-analysis-design-mcq-180",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "module — a self-contained part of a larger system",
          "system — a self-contained part of a larger system",
          "analysis — a self-contained part of a larger system",
          "design — a self-contained part of a larger system"
        ],
        "answerIndex": 0,
        "explanation": "Modules improve organization"
      },
      {
        "id": "system-analysis-design-mcq-181",
        "prompt": "What best defines normalization?",
        "options": [
          "the process of organizing data to reduce redundancy",
          "a tool mainly used for system",
          "a concept mainly concerned with analysis",
          "an item best described as design"
        ],
        "answerIndex": 0,
        "explanation": "It improves data design"
      },
      {
        "id": "system-analysis-design-mcq-182",
        "prompt": "Which option is the best example of normalization?",
        "options": [
          "splitting student and class data into related tables",
          "using system instead of planning logic",
          "avoiding analysis completely",
          "treating design as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It improves data design"
      },
      {
        "id": "system-analysis-design-mcq-183",
        "prompt": "Which statement about normalization is correct?",
        "options": [
          "It improves data design",
          "normalization is mainly used to replace every other topic in the subject",
          "normalization is only relevant after deployment and never during learning",
          "normalization always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "the process of organizing data to reduce redundancy"
      },
      {
        "id": "system-analysis-design-mcq-184",
        "prompt": "A learner is splitting student and class data into related tables. Which concept is most relevant?",
        "options": [
          "normalization",
          "system",
          "analysis",
          "design"
        ],
        "answerIndex": 0,
        "explanation": "the process of organizing data to reduce redundancy"
      },
      {
        "id": "system-analysis-design-mcq-185",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "normalization — the process of organizing data to reduce redundancy",
          "system — the process of organizing data to reduce redundancy",
          "analysis — the process of organizing data to reduce redundancy",
          "design — the process of organizing data to reduce redundancy"
        ],
        "answerIndex": 0,
        "explanation": "It improves data design"
      },
      {
        "id": "system-analysis-design-mcq-186",
        "prompt": "What best defines implementation plan?",
        "options": [
          "a schedule for moving the system into live use",
          "a tool mainly used for system",
          "a concept mainly concerned with analysis",
          "an item best described as design"
        ],
        "answerIndex": 0,
        "explanation": "It guides deployment"
      },
      {
        "id": "system-analysis-design-mcq-187",
        "prompt": "Which option is the best example of implementation plan?",
        "options": [
          "training, data migration, and launch dates",
          "using system instead of planning logic",
          "avoiding analysis completely",
          "treating design as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It guides deployment"
      },
      {
        "id": "system-analysis-design-mcq-188",
        "prompt": "Which statement about implementation plan is correct?",
        "options": [
          "It guides deployment",
          "implementation plan is mainly used to replace every other topic in the subject",
          "implementation plan is only relevant after deployment and never during learning",
          "implementation plan always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a schedule for moving the system into live use"
      },
      {
        "id": "system-analysis-design-mcq-189",
        "prompt": "A learner is training, data migration, and launch dates. Which concept is most relevant?",
        "options": [
          "implementation plan",
          "system",
          "analysis",
          "design"
        ],
        "answerIndex": 0,
        "explanation": "a schedule for moving the system into live use"
      },
      {
        "id": "system-analysis-design-mcq-190",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "implementation plan — a schedule for moving the system into live use",
          "system — a schedule for moving the system into live use",
          "analysis — a schedule for moving the system into live use",
          "design — a schedule for moving the system into live use"
        ],
        "answerIndex": 0,
        "explanation": "It guides deployment"
      },
      {
        "id": "system-analysis-design-mcq-191",
        "prompt": "What best defines maintenance plan?",
        "options": [
          "a plan for updates, support, and fixes after launch",
          "a tool mainly used for system",
          "a concept mainly concerned with analysis",
          "an item best described as design"
        ],
        "answerIndex": 0,
        "explanation": "It keeps the system sustainable"
      },
      {
        "id": "system-analysis-design-mcq-192",
        "prompt": "Which option is the best example of maintenance plan?",
        "options": [
          "monthly backups and issue handling",
          "using system instead of planning logic",
          "avoiding analysis completely",
          "treating design as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It keeps the system sustainable"
      },
      {
        "id": "system-analysis-design-mcq-193",
        "prompt": "Which statement about maintenance plan is correct?",
        "options": [
          "It keeps the system sustainable",
          "maintenance plan is mainly used to replace every other topic in the subject",
          "maintenance plan is only relevant after deployment and never during learning",
          "maintenance plan always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a plan for updates, support, and fixes after launch"
      },
      {
        "id": "system-analysis-design-mcq-194",
        "prompt": "A learner is monthly backups and issue handling. Which concept is most relevant?",
        "options": [
          "maintenance plan",
          "system",
          "analysis",
          "design"
        ],
        "answerIndex": 0,
        "explanation": "a plan for updates, support, and fixes after launch"
      },
      {
        "id": "system-analysis-design-mcq-195",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "maintenance plan — a plan for updates, support, and fixes after launch",
          "system — a plan for updates, support, and fixes after launch",
          "analysis — a plan for updates, support, and fixes after launch",
          "design — a plan for updates, support, and fixes after launch"
        ],
        "answerIndex": 0,
        "explanation": "It keeps the system sustainable"
      },
      {
        "id": "system-analysis-design-mcq-196",
        "prompt": "What best defines data dictionary?",
        "options": [
          "a document that describes data elements in a system",
          "a tool mainly used for system",
          "a concept mainly concerned with analysis",
          "an item best described as design"
        ],
        "answerIndex": 0,
        "explanation": "It improves consistency"
      },
      {
        "id": "system-analysis-design-mcq-197",
        "prompt": "Which option is the best example of data dictionary?",
        "options": [
          "field names, types, and meanings",
          "using system instead of planning logic",
          "avoiding analysis completely",
          "treating design as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It improves consistency"
      },
      {
        "id": "system-analysis-design-mcq-198",
        "prompt": "Which statement about data dictionary is correct?",
        "options": [
          "It improves consistency",
          "data dictionary is mainly used to replace every other topic in the subject",
          "data dictionary is only relevant after deployment and never during learning",
          "data dictionary always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a document that describes data elements in a system"
      },
      {
        "id": "system-analysis-design-mcq-199",
        "prompt": "A learner is field names, types, and meanings. Which concept is most relevant?",
        "options": [
          "data dictionary",
          "system",
          "analysis",
          "design"
        ],
        "answerIndex": 0,
        "explanation": "a document that describes data elements in a system"
      },
      {
        "id": "system-analysis-design-mcq-200",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "data dictionary — a document that describes data elements in a system",
          "system — a document that describes data elements in a system",
          "analysis — a document that describes data elements in a system",
          "design — a document that describes data elements in a system"
        ],
        "answerIndex": 0,
        "explanation": "It improves consistency"
      }
    ],
    "openEnded": [
      {
        "id": "system-analysis-design-open-1",
        "kind": "descriptive",
        "prompt": "Define system and give one practical example.",
        "sampleAnswer": "system: a set of related components working together to achieve a purpose. Example: a school management solution handling registration and reports. Systems have inputs, processes, and outputs.",
        "markingGuide": "Award marks for a clear definition and a relevant example."
      },
      {
        "id": "system-analysis-design-open-2",
        "kind": "descriptive",
        "prompt": "Differentiate between analysis and design.",
        "sampleAnswer": "analysis: the study of a current problem and user needs before building a solution. Example: examining how marks are recorded today. Analysis focuses on understanding requirements.",
        "markingGuide": "Look for at least two clear differences with correct terminology."
      },
      {
        "id": "system-analysis-design-open-3",
        "kind": "descriptive",
        "prompt": "Explain the importance of design in System Analysis and Design.",
        "sampleAnswer": "design: planning how a new system will be structured and implemented. Example: choosing modules, database tables, and interfaces. Design turns requirements into a blueprint.",
        "markingGuide": "Credit explanation of purpose, benefits, and one application."
      },
      {
        "id": "system-analysis-design-open-4",
        "kind": "descriptive",
        "prompt": "List and explain three key points a student should remember about feasibility study.",
        "sampleAnswer": "feasibility study: an investigation that checks whether a proposed system is practical and worthwhile. Example: estimating cost, time, and technical capacity before development. It reduces project risk.",
        "markingGuide": "Any three correct explained points earn marks."
      },
      {
        "id": "system-analysis-design-open-5",
        "kind": "descriptive",
        "prompt": "Describe a short scenario where technical feasibility should be applied.",
        "sampleAnswer": "technical feasibility: checking whether required technology, tools, and skills are available. Example: verifying internet, servers, and developers exist. It focuses on technical possibility.",
        "markingGuide": "Marks for a realistic scenario and correct application."
      },
      {
        "id": "system-analysis-design-open-6",
        "kind": "descriptive",
        "prompt": "Define economic feasibility and give one practical example.",
        "sampleAnswer": "economic feasibility: checking whether expected benefits justify project costs. Example: comparing software benefits against budget. It focuses on cost and value.",
        "markingGuide": "Award marks for a clear definition and a relevant example."
      },
      {
        "id": "system-analysis-design-open-7",
        "kind": "descriptive",
        "prompt": "Differentiate between operational feasibility and schedule feasibility.",
        "sampleAnswer": "operational feasibility: checking whether the new system will work well in the organization. Example: ensuring staff can use the system in daily work. It considers people and procedures.",
        "markingGuide": "Look for at least two clear differences with correct terminology."
      },
      {
        "id": "system-analysis-design-open-8",
        "kind": "descriptive",
        "prompt": "Explain the importance of schedule feasibility in System Analysis and Design.",
        "sampleAnswer": "schedule feasibility: checking whether the project can be completed on time. Example: asking if the team can finish before exams. It focuses on deadlines.",
        "markingGuide": "Credit explanation of purpose, benefits, and one application."
      },
      {
        "id": "system-analysis-design-open-9",
        "kind": "descriptive",
        "prompt": "List and explain three key points a student should remember about requirement.",
        "sampleAnswer": "requirement: a statement describing what the system must do or the constraints it must meet. Example: the system must allow teacher login. Requirements guide development.",
        "markingGuide": "Any three correct explained points earn marks."
      },
      {
        "id": "system-analysis-design-open-10",
        "kind": "descriptive",
        "prompt": "Describe a short scenario where functional requirement should be applied.",
        "sampleAnswer": "functional requirement: a requirement describing a service or behavior of the system. Example: the system shall calculate total marks. It explains what the system does.",
        "markingGuide": "Marks for a realistic scenario and correct application."
      },
      {
        "id": "system-analysis-design-open-11",
        "kind": "descriptive",
        "prompt": "Define non-functional requirement and give one practical example.",
        "sampleAnswer": "non-functional requirement: a requirement describing quality attributes or constraints. Example: the page should load within 3 seconds. It explains how well the system performs.",
        "markingGuide": "Award marks for a clear definition and a relevant example."
      },
      {
        "id": "system-analysis-design-open-12",
        "kind": "descriptive",
        "prompt": "Differentiate between fact finding and interview.",
        "sampleAnswer": "fact finding: methods used to collect information about the current system and user needs. Example: using interviews and observation. Good facts lead to better requirements.",
        "markingGuide": "Look for at least two clear differences with correct terminology."
      },
      {
        "id": "system-analysis-design-open-13",
        "kind": "descriptive",
        "prompt": "Explain the importance of interview in System Analysis and Design.",
        "sampleAnswer": "interview: a fact-finding technique that gathers information through direct questioning. Example: meeting the bursar to ask about fee records. It provides detailed insights.",
        "markingGuide": "Credit explanation of purpose, benefits, and one application."
      },
      {
        "id": "system-analysis-design-open-14",
        "kind": "descriptive",
        "prompt": "List and explain three key points a student should remember about questionnaire.",
        "sampleAnswer": "questionnaire: a fact-finding tool that collects responses from many people using prepared questions. Example: surveying teachers about report generation. It reaches many respondents quickly.",
        "markingGuide": "Any three correct explained points earn marks."
      },
      {
        "id": "system-analysis-design-open-15",
        "kind": "descriptive",
        "prompt": "Describe a short scenario where observation should be applied.",
        "sampleAnswer": "observation: a fact-finding method where the analyst watches work being done. Example: seeing how the secretary records applications. It captures real practices.",
        "markingGuide": "Marks for a realistic scenario and correct application."
      },
      {
        "id": "system-analysis-design-open-16",
        "kind": "descriptive",
        "prompt": "Define document review and give one practical example.",
        "sampleAnswer": "document review: studying existing forms, reports, and procedures to understand a system. Example: examining admission forms and reports. Existing documents reveal current needs.",
        "markingGuide": "Award marks for a clear definition and a relevant example."
      },
      {
        "id": "system-analysis-design-open-17",
        "kind": "descriptive",
        "prompt": "Differentiate between DFD and context diagram.",
        "sampleAnswer": "DFD: a data flow diagram that shows movement of data through a system. Example: processes, data stores, and external entities on a diagram. It models data movement.",
        "markingGuide": "Look for at least two clear differences with correct terminology."
      },
      {
        "id": "system-analysis-design-open-18",
        "kind": "descriptive",
        "prompt": "Explain the importance of context diagram in System Analysis and Design.",
        "sampleAnswer": "context diagram: the highest-level DFD showing the system as one process with external entities. Example: drawing a school system and outside actors. It defines system boundaries.",
        "markingGuide": "Credit explanation of purpose, benefits, and one application."
      },
      {
        "id": "system-analysis-design-open-19",
        "kind": "descriptive",
        "prompt": "List and explain three key points a student should remember about entity relationship diagram.",
        "sampleAnswer": "entity relationship diagram: a model showing entities, attributes, and relationships in data design. Example: Student linked to Class and Payment. It supports database planning.",
        "markingGuide": "Any three correct explained points earn marks."
      },
      {
        "id": "system-analysis-design-open-20",
        "kind": "descriptive",
        "prompt": "Describe a short scenario where use case should be applied.",
        "sampleAnswer": "use case: a description of how an actor interacts with a system to achieve a goal. Example: student logs in to view results. Use cases capture user interactions.",
        "markingGuide": "Marks for a realistic scenario and correct application."
      },
      {
        "id": "system-analysis-design-open-21",
        "kind": "descriptive",
        "prompt": "Define actor and give one practical example.",
        "sampleAnswer": "actor: a person or external system that interacts with the system. Example: teacher, administrator, or payment gateway. Actors initiate or participate in use cases.",
        "markingGuide": "Award marks for a clear definition and a relevant example."
      },
      {
        "id": "system-analysis-design-open-22",
        "kind": "descriptive",
        "prompt": "Differentiate between class diagram and sequence diagram.",
        "sampleAnswer": "class diagram: a UML diagram showing classes, attributes, methods, and relationships. Example: Student class with name and register(). It models static structure.",
        "markingGuide": "Look for at least two clear differences with correct terminology."
      },
      {
        "id": "system-analysis-design-open-23",
        "kind": "descriptive",
        "prompt": "Explain the importance of sequence diagram in System Analysis and Design.",
        "sampleAnswer": "sequence diagram: a UML diagram showing message flow over time between objects. Example: login request moving from user to auth service. It models interaction timing.",
        "markingGuide": "Credit explanation of purpose, benefits, and one application."
      },
      {
        "id": "system-analysis-design-open-24",
        "kind": "descriptive",
        "prompt": "List and explain three key points a student should remember about activity diagram.",
        "sampleAnswer": "activity diagram: a UML diagram showing workflow or business process steps. Example: steps of course registration. It models activities and decisions.",
        "markingGuide": "Any three correct explained points earn marks."
      },
      {
        "id": "system-analysis-design-open-25",
        "kind": "descriptive",
        "prompt": "Describe a short scenario where flow of events should be applied.",
        "sampleAnswer": "flow of events: a written description of steps in a use case. Example: normal login steps and alternative failures. It clarifies use cases.",
        "markingGuide": "Marks for a realistic scenario and correct application."
      },
      {
        "id": "system-analysis-design-open-26",
        "kind": "code",
        "prompt": "Write a short requirement specification for a student login feature.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "system-analysis-design-open-27",
        "kind": "code",
        "prompt": "Draw or describe a context diagram for a school result system.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "system-analysis-design-open-28",
        "kind": "code",
        "prompt": "Create a use case list for an online library system.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "system-analysis-design-open-29",
        "kind": "code",
        "prompt": "Write functional and non-functional requirements for an e-commerce site.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "system-analysis-design-open-30",
        "kind": "code",
        "prompt": "Describe a simple ERD for students and courses.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "system-analysis-design-open-31",
        "kind": "code",
        "prompt": "Write an interview guide for collecting requirements from teachers.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "system-analysis-design-open-32",
        "kind": "code",
        "prompt": "Prepare a feasibility study outline for a fee management system.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "system-analysis-design-open-33",
        "kind": "code",
        "prompt": "Describe an activity diagram for user registration.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "system-analysis-design-open-34",
        "kind": "code",
        "prompt": "Write three test cases for a login form.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "system-analysis-design-open-35",
        "kind": "code",
        "prompt": "Draft a change request form for adding SMS alerts.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "system-analysis-design-open-36",
        "kind": "code",
        "prompt": "Write a short implementation plan for launching a school portal.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "system-analysis-design-open-37",
        "kind": "code",
        "prompt": "Create a data dictionary entry for a student table.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "system-analysis-design-open-38",
        "kind": "code",
        "prompt": "Compare waterfall and agile for one project scenario.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "system-analysis-design-open-39",
        "kind": "code",
        "prompt": "Write the normal flow and alternative flow for password reset.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "system-analysis-design-open-40",
        "kind": "code",
        "prompt": "Describe stakeholder roles in a payroll system.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "system-analysis-design-open-41",
        "kind": "code",
        "prompt": "Write a short requirement specification for a student login feature. Add brief comments to explain each major step.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "system-analysis-design-open-42",
        "kind": "code",
        "prompt": "Draw or describe a context diagram for a school result system. Add brief comments to explain each major step.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "system-analysis-design-open-43",
        "kind": "code",
        "prompt": "Create a use case list for an online library system. Add brief comments to explain each major step.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "system-analysis-design-open-44",
        "kind": "code",
        "prompt": "Write functional and non-functional requirements for an e-commerce site. Add brief comments to explain each major step.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "system-analysis-design-open-45",
        "kind": "code",
        "prompt": "Describe a simple ERD for students and courses. Add brief comments to explain each major step.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "system-analysis-design-open-46",
        "kind": "code",
        "prompt": "Write an interview guide for collecting requirements from teachers. Add brief comments to explain each major step.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "system-analysis-design-open-47",
        "kind": "code",
        "prompt": "Prepare a feasibility study outline for a fee management system. Add brief comments to explain each major step.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "system-analysis-design-open-48",
        "kind": "code",
        "prompt": "Describe an activity diagram for user registration. Add brief comments to explain each major step.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "system-analysis-design-open-49",
        "kind": "code",
        "prompt": "Write three test cases for a login form. Add brief comments to explain each major step.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "system-analysis-design-open-50",
        "kind": "code",
        "prompt": "Draft a change request form for adding SMS alerts. Add brief comments to explain each major step.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      }
    ]
  },
  {
    "slug": "web-application-development",
    "name": "Web Application Development",
    "shortName": "WAD",
    "description": "PHP, HTML forms, SQL basics, cookies, files, server connection, and deployment topics modeled from the uploaded NESA paper.",
    "themeColor": "#ea580c",
    "multipleChoice": [
      {
        "id": "web-application-development-mcq-1",
        "prompt": "What best defines PEAR?",
        "options": [
          "a reusable collection of PHP components and packages",
          "a tool mainly used for PHP compiler/interpreter",
          "a concept mainly concerned with PHP framework",
          "an item best described as PHP string"
        ],
        "answerIndex": 0,
        "explanation": "PEAR supports code reuse in PHP"
      },
      {
        "id": "web-application-development-mcq-2",
        "prompt": "Which option is the best example of PEAR?",
        "options": [
          "installing a ready-made PHP package instead of building everything from scratch",
          "using PHP compiler/interpreter instead of planning logic",
          "avoiding PHP framework completely",
          "treating PHP string as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "PEAR supports code reuse in PHP"
      },
      {
        "id": "web-application-development-mcq-3",
        "prompt": "Which statement about PEAR is correct?",
        "options": [
          "PEAR supports code reuse in PHP",
          "PEAR is mainly used to replace every other topic in the subject",
          "PEAR is only relevant after deployment and never during learning",
          "PEAR always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a reusable collection of PHP components and packages"
      },
      {
        "id": "web-application-development-mcq-4",
        "prompt": "A learner is installing a ready-made PHP package instead of building everything from scratch. Which concept is most relevant?",
        "options": [
          "PEAR",
          "PHP compiler/interpreter",
          "PHP framework",
          "PHP string"
        ],
        "answerIndex": 0,
        "explanation": "a reusable collection of PHP components and packages"
      },
      {
        "id": "web-application-development-mcq-5",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "PEAR — a reusable collection of PHP components and packages",
          "PHP compiler/interpreter — a reusable collection of PHP components and packages",
          "PHP framework — a reusable collection of PHP components and packages",
          "PHP string — a reusable collection of PHP components and packages"
        ],
        "answerIndex": 0,
        "explanation": "PEAR supports code reuse in PHP"
      },
      {
        "id": "web-application-development-mcq-6",
        "prompt": "What best defines PHP compiler/interpreter?",
        "options": [
          "the engine that reads and executes PHP code on the server",
          "a tool mainly used for PEAR",
          "a concept mainly concerned with PHP framework",
          "an item best described as PHP string"
        ],
        "answerIndex": 0,
        "explanation": "PHP code is processed server-side"
      },
      {
        "id": "web-application-development-mcq-7",
        "prompt": "Which option is the best example of PHP compiler/interpreter?",
        "options": [
          "running a PHP script through the server environment",
          "using PEAR instead of planning logic",
          "avoiding PHP framework completely",
          "treating PHP string as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "PHP code is processed server-side"
      },
      {
        "id": "web-application-development-mcq-8",
        "prompt": "Which statement about PHP compiler/interpreter is correct?",
        "options": [
          "PHP code is processed server-side",
          "PHP compiler/interpreter is mainly used to replace every other topic in the subject",
          "PHP compiler/interpreter is only relevant after deployment and never during learning",
          "PHP compiler/interpreter always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "the engine that reads and executes PHP code on the server"
      },
      {
        "id": "web-application-development-mcq-9",
        "prompt": "A learner is running a PHP script through the server environment. Which concept is most relevant?",
        "options": [
          "PHP compiler/interpreter",
          "PEAR",
          "PHP framework",
          "PHP string"
        ],
        "answerIndex": 0,
        "explanation": "the engine that reads and executes PHP code on the server"
      },
      {
        "id": "web-application-development-mcq-10",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "PHP compiler/interpreter — the engine that reads and executes PHP code on the server",
          "PEAR — the engine that reads and executes PHP code on the server",
          "PHP framework — the engine that reads and executes PHP code on the server",
          "PHP string — the engine that reads and executes PHP code on the server"
        ],
        "answerIndex": 0,
        "explanation": "PHP code is processed server-side"
      },
      {
        "id": "web-application-development-mcq-11",
        "prompt": "What best defines PHP framework?",
        "options": [
          "a structured collection of tools and libraries used to build PHP applications faster",
          "a tool mainly used for PEAR",
          "a concept mainly concerned with PHP compiler/interpreter",
          "an item best described as PHP string"
        ],
        "answerIndex": 0,
        "explanation": "Frameworks promote reuse and organization"
      },
      {
        "id": "web-application-development-mcq-12",
        "prompt": "Which option is the best example of PHP framework?",
        "options": [
          "using Laravel-style organization for routing and models",
          "using PEAR instead of planning logic",
          "avoiding PHP compiler/interpreter completely",
          "treating PHP string as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Frameworks promote reuse and organization"
      },
      {
        "id": "web-application-development-mcq-13",
        "prompt": "Which statement about PHP framework is correct?",
        "options": [
          "Frameworks promote reuse and organization",
          "PHP framework is mainly used to replace every other topic in the subject",
          "PHP framework is only relevant after deployment and never during learning",
          "PHP framework always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a structured collection of tools and libraries used to build PHP applications faster"
      },
      {
        "id": "web-application-development-mcq-14",
        "prompt": "A learner is using Laravel-style organization for routing and models. Which concept is most relevant?",
        "options": [
          "PHP framework",
          "PEAR",
          "PHP compiler/interpreter",
          "PHP string"
        ],
        "answerIndex": 0,
        "explanation": "a structured collection of tools and libraries used to build PHP applications faster"
      },
      {
        "id": "web-application-development-mcq-15",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "PHP framework — a structured collection of tools and libraries used to build PHP applications faster",
          "PEAR — a structured collection of tools and libraries used to build PHP applications faster",
          "PHP compiler/interpreter — a structured collection of tools and libraries used to build PHP applications faster",
          "PHP string — a structured collection of tools and libraries used to build PHP applications faster"
        ],
        "answerIndex": 0,
        "explanation": "Frameworks promote reuse and organization"
      },
      {
        "id": "web-application-development-mcq-16",
        "prompt": "What best defines PHP string?",
        "options": [
          "a sequence of characters stored as text in PHP",
          "a tool mainly used for PEAR",
          "a concept mainly concerned with PHP compiler/interpreter",
          "an item best described as PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "Strings hold textual data"
      },
      {
        "id": "web-application-development-mcq-17",
        "prompt": "Which option is the best example of PHP string?",
        "options": [
          "'Hello World' stored in a variable",
          "using PEAR instead of planning logic",
          "avoiding PHP compiler/interpreter completely",
          "treating PHP framework as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Strings hold textual data"
      },
      {
        "id": "web-application-development-mcq-18",
        "prompt": "Which statement about PHP string is correct?",
        "options": [
          "Strings hold textual data",
          "PHP string is mainly used to replace every other topic in the subject",
          "PHP string is only relevant after deployment and never during learning",
          "PHP string always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a sequence of characters stored as text in PHP"
      },
      {
        "id": "web-application-development-mcq-19",
        "prompt": "A learner is 'Hello World' stored in a variable. Which concept is most relevant?",
        "options": [
          "PHP string",
          "PEAR",
          "PHP compiler/interpreter",
          "PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "a sequence of characters stored as text in PHP"
      },
      {
        "id": "web-application-development-mcq-20",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "PHP string — a sequence of characters stored as text in PHP",
          "PEAR — a sequence of characters stored as text in PHP",
          "PHP compiler/interpreter — a sequence of characters stored as text in PHP",
          "PHP framework — a sequence of characters stored as text in PHP"
        ],
        "answerIndex": 0,
        "explanation": "Strings hold textual data"
      },
      {
        "id": "web-application-development-mcq-21",
        "prompt": "What best defines PHP array?",
        "options": [
          "a variable that stores multiple values under one name",
          "a tool mainly used for PEAR",
          "a concept mainly concerned with PHP compiler/interpreter",
          "an item best described as PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "Arrays can be indexed or associative"
      },
      {
        "id": "web-application-development-mcq-22",
        "prompt": "Which option is the best example of PHP array?",
        "options": [
          "keeping several marks in one variable",
          "using PEAR instead of planning logic",
          "avoiding PHP compiler/interpreter completely",
          "treating PHP framework as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Arrays can be indexed or associative"
      },
      {
        "id": "web-application-development-mcq-23",
        "prompt": "Which statement about PHP array is correct?",
        "options": [
          "Arrays can be indexed or associative",
          "PHP array is mainly used to replace every other topic in the subject",
          "PHP array is only relevant after deployment and never during learning",
          "PHP array always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a variable that stores multiple values under one name"
      },
      {
        "id": "web-application-development-mcq-24",
        "prompt": "A learner is keeping several marks in one variable. Which concept is most relevant?",
        "options": [
          "PHP array",
          "PEAR",
          "PHP compiler/interpreter",
          "PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "a variable that stores multiple values under one name"
      },
      {
        "id": "web-application-development-mcq-25",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "PHP array — a variable that stores multiple values under one name",
          "PEAR — a variable that stores multiple values under one name",
          "PHP compiler/interpreter — a variable that stores multiple values under one name",
          "PHP framework — a variable that stores multiple values under one name"
        ],
        "answerIndex": 0,
        "explanation": "Arrays can be indexed or associative"
      },
      {
        "id": "web-application-development-mcq-26",
        "prompt": "What best defines conditional statement?",
        "options": [
          "a statement that performs different actions based on a condition",
          "a tool mainly used for PEAR",
          "a concept mainly concerned with PHP compiler/interpreter",
          "an item best described as PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "Conditionals control program decisions"
      },
      {
        "id": "web-application-development-mcq-27",
        "prompt": "Which option is the best example of conditional statement?",
        "options": [
          "using if to print Pass or Fail",
          "using PEAR instead of planning logic",
          "avoiding PHP compiler/interpreter completely",
          "treating PHP framework as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Conditionals control program decisions"
      },
      {
        "id": "web-application-development-mcq-28",
        "prompt": "Which statement about conditional statement is correct?",
        "options": [
          "Conditionals control program decisions",
          "conditional statement is mainly used to replace every other topic in the subject",
          "conditional statement is only relevant after deployment and never during learning",
          "conditional statement always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a statement that performs different actions based on a condition"
      },
      {
        "id": "web-application-development-mcq-29",
        "prompt": "A learner is using if to print Pass or Fail. Which concept is most relevant?",
        "options": [
          "conditional statement",
          "PEAR",
          "PHP compiler/interpreter",
          "PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "a statement that performs different actions based on a condition"
      },
      {
        "id": "web-application-development-mcq-30",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "conditional statement — a statement that performs different actions based on a condition",
          "PEAR — a statement that performs different actions based on a condition",
          "PHP compiler/interpreter — a statement that performs different actions based on a condition",
          "PHP framework — a statement that performs different actions based on a condition"
        ],
        "answerIndex": 0,
        "explanation": "Conditionals control program decisions"
      },
      {
        "id": "web-application-development-mcq-31",
        "prompt": "What best defines if...else?",
        "options": [
          "a PHP conditional structure with two alternative paths",
          "a tool mainly used for PEAR",
          "a concept mainly concerned with PHP compiler/interpreter",
          "an item best described as PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "It handles true and false branches"
      },
      {
        "id": "web-application-development-mcq-32",
        "prompt": "Which option is the best example of if...else?",
        "options": [
          "printing 'adult' or 'minor' based on age",
          "using PEAR instead of planning logic",
          "avoiding PHP compiler/interpreter completely",
          "treating PHP framework as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It handles true and false branches"
      },
      {
        "id": "web-application-development-mcq-33",
        "prompt": "Which statement about if...else is correct?",
        "options": [
          "It handles true and false branches",
          "if...else is mainly used to replace every other topic in the subject",
          "if...else is only relevant after deployment and never during learning",
          "if...else always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a PHP conditional structure with two alternative paths"
      },
      {
        "id": "web-application-development-mcq-34",
        "prompt": "A learner is printing 'adult' or 'minor' based on age. Which concept is most relevant?",
        "options": [
          "if...else",
          "PEAR",
          "PHP compiler/interpreter",
          "PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "a PHP conditional structure with two alternative paths"
      },
      {
        "id": "web-application-development-mcq-35",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "if...else — a PHP conditional structure with two alternative paths",
          "PEAR — a PHP conditional structure with two alternative paths",
          "PHP compiler/interpreter — a PHP conditional structure with two alternative paths",
          "PHP framework — a PHP conditional structure with two alternative paths"
        ],
        "answerIndex": 0,
        "explanation": "It handles true and false branches"
      },
      {
        "id": "web-application-development-mcq-36",
        "prompt": "What best defines elseif?",
        "options": [
          "a PHP structure used to test additional conditions after if",
          "a tool mainly used for PEAR",
          "a concept mainly concerned with PHP compiler/interpreter",
          "an item best described as PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "It supports multiple conditions"
      },
      {
        "id": "web-application-development-mcq-37",
        "prompt": "Which option is the best example of elseif?",
        "options": [
          "grading A, B, C by mark range",
          "using PEAR instead of planning logic",
          "avoiding PHP compiler/interpreter completely",
          "treating PHP framework as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It supports multiple conditions"
      },
      {
        "id": "web-application-development-mcq-38",
        "prompt": "Which statement about elseif is correct?",
        "options": [
          "It supports multiple conditions",
          "elseif is mainly used to replace every other topic in the subject",
          "elseif is only relevant after deployment and never during learning",
          "elseif always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a PHP structure used to test additional conditions after if"
      },
      {
        "id": "web-application-development-mcq-39",
        "prompt": "A learner is grading A, B, C by mark range. Which concept is most relevant?",
        "options": [
          "elseif",
          "PEAR",
          "PHP compiler/interpreter",
          "PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "a PHP structure used to test additional conditions after if"
      },
      {
        "id": "web-application-development-mcq-40",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "elseif — a PHP structure used to test additional conditions after if",
          "PEAR — a PHP structure used to test additional conditions after if",
          "PHP compiler/interpreter — a PHP structure used to test additional conditions after if",
          "PHP framework — a PHP structure used to test additional conditions after if"
        ],
        "answerIndex": 0,
        "explanation": "It supports multiple conditions"
      },
      {
        "id": "web-application-development-mcq-41",
        "prompt": "What best defines switch...case?",
        "options": [
          "a PHP structure used for multi-way selection",
          "a tool mainly used for PEAR",
          "a concept mainly concerned with PHP compiler/interpreter",
          "an item best described as PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "It is useful for many fixed options"
      },
      {
        "id": "web-application-development-mcq-42",
        "prompt": "Which option is the best example of switch...case?",
        "options": [
          "displaying a day name from a numeric option",
          "using PEAR instead of planning logic",
          "avoiding PHP compiler/interpreter completely",
          "treating PHP framework as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It is useful for many fixed options"
      },
      {
        "id": "web-application-development-mcq-43",
        "prompt": "Which statement about switch...case is correct?",
        "options": [
          "It is useful for many fixed options",
          "switch...case is mainly used to replace every other topic in the subject",
          "switch...case is only relevant after deployment and never during learning",
          "switch...case always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a PHP structure used for multi-way selection"
      },
      {
        "id": "web-application-development-mcq-44",
        "prompt": "A learner is displaying a day name from a numeric option. Which concept is most relevant?",
        "options": [
          "switch...case",
          "PEAR",
          "PHP compiler/interpreter",
          "PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "a PHP structure used for multi-way selection"
      },
      {
        "id": "web-application-development-mcq-45",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "switch...case — a PHP structure used for multi-way selection",
          "PEAR — a PHP structure used for multi-way selection",
          "PHP compiler/interpreter — a PHP structure used for multi-way selection",
          "PHP framework — a PHP structure used for multi-way selection"
        ],
        "answerIndex": 0,
        "explanation": "It is useful for many fixed options"
      },
      {
        "id": "web-application-development-mcq-46",
        "prompt": "What best defines while loop?",
        "options": [
          "a loop that repeats while its condition is true",
          "a tool mainly used for PEAR",
          "a concept mainly concerned with PHP compiler/interpreter",
          "an item best described as PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "Condition checked before repetition"
      },
      {
        "id": "web-application-development-mcq-47",
        "prompt": "Which option is the best example of while loop?",
        "options": [
          "printing numbers until a counter reaches 10",
          "using PEAR instead of planning logic",
          "avoiding PHP compiler/interpreter completely",
          "treating PHP framework as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Condition checked before repetition"
      },
      {
        "id": "web-application-development-mcq-48",
        "prompt": "Which statement about while loop is correct?",
        "options": [
          "Condition checked before repetition",
          "while loop is mainly used to replace every other topic in the subject",
          "while loop is only relevant after deployment and never during learning",
          "while loop always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a loop that repeats while its condition is true"
      },
      {
        "id": "web-application-development-mcq-49",
        "prompt": "A learner is printing numbers until a counter reaches 10. Which concept is most relevant?",
        "options": [
          "while loop",
          "PEAR",
          "PHP compiler/interpreter",
          "PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "a loop that repeats while its condition is true"
      },
      {
        "id": "web-application-development-mcq-50",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "while loop — a loop that repeats while its condition is true",
          "PEAR — a loop that repeats while its condition is true",
          "PHP compiler/interpreter — a loop that repeats while its condition is true",
          "PHP framework — a loop that repeats while its condition is true"
        ],
        "answerIndex": 0,
        "explanation": "Condition checked before repetition"
      },
      {
        "id": "web-application-development-mcq-51",
        "prompt": "What best defines do...while loop?",
        "options": [
          "a loop that runs once before checking its condition",
          "a tool mainly used for PEAR",
          "a concept mainly concerned with PHP compiler/interpreter",
          "an item best described as PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "Condition checked after repetition"
      },
      {
        "id": "web-application-development-mcq-52",
        "prompt": "Which option is the best example of do...while loop?",
        "options": [
          "displaying a menu at least once",
          "using PEAR instead of planning logic",
          "avoiding PHP compiler/interpreter completely",
          "treating PHP framework as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Condition checked after repetition"
      },
      {
        "id": "web-application-development-mcq-53",
        "prompt": "Which statement about do...while loop is correct?",
        "options": [
          "Condition checked after repetition",
          "do...while loop is mainly used to replace every other topic in the subject",
          "do...while loop is only relevant after deployment and never during learning",
          "do...while loop always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a loop that runs once before checking its condition"
      },
      {
        "id": "web-application-development-mcq-54",
        "prompt": "A learner is displaying a menu at least once. Which concept is most relevant?",
        "options": [
          "do...while loop",
          "PEAR",
          "PHP compiler/interpreter",
          "PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "a loop that runs once before checking its condition"
      },
      {
        "id": "web-application-development-mcq-55",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "do...while loop — a loop that runs once before checking its condition",
          "PEAR — a loop that runs once before checking its condition",
          "PHP compiler/interpreter — a loop that runs once before checking its condition",
          "PHP framework — a loop that runs once before checking its condition"
        ],
        "answerIndex": 0,
        "explanation": "Condition checked after repetition"
      },
      {
        "id": "web-application-development-mcq-56",
        "prompt": "What best defines client-side language?",
        "options": [
          "a language executed in the user's browser",
          "a tool mainly used for PEAR",
          "a concept mainly concerned with PHP compiler/interpreter",
          "an item best described as PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "Client-side code improves interaction"
      },
      {
        "id": "web-application-development-mcq-57",
        "prompt": "Which option is the best example of client-side language?",
        "options": [
          "JavaScript validating a form",
          "using PEAR instead of planning logic",
          "avoiding PHP compiler/interpreter completely",
          "treating PHP framework as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Client-side code improves interaction"
      },
      {
        "id": "web-application-development-mcq-58",
        "prompt": "Which statement about client-side language is correct?",
        "options": [
          "Client-side code improves interaction",
          "client-side language is mainly used to replace every other topic in the subject",
          "client-side language is only relevant after deployment and never during learning",
          "client-side language always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a language executed in the user's browser"
      },
      {
        "id": "web-application-development-mcq-59",
        "prompt": "A learner is JavaScript validating a form. Which concept is most relevant?",
        "options": [
          "client-side language",
          "PEAR",
          "PHP compiler/interpreter",
          "PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "a language executed in the user's browser"
      },
      {
        "id": "web-application-development-mcq-60",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "client-side language — a language executed in the user's browser",
          "PEAR — a language executed in the user's browser",
          "PHP compiler/interpreter — a language executed in the user's browser",
          "PHP framework — a language executed in the user's browser"
        ],
        "answerIndex": 0,
        "explanation": "Client-side code improves interaction"
      },
      {
        "id": "web-application-development-mcq-61",
        "prompt": "What best defines password input?",
        "options": [
          "an HTML input type that masks typed characters",
          "a tool mainly used for PEAR",
          "a concept mainly concerned with PHP compiler/interpreter",
          "an item best described as PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "It hides characters visually"
      },
      {
        "id": "web-application-development-mcq-62",
        "prompt": "Which option is the best example of password input?",
        "options": [
          "typing a secret password in a form",
          "using PEAR instead of planning logic",
          "avoiding PHP compiler/interpreter completely",
          "treating PHP framework as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It hides characters visually"
      },
      {
        "id": "web-application-development-mcq-63",
        "prompt": "Which statement about password input is correct?",
        "options": [
          "It hides characters visually",
          "password input is mainly used to replace every other topic in the subject",
          "password input is only relevant after deployment and never during learning",
          "password input always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "an HTML input type that masks typed characters"
      },
      {
        "id": "web-application-development-mcq-64",
        "prompt": "A learner is typing a secret password in a form. Which concept is most relevant?",
        "options": [
          "password input",
          "PEAR",
          "PHP compiler/interpreter",
          "PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "an HTML input type that masks typed characters"
      },
      {
        "id": "web-application-development-mcq-65",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "password input — an HTML input type that masks typed characters",
          "PEAR — an HTML input type that masks typed characters",
          "PHP compiler/interpreter — an HTML input type that masks typed characters",
          "PHP framework — an HTML input type that masks typed characters"
        ],
        "answerIndex": 0,
        "explanation": "It hides characters visually"
      },
      {
        "id": "web-application-development-mcq-66",
        "prompt": "What best defines text input?",
        "options": [
          "an HTML input type used to enter visible text",
          "a tool mainly used for PEAR",
          "a concept mainly concerned with PHP compiler/interpreter",
          "an item best described as PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "It accepts ordinary text"
      },
      {
        "id": "web-application-development-mcq-67",
        "prompt": "Which option is the best example of text input?",
        "options": [
          "typing a user ID into a form",
          "using PEAR instead of planning logic",
          "avoiding PHP compiler/interpreter completely",
          "treating PHP framework as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It accepts ordinary text"
      },
      {
        "id": "web-application-development-mcq-68",
        "prompt": "Which statement about text input is correct?",
        "options": [
          "It accepts ordinary text",
          "text input is mainly used to replace every other topic in the subject",
          "text input is only relevant after deployment and never during learning",
          "text input always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "an HTML input type used to enter visible text"
      },
      {
        "id": "web-application-development-mcq-69",
        "prompt": "A learner is typing a user ID into a form. Which concept is most relevant?",
        "options": [
          "text input",
          "PEAR",
          "PHP compiler/interpreter",
          "PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "an HTML input type used to enter visible text"
      },
      {
        "id": "web-application-development-mcq-70",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "text input — an HTML input type used to enter visible text",
          "PEAR — an HTML input type used to enter visible text",
          "PHP compiler/interpreter — an HTML input type used to enter visible text",
          "PHP framework — an HTML input type used to enter visible text"
        ],
        "answerIndex": 0,
        "explanation": "It accepts ordinary text"
      },
      {
        "id": "web-application-development-mcq-71",
        "prompt": "What best defines PHP variable?",
        "options": [
          "a named storage location in PHP beginning with $",
          "a tool mainly used for PEAR",
          "a concept mainly concerned with PHP compiler/interpreter",
          "an item best described as PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "Variable names must follow rules"
      },
      {
        "id": "web-application-development-mcq-72",
        "prompt": "Which option is the best example of PHP variable?",
        "options": [
          "$name = 'Aline';",
          "using PEAR instead of planning logic",
          "avoiding PHP compiler/interpreter completely",
          "treating PHP framework as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Variable names must follow rules"
      },
      {
        "id": "web-application-development-mcq-73",
        "prompt": "Which statement about PHP variable is correct?",
        "options": [
          "Variable names must follow rules",
          "PHP variable is mainly used to replace every other topic in the subject",
          "PHP variable is only relevant after deployment and never during learning",
          "PHP variable always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a named storage location in PHP beginning with $"
      },
      {
        "id": "web-application-development-mcq-74",
        "prompt": "A learner is $name = 'Aline';. Which concept is most relevant?",
        "options": [
          "PHP variable",
          "PEAR",
          "PHP compiler/interpreter",
          "PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "a named storage location in PHP beginning with $"
      },
      {
        "id": "web-application-development-mcq-75",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "PHP variable — a named storage location in PHP beginning with $",
          "PEAR — a named storage location in PHP beginning with $",
          "PHP compiler/interpreter — a named storage location in PHP beginning with $",
          "PHP framework — a named storage location in PHP beginning with $"
        ],
        "answerIndex": 0,
        "explanation": "Variable names must follow rules"
      },
      {
        "id": "web-application-development-mcq-76",
        "prompt": "What best defines mysqli_connect?",
        "options": [
          "a PHP function used to open a MySQL database connection",
          "a tool mainly used for PEAR",
          "a concept mainly concerned with PHP compiler/interpreter",
          "an item best described as PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "It supports database access"
      },
      {
        "id": "web-application-development-mcq-77",
        "prompt": "Which option is the best example of mysqli_connect?",
        "options": [
          "connecting to localhost with user, password, and db name",
          "using PEAR instead of planning logic",
          "avoiding PHP compiler/interpreter completely",
          "treating PHP framework as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It supports database access"
      },
      {
        "id": "web-application-development-mcq-78",
        "prompt": "Which statement about mysqli_connect is correct?",
        "options": [
          "It supports database access",
          "mysqli_connect is mainly used to replace every other topic in the subject",
          "mysqli_connect is only relevant after deployment and never during learning",
          "mysqli_connect always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a PHP function used to open a MySQL database connection"
      },
      {
        "id": "web-application-development-mcq-79",
        "prompt": "A learner is connecting to localhost with user, password, and db name. Which concept is most relevant?",
        "options": [
          "mysqli_connect",
          "PEAR",
          "PHP compiler/interpreter",
          "PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "a PHP function used to open a MySQL database connection"
      },
      {
        "id": "web-application-development-mcq-80",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "mysqli_connect — a PHP function used to open a MySQL database connection",
          "PEAR — a PHP function used to open a MySQL database connection",
          "PHP compiler/interpreter — a PHP function used to open a MySQL database connection",
          "PHP framework — a PHP function used to open a MySQL database connection"
        ],
        "answerIndex": 0,
        "explanation": "It supports database access"
      },
      {
        "id": "web-application-development-mcq-81",
        "prompt": "What best defines cookie?",
        "options": [
          "small data stored in the browser by a website",
          "a tool mainly used for PEAR",
          "a concept mainly concerned with PHP compiler/interpreter",
          "an item best described as PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "Cookies persist small client data"
      },
      {
        "id": "web-application-development-mcq-82",
        "prompt": "Which option is the best example of cookie?",
        "options": [
          "remembering a user's name after login",
          "using PEAR instead of planning logic",
          "avoiding PHP compiler/interpreter completely",
          "treating PHP framework as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Cookies persist small client data"
      },
      {
        "id": "web-application-development-mcq-83",
        "prompt": "Which statement about cookie is correct?",
        "options": [
          "Cookies persist small client data",
          "cookie is mainly used to replace every other topic in the subject",
          "cookie is only relevant after deployment and never during learning",
          "cookie always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "small data stored in the browser by a website"
      },
      {
        "id": "web-application-development-mcq-84",
        "prompt": "A learner is remembering a user's name after login. Which concept is most relevant?",
        "options": [
          "cookie",
          "PEAR",
          "PHP compiler/interpreter",
          "PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "small data stored in the browser by a website"
      },
      {
        "id": "web-application-development-mcq-85",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "cookie — small data stored in the browser by a website",
          "PEAR — small data stored in the browser by a website",
          "PHP compiler/interpreter — small data stored in the browser by a website",
          "PHP framework — small data stored in the browser by a website"
        ],
        "answerIndex": 0,
        "explanation": "Cookies persist small client data"
      },
      {
        "id": "web-application-development-mcq-86",
        "prompt": "What best defines setcookie?",
        "options": [
          "a PHP function used to create a cookie",
          "a tool mainly used for PEAR",
          "a concept mainly concerned with PHP compiler/interpreter",
          "an item best described as PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "It sends cookie headers"
      },
      {
        "id": "web-application-development-mcq-87",
        "prompt": "Which option is the best example of setcookie?",
        "options": [
          "saving admin=ABC in the browser",
          "using PEAR instead of planning logic",
          "avoiding PHP compiler/interpreter completely",
          "treating PHP framework as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It sends cookie headers"
      },
      {
        "id": "web-application-development-mcq-88",
        "prompt": "Which statement about setcookie is correct?",
        "options": [
          "It sends cookie headers",
          "setcookie is mainly used to replace every other topic in the subject",
          "setcookie is only relevant after deployment and never during learning",
          "setcookie always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a PHP function used to create a cookie"
      },
      {
        "id": "web-application-development-mcq-89",
        "prompt": "A learner is saving admin=ABC in the browser. Which concept is most relevant?",
        "options": [
          "setcookie",
          "PEAR",
          "PHP compiler/interpreter",
          "PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "a PHP function used to create a cookie"
      },
      {
        "id": "web-application-development-mcq-90",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "setcookie — a PHP function used to create a cookie",
          "PEAR — a PHP function used to create a cookie",
          "PHP compiler/interpreter — a PHP function used to create a cookie",
          "PHP framework — a PHP function used to create a cookie"
        ],
        "answerIndex": 0,
        "explanation": "It sends cookie headers"
      },
      {
        "id": "web-application-development-mcq-91",
        "prompt": "What best defines superglobal array?",
        "options": [
          "a predefined PHP array available in all scopes",
          "a tool mainly used for PEAR",
          "a concept mainly concerned with PHP compiler/interpreter",
          "an item best described as PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "Superglobals carry request data"
      },
      {
        "id": "web-application-development-mcq-92",
        "prompt": "Which option is the best example of superglobal array?",
        "options": [
          "using $_COOKIE or $_POST",
          "using PEAR instead of planning logic",
          "avoiding PHP compiler/interpreter completely",
          "treating PHP framework as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Superglobals carry request data"
      },
      {
        "id": "web-application-development-mcq-93",
        "prompt": "Which statement about superglobal array is correct?",
        "options": [
          "Superglobals carry request data",
          "superglobal array is mainly used to replace every other topic in the subject",
          "superglobal array is only relevant after deployment and never during learning",
          "superglobal array always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a predefined PHP array available in all scopes"
      },
      {
        "id": "web-application-development-mcq-94",
        "prompt": "A learner is using $_COOKIE or $_POST. Which concept is most relevant?",
        "options": [
          "superglobal array",
          "PEAR",
          "PHP compiler/interpreter",
          "PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "a predefined PHP array available in all scopes"
      },
      {
        "id": "web-application-development-mcq-95",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "superglobal array — a predefined PHP array available in all scopes",
          "PEAR — a predefined PHP array available in all scopes",
          "PHP compiler/interpreter — a predefined PHP array available in all scopes",
          "PHP framework — a predefined PHP array available in all scopes"
        ],
        "answerIndex": 0,
        "explanation": "Superglobals carry request data"
      },
      {
        "id": "web-application-development-mcq-96",
        "prompt": "What best defines GET method?",
        "options": [
          "an HTTP method that sends form data in the URL",
          "a tool mainly used for PEAR",
          "a concept mainly concerned with PHP compiler/interpreter",
          "an item best described as PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "GET is visible in the URL"
      },
      {
        "id": "web-application-development-mcq-97",
        "prompt": "Which option is the best example of GET method?",
        "options": [
          "submitting a search term and seeing it in the address bar",
          "using PEAR instead of planning logic",
          "avoiding PHP compiler/interpreter completely",
          "treating PHP framework as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "GET is visible in the URL"
      },
      {
        "id": "web-application-development-mcq-98",
        "prompt": "Which statement about GET method is correct?",
        "options": [
          "GET is visible in the URL",
          "GET method is mainly used to replace every other topic in the subject",
          "GET method is only relevant after deployment and never during learning",
          "GET method always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "an HTTP method that sends form data in the URL"
      },
      {
        "id": "web-application-development-mcq-99",
        "prompt": "A learner is submitting a search term and seeing it in the address bar. Which concept is most relevant?",
        "options": [
          "GET method",
          "PEAR",
          "PHP compiler/interpreter",
          "PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "an HTTP method that sends form data in the URL"
      },
      {
        "id": "web-application-development-mcq-100",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "GET method — an HTTP method that sends form data in the URL",
          "PEAR — an HTTP method that sends form data in the URL",
          "PHP compiler/interpreter — an HTTP method that sends form data in the URL",
          "PHP framework — an HTTP method that sends form data in the URL"
        ],
        "answerIndex": 0,
        "explanation": "GET is visible in the URL"
      },
      {
        "id": "web-application-development-mcq-101",
        "prompt": "What best defines POST method?",
        "options": [
          "an HTTP method that sends form data in the request body",
          "a tool mainly used for PEAR",
          "a concept mainly concerned with PHP compiler/interpreter",
          "an item best described as PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "POST is not shown in the URL"
      },
      {
        "id": "web-application-development-mcq-102",
        "prompt": "Which option is the best example of POST method?",
        "options": [
          "submitting a login form securely compared with GET",
          "using PEAR instead of planning logic",
          "avoiding PHP compiler/interpreter completely",
          "treating PHP framework as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "POST is not shown in the URL"
      },
      {
        "id": "web-application-development-mcq-103",
        "prompt": "Which statement about POST method is correct?",
        "options": [
          "POST is not shown in the URL",
          "POST method is mainly used to replace every other topic in the subject",
          "POST method is only relevant after deployment and never during learning",
          "POST method always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "an HTTP method that sends form data in the request body"
      },
      {
        "id": "web-application-development-mcq-104",
        "prompt": "A learner is submitting a login form securely compared with GET. Which concept is most relevant?",
        "options": [
          "POST method",
          "PEAR",
          "PHP compiler/interpreter",
          "PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "an HTTP method that sends form data in the request body"
      },
      {
        "id": "web-application-development-mcq-105",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "POST method — an HTTP method that sends form data in the request body",
          "PEAR — an HTTP method that sends form data in the request body",
          "PHP compiler/interpreter — an HTTP method that sends form data in the request body",
          "PHP framework — an HTTP method that sends form data in the request body"
        ],
        "answerIndex": 0,
        "explanation": "POST is not shown in the URL"
      },
      {
        "id": "web-application-development-mcq-106",
        "prompt": "What best defines query string?",
        "options": [
          "the part of a URL that carries key-value parameters",
          "a tool mainly used for PEAR",
          "a concept mainly concerned with PHP compiler/interpreter",
          "an item best described as PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "It is common with GET forms"
      },
      {
        "id": "web-application-development-mcq-107",
        "prompt": "Which option is the best example of query string?",
        "options": [
          "?classname=L5SOD&Save=Save",
          "using PEAR instead of planning logic",
          "avoiding PHP compiler/interpreter completely",
          "treating PHP framework as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It is common with GET forms"
      },
      {
        "id": "web-application-development-mcq-108",
        "prompt": "Which statement about query string is correct?",
        "options": [
          "It is common with GET forms",
          "query string is mainly used to replace every other topic in the subject",
          "query string is only relevant after deployment and never during learning",
          "query string always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "the part of a URL that carries key-value parameters"
      },
      {
        "id": "web-application-development-mcq-109",
        "prompt": "A learner is ?classname=L5SOD&Save=Save. Which concept is most relevant?",
        "options": [
          "query string",
          "PEAR",
          "PHP compiler/interpreter",
          "PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "the part of a URL that carries key-value parameters"
      },
      {
        "id": "web-application-development-mcq-110",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "query string — the part of a URL that carries key-value parameters",
          "PEAR — the part of a URL that carries key-value parameters",
          "PHP compiler/interpreter — the part of a URL that carries key-value parameters",
          "PHP framework — the part of a URL that carries key-value parameters"
        ],
        "answerIndex": 0,
        "explanation": "It is common with GET forms"
      },
      {
        "id": "web-application-development-mcq-111",
        "prompt": "What best defines substr()?",
        "options": [
          "a PHP function used to extract part of a string",
          "a tool mainly used for PEAR",
          "a concept mainly concerned with PHP compiler/interpreter",
          "an item best described as PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "It returns a substring"
      },
      {
        "id": "web-application-development-mcq-112",
        "prompt": "Which option is the best example of substr()?",
        "options": [
          "getting 'Web' from 'WebApp'",
          "using PEAR instead of planning logic",
          "avoiding PHP compiler/interpreter completely",
          "treating PHP framework as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It returns a substring"
      },
      {
        "id": "web-application-development-mcq-113",
        "prompt": "Which statement about substr() is correct?",
        "options": [
          "It returns a substring",
          "substr() is mainly used to replace every other topic in the subject",
          "substr() is only relevant after deployment and never during learning",
          "substr() always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a PHP function used to extract part of a string"
      },
      {
        "id": "web-application-development-mcq-114",
        "prompt": "A learner is getting 'Web' from 'WebApp'. Which concept is most relevant?",
        "options": [
          "substr()",
          "PEAR",
          "PHP compiler/interpreter",
          "PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "a PHP function used to extract part of a string"
      },
      {
        "id": "web-application-development-mcq-115",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "substr() — a PHP function used to extract part of a string",
          "PEAR — a PHP function used to extract part of a string",
          "PHP compiler/interpreter — a PHP function used to extract part of a string",
          "PHP framework — a PHP function used to extract part of a string"
        ],
        "answerIndex": 0,
        "explanation": "It returns a substring"
      },
      {
        "id": "web-application-development-mcq-116",
        "prompt": "What best defines strpos()?",
        "options": [
          "a PHP function used to find the position of a substring",
          "a tool mainly used for PEAR",
          "a concept mainly concerned with PHP compiler/interpreter",
          "an item best described as PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "It returns position or false"
      },
      {
        "id": "web-application-development-mcq-117",
        "prompt": "Which option is the best example of strpos()?",
        "options": [
          "finding the starting index of 'App' in 'WebApp'",
          "using PEAR instead of planning logic",
          "avoiding PHP compiler/interpreter completely",
          "treating PHP framework as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It returns position or false"
      },
      {
        "id": "web-application-development-mcq-118",
        "prompt": "Which statement about strpos() is correct?",
        "options": [
          "It returns position or false",
          "strpos() is mainly used to replace every other topic in the subject",
          "strpos() is only relevant after deployment and never during learning",
          "strpos() always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a PHP function used to find the position of a substring"
      },
      {
        "id": "web-application-development-mcq-119",
        "prompt": "A learner is finding the starting index of 'App' in 'WebApp'. Which concept is most relevant?",
        "options": [
          "strpos()",
          "PEAR",
          "PHP compiler/interpreter",
          "PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "a PHP function used to find the position of a substring"
      },
      {
        "id": "web-application-development-mcq-120",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "strpos() — a PHP function used to find the position of a substring",
          "PEAR — a PHP function used to find the position of a substring",
          "PHP compiler/interpreter — a PHP function used to find the position of a substring",
          "PHP framework — a PHP function used to find the position of a substring"
        ],
        "answerIndex": 0,
        "explanation": "It returns position or false"
      },
      {
        "id": "web-application-development-mcq-121",
        "prompt": "What best defines SQL operator?",
        "options": [
          "a symbol or keyword used to compare or combine conditions in SQL",
          "a tool mainly used for PEAR",
          "a concept mainly concerned with PHP compiler/interpreter",
          "an item best described as PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "Operators improve query power"
      },
      {
        "id": "web-application-development-mcq-122",
        "prompt": "Which option is the best example of SQL operator?",
        "options": [
          "using BETWEEN or LIKE in a WHERE clause",
          "using PEAR instead of planning logic",
          "avoiding PHP compiler/interpreter completely",
          "treating PHP framework as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Operators improve query power"
      },
      {
        "id": "web-application-development-mcq-123",
        "prompt": "Which statement about SQL operator is correct?",
        "options": [
          "Operators improve query power",
          "SQL operator is mainly used to replace every other topic in the subject",
          "SQL operator is only relevant after deployment and never during learning",
          "SQL operator always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a symbol or keyword used to compare or combine conditions in SQL"
      },
      {
        "id": "web-application-development-mcq-124",
        "prompt": "A learner is using BETWEEN or LIKE in a WHERE clause. Which concept is most relevant?",
        "options": [
          "SQL operator",
          "PEAR",
          "PHP compiler/interpreter",
          "PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "a symbol or keyword used to compare or combine conditions in SQL"
      },
      {
        "id": "web-application-development-mcq-125",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "SQL operator — a symbol or keyword used to compare or combine conditions in SQL",
          "PEAR — a symbol or keyword used to compare or combine conditions in SQL",
          "PHP compiler/interpreter — a symbol or keyword used to compare or combine conditions in SQL",
          "PHP framework — a symbol or keyword used to compare or combine conditions in SQL"
        ],
        "answerIndex": 0,
        "explanation": "Operators improve query power"
      },
      {
        "id": "web-application-development-mcq-126",
        "prompt": "What best defines BETWEEN?",
        "options": [
          "an SQL operator used to test whether a value falls within a range",
          "a tool mainly used for PEAR",
          "a concept mainly concerned with PHP compiler/interpreter",
          "an item best described as PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "It works with numbers, text, or dates"
      },
      {
        "id": "web-application-development-mcq-127",
        "prompt": "Which option is the best example of BETWEEN?",
        "options": [
          "marks BETWEEN 50 AND 80",
          "using PEAR instead of planning logic",
          "avoiding PHP compiler/interpreter completely",
          "treating PHP framework as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It works with numbers, text, or dates"
      },
      {
        "id": "web-application-development-mcq-128",
        "prompt": "Which statement about BETWEEN is correct?",
        "options": [
          "It works with numbers, text, or dates",
          "BETWEEN is mainly used to replace every other topic in the subject",
          "BETWEEN is only relevant after deployment and never during learning",
          "BETWEEN always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "an SQL operator used to test whether a value falls within a range"
      },
      {
        "id": "web-application-development-mcq-129",
        "prompt": "A learner is marks BETWEEN 50 AND 80. Which concept is most relevant?",
        "options": [
          "BETWEEN",
          "PEAR",
          "PHP compiler/interpreter",
          "PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "an SQL operator used to test whether a value falls within a range"
      },
      {
        "id": "web-application-development-mcq-130",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "BETWEEN — an SQL operator used to test whether a value falls within a range",
          "PEAR — an SQL operator used to test whether a value falls within a range",
          "PHP compiler/interpreter — an SQL operator used to test whether a value falls within a range",
          "PHP framework — an SQL operator used to test whether a value falls within a range"
        ],
        "answerIndex": 0,
        "explanation": "It works with numbers, text, or dates"
      },
      {
        "id": "web-application-development-mcq-131",
        "prompt": "What best defines LIKE?",
        "options": [
          "an SQL operator used for pattern matching",
          "a tool mainly used for PEAR",
          "a concept mainly concerned with PHP compiler/interpreter",
          "an item best described as PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "It uses wildcards"
      },
      {
        "id": "web-application-development-mcq-132",
        "prompt": "Which option is the best example of LIKE?",
        "options": [
          "name LIKE 'A%'",
          "using PEAR instead of planning logic",
          "avoiding PHP compiler/interpreter completely",
          "treating PHP framework as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It uses wildcards"
      },
      {
        "id": "web-application-development-mcq-133",
        "prompt": "Which statement about LIKE is correct?",
        "options": [
          "It uses wildcards",
          "LIKE is mainly used to replace every other topic in the subject",
          "LIKE is only relevant after deployment and never during learning",
          "LIKE always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "an SQL operator used for pattern matching"
      },
      {
        "id": "web-application-development-mcq-134",
        "prompt": "A learner is name LIKE 'A%'. Which concept is most relevant?",
        "options": [
          "LIKE",
          "PEAR",
          "PHP compiler/interpreter",
          "PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "an SQL operator used for pattern matching"
      },
      {
        "id": "web-application-development-mcq-135",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "LIKE — an SQL operator used for pattern matching",
          "PEAR — an SQL operator used for pattern matching",
          "PHP compiler/interpreter — an SQL operator used for pattern matching",
          "PHP framework — an SQL operator used for pattern matching"
        ],
        "answerIndex": 0,
        "explanation": "It uses wildcards"
      },
      {
        "id": "web-application-development-mcq-136",
        "prompt": "What best defines percent wildcard?",
        "options": [
          "the % wildcard used with LIKE to match zero or more characters",
          "a tool mainly used for PEAR",
          "a concept mainly concerned with PHP compiler/interpreter",
          "an item best described as PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "It can match many characters"
      },
      {
        "id": "web-application-development-mcq-137",
        "prompt": "Which option is the best example of percent wildcard?",
        "options": [
          "'A%' matches Alice and Aline",
          "using PEAR instead of planning logic",
          "avoiding PHP compiler/interpreter completely",
          "treating PHP framework as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It can match many characters"
      },
      {
        "id": "web-application-development-mcq-138",
        "prompt": "Which statement about percent wildcard is correct?",
        "options": [
          "It can match many characters",
          "percent wildcard is mainly used to replace every other topic in the subject",
          "percent wildcard is only relevant after deployment and never during learning",
          "percent wildcard always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "the % wildcard used with LIKE to match zero or more characters"
      },
      {
        "id": "web-application-development-mcq-139",
        "prompt": "A learner is 'A%' matches Alice and Aline. Which concept is most relevant?",
        "options": [
          "percent wildcard",
          "PEAR",
          "PHP compiler/interpreter",
          "PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "the % wildcard used with LIKE to match zero or more characters"
      },
      {
        "id": "web-application-development-mcq-140",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "percent wildcard — the % wildcard used with LIKE to match zero or more characters",
          "PEAR — the % wildcard used with LIKE to match zero or more characters",
          "PHP compiler/interpreter — the % wildcard used with LIKE to match zero or more characters",
          "PHP framework — the % wildcard used with LIKE to match zero or more characters"
        ],
        "answerIndex": 0,
        "explanation": "It can match many characters"
      },
      {
        "id": "web-application-development-mcq-141",
        "prompt": "What best defines underscore wildcard?",
        "options": [
          "the _ wildcard used with LIKE to match one character",
          "a tool mainly used for PEAR",
          "a concept mainly concerned with PHP compiler/interpreter",
          "an item best described as PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "It matches exactly one character"
      },
      {
        "id": "web-application-development-mcq-142",
        "prompt": "Which option is the best example of underscore wildcard?",
        "options": [
          "'_at' matches cat and hat",
          "using PEAR instead of planning logic",
          "avoiding PHP compiler/interpreter completely",
          "treating PHP framework as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It matches exactly one character"
      },
      {
        "id": "web-application-development-mcq-143",
        "prompt": "Which statement about underscore wildcard is correct?",
        "options": [
          "It matches exactly one character",
          "underscore wildcard is mainly used to replace every other topic in the subject",
          "underscore wildcard is only relevant after deployment and never during learning",
          "underscore wildcard always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "the _ wildcard used with LIKE to match one character"
      },
      {
        "id": "web-application-development-mcq-144",
        "prompt": "A learner is '_at' matches cat and hat. Which concept is most relevant?",
        "options": [
          "underscore wildcard",
          "PEAR",
          "PHP compiler/interpreter",
          "PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "the _ wildcard used with LIKE to match one character"
      },
      {
        "id": "web-application-development-mcq-145",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "underscore wildcard — the _ wildcard used with LIKE to match one character",
          "PEAR — the _ wildcard used with LIKE to match one character",
          "PHP compiler/interpreter — the _ wildcard used with LIKE to match one character",
          "PHP framework — the _ wildcard used with LIKE to match one character"
        ],
        "answerIndex": 0,
        "explanation": "It matches exactly one character"
      },
      {
        "id": "web-application-development-mcq-146",
        "prompt": "What best defines AND operator?",
        "options": [
          "an SQL logical operator that requires all joined conditions to be true",
          "a tool mainly used for PEAR",
          "a concept mainly concerned with PHP compiler/interpreter",
          "an item best described as PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "It narrows results"
      },
      {
        "id": "web-application-development-mcq-147",
        "prompt": "Which option is the best example of AND operator?",
        "options": [
          "age > 18 AND country='RW'",
          "using PEAR instead of planning logic",
          "avoiding PHP compiler/interpreter completely",
          "treating PHP framework as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It narrows results"
      },
      {
        "id": "web-application-development-mcq-148",
        "prompt": "Which statement about AND operator is correct?",
        "options": [
          "It narrows results",
          "AND operator is mainly used to replace every other topic in the subject",
          "AND operator is only relevant after deployment and never during learning",
          "AND operator always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "an SQL logical operator that requires all joined conditions to be true"
      },
      {
        "id": "web-application-development-mcq-149",
        "prompt": "A learner is age > 18 AND country='RW'. Which concept is most relevant?",
        "options": [
          "AND operator",
          "PEAR",
          "PHP compiler/interpreter",
          "PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "an SQL logical operator that requires all joined conditions to be true"
      },
      {
        "id": "web-application-development-mcq-150",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "AND operator — an SQL logical operator that requires all joined conditions to be true",
          "PEAR — an SQL logical operator that requires all joined conditions to be true",
          "PHP compiler/interpreter — an SQL logical operator that requires all joined conditions to be true",
          "PHP framework — an SQL logical operator that requires all joined conditions to be true"
        ],
        "answerIndex": 0,
        "explanation": "It narrows results"
      },
      {
        "id": "web-application-development-mcq-151",
        "prompt": "What best defines M_PI?",
        "options": [
          "a PHP constant that stores the value of pi",
          "a tool mainly used for PEAR",
          "a concept mainly concerned with PHP compiler/interpreter",
          "an item best described as PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "Useful in circle calculations"
      },
      {
        "id": "web-application-development-mcq-152",
        "prompt": "Which option is the best example of M_PI?",
        "options": [
          "using M_PI to calculate circumference",
          "using PEAR instead of planning logic",
          "avoiding PHP compiler/interpreter completely",
          "treating PHP framework as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Useful in circle calculations"
      },
      {
        "id": "web-application-development-mcq-153",
        "prompt": "Which statement about M_PI is correct?",
        "options": [
          "Useful in circle calculations",
          "M_PI is mainly used to replace every other topic in the subject",
          "M_PI is only relevant after deployment and never during learning",
          "M_PI always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a PHP constant that stores the value of pi"
      },
      {
        "id": "web-application-development-mcq-154",
        "prompt": "A learner is using M_PI to calculate circumference. Which concept is most relevant?",
        "options": [
          "M_PI",
          "PEAR",
          "PHP compiler/interpreter",
          "PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "a PHP constant that stores the value of pi"
      },
      {
        "id": "web-application-development-mcq-155",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "M_PI — a PHP constant that stores the value of pi",
          "PEAR — a PHP constant that stores the value of pi",
          "PHP compiler/interpreter — a PHP constant that stores the value of pi",
          "PHP framework — a PHP constant that stores the value of pi"
        ],
        "answerIndex": 0,
        "explanation": "Useful in circle calculations"
      },
      {
        "id": "web-application-development-mcq-156",
        "prompt": "What best defines pow()?",
        "options": [
          "a PHP function used to raise a number to a power",
          "a tool mainly used for PEAR",
          "a concept mainly concerned with PHP compiler/interpreter",
          "an item best described as PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "Useful in area formulas"
      },
      {
        "id": "web-application-development-mcq-157",
        "prompt": "Which option is the best example of pow()?",
        "options": [
          "pow(4,2) giving 16",
          "using PEAR instead of planning logic",
          "avoiding PHP compiler/interpreter completely",
          "treating PHP framework as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Useful in area formulas"
      },
      {
        "id": "web-application-development-mcq-158",
        "prompt": "Which statement about pow() is correct?",
        "options": [
          "Useful in area formulas",
          "pow() is mainly used to replace every other topic in the subject",
          "pow() is only relevant after deployment and never during learning",
          "pow() always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a PHP function used to raise a number to a power"
      },
      {
        "id": "web-application-development-mcq-159",
        "prompt": "A learner is pow(4,2) giving 16. Which concept is most relevant?",
        "options": [
          "pow()",
          "PEAR",
          "PHP compiler/interpreter",
          "PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "a PHP function used to raise a number to a power"
      },
      {
        "id": "web-application-development-mcq-160",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "pow() — a PHP function used to raise a number to a power",
          "PEAR — a PHP function used to raise a number to a power",
          "PHP compiler/interpreter — a PHP function used to raise a number to a power",
          "PHP framework — a PHP function used to raise a number to a power"
        ],
        "answerIndex": 0,
        "explanation": "Useful in area formulas"
      },
      {
        "id": "web-application-development-mcq-161",
        "prompt": "What best defines file handling?",
        "options": [
          "working with files using PHP to open, read, write, or close them",
          "a tool mainly used for PEAR",
          "a concept mainly concerned with PHP compiler/interpreter",
          "an item best described as PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "It supports simple storage tasks"
      },
      {
        "id": "web-application-development-mcq-162",
        "prompt": "Which option is the best example of file handling?",
        "options": [
          "opening welcome.txt and displaying contents",
          "using PEAR instead of planning logic",
          "avoiding PHP compiler/interpreter completely",
          "treating PHP framework as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It supports simple storage tasks"
      },
      {
        "id": "web-application-development-mcq-163",
        "prompt": "Which statement about file handling is correct?",
        "options": [
          "It supports simple storage tasks",
          "file handling is mainly used to replace every other topic in the subject",
          "file handling is only relevant after deployment and never during learning",
          "file handling always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "working with files using PHP to open, read, write, or close them"
      },
      {
        "id": "web-application-development-mcq-164",
        "prompt": "A learner is opening welcome.txt and displaying contents. Which concept is most relevant?",
        "options": [
          "file handling",
          "PEAR",
          "PHP compiler/interpreter",
          "PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "working with files using PHP to open, read, write, or close them"
      },
      {
        "id": "web-application-development-mcq-165",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "file handling — working with files using PHP to open, read, write, or close them",
          "PEAR — working with files using PHP to open, read, write, or close them",
          "PHP compiler/interpreter — working with files using PHP to open, read, write, or close them",
          "PHP framework — working with files using PHP to open, read, write, or close them"
        ],
        "answerIndex": 0,
        "explanation": "It supports simple storage tasks"
      },
      {
        "id": "web-application-development-mcq-166",
        "prompt": "What best defines fopen?",
        "options": [
          "a PHP function used to open a file or URL",
          "a tool mainly used for PEAR",
          "a concept mainly concerned with PHP compiler/interpreter",
          "an item best described as PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "Returns a file handle"
      },
      {
        "id": "web-application-development-mcq-167",
        "prompt": "Which option is the best example of fopen?",
        "options": [
          "opening welcome.txt for reading",
          "using PEAR instead of planning logic",
          "avoiding PHP compiler/interpreter completely",
          "treating PHP framework as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Returns a file handle"
      },
      {
        "id": "web-application-development-mcq-168",
        "prompt": "Which statement about fopen is correct?",
        "options": [
          "Returns a file handle",
          "fopen is mainly used to replace every other topic in the subject",
          "fopen is only relevant after deployment and never during learning",
          "fopen always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a PHP function used to open a file or URL"
      },
      {
        "id": "web-application-development-mcq-169",
        "prompt": "A learner is opening welcome.txt for reading. Which concept is most relevant?",
        "options": [
          "fopen",
          "PEAR",
          "PHP compiler/interpreter",
          "PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "a PHP function used to open a file or URL"
      },
      {
        "id": "web-application-development-mcq-170",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "fopen — a PHP function used to open a file or URL",
          "PEAR — a PHP function used to open a file or URL",
          "PHP compiler/interpreter — a PHP function used to open a file or URL",
          "PHP framework — a PHP function used to open a file or URL"
        ],
        "answerIndex": 0,
        "explanation": "Returns a file handle"
      },
      {
        "id": "web-application-development-mcq-171",
        "prompt": "What best defines fread?",
        "options": [
          "a PHP function used to read bytes from an open file",
          "a tool mainly used for PEAR",
          "a concept mainly concerned with PHP compiler/interpreter",
          "an item best described as PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "Often used after fopen"
      },
      {
        "id": "web-application-development-mcq-172",
        "prompt": "Which option is the best example of fread?",
        "options": [
          "reading text from welcome.txt",
          "using PEAR instead of planning logic",
          "avoiding PHP compiler/interpreter completely",
          "treating PHP framework as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Often used after fopen"
      },
      {
        "id": "web-application-development-mcq-173",
        "prompt": "Which statement about fread is correct?",
        "options": [
          "Often used after fopen",
          "fread is mainly used to replace every other topic in the subject",
          "fread is only relevant after deployment and never during learning",
          "fread always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a PHP function used to read bytes from an open file"
      },
      {
        "id": "web-application-development-mcq-174",
        "prompt": "A learner is reading text from welcome.txt. Which concept is most relevant?",
        "options": [
          "fread",
          "PEAR",
          "PHP compiler/interpreter",
          "PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "a PHP function used to read bytes from an open file"
      },
      {
        "id": "web-application-development-mcq-175",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "fread — a PHP function used to read bytes from an open file",
          "PEAR — a PHP function used to read bytes from an open file",
          "PHP compiler/interpreter — a PHP function used to read bytes from an open file",
          "PHP framework — a PHP function used to read bytes from an open file"
        ],
        "answerIndex": 0,
        "explanation": "Often used after fopen"
      },
      {
        "id": "web-application-development-mcq-176",
        "prompt": "What best defines flowchart symbol?",
        "options": [
          "a standard shape used to represent an action in a flowchart",
          "a tool mainly used for PEAR",
          "a concept mainly concerned with PHP compiler/interpreter",
          "an item best described as PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "Symbols make diagrams consistent"
      },
      {
        "id": "web-application-development-mcq-177",
        "prompt": "Which option is the best example of flowchart symbol?",
        "options": [
          "diamond for decision, rectangle for process",
          "using PEAR instead of planning logic",
          "avoiding PHP compiler/interpreter completely",
          "treating PHP framework as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Symbols make diagrams consistent"
      },
      {
        "id": "web-application-development-mcq-178",
        "prompt": "Which statement about flowchart symbol is correct?",
        "options": [
          "Symbols make diagrams consistent",
          "flowchart symbol is mainly used to replace every other topic in the subject",
          "flowchart symbol is only relevant after deployment and never during learning",
          "flowchart symbol always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a standard shape used to represent an action in a flowchart"
      },
      {
        "id": "web-application-development-mcq-179",
        "prompt": "A learner is diamond for decision, rectangle for process. Which concept is most relevant?",
        "options": [
          "flowchart symbol",
          "PEAR",
          "PHP compiler/interpreter",
          "PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "a standard shape used to represent an action in a flowchart"
      },
      {
        "id": "web-application-development-mcq-180",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "flowchart symbol — a standard shape used to represent an action in a flowchart",
          "PEAR — a standard shape used to represent an action in a flowchart",
          "PHP compiler/interpreter — a standard shape used to represent an action in a flowchart",
          "PHP framework — a standard shape used to represent an action in a flowchart"
        ],
        "answerIndex": 0,
        "explanation": "Symbols make diagrams consistent"
      },
      {
        "id": "web-application-development-mcq-181",
        "prompt": "What best defines web server selection?",
        "options": [
          "choosing a host platform based on performance, security, cost, and support",
          "a tool mainly used for PEAR",
          "a concept mainly concerned with PHP compiler/interpreter",
          "an item best described as PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "Server choice affects reliability"
      },
      {
        "id": "web-application-development-mcq-182",
        "prompt": "Which option is the best example of web server selection?",
        "options": [
          "comparing servers before deployment",
          "using PEAR instead of planning logic",
          "avoiding PHP compiler/interpreter completely",
          "treating PHP framework as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Server choice affects reliability"
      },
      {
        "id": "web-application-development-mcq-183",
        "prompt": "Which statement about web server selection is correct?",
        "options": [
          "Server choice affects reliability",
          "web server selection is mainly used to replace every other topic in the subject",
          "web server selection is only relevant after deployment and never during learning",
          "web server selection always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "choosing a host platform based on performance, security, cost, and support"
      },
      {
        "id": "web-application-development-mcq-184",
        "prompt": "A learner is comparing servers before deployment. Which concept is most relevant?",
        "options": [
          "web server selection",
          "PEAR",
          "PHP compiler/interpreter",
          "PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "choosing a host platform based on performance, security, cost, and support"
      },
      {
        "id": "web-application-development-mcq-185",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "web server selection — choosing a host platform based on performance, security, cost, and support",
          "PEAR — choosing a host platform based on performance, security, cost, and support",
          "PHP compiler/interpreter — choosing a host platform based on performance, security, cost, and support",
          "PHP framework — choosing a host platform based on performance, security, cost, and support"
        ],
        "answerIndex": 0,
        "explanation": "Server choice affects reliability"
      },
      {
        "id": "web-application-development-mcq-186",
        "prompt": "What best defines deployment protocol?",
        "options": [
          "a protocol used to transfer web files to a server",
          "a tool mainly used for PEAR",
          "a concept mainly concerned with PHP compiler/interpreter",
          "an item best described as PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "Protocols enable deployment"
      },
      {
        "id": "web-application-development-mcq-187",
        "prompt": "Which option is the best example of deployment protocol?",
        "options": [
          "using FTP or SFTP to upload a site",
          "using PEAR instead of planning logic",
          "avoiding PHP compiler/interpreter completely",
          "treating PHP framework as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Protocols enable deployment"
      },
      {
        "id": "web-application-development-mcq-188",
        "prompt": "Which statement about deployment protocol is correct?",
        "options": [
          "Protocols enable deployment",
          "deployment protocol is mainly used to replace every other topic in the subject",
          "deployment protocol is only relevant after deployment and never during learning",
          "deployment protocol always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a protocol used to transfer web files to a server"
      },
      {
        "id": "web-application-development-mcq-189",
        "prompt": "A learner is using FTP or SFTP to upload a site. Which concept is most relevant?",
        "options": [
          "deployment protocol",
          "PEAR",
          "PHP compiler/interpreter",
          "PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "a protocol used to transfer web files to a server"
      },
      {
        "id": "web-application-development-mcq-190",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "deployment protocol — a protocol used to transfer web files to a server",
          "PEAR — a protocol used to transfer web files to a server",
          "PHP compiler/interpreter — a protocol used to transfer web files to a server",
          "PHP framework — a protocol used to transfer web files to a server"
        ],
        "answerIndex": 0,
        "explanation": "Protocols enable deployment"
      },
      {
        "id": "web-application-development-mcq-191",
        "prompt": "What best defines virtual machine?",
        "options": [
          "software emulation of a computer system",
          "a tool mainly used for PEAR",
          "a concept mainly concerned with PHP compiler/interpreter",
          "an item best described as PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "VMs isolate environments"
      },
      {
        "id": "web-application-development-mcq-192",
        "prompt": "Which option is the best example of virtual machine?",
        "options": [
          "running a guest server inside a host machine",
          "using PEAR instead of planning logic",
          "avoiding PHP compiler/interpreter completely",
          "treating PHP framework as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "VMs isolate environments"
      },
      {
        "id": "web-application-development-mcq-193",
        "prompt": "Which statement about virtual machine is correct?",
        "options": [
          "VMs isolate environments",
          "virtual machine is mainly used to replace every other topic in the subject",
          "virtual machine is only relevant after deployment and never during learning",
          "virtual machine always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "software emulation of a computer system"
      },
      {
        "id": "web-application-development-mcq-194",
        "prompt": "A learner is running a guest server inside a host machine. Which concept is most relevant?",
        "options": [
          "virtual machine",
          "PEAR",
          "PHP compiler/interpreter",
          "PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "software emulation of a computer system"
      },
      {
        "id": "web-application-development-mcq-195",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "virtual machine — software emulation of a computer system",
          "PEAR — software emulation of a computer system",
          "PHP compiler/interpreter — software emulation of a computer system",
          "PHP framework — software emulation of a computer system"
        ],
        "answerIndex": 0,
        "explanation": "VMs isolate environments"
      },
      {
        "id": "web-application-development-mcq-196",
        "prompt": "What best defines hypervisor?",
        "options": [
          "software that creates and manages virtual machines",
          "a tool mainly used for PEAR",
          "a concept mainly concerned with PHP compiler/interpreter",
          "an item best described as PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "It manages virtualization"
      },
      {
        "id": "web-application-development-mcq-197",
        "prompt": "Which option is the best example of hypervisor?",
        "options": [
          "VMware or Hyper-V controlling guest systems",
          "using PEAR instead of planning logic",
          "avoiding PHP compiler/interpreter completely",
          "treating PHP framework as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It manages virtualization"
      },
      {
        "id": "web-application-development-mcq-198",
        "prompt": "Which statement about hypervisor is correct?",
        "options": [
          "It manages virtualization",
          "hypervisor is mainly used to replace every other topic in the subject",
          "hypervisor is only relevant after deployment and never during learning",
          "hypervisor always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "software that creates and manages virtual machines"
      },
      {
        "id": "web-application-development-mcq-199",
        "prompt": "A learner is VMware or Hyper-V controlling guest systems. Which concept is most relevant?",
        "options": [
          "hypervisor",
          "PEAR",
          "PHP compiler/interpreter",
          "PHP framework"
        ],
        "answerIndex": 0,
        "explanation": "software that creates and manages virtual machines"
      },
      {
        "id": "web-application-development-mcq-200",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "hypervisor — software that creates and manages virtual machines",
          "PEAR — software that creates and manages virtual machines",
          "PHP compiler/interpreter — software that creates and manages virtual machines",
          "PHP framework — software that creates and manages virtual machines"
        ],
        "answerIndex": 0,
        "explanation": "It manages virtualization"
      }
    ],
    "openEnded": [
      {
        "id": "web-application-development-open-1",
        "kind": "descriptive",
        "prompt": "Define PEAR and give one practical example.",
        "sampleAnswer": "PEAR: a reusable collection of PHP components and packages. Example: installing a ready-made PHP package instead of building everything from scratch. PEAR supports code reuse in PHP.",
        "markingGuide": "Award marks for a clear definition and a relevant example."
      },
      {
        "id": "web-application-development-open-2",
        "kind": "descriptive",
        "prompt": "Differentiate between PHP compiler/interpreter and PHP framework.",
        "sampleAnswer": "PHP compiler/interpreter: the engine that reads and executes PHP code on the server. Example: running a PHP script through the server environment. PHP code is processed server-side.",
        "markingGuide": "Look for at least two clear differences with correct terminology."
      },
      {
        "id": "web-application-development-open-3",
        "kind": "descriptive",
        "prompt": "Explain the importance of PHP framework in Web Application Development.",
        "sampleAnswer": "PHP framework: a structured collection of tools and libraries used to build PHP applications faster. Example: using Laravel-style organization for routing and models. Frameworks promote reuse and organization.",
        "markingGuide": "Credit explanation of purpose, benefits, and one application."
      },
      {
        "id": "web-application-development-open-4",
        "kind": "descriptive",
        "prompt": "List and explain three key points a student should remember about PHP string.",
        "sampleAnswer": "PHP string: a sequence of characters stored as text in PHP. Example: 'Hello World' stored in a variable. Strings hold textual data.",
        "markingGuide": "Any three correct explained points earn marks."
      },
      {
        "id": "web-application-development-open-5",
        "kind": "descriptive",
        "prompt": "Describe a short scenario where PHP array should be applied.",
        "sampleAnswer": "PHP array: a variable that stores multiple values under one name. Example: keeping several marks in one variable. Arrays can be indexed or associative.",
        "markingGuide": "Marks for a realistic scenario and correct application."
      },
      {
        "id": "web-application-development-open-6",
        "kind": "descriptive",
        "prompt": "Define conditional statement and give one practical example.",
        "sampleAnswer": "conditional statement: a statement that performs different actions based on a condition. Example: using if to print Pass or Fail. Conditionals control program decisions.",
        "markingGuide": "Award marks for a clear definition and a relevant example."
      },
      {
        "id": "web-application-development-open-7",
        "kind": "descriptive",
        "prompt": "Differentiate between if...else and elseif.",
        "sampleAnswer": "if...else: a PHP conditional structure with two alternative paths. Example: printing 'adult' or 'minor' based on age. It handles true and false branches.",
        "markingGuide": "Look for at least two clear differences with correct terminology."
      },
      {
        "id": "web-application-development-open-8",
        "kind": "descriptive",
        "prompt": "Explain the importance of elseif in Web Application Development.",
        "sampleAnswer": "elseif: a PHP structure used to test additional conditions after if. Example: grading A, B, C by mark range. It supports multiple conditions.",
        "markingGuide": "Credit explanation of purpose, benefits, and one application."
      },
      {
        "id": "web-application-development-open-9",
        "kind": "descriptive",
        "prompt": "List and explain three key points a student should remember about switch...case.",
        "sampleAnswer": "switch...case: a PHP structure used for multi-way selection. Example: displaying a day name from a numeric option. It is useful for many fixed options.",
        "markingGuide": "Any three correct explained points earn marks."
      },
      {
        "id": "web-application-development-open-10",
        "kind": "descriptive",
        "prompt": "Describe a short scenario where while loop should be applied.",
        "sampleAnswer": "while loop: a loop that repeats while its condition is true. Example: printing numbers until a counter reaches 10. Condition checked before repetition.",
        "markingGuide": "Marks for a realistic scenario and correct application."
      },
      {
        "id": "web-application-development-open-11",
        "kind": "descriptive",
        "prompt": "Define do...while loop and give one practical example.",
        "sampleAnswer": "do...while loop: a loop that runs once before checking its condition. Example: displaying a menu at least once. Condition checked after repetition.",
        "markingGuide": "Award marks for a clear definition and a relevant example."
      },
      {
        "id": "web-application-development-open-12",
        "kind": "descriptive",
        "prompt": "Differentiate between client-side language and password input.",
        "sampleAnswer": "client-side language: a language executed in the user's browser. Example: JavaScript validating a form. Client-side code improves interaction.",
        "markingGuide": "Look for at least two clear differences with correct terminology."
      },
      {
        "id": "web-application-development-open-13",
        "kind": "descriptive",
        "prompt": "Explain the importance of password input in Web Application Development.",
        "sampleAnswer": "password input: an HTML input type that masks typed characters. Example: typing a secret password in a form. It hides characters visually.",
        "markingGuide": "Credit explanation of purpose, benefits, and one application."
      },
      {
        "id": "web-application-development-open-14",
        "kind": "descriptive",
        "prompt": "List and explain three key points a student should remember about text input.",
        "sampleAnswer": "text input: an HTML input type used to enter visible text. Example: typing a user ID into a form. It accepts ordinary text.",
        "markingGuide": "Any three correct explained points earn marks."
      },
      {
        "id": "web-application-development-open-15",
        "kind": "descriptive",
        "prompt": "Describe a short scenario where PHP variable should be applied.",
        "sampleAnswer": "PHP variable: a named storage location in PHP beginning with $. Example: $name = 'Aline';. Variable names must follow rules.",
        "markingGuide": "Marks for a realistic scenario and correct application."
      },
      {
        "id": "web-application-development-open-16",
        "kind": "descriptive",
        "prompt": "Define mysqli_connect and give one practical example.",
        "sampleAnswer": "mysqli_connect: a PHP function used to open a MySQL database connection. Example: connecting to localhost with user, password, and db name. It supports database access.",
        "markingGuide": "Award marks for a clear definition and a relevant example."
      },
      {
        "id": "web-application-development-open-17",
        "kind": "descriptive",
        "prompt": "Differentiate between cookie and setcookie.",
        "sampleAnswer": "cookie: small data stored in the browser by a website. Example: remembering a user's name after login. Cookies persist small client data.",
        "markingGuide": "Look for at least two clear differences with correct terminology."
      },
      {
        "id": "web-application-development-open-18",
        "kind": "descriptive",
        "prompt": "Explain the importance of setcookie in Web Application Development.",
        "sampleAnswer": "setcookie: a PHP function used to create a cookie. Example: saving admin=ABC in the browser. It sends cookie headers.",
        "markingGuide": "Credit explanation of purpose, benefits, and one application."
      },
      {
        "id": "web-application-development-open-19",
        "kind": "descriptive",
        "prompt": "List and explain three key points a student should remember about superglobal array.",
        "sampleAnswer": "superglobal array: a predefined PHP array available in all scopes. Example: using $_COOKIE or $_POST. Superglobals carry request data.",
        "markingGuide": "Any three correct explained points earn marks."
      },
      {
        "id": "web-application-development-open-20",
        "kind": "descriptive",
        "prompt": "Describe a short scenario where GET method should be applied.",
        "sampleAnswer": "GET method: an HTTP method that sends form data in the URL. Example: submitting a search term and seeing it in the address bar. GET is visible in the URL.",
        "markingGuide": "Marks for a realistic scenario and correct application."
      },
      {
        "id": "web-application-development-open-21",
        "kind": "descriptive",
        "prompt": "Define POST method and give one practical example.",
        "sampleAnswer": "POST method: an HTTP method that sends form data in the request body. Example: submitting a login form securely compared with GET. POST is not shown in the URL.",
        "markingGuide": "Award marks for a clear definition and a relevant example."
      },
      {
        "id": "web-application-development-open-22",
        "kind": "descriptive",
        "prompt": "Differentiate between query string and substr().",
        "sampleAnswer": "query string: the part of a URL that carries key-value parameters. Example: ?classname=L5SOD&Save=Save. It is common with GET forms.",
        "markingGuide": "Look for at least two clear differences with correct terminology."
      },
      {
        "id": "web-application-development-open-23",
        "kind": "descriptive",
        "prompt": "Explain the importance of substr() in Web Application Development.",
        "sampleAnswer": "substr(): a PHP function used to extract part of a string. Example: getting 'Web' from 'WebApp'. It returns a substring.",
        "markingGuide": "Credit explanation of purpose, benefits, and one application."
      },
      {
        "id": "web-application-development-open-24",
        "kind": "descriptive",
        "prompt": "List and explain three key points a student should remember about strpos().",
        "sampleAnswer": "strpos(): a PHP function used to find the position of a substring. Example: finding the starting index of 'App' in 'WebApp'. It returns position or false.",
        "markingGuide": "Any three correct explained points earn marks."
      },
      {
        "id": "web-application-development-open-25",
        "kind": "descriptive",
        "prompt": "Describe a short scenario where SQL operator should be applied.",
        "sampleAnswer": "SQL operator: a symbol or keyword used to compare or combine conditions in SQL. Example: using BETWEEN or LIKE in a WHERE clause. Operators improve query power.",
        "markingGuide": "Marks for a realistic scenario and correct application."
      },
      {
        "id": "web-application-development-open-26",
        "kind": "code",
        "prompt": "Write the syntax of while and do...while in PHP.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "web-application-development-open-27",
        "kind": "code",
        "prompt": "Write HTML code for a form with text input and password input.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "web-application-development-open-28",
        "kind": "code",
        "prompt": "Write PHP code to connect to localhost using mysqli_connect().",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "web-application-development-open-29",
        "kind": "code",
        "prompt": "Write PHP code to retrieve a cookie named admin.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "web-application-development-open-30",
        "kind": "code",
        "prompt": "Write HTML form code that produces classname=L5SOD using GET.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "web-application-development-open-31",
        "kind": "code",
        "prompt": "Differentiate GET and POST with two points each.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "web-application-development-open-32",
        "kind": "code",
        "prompt": "Write a PHP switch statement that prints day names for 1 to 7.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "web-application-development-open-33",
        "kind": "code",
        "prompt": "Write a PHP program to open and display welcome.txt.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "web-application-development-open-34",
        "kind": "code",
        "prompt": "Explain the output of a form containing User ID and Password fields.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "web-application-development-open-35",
        "kind": "code",
        "prompt": "Write five rules for naming PHP variables.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "web-application-development-open-36",
        "kind": "code",
        "prompt": "Explain substr() and strpos() with examples.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "web-application-development-open-37",
        "kind": "code",
        "prompt": "Write SQL using LIKE with % and _ wildcards.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "web-application-development-open-38",
        "kind": "code",
        "prompt": "Trace a PHP script that calculates circle diameter and area.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "web-application-development-open-39",
        "kind": "code",
        "prompt": "List four factors for selecting a web server.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "web-application-development-open-40",
        "kind": "code",
        "prompt": "Explain two protocols used during deployment.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "web-application-development-open-41",
        "kind": "code",
        "prompt": "Write the syntax of while and do...while in PHP. Add brief comments to explain each major step.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "web-application-development-open-42",
        "kind": "code",
        "prompt": "Write HTML code for a form with text input and password input. Add brief comments to explain each major step.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "web-application-development-open-43",
        "kind": "code",
        "prompt": "Write PHP code to connect to localhost using mysqli_connect(). Add brief comments to explain each major step.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "web-application-development-open-44",
        "kind": "code",
        "prompt": "Write PHP code to retrieve a cookie named admin. Add brief comments to explain each major step.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "web-application-development-open-45",
        "kind": "code",
        "prompt": "Write HTML form code that produces classname=L5SOD using GET. Add brief comments to explain each major step.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "web-application-development-open-46",
        "kind": "code",
        "prompt": "Differentiate GET and POST with two points each. Add brief comments to explain each major step.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "web-application-development-open-47",
        "kind": "code",
        "prompt": "Write a PHP switch statement that prints day names for 1 to 7. Add brief comments to explain each major step.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "web-application-development-open-48",
        "kind": "code",
        "prompt": "Write a PHP program to open and display welcome.txt. Add brief comments to explain each major step.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "web-application-development-open-49",
        "kind": "code",
        "prompt": "Explain the output of a form containing User ID and Password fields. Add brief comments to explain each major step.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "web-application-development-open-50",
        "kind": "code",
        "prompt": "Write five rules for naming PHP variables. Add brief comments to explain each major step.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      }
    ]
  },
  {
    "slug": "database-design-development",
    "name": "Database Design and Development",
    "shortName": "DDD",
    "description": "Data modelling, SQL, normalization, keys, CRUD, constraints, and relational database implementation.",
    "themeColor": "#16a34a",
    "multipleChoice": [
      {
        "id": "database-design-development-mcq-1",
        "prompt": "What best defines database?",
        "options": [
          "an organized collection of related data stored for easy access and management",
          "a tool mainly used for DBMS",
          "a concept mainly concerned with table",
          "an item best described as record"
        ],
        "answerIndex": 0,
        "explanation": "Databases support efficient storage and retrieval"
      },
      {
        "id": "database-design-development-mcq-2",
        "prompt": "Which option is the best example of database?",
        "options": [
          "student records stored in one system",
          "using DBMS instead of planning logic",
          "avoiding table completely",
          "treating record as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Databases support efficient storage and retrieval"
      },
      {
        "id": "database-design-development-mcq-3",
        "prompt": "Which statement about database is correct?",
        "options": [
          "Databases support efficient storage and retrieval",
          "database is mainly used to replace every other topic in the subject",
          "database is only relevant after deployment and never during learning",
          "database always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "an organized collection of related data stored for easy access and management"
      },
      {
        "id": "database-design-development-mcq-4",
        "prompt": "A learner is student records stored in one system. Which concept is most relevant?",
        "options": [
          "database",
          "DBMS",
          "table",
          "record"
        ],
        "answerIndex": 0,
        "explanation": "an organized collection of related data stored for easy access and management"
      },
      {
        "id": "database-design-development-mcq-5",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "database — an organized collection of related data stored for easy access and management",
          "DBMS — an organized collection of related data stored for easy access and management",
          "table — an organized collection of related data stored for easy access and management",
          "record — an organized collection of related data stored for easy access and management"
        ],
        "answerIndex": 0,
        "explanation": "Databases support efficient storage and retrieval"
      },
      {
        "id": "database-design-development-mcq-6",
        "prompt": "What best defines DBMS?",
        "options": [
          "software used to create, manage, and manipulate databases",
          "a tool mainly used for database",
          "a concept mainly concerned with table",
          "an item best described as record"
        ],
        "answerIndex": 0,
        "explanation": "A DBMS controls data operations"
      },
      {
        "id": "database-design-development-mcq-7",
        "prompt": "Which option is the best example of DBMS?",
        "options": [
          "MySQL or PostgreSQL managing tables and queries",
          "using database instead of planning logic",
          "avoiding table completely",
          "treating record as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "A DBMS controls data operations"
      },
      {
        "id": "database-design-development-mcq-8",
        "prompt": "Which statement about DBMS is correct?",
        "options": [
          "A DBMS controls data operations",
          "DBMS is mainly used to replace every other topic in the subject",
          "DBMS is only relevant after deployment and never during learning",
          "DBMS always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "software used to create, manage, and manipulate databases"
      },
      {
        "id": "database-design-development-mcq-9",
        "prompt": "A learner is MySQL or PostgreSQL managing tables and queries. Which concept is most relevant?",
        "options": [
          "DBMS",
          "database",
          "table",
          "record"
        ],
        "answerIndex": 0,
        "explanation": "software used to create, manage, and manipulate databases"
      },
      {
        "id": "database-design-development-mcq-10",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "DBMS — software used to create, manage, and manipulate databases",
          "database — software used to create, manage, and manipulate databases",
          "table — software used to create, manage, and manipulate databases",
          "record — software used to create, manage, and manipulate databases"
        ],
        "answerIndex": 0,
        "explanation": "A DBMS controls data operations"
      },
      {
        "id": "database-design-development-mcq-11",
        "prompt": "What best defines table?",
        "options": [
          "a database object that stores data in rows and columns",
          "a tool mainly used for database",
          "a concept mainly concerned with DBMS",
          "an item best described as record"
        ],
        "answerIndex": 0,
        "explanation": "Tables represent entities"
      },
      {
        "id": "database-design-development-mcq-12",
        "prompt": "Which option is the best example of table?",
        "options": [
          "a Students table with id, name, and class",
          "using database instead of planning logic",
          "avoiding DBMS completely",
          "treating record as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Tables represent entities"
      },
      {
        "id": "database-design-development-mcq-13",
        "prompt": "Which statement about table is correct?",
        "options": [
          "Tables represent entities",
          "table is mainly used to replace every other topic in the subject",
          "table is only relevant after deployment and never during learning",
          "table always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a database object that stores data in rows and columns"
      },
      {
        "id": "database-design-development-mcq-14",
        "prompt": "A learner is a Students table with id, name, and class. Which concept is most relevant?",
        "options": [
          "table",
          "database",
          "DBMS",
          "record"
        ],
        "answerIndex": 0,
        "explanation": "a database object that stores data in rows and columns"
      },
      {
        "id": "database-design-development-mcq-15",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "table — a database object that stores data in rows and columns",
          "database — a database object that stores data in rows and columns",
          "DBMS — a database object that stores data in rows and columns",
          "record — a database object that stores data in rows and columns"
        ],
        "answerIndex": 0,
        "explanation": "Tables represent entities"
      },
      {
        "id": "database-design-development-mcq-16",
        "prompt": "What best defines record?",
        "options": [
          "a single row in a database table",
          "a tool mainly used for database",
          "a concept mainly concerned with DBMS",
          "an item best described as table"
        ],
        "answerIndex": 0,
        "explanation": "A record contains field values"
      },
      {
        "id": "database-design-development-mcq-17",
        "prompt": "Which option is the best example of record?",
        "options": [
          "one student's full details in the Students table",
          "using database instead of planning logic",
          "avoiding DBMS completely",
          "treating table as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "A record contains field values"
      },
      {
        "id": "database-design-development-mcq-18",
        "prompt": "Which statement about record is correct?",
        "options": [
          "A record contains field values",
          "record is mainly used to replace every other topic in the subject",
          "record is only relevant after deployment and never during learning",
          "record always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a single row in a database table"
      },
      {
        "id": "database-design-development-mcq-19",
        "prompt": "A learner is one student's full details in the Students table. Which concept is most relevant?",
        "options": [
          "record",
          "database",
          "DBMS",
          "table"
        ],
        "answerIndex": 0,
        "explanation": "a single row in a database table"
      },
      {
        "id": "database-design-development-mcq-20",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "record — a single row in a database table",
          "database — a single row in a database table",
          "DBMS — a single row in a database table",
          "table — a single row in a database table"
        ],
        "answerIndex": 0,
        "explanation": "A record contains field values"
      },
      {
        "id": "database-design-development-mcq-21",
        "prompt": "What best defines field?",
        "options": [
          "a single column in a database table",
          "a tool mainly used for database",
          "a concept mainly concerned with DBMS",
          "an item best described as table"
        ],
        "answerIndex": 0,
        "explanation": "Fields describe attributes"
      },
      {
        "id": "database-design-development-mcq-22",
        "prompt": "Which option is the best example of field?",
        "options": [
          "name or date_of_birth",
          "using database instead of planning logic",
          "avoiding DBMS completely",
          "treating table as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Fields describe attributes"
      },
      {
        "id": "database-design-development-mcq-23",
        "prompt": "Which statement about field is correct?",
        "options": [
          "Fields describe attributes",
          "field is mainly used to replace every other topic in the subject",
          "field is only relevant after deployment and never during learning",
          "field always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a single column in a database table"
      },
      {
        "id": "database-design-development-mcq-24",
        "prompt": "A learner is name or date_of_birth. Which concept is most relevant?",
        "options": [
          "field",
          "database",
          "DBMS",
          "table"
        ],
        "answerIndex": 0,
        "explanation": "a single column in a database table"
      },
      {
        "id": "database-design-development-mcq-25",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "field — a single column in a database table",
          "database — a single column in a database table",
          "DBMS — a single column in a database table",
          "table — a single column in a database table"
        ],
        "answerIndex": 0,
        "explanation": "Fields describe attributes"
      },
      {
        "id": "database-design-development-mcq-26",
        "prompt": "What best defines primary key?",
        "options": [
          "a field that uniquely identifies each record in a table",
          "a tool mainly used for database",
          "a concept mainly concerned with DBMS",
          "an item best described as table"
        ],
        "answerIndex": 0,
        "explanation": "Primary keys must be unique"
      },
      {
        "id": "database-design-development-mcq-27",
        "prompt": "Which option is the best example of primary key?",
        "options": [
          "student_id uniquely identifying each student",
          "using database instead of planning logic",
          "avoiding DBMS completely",
          "treating table as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Primary keys must be unique"
      },
      {
        "id": "database-design-development-mcq-28",
        "prompt": "Which statement about primary key is correct?",
        "options": [
          "Primary keys must be unique",
          "primary key is mainly used to replace every other topic in the subject",
          "primary key is only relevant after deployment and never during learning",
          "primary key always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a field that uniquely identifies each record in a table"
      },
      {
        "id": "database-design-development-mcq-29",
        "prompt": "A learner is student_id uniquely identifying each student. Which concept is most relevant?",
        "options": [
          "primary key",
          "database",
          "DBMS",
          "table"
        ],
        "answerIndex": 0,
        "explanation": "a field that uniquely identifies each record in a table"
      },
      {
        "id": "database-design-development-mcq-30",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "primary key — a field that uniquely identifies each record in a table",
          "database — a field that uniquely identifies each record in a table",
          "DBMS — a field that uniquely identifies each record in a table",
          "table — a field that uniquely identifies each record in a table"
        ],
        "answerIndex": 0,
        "explanation": "Primary keys must be unique"
      },
      {
        "id": "database-design-development-mcq-31",
        "prompt": "What best defines foreign key?",
        "options": [
          "a field that links one table to another",
          "a tool mainly used for database",
          "a concept mainly concerned with DBMS",
          "an item best described as table"
        ],
        "answerIndex": 0,
        "explanation": "Foreign keys enforce relationships"
      },
      {
        "id": "database-design-development-mcq-32",
        "prompt": "Which option is the best example of foreign key?",
        "options": [
          "class_id in Students referencing Classes",
          "using database instead of planning logic",
          "avoiding DBMS completely",
          "treating table as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Foreign keys enforce relationships"
      },
      {
        "id": "database-design-development-mcq-33",
        "prompt": "Which statement about foreign key is correct?",
        "options": [
          "Foreign keys enforce relationships",
          "foreign key is mainly used to replace every other topic in the subject",
          "foreign key is only relevant after deployment and never during learning",
          "foreign key always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a field that links one table to another"
      },
      {
        "id": "database-design-development-mcq-34",
        "prompt": "A learner is class_id in Students referencing Classes. Which concept is most relevant?",
        "options": [
          "foreign key",
          "database",
          "DBMS",
          "table"
        ],
        "answerIndex": 0,
        "explanation": "a field that links one table to another"
      },
      {
        "id": "database-design-development-mcq-35",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "foreign key — a field that links one table to another",
          "database — a field that links one table to another",
          "DBMS — a field that links one table to another",
          "table — a field that links one table to another"
        ],
        "answerIndex": 0,
        "explanation": "Foreign keys enforce relationships"
      },
      {
        "id": "database-design-development-mcq-36",
        "prompt": "What best defines candidate key?",
        "options": [
          "a field or set of fields that could uniquely identify a record",
          "a tool mainly used for database",
          "a concept mainly concerned with DBMS",
          "an item best described as table"
        ],
        "answerIndex": 0,
        "explanation": "One candidate key may be chosen as primary"
      },
      {
        "id": "database-design-development-mcq-37",
        "prompt": "Which option is the best example of candidate key?",
        "options": [
          "student_id or national_id if both are unique",
          "using database instead of planning logic",
          "avoiding DBMS completely",
          "treating table as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "One candidate key may be chosen as primary"
      },
      {
        "id": "database-design-development-mcq-38",
        "prompt": "Which statement about candidate key is correct?",
        "options": [
          "One candidate key may be chosen as primary",
          "candidate key is mainly used to replace every other topic in the subject",
          "candidate key is only relevant after deployment and never during learning",
          "candidate key always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a field or set of fields that could uniquely identify a record"
      },
      {
        "id": "database-design-development-mcq-39",
        "prompt": "A learner is student_id or national_id if both are unique. Which concept is most relevant?",
        "options": [
          "candidate key",
          "database",
          "DBMS",
          "table"
        ],
        "answerIndex": 0,
        "explanation": "a field or set of fields that could uniquely identify a record"
      },
      {
        "id": "database-design-development-mcq-40",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "candidate key — a field or set of fields that could uniquely identify a record",
          "database — a field or set of fields that could uniquely identify a record",
          "DBMS — a field or set of fields that could uniquely identify a record",
          "table — a field or set of fields that could uniquely identify a record"
        ],
        "answerIndex": 0,
        "explanation": "One candidate key may be chosen as primary"
      },
      {
        "id": "database-design-development-mcq-41",
        "prompt": "What best defines composite key?",
        "options": [
          "a key formed from two or more fields together",
          "a tool mainly used for database",
          "a concept mainly concerned with DBMS",
          "an item best described as table"
        ],
        "answerIndex": 0,
        "explanation": "Useful in junction tables"
      },
      {
        "id": "database-design-development-mcq-42",
        "prompt": "Which option is the best example of composite key?",
        "options": [
          "student_id and course_id in an enrollment table",
          "using database instead of planning logic",
          "avoiding DBMS completely",
          "treating table as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Useful in junction tables"
      },
      {
        "id": "database-design-development-mcq-43",
        "prompt": "Which statement about composite key is correct?",
        "options": [
          "Useful in junction tables",
          "composite key is mainly used to replace every other topic in the subject",
          "composite key is only relevant after deployment and never during learning",
          "composite key always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a key formed from two or more fields together"
      },
      {
        "id": "database-design-development-mcq-44",
        "prompt": "A learner is student_id and course_id in an enrollment table. Which concept is most relevant?",
        "options": [
          "composite key",
          "database",
          "DBMS",
          "table"
        ],
        "answerIndex": 0,
        "explanation": "a key formed from two or more fields together"
      },
      {
        "id": "database-design-development-mcq-45",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "composite key — a key formed from two or more fields together",
          "database — a key formed from two or more fields together",
          "DBMS — a key formed from two or more fields together",
          "table — a key formed from two or more fields together"
        ],
        "answerIndex": 0,
        "explanation": "Useful in junction tables"
      },
      {
        "id": "database-design-development-mcq-46",
        "prompt": "What best defines relationship?",
        "options": [
          "an association between tables or entities",
          "a tool mainly used for database",
          "a concept mainly concerned with DBMS",
          "an item best described as table"
        ],
        "answerIndex": 0,
        "explanation": "Relationships connect data"
      },
      {
        "id": "database-design-development-mcq-47",
        "prompt": "Which option is the best example of relationship?",
        "options": [
          "one class has many students",
          "using database instead of planning logic",
          "avoiding DBMS completely",
          "treating table as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Relationships connect data"
      },
      {
        "id": "database-design-development-mcq-48",
        "prompt": "Which statement about relationship is correct?",
        "options": [
          "Relationships connect data",
          "relationship is mainly used to replace every other topic in the subject",
          "relationship is only relevant after deployment and never during learning",
          "relationship always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "an association between tables or entities"
      },
      {
        "id": "database-design-development-mcq-49",
        "prompt": "A learner is one class has many students. Which concept is most relevant?",
        "options": [
          "relationship",
          "database",
          "DBMS",
          "table"
        ],
        "answerIndex": 0,
        "explanation": "an association between tables or entities"
      },
      {
        "id": "database-design-development-mcq-50",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "relationship — an association between tables or entities",
          "database — an association between tables or entities",
          "DBMS — an association between tables or entities",
          "table — an association between tables or entities"
        ],
        "answerIndex": 0,
        "explanation": "Relationships connect data"
      },
      {
        "id": "database-design-development-mcq-51",
        "prompt": "What best defines one-to-many relationship?",
        "options": [
          "a relationship where one record in a table links to many records in another",
          "a tool mainly used for database",
          "a concept mainly concerned with DBMS",
          "an item best described as table"
        ],
        "answerIndex": 0,
        "explanation": "Very common in school systems"
      },
      {
        "id": "database-design-development-mcq-52",
        "prompt": "Which option is the best example of one-to-many relationship?",
        "options": [
          "one class linked to many students",
          "using database instead of planning logic",
          "avoiding DBMS completely",
          "treating table as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Very common in school systems"
      },
      {
        "id": "database-design-development-mcq-53",
        "prompt": "Which statement about one-to-many relationship is correct?",
        "options": [
          "Very common in school systems",
          "one-to-many relationship is mainly used to replace every other topic in the subject",
          "one-to-many relationship is only relevant after deployment and never during learning",
          "one-to-many relationship always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a relationship where one record in a table links to many records in another"
      },
      {
        "id": "database-design-development-mcq-54",
        "prompt": "A learner is one class linked to many students. Which concept is most relevant?",
        "options": [
          "one-to-many relationship",
          "database",
          "DBMS",
          "table"
        ],
        "answerIndex": 0,
        "explanation": "a relationship where one record in a table links to many records in another"
      },
      {
        "id": "database-design-development-mcq-55",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "one-to-many relationship — a relationship where one record in a table links to many records in another",
          "database — a relationship where one record in a table links to many records in another",
          "DBMS — a relationship where one record in a table links to many records in another",
          "table — a relationship where one record in a table links to many records in another"
        ],
        "answerIndex": 0,
        "explanation": "Very common in school systems"
      },
      {
        "id": "database-design-development-mcq-56",
        "prompt": "What best defines many-to-many relationship?",
        "options": [
          "a relationship where many records in one table link to many in another",
          "a tool mainly used for database",
          "a concept mainly concerned with DBMS",
          "an item best described as table"
        ],
        "answerIndex": 0,
        "explanation": "Usually resolved with a junction table"
      },
      {
        "id": "database-design-development-mcq-57",
        "prompt": "Which option is the best example of many-to-many relationship?",
        "options": [
          "students taking many courses and courses taken by many students",
          "using database instead of planning logic",
          "avoiding DBMS completely",
          "treating table as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Usually resolved with a junction table"
      },
      {
        "id": "database-design-development-mcq-58",
        "prompt": "Which statement about many-to-many relationship is correct?",
        "options": [
          "Usually resolved with a junction table",
          "many-to-many relationship is mainly used to replace every other topic in the subject",
          "many-to-many relationship is only relevant after deployment and never during learning",
          "many-to-many relationship always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a relationship where many records in one table link to many in another"
      },
      {
        "id": "database-design-development-mcq-59",
        "prompt": "A learner is students taking many courses and courses taken by many students. Which concept is most relevant?",
        "options": [
          "many-to-many relationship",
          "database",
          "DBMS",
          "table"
        ],
        "answerIndex": 0,
        "explanation": "a relationship where many records in one table link to many in another"
      },
      {
        "id": "database-design-development-mcq-60",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "many-to-many relationship — a relationship where many records in one table link to many in another",
          "database — a relationship where many records in one table link to many in another",
          "DBMS — a relationship where many records in one table link to many in another",
          "table — a relationship where many records in one table link to many in another"
        ],
        "answerIndex": 0,
        "explanation": "Usually resolved with a junction table"
      },
      {
        "id": "database-design-development-mcq-61",
        "prompt": "What best defines ERD?",
        "options": [
          "a diagram that models entities, attributes, and relationships",
          "a tool mainly used for database",
          "a concept mainly concerned with DBMS",
          "an item best described as table"
        ],
        "answerIndex": 0,
        "explanation": "It supports database design"
      },
      {
        "id": "database-design-development-mcq-62",
        "prompt": "Which option is the best example of ERD?",
        "options": [
          "Student, Course, Enrollment diagram",
          "using database instead of planning logic",
          "avoiding DBMS completely",
          "treating table as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It supports database design"
      },
      {
        "id": "database-design-development-mcq-63",
        "prompt": "Which statement about ERD is correct?",
        "options": [
          "It supports database design",
          "ERD is mainly used to replace every other topic in the subject",
          "ERD is only relevant after deployment and never during learning",
          "ERD always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a diagram that models entities, attributes, and relationships"
      },
      {
        "id": "database-design-development-mcq-64",
        "prompt": "A learner is Student, Course, Enrollment diagram. Which concept is most relevant?",
        "options": [
          "ERD",
          "database",
          "DBMS",
          "table"
        ],
        "answerIndex": 0,
        "explanation": "a diagram that models entities, attributes, and relationships"
      },
      {
        "id": "database-design-development-mcq-65",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "ERD — a diagram that models entities, attributes, and relationships",
          "database — a diagram that models entities, attributes, and relationships",
          "DBMS — a diagram that models entities, attributes, and relationships",
          "table — a diagram that models entities, attributes, and relationships"
        ],
        "answerIndex": 0,
        "explanation": "It supports database design"
      },
      {
        "id": "database-design-development-mcq-66",
        "prompt": "What best defines normalization?",
        "options": [
          "the process of organizing tables to reduce redundancy and anomalies",
          "a tool mainly used for database",
          "a concept mainly concerned with DBMS",
          "an item best described as table"
        ],
        "answerIndex": 0,
        "explanation": "It improves consistency"
      },
      {
        "id": "database-design-development-mcq-67",
        "prompt": "Which option is the best example of normalization?",
        "options": [
          "splitting repeated subject data into separate tables",
          "using database instead of planning logic",
          "avoiding DBMS completely",
          "treating table as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It improves consistency"
      },
      {
        "id": "database-design-development-mcq-68",
        "prompt": "Which statement about normalization is correct?",
        "options": [
          "It improves consistency",
          "normalization is mainly used to replace every other topic in the subject",
          "normalization is only relevant after deployment and never during learning",
          "normalization always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "the process of organizing tables to reduce redundancy and anomalies"
      },
      {
        "id": "database-design-development-mcq-69",
        "prompt": "A learner is splitting repeated subject data into separate tables. Which concept is most relevant?",
        "options": [
          "normalization",
          "database",
          "DBMS",
          "table"
        ],
        "answerIndex": 0,
        "explanation": "the process of organizing tables to reduce redundancy and anomalies"
      },
      {
        "id": "database-design-development-mcq-70",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "normalization — the process of organizing tables to reduce redundancy and anomalies",
          "database — the process of organizing tables to reduce redundancy and anomalies",
          "DBMS — the process of organizing tables to reduce redundancy and anomalies",
          "table — the process of organizing tables to reduce redundancy and anomalies"
        ],
        "answerIndex": 0,
        "explanation": "It improves consistency"
      },
      {
        "id": "database-design-development-mcq-71",
        "prompt": "What best defines first normal form?",
        "options": [
          "a normalization rule requiring atomic values and no repeating groups",
          "a tool mainly used for database",
          "a concept mainly concerned with DBMS",
          "an item best described as table"
        ],
        "answerIndex": 0,
        "explanation": "1NF removes repeating groups"
      },
      {
        "id": "database-design-development-mcq-72",
        "prompt": "Which option is the best example of first normal form?",
        "options": [
          "storing one phone number per field",
          "using database instead of planning logic",
          "avoiding DBMS completely",
          "treating table as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "1NF removes repeating groups"
      },
      {
        "id": "database-design-development-mcq-73",
        "prompt": "Which statement about first normal form is correct?",
        "options": [
          "1NF removes repeating groups",
          "first normal form is mainly used to replace every other topic in the subject",
          "first normal form is only relevant after deployment and never during learning",
          "first normal form always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a normalization rule requiring atomic values and no repeating groups"
      },
      {
        "id": "database-design-development-mcq-74",
        "prompt": "A learner is storing one phone number per field. Which concept is most relevant?",
        "options": [
          "first normal form",
          "database",
          "DBMS",
          "table"
        ],
        "answerIndex": 0,
        "explanation": "a normalization rule requiring atomic values and no repeating groups"
      },
      {
        "id": "database-design-development-mcq-75",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "first normal form — a normalization rule requiring atomic values and no repeating groups",
          "database — a normalization rule requiring atomic values and no repeating groups",
          "DBMS — a normalization rule requiring atomic values and no repeating groups",
          "table — a normalization rule requiring atomic values and no repeating groups"
        ],
        "answerIndex": 0,
        "explanation": "1NF removes repeating groups"
      },
      {
        "id": "database-design-development-mcq-76",
        "prompt": "What best defines second normal form?",
        "options": [
          "a normalization rule removing partial dependency on part of a composite key",
          "a tool mainly used for database",
          "a concept mainly concerned with DBMS",
          "an item best described as table"
        ],
        "answerIndex": 0,
        "explanation": "2NF depends on full key dependence"
      },
      {
        "id": "database-design-development-mcq-77",
        "prompt": "Which option is the best example of second normal form?",
        "options": [
          "moving course title out of an enrollment table",
          "using database instead of planning logic",
          "avoiding DBMS completely",
          "treating table as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "2NF depends on full key dependence"
      },
      {
        "id": "database-design-development-mcq-78",
        "prompt": "Which statement about second normal form is correct?",
        "options": [
          "2NF depends on full key dependence",
          "second normal form is mainly used to replace every other topic in the subject",
          "second normal form is only relevant after deployment and never during learning",
          "second normal form always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a normalization rule removing partial dependency on part of a composite key"
      },
      {
        "id": "database-design-development-mcq-79",
        "prompt": "A learner is moving course title out of an enrollment table. Which concept is most relevant?",
        "options": [
          "second normal form",
          "database",
          "DBMS",
          "table"
        ],
        "answerIndex": 0,
        "explanation": "a normalization rule removing partial dependency on part of a composite key"
      },
      {
        "id": "database-design-development-mcq-80",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "second normal form — a normalization rule removing partial dependency on part of a composite key",
          "database — a normalization rule removing partial dependency on part of a composite key",
          "DBMS — a normalization rule removing partial dependency on part of a composite key",
          "table — a normalization rule removing partial dependency on part of a composite key"
        ],
        "answerIndex": 0,
        "explanation": "2NF depends on full key dependence"
      },
      {
        "id": "database-design-development-mcq-81",
        "prompt": "What best defines third normal form?",
        "options": [
          "a normalization rule removing transitive dependency",
          "a tool mainly used for database",
          "a concept mainly concerned with DBMS",
          "an item best described as table"
        ],
        "answerIndex": 0,
        "explanation": "3NF reduces indirect dependency"
      },
      {
        "id": "database-design-development-mcq-82",
        "prompt": "Which option is the best example of third normal form?",
        "options": [
          "moving department name to its own table",
          "using database instead of planning logic",
          "avoiding DBMS completely",
          "treating table as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "3NF reduces indirect dependency"
      },
      {
        "id": "database-design-development-mcq-83",
        "prompt": "Which statement about third normal form is correct?",
        "options": [
          "3NF reduces indirect dependency",
          "third normal form is mainly used to replace every other topic in the subject",
          "third normal form is only relevant after deployment and never during learning",
          "third normal form always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a normalization rule removing transitive dependency"
      },
      {
        "id": "database-design-development-mcq-84",
        "prompt": "A learner is moving department name to its own table. Which concept is most relevant?",
        "options": [
          "third normal form",
          "database",
          "DBMS",
          "table"
        ],
        "answerIndex": 0,
        "explanation": "a normalization rule removing transitive dependency"
      },
      {
        "id": "database-design-development-mcq-85",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "third normal form — a normalization rule removing transitive dependency",
          "database — a normalization rule removing transitive dependency",
          "DBMS — a normalization rule removing transitive dependency",
          "table — a normalization rule removing transitive dependency"
        ],
        "answerIndex": 0,
        "explanation": "3NF reduces indirect dependency"
      },
      {
        "id": "database-design-development-mcq-86",
        "prompt": "What best defines SQL?",
        "options": [
          "a language used to define, manipulate, and query relational databases",
          "a tool mainly used for database",
          "a concept mainly concerned with DBMS",
          "an item best described as table"
        ],
        "answerIndex": 0,
        "explanation": "SQL is standard for relational databases"
      },
      {
        "id": "database-design-development-mcq-87",
        "prompt": "Which option is the best example of SQL?",
        "options": [
          "writing SELECT and INSERT commands",
          "using database instead of planning logic",
          "avoiding DBMS completely",
          "treating table as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "SQL is standard for relational databases"
      },
      {
        "id": "database-design-development-mcq-88",
        "prompt": "Which statement about SQL is correct?",
        "options": [
          "SQL is standard for relational databases",
          "SQL is mainly used to replace every other topic in the subject",
          "SQL is only relevant after deployment and never during learning",
          "SQL always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a language used to define, manipulate, and query relational databases"
      },
      {
        "id": "database-design-development-mcq-89",
        "prompt": "A learner is writing SELECT and INSERT commands. Which concept is most relevant?",
        "options": [
          "SQL",
          "database",
          "DBMS",
          "table"
        ],
        "answerIndex": 0,
        "explanation": "a language used to define, manipulate, and query relational databases"
      },
      {
        "id": "database-design-development-mcq-90",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "SQL — a language used to define, manipulate, and query relational databases",
          "database — a language used to define, manipulate, and query relational databases",
          "DBMS — a language used to define, manipulate, and query relational databases",
          "table — a language used to define, manipulate, and query relational databases"
        ],
        "answerIndex": 0,
        "explanation": "SQL is standard for relational databases"
      },
      {
        "id": "database-design-development-mcq-91",
        "prompt": "What best defines SELECT?",
        "options": [
          "an SQL command used to retrieve data",
          "a tool mainly used for database",
          "a concept mainly concerned with DBMS",
          "an item best described as table"
        ],
        "answerIndex": 0,
        "explanation": "It reads data"
      },
      {
        "id": "database-design-development-mcq-92",
        "prompt": "Which option is the best example of SELECT?",
        "options": [
          "SELECT * FROM Students",
          "using database instead of planning logic",
          "avoiding DBMS completely",
          "treating table as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It reads data"
      },
      {
        "id": "database-design-development-mcq-93",
        "prompt": "Which statement about SELECT is correct?",
        "options": [
          "It reads data",
          "SELECT is mainly used to replace every other topic in the subject",
          "SELECT is only relevant after deployment and never during learning",
          "SELECT always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "an SQL command used to retrieve data"
      },
      {
        "id": "database-design-development-mcq-94",
        "prompt": "A learner is SELECT * FROM Students. Which concept is most relevant?",
        "options": [
          "SELECT",
          "database",
          "DBMS",
          "table"
        ],
        "answerIndex": 0,
        "explanation": "an SQL command used to retrieve data"
      },
      {
        "id": "database-design-development-mcq-95",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "SELECT — an SQL command used to retrieve data",
          "database — an SQL command used to retrieve data",
          "DBMS — an SQL command used to retrieve data",
          "table — an SQL command used to retrieve data"
        ],
        "answerIndex": 0,
        "explanation": "It reads data"
      },
      {
        "id": "database-design-development-mcq-96",
        "prompt": "What best defines INSERT?",
        "options": [
          "an SQL command used to add new records",
          "a tool mainly used for database",
          "a concept mainly concerned with DBMS",
          "an item best described as table"
        ],
        "answerIndex": 0,
        "explanation": "It creates data"
      },
      {
        "id": "database-design-development-mcq-97",
        "prompt": "Which option is the best example of INSERT?",
        "options": [
          "INSERT INTO Students ...",
          "using database instead of planning logic",
          "avoiding DBMS completely",
          "treating table as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It creates data"
      },
      {
        "id": "database-design-development-mcq-98",
        "prompt": "Which statement about INSERT is correct?",
        "options": [
          "It creates data",
          "INSERT is mainly used to replace every other topic in the subject",
          "INSERT is only relevant after deployment and never during learning",
          "INSERT always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "an SQL command used to add new records"
      },
      {
        "id": "database-design-development-mcq-99",
        "prompt": "A learner is INSERT INTO Students .... Which concept is most relevant?",
        "options": [
          "INSERT",
          "database",
          "DBMS",
          "table"
        ],
        "answerIndex": 0,
        "explanation": "an SQL command used to add new records"
      },
      {
        "id": "database-design-development-mcq-100",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "INSERT — an SQL command used to add new records",
          "database — an SQL command used to add new records",
          "DBMS — an SQL command used to add new records",
          "table — an SQL command used to add new records"
        ],
        "answerIndex": 0,
        "explanation": "It creates data"
      },
      {
        "id": "database-design-development-mcq-101",
        "prompt": "What best defines UPDATE?",
        "options": [
          "an SQL command used to modify existing records",
          "a tool mainly used for database",
          "a concept mainly concerned with DBMS",
          "an item best described as table"
        ],
        "answerIndex": 0,
        "explanation": "It changes stored data"
      },
      {
        "id": "database-design-development-mcq-102",
        "prompt": "Which option is the best example of UPDATE?",
        "options": [
          "changing a student's class",
          "using database instead of planning logic",
          "avoiding DBMS completely",
          "treating table as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It changes stored data"
      },
      {
        "id": "database-design-development-mcq-103",
        "prompt": "Which statement about UPDATE is correct?",
        "options": [
          "It changes stored data",
          "UPDATE is mainly used to replace every other topic in the subject",
          "UPDATE is only relevant after deployment and never during learning",
          "UPDATE always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "an SQL command used to modify existing records"
      },
      {
        "id": "database-design-development-mcq-104",
        "prompt": "A learner is changing a student's class. Which concept is most relevant?",
        "options": [
          "UPDATE",
          "database",
          "DBMS",
          "table"
        ],
        "answerIndex": 0,
        "explanation": "an SQL command used to modify existing records"
      },
      {
        "id": "database-design-development-mcq-105",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "UPDATE — an SQL command used to modify existing records",
          "database — an SQL command used to modify existing records",
          "DBMS — an SQL command used to modify existing records",
          "table — an SQL command used to modify existing records"
        ],
        "answerIndex": 0,
        "explanation": "It changes stored data"
      },
      {
        "id": "database-design-development-mcq-106",
        "prompt": "What best defines DELETE?",
        "options": [
          "an SQL command used to remove records",
          "a tool mainly used for database",
          "a concept mainly concerned with DBMS",
          "an item best described as table"
        ],
        "answerIndex": 0,
        "explanation": "It removes data"
      },
      {
        "id": "database-design-development-mcq-107",
        "prompt": "Which option is the best example of DELETE?",
        "options": [
          "deleting an inactive account",
          "using database instead of planning logic",
          "avoiding DBMS completely",
          "treating table as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It removes data"
      },
      {
        "id": "database-design-development-mcq-108",
        "prompt": "Which statement about DELETE is correct?",
        "options": [
          "It removes data",
          "DELETE is mainly used to replace every other topic in the subject",
          "DELETE is only relevant after deployment and never during learning",
          "DELETE always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "an SQL command used to remove records"
      },
      {
        "id": "database-design-development-mcq-109",
        "prompt": "A learner is deleting an inactive account. Which concept is most relevant?",
        "options": [
          "DELETE",
          "database",
          "DBMS",
          "table"
        ],
        "answerIndex": 0,
        "explanation": "an SQL command used to remove records"
      },
      {
        "id": "database-design-development-mcq-110",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "DELETE — an SQL command used to remove records",
          "database — an SQL command used to remove records",
          "DBMS — an SQL command used to remove records",
          "table — an SQL command used to remove records"
        ],
        "answerIndex": 0,
        "explanation": "It removes data"
      },
      {
        "id": "database-design-development-mcq-111",
        "prompt": "What best defines WHERE clause?",
        "options": [
          "an SQL clause used to filter rows",
          "a tool mainly used for database",
          "a concept mainly concerned with DBMS",
          "an item best described as table"
        ],
        "answerIndex": 0,
        "explanation": "It narrows results"
      },
      {
        "id": "database-design-development-mcq-112",
        "prompt": "Which option is the best example of WHERE clause?",
        "options": [
          "SELECT * FROM Students WHERE class='L5'",
          "using database instead of planning logic",
          "avoiding DBMS completely",
          "treating table as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It narrows results"
      },
      {
        "id": "database-design-development-mcq-113",
        "prompt": "Which statement about WHERE clause is correct?",
        "options": [
          "It narrows results",
          "WHERE clause is mainly used to replace every other topic in the subject",
          "WHERE clause is only relevant after deployment and never during learning",
          "WHERE clause always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "an SQL clause used to filter rows"
      },
      {
        "id": "database-design-development-mcq-114",
        "prompt": "A learner is SELECT * FROM Students WHERE class='L5'. Which concept is most relevant?",
        "options": [
          "WHERE clause",
          "database",
          "DBMS",
          "table"
        ],
        "answerIndex": 0,
        "explanation": "an SQL clause used to filter rows"
      },
      {
        "id": "database-design-development-mcq-115",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "WHERE clause — an SQL clause used to filter rows",
          "database — an SQL clause used to filter rows",
          "DBMS — an SQL clause used to filter rows",
          "table — an SQL clause used to filter rows"
        ],
        "answerIndex": 0,
        "explanation": "It narrows results"
      },
      {
        "id": "database-design-development-mcq-116",
        "prompt": "What best defines ORDER BY?",
        "options": [
          "an SQL clause used to sort results",
          "a tool mainly used for database",
          "a concept mainly concerned with DBMS",
          "an item best described as table"
        ],
        "answerIndex": 0,
        "explanation": "It organizes output"
      },
      {
        "id": "database-design-development-mcq-117",
        "prompt": "Which option is the best example of ORDER BY?",
        "options": [
          "ORDER BY name ASC",
          "using database instead of planning logic",
          "avoiding DBMS completely",
          "treating table as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It organizes output"
      },
      {
        "id": "database-design-development-mcq-118",
        "prompt": "Which statement about ORDER BY is correct?",
        "options": [
          "It organizes output",
          "ORDER BY is mainly used to replace every other topic in the subject",
          "ORDER BY is only relevant after deployment and never during learning",
          "ORDER BY always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "an SQL clause used to sort results"
      },
      {
        "id": "database-design-development-mcq-119",
        "prompt": "A learner is ORDER BY name ASC. Which concept is most relevant?",
        "options": [
          "ORDER BY",
          "database",
          "DBMS",
          "table"
        ],
        "answerIndex": 0,
        "explanation": "an SQL clause used to sort results"
      },
      {
        "id": "database-design-development-mcq-120",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "ORDER BY — an SQL clause used to sort results",
          "database — an SQL clause used to sort results",
          "DBMS — an SQL clause used to sort results",
          "table — an SQL clause used to sort results"
        ],
        "answerIndex": 0,
        "explanation": "It organizes output"
      },
      {
        "id": "database-design-development-mcq-121",
        "prompt": "What best defines GROUP BY?",
        "options": [
          "an SQL clause used to group rows for aggregation",
          "a tool mainly used for database",
          "a concept mainly concerned with DBMS",
          "an item best described as table"
        ],
        "answerIndex": 0,
        "explanation": "Often used with COUNT and SUM"
      },
      {
        "id": "database-design-development-mcq-122",
        "prompt": "Which option is the best example of GROUP BY?",
        "options": [
          "counting students per class",
          "using database instead of planning logic",
          "avoiding DBMS completely",
          "treating table as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Often used with COUNT and SUM"
      },
      {
        "id": "database-design-development-mcq-123",
        "prompt": "Which statement about GROUP BY is correct?",
        "options": [
          "Often used with COUNT and SUM",
          "GROUP BY is mainly used to replace every other topic in the subject",
          "GROUP BY is only relevant after deployment and never during learning",
          "GROUP BY always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "an SQL clause used to group rows for aggregation"
      },
      {
        "id": "database-design-development-mcq-124",
        "prompt": "A learner is counting students per class. Which concept is most relevant?",
        "options": [
          "GROUP BY",
          "database",
          "DBMS",
          "table"
        ],
        "answerIndex": 0,
        "explanation": "an SQL clause used to group rows for aggregation"
      },
      {
        "id": "database-design-development-mcq-125",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "GROUP BY — an SQL clause used to group rows for aggregation",
          "database — an SQL clause used to group rows for aggregation",
          "DBMS — an SQL clause used to group rows for aggregation",
          "table — an SQL clause used to group rows for aggregation"
        ],
        "answerIndex": 0,
        "explanation": "Often used with COUNT and SUM"
      },
      {
        "id": "database-design-development-mcq-126",
        "prompt": "What best defines JOIN?",
        "options": [
          "an SQL operation used to combine related data from multiple tables",
          "a tool mainly used for database",
          "a concept mainly concerned with DBMS",
          "an item best described as table"
        ],
        "answerIndex": 0,
        "explanation": "Joins retrieve connected data"
      },
      {
        "id": "database-design-development-mcq-127",
        "prompt": "Which option is the best example of JOIN?",
        "options": [
          "joining Students with Classes",
          "using database instead of planning logic",
          "avoiding DBMS completely",
          "treating table as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Joins retrieve connected data"
      },
      {
        "id": "database-design-development-mcq-128",
        "prompt": "Which statement about JOIN is correct?",
        "options": [
          "Joins retrieve connected data",
          "JOIN is mainly used to replace every other topic in the subject",
          "JOIN is only relevant after deployment and never during learning",
          "JOIN always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "an SQL operation used to combine related data from multiple tables"
      },
      {
        "id": "database-design-development-mcq-129",
        "prompt": "A learner is joining Students with Classes. Which concept is most relevant?",
        "options": [
          "JOIN",
          "database",
          "DBMS",
          "table"
        ],
        "answerIndex": 0,
        "explanation": "an SQL operation used to combine related data from multiple tables"
      },
      {
        "id": "database-design-development-mcq-130",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "JOIN — an SQL operation used to combine related data from multiple tables",
          "database — an SQL operation used to combine related data from multiple tables",
          "DBMS — an SQL operation used to combine related data from multiple tables",
          "table — an SQL operation used to combine related data from multiple tables"
        ],
        "answerIndex": 0,
        "explanation": "Joins retrieve connected data"
      },
      {
        "id": "database-design-development-mcq-131",
        "prompt": "What best defines INNER JOIN?",
        "options": [
          "a join that returns only matching rows from related tables",
          "a tool mainly used for database",
          "a concept mainly concerned with DBMS",
          "an item best described as table"
        ],
        "answerIndex": 0,
        "explanation": "It excludes unmatched rows"
      },
      {
        "id": "database-design-development-mcq-132",
        "prompt": "Which option is the best example of INNER JOIN?",
        "options": [
          "students with valid class records",
          "using database instead of planning logic",
          "avoiding DBMS completely",
          "treating table as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It excludes unmatched rows"
      },
      {
        "id": "database-design-development-mcq-133",
        "prompt": "Which statement about INNER JOIN is correct?",
        "options": [
          "It excludes unmatched rows",
          "INNER JOIN is mainly used to replace every other topic in the subject",
          "INNER JOIN is only relevant after deployment and never during learning",
          "INNER JOIN always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a join that returns only matching rows from related tables"
      },
      {
        "id": "database-design-development-mcq-134",
        "prompt": "A learner is students with valid class records. Which concept is most relevant?",
        "options": [
          "INNER JOIN",
          "database",
          "DBMS",
          "table"
        ],
        "answerIndex": 0,
        "explanation": "a join that returns only matching rows from related tables"
      },
      {
        "id": "database-design-development-mcq-135",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "INNER JOIN — a join that returns only matching rows from related tables",
          "database — a join that returns only matching rows from related tables",
          "DBMS — a join that returns only matching rows from related tables",
          "table — a join that returns only matching rows from related tables"
        ],
        "answerIndex": 0,
        "explanation": "It excludes unmatched rows"
      },
      {
        "id": "database-design-development-mcq-136",
        "prompt": "What best defines LEFT JOIN?",
        "options": [
          "a join that returns all rows from the left table plus matches from the right",
          "a tool mainly used for database",
          "a concept mainly concerned with DBMS",
          "an item best described as table"
        ],
        "answerIndex": 0,
        "explanation": "It preserves the left table"
      },
      {
        "id": "database-design-development-mcq-137",
        "prompt": "Which option is the best example of LEFT JOIN?",
        "options": [
          "all students even when no payment record exists",
          "using database instead of planning logic",
          "avoiding DBMS completely",
          "treating table as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It preserves the left table"
      },
      {
        "id": "database-design-development-mcq-138",
        "prompt": "Which statement about LEFT JOIN is correct?",
        "options": [
          "It preserves the left table",
          "LEFT JOIN is mainly used to replace every other topic in the subject",
          "LEFT JOIN is only relevant after deployment and never during learning",
          "LEFT JOIN always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a join that returns all rows from the left table plus matches from the right"
      },
      {
        "id": "database-design-development-mcq-139",
        "prompt": "A learner is all students even when no payment record exists. Which concept is most relevant?",
        "options": [
          "LEFT JOIN",
          "database",
          "DBMS",
          "table"
        ],
        "answerIndex": 0,
        "explanation": "a join that returns all rows from the left table plus matches from the right"
      },
      {
        "id": "database-design-development-mcq-140",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "LEFT JOIN — a join that returns all rows from the left table plus matches from the right",
          "database — a join that returns all rows from the left table plus matches from the right",
          "DBMS — a join that returns all rows from the left table plus matches from the right",
          "table — a join that returns all rows from the left table plus matches from the right"
        ],
        "answerIndex": 0,
        "explanation": "It preserves the left table"
      },
      {
        "id": "database-design-development-mcq-141",
        "prompt": "What best defines constraint?",
        "options": [
          "a rule that controls data allowed in a table",
          "a tool mainly used for database",
          "a concept mainly concerned with DBMS",
          "an item best described as table"
        ],
        "answerIndex": 0,
        "explanation": "Constraints improve integrity"
      },
      {
        "id": "database-design-development-mcq-142",
        "prompt": "Which option is the best example of constraint?",
        "options": [
          "NOT NULL on username",
          "using database instead of planning logic",
          "avoiding DBMS completely",
          "treating table as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Constraints improve integrity"
      },
      {
        "id": "database-design-development-mcq-143",
        "prompt": "Which statement about constraint is correct?",
        "options": [
          "Constraints improve integrity",
          "constraint is mainly used to replace every other topic in the subject",
          "constraint is only relevant after deployment and never during learning",
          "constraint always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a rule that controls data allowed in a table"
      },
      {
        "id": "database-design-development-mcq-144",
        "prompt": "A learner is NOT NULL on username. Which concept is most relevant?",
        "options": [
          "constraint",
          "database",
          "DBMS",
          "table"
        ],
        "answerIndex": 0,
        "explanation": "a rule that controls data allowed in a table"
      },
      {
        "id": "database-design-development-mcq-145",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "constraint — a rule that controls data allowed in a table",
          "database — a rule that controls data allowed in a table",
          "DBMS — a rule that controls data allowed in a table",
          "table — a rule that controls data allowed in a table"
        ],
        "answerIndex": 0,
        "explanation": "Constraints improve integrity"
      },
      {
        "id": "database-design-development-mcq-146",
        "prompt": "What best defines NOT NULL?",
        "options": [
          "a constraint that prevents empty values in a field",
          "a tool mainly used for database",
          "a concept mainly concerned with DBMS",
          "an item best described as table"
        ],
        "answerIndex": 0,
        "explanation": "It enforces mandatory data"
      },
      {
        "id": "database-design-development-mcq-147",
        "prompt": "Which option is the best example of NOT NULL?",
        "options": [
          "requiring every student to have a name",
          "using database instead of planning logic",
          "avoiding DBMS completely",
          "treating table as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It enforces mandatory data"
      },
      {
        "id": "database-design-development-mcq-148",
        "prompt": "Which statement about NOT NULL is correct?",
        "options": [
          "It enforces mandatory data",
          "NOT NULL is mainly used to replace every other topic in the subject",
          "NOT NULL is only relevant after deployment and never during learning",
          "NOT NULL always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a constraint that prevents empty values in a field"
      },
      {
        "id": "database-design-development-mcq-149",
        "prompt": "A learner is requiring every student to have a name. Which concept is most relevant?",
        "options": [
          "NOT NULL",
          "database",
          "DBMS",
          "table"
        ],
        "answerIndex": 0,
        "explanation": "a constraint that prevents empty values in a field"
      },
      {
        "id": "database-design-development-mcq-150",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "NOT NULL — a constraint that prevents empty values in a field",
          "database — a constraint that prevents empty values in a field",
          "DBMS — a constraint that prevents empty values in a field",
          "table — a constraint that prevents empty values in a field"
        ],
        "answerIndex": 0,
        "explanation": "It enforces mandatory data"
      },
      {
        "id": "database-design-development-mcq-151",
        "prompt": "What best defines UNIQUE?",
        "options": [
          "a constraint that prevents duplicate values in a field",
          "a tool mainly used for database",
          "a concept mainly concerned with DBMS",
          "an item best described as table"
        ],
        "answerIndex": 0,
        "explanation": "It protects uniqueness"
      },
      {
        "id": "database-design-development-mcq-152",
        "prompt": "Which option is the best example of UNIQUE?",
        "options": [
          "email must be unique",
          "using database instead of planning logic",
          "avoiding DBMS completely",
          "treating table as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It protects uniqueness"
      },
      {
        "id": "database-design-development-mcq-153",
        "prompt": "Which statement about UNIQUE is correct?",
        "options": [
          "It protects uniqueness",
          "UNIQUE is mainly used to replace every other topic in the subject",
          "UNIQUE is only relevant after deployment and never during learning",
          "UNIQUE always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a constraint that prevents duplicate values in a field"
      },
      {
        "id": "database-design-development-mcq-154",
        "prompt": "A learner is email must be unique. Which concept is most relevant?",
        "options": [
          "UNIQUE",
          "database",
          "DBMS",
          "table"
        ],
        "answerIndex": 0,
        "explanation": "a constraint that prevents duplicate values in a field"
      },
      {
        "id": "database-design-development-mcq-155",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "UNIQUE — a constraint that prevents duplicate values in a field",
          "database — a constraint that prevents duplicate values in a field",
          "DBMS — a constraint that prevents duplicate values in a field",
          "table — a constraint that prevents duplicate values in a field"
        ],
        "answerIndex": 0,
        "explanation": "It protects uniqueness"
      },
      {
        "id": "database-design-development-mcq-156",
        "prompt": "What best defines DEFAULT?",
        "options": [
          "a constraint that supplies a value automatically when none is given",
          "a tool mainly used for database",
          "a concept mainly concerned with DBMS",
          "an item best described as table"
        ],
        "answerIndex": 0,
        "explanation": "It reduces repetitive input"
      },
      {
        "id": "database-design-development-mcq-157",
        "prompt": "Which option is the best example of DEFAULT?",
        "options": [
          "status defaulting to 'active'",
          "using database instead of planning logic",
          "avoiding DBMS completely",
          "treating table as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It reduces repetitive input"
      },
      {
        "id": "database-design-development-mcq-158",
        "prompt": "Which statement about DEFAULT is correct?",
        "options": [
          "It reduces repetitive input",
          "DEFAULT is mainly used to replace every other topic in the subject",
          "DEFAULT is only relevant after deployment and never during learning",
          "DEFAULT always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a constraint that supplies a value automatically when none is given"
      },
      {
        "id": "database-design-development-mcq-159",
        "prompt": "A learner is status defaulting to 'active'. Which concept is most relevant?",
        "options": [
          "DEFAULT",
          "database",
          "DBMS",
          "table"
        ],
        "answerIndex": 0,
        "explanation": "a constraint that supplies a value automatically when none is given"
      },
      {
        "id": "database-design-development-mcq-160",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "DEFAULT — a constraint that supplies a value automatically when none is given",
          "database — a constraint that supplies a value automatically when none is given",
          "DBMS — a constraint that supplies a value automatically when none is given",
          "table — a constraint that supplies a value automatically when none is given"
        ],
        "answerIndex": 0,
        "explanation": "It reduces repetitive input"
      },
      {
        "id": "database-design-development-mcq-161",
        "prompt": "What best defines index?",
        "options": [
          "a structure that improves query speed on selected columns",
          "a tool mainly used for database",
          "a concept mainly concerned with DBMS",
          "an item best described as table"
        ],
        "answerIndex": 0,
        "explanation": "Indexes speed retrieval"
      },
      {
        "id": "database-design-development-mcq-162",
        "prompt": "Which option is the best example of index?",
        "options": [
          "indexing admission_number",
          "using database instead of planning logic",
          "avoiding DBMS completely",
          "treating table as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Indexes speed retrieval"
      },
      {
        "id": "database-design-development-mcq-163",
        "prompt": "Which statement about index is correct?",
        "options": [
          "Indexes speed retrieval",
          "index is mainly used to replace every other topic in the subject",
          "index is only relevant after deployment and never during learning",
          "index always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a structure that improves query speed on selected columns"
      },
      {
        "id": "database-design-development-mcq-164",
        "prompt": "A learner is indexing admission_number. Which concept is most relevant?",
        "options": [
          "index",
          "database",
          "DBMS",
          "table"
        ],
        "answerIndex": 0,
        "explanation": "a structure that improves query speed on selected columns"
      },
      {
        "id": "database-design-development-mcq-165",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "index — a structure that improves query speed on selected columns",
          "database — a structure that improves query speed on selected columns",
          "DBMS — a structure that improves query speed on selected columns",
          "table — a structure that improves query speed on selected columns"
        ],
        "answerIndex": 0,
        "explanation": "Indexes speed retrieval"
      },
      {
        "id": "database-design-development-mcq-166",
        "prompt": "What best defines backup?",
        "options": [
          "a saved copy of database data used for recovery",
          "a tool mainly used for database",
          "a concept mainly concerned with DBMS",
          "an item best described as table"
        ],
        "answerIndex": 0,
        "explanation": "Backups protect against loss"
      },
      {
        "id": "database-design-development-mcq-167",
        "prompt": "Which option is the best example of backup?",
        "options": [
          "restoring data after accidental deletion",
          "using database instead of planning logic",
          "avoiding DBMS completely",
          "treating table as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Backups protect against loss"
      },
      {
        "id": "database-design-development-mcq-168",
        "prompt": "Which statement about backup is correct?",
        "options": [
          "Backups protect against loss",
          "backup is mainly used to replace every other topic in the subject",
          "backup is only relevant after deployment and never during learning",
          "backup always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a saved copy of database data used for recovery"
      },
      {
        "id": "database-design-development-mcq-169",
        "prompt": "A learner is restoring data after accidental deletion. Which concept is most relevant?",
        "options": [
          "backup",
          "database",
          "DBMS",
          "table"
        ],
        "answerIndex": 0,
        "explanation": "a saved copy of database data used for recovery"
      },
      {
        "id": "database-design-development-mcq-170",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "backup — a saved copy of database data used for recovery",
          "database — a saved copy of database data used for recovery",
          "DBMS — a saved copy of database data used for recovery",
          "table — a saved copy of database data used for recovery"
        ],
        "answerIndex": 0,
        "explanation": "Backups protect against loss"
      },
      {
        "id": "database-design-development-mcq-171",
        "prompt": "What best defines transaction?",
        "options": [
          "a set of operations treated as one logical unit",
          "a tool mainly used for database",
          "a concept mainly concerned with DBMS",
          "an item best described as table"
        ],
        "answerIndex": 0,
        "explanation": "Transactions support consistency"
      },
      {
        "id": "database-design-development-mcq-172",
        "prompt": "Which option is the best example of transaction?",
        "options": [
          "debiting one account and crediting another",
          "using database instead of planning logic",
          "avoiding DBMS completely",
          "treating table as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Transactions support consistency"
      },
      {
        "id": "database-design-development-mcq-173",
        "prompt": "Which statement about transaction is correct?",
        "options": [
          "Transactions support consistency",
          "transaction is mainly used to replace every other topic in the subject",
          "transaction is only relevant after deployment and never during learning",
          "transaction always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a set of operations treated as one logical unit"
      },
      {
        "id": "database-design-development-mcq-174",
        "prompt": "A learner is debiting one account and crediting another. Which concept is most relevant?",
        "options": [
          "transaction",
          "database",
          "DBMS",
          "table"
        ],
        "answerIndex": 0,
        "explanation": "a set of operations treated as one logical unit"
      },
      {
        "id": "database-design-development-mcq-175",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "transaction — a set of operations treated as one logical unit",
          "database — a set of operations treated as one logical unit",
          "DBMS — a set of operations treated as one logical unit",
          "table — a set of operations treated as one logical unit"
        ],
        "answerIndex": 0,
        "explanation": "Transactions support consistency"
      },
      {
        "id": "database-design-development-mcq-176",
        "prompt": "What best defines commit?",
        "options": [
          "a command that saves a transaction permanently",
          "a tool mainly used for database",
          "a concept mainly concerned with DBMS",
          "an item best described as table"
        ],
        "answerIndex": 0,
        "explanation": "It finalizes changes"
      },
      {
        "id": "database-design-development-mcq-177",
        "prompt": "Which option is the best example of commit?",
        "options": [
          "confirming successful updates",
          "using database instead of planning logic",
          "avoiding DBMS completely",
          "treating table as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It finalizes changes"
      },
      {
        "id": "database-design-development-mcq-178",
        "prompt": "Which statement about commit is correct?",
        "options": [
          "It finalizes changes",
          "commit is mainly used to replace every other topic in the subject",
          "commit is only relevant after deployment and never during learning",
          "commit always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a command that saves a transaction permanently"
      },
      {
        "id": "database-design-development-mcq-179",
        "prompt": "A learner is confirming successful updates. Which concept is most relevant?",
        "options": [
          "commit",
          "database",
          "DBMS",
          "table"
        ],
        "answerIndex": 0,
        "explanation": "a command that saves a transaction permanently"
      },
      {
        "id": "database-design-development-mcq-180",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "commit — a command that saves a transaction permanently",
          "database — a command that saves a transaction permanently",
          "DBMS — a command that saves a transaction permanently",
          "table — a command that saves a transaction permanently"
        ],
        "answerIndex": 0,
        "explanation": "It finalizes changes"
      },
      {
        "id": "database-design-development-mcq-181",
        "prompt": "What best defines rollback?",
        "options": [
          "a command that cancels an unfinished transaction",
          "a tool mainly used for database",
          "a concept mainly concerned with DBMS",
          "an item best described as table"
        ],
        "answerIndex": 0,
        "explanation": "It restores a safe state"
      },
      {
        "id": "database-design-development-mcq-182",
        "prompt": "Which option is the best example of rollback?",
        "options": [
          "undoing changes after an error",
          "using database instead of planning logic",
          "avoiding DBMS completely",
          "treating table as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "It restores a safe state"
      },
      {
        "id": "database-design-development-mcq-183",
        "prompt": "Which statement about rollback is correct?",
        "options": [
          "It restores a safe state",
          "rollback is mainly used to replace every other topic in the subject",
          "rollback is only relevant after deployment and never during learning",
          "rollback always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a command that cancels an unfinished transaction"
      },
      {
        "id": "database-design-development-mcq-184",
        "prompt": "A learner is undoing changes after an error. Which concept is most relevant?",
        "options": [
          "rollback",
          "database",
          "DBMS",
          "table"
        ],
        "answerIndex": 0,
        "explanation": "a command that cancels an unfinished transaction"
      },
      {
        "id": "database-design-development-mcq-185",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "rollback — a command that cancels an unfinished transaction",
          "database — a command that cancels an unfinished transaction",
          "DBMS — a command that cancels an unfinished transaction",
          "table — a command that cancels an unfinished transaction"
        ],
        "answerIndex": 0,
        "explanation": "It restores a safe state"
      },
      {
        "id": "database-design-development-mcq-186",
        "prompt": "What best defines data integrity?",
        "options": [
          "the accuracy and consistency of stored data",
          "a tool mainly used for database",
          "a concept mainly concerned with DBMS",
          "an item best described as table"
        ],
        "answerIndex": 0,
        "explanation": "Integrity is a core database goal"
      },
      {
        "id": "database-design-development-mcq-187",
        "prompt": "Which option is the best example of data integrity?",
        "options": [
          "ensuring each payment references a valid student",
          "using database instead of planning logic",
          "avoiding DBMS completely",
          "treating table as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Integrity is a core database goal"
      },
      {
        "id": "database-design-development-mcq-188",
        "prompt": "Which statement about data integrity is correct?",
        "options": [
          "Integrity is a core database goal",
          "data integrity is mainly used to replace every other topic in the subject",
          "data integrity is only relevant after deployment and never during learning",
          "data integrity always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "the accuracy and consistency of stored data"
      },
      {
        "id": "database-design-development-mcq-189",
        "prompt": "A learner is ensuring each payment references a valid student. Which concept is most relevant?",
        "options": [
          "data integrity",
          "database",
          "DBMS",
          "table"
        ],
        "answerIndex": 0,
        "explanation": "the accuracy and consistency of stored data"
      },
      {
        "id": "database-design-development-mcq-190",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "data integrity — the accuracy and consistency of stored data",
          "database — the accuracy and consistency of stored data",
          "DBMS — the accuracy and consistency of stored data",
          "table — the accuracy and consistency of stored data"
        ],
        "answerIndex": 0,
        "explanation": "Integrity is a core database goal"
      },
      {
        "id": "database-design-development-mcq-191",
        "prompt": "What best defines schema?",
        "options": [
          "the overall structure of a database including tables and relationships",
          "a tool mainly used for database",
          "a concept mainly concerned with DBMS",
          "an item best described as table"
        ],
        "answerIndex": 0,
        "explanation": "A schema defines organization"
      },
      {
        "id": "database-design-development-mcq-192",
        "prompt": "Which option is the best example of schema?",
        "options": [
          "the designed set of tables for a school system",
          "using database instead of planning logic",
          "avoiding DBMS completely",
          "treating table as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "A schema defines organization"
      },
      {
        "id": "database-design-development-mcq-193",
        "prompt": "Which statement about schema is correct?",
        "options": [
          "A schema defines organization",
          "schema is mainly used to replace every other topic in the subject",
          "schema is only relevant after deployment and never during learning",
          "schema always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "the overall structure of a database including tables and relationships"
      },
      {
        "id": "database-design-development-mcq-194",
        "prompt": "A learner is the designed set of tables for a school system. Which concept is most relevant?",
        "options": [
          "schema",
          "database",
          "DBMS",
          "table"
        ],
        "answerIndex": 0,
        "explanation": "the overall structure of a database including tables and relationships"
      },
      {
        "id": "database-design-development-mcq-195",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "schema — the overall structure of a database including tables and relationships",
          "database — the overall structure of a database including tables and relationships",
          "DBMS — the overall structure of a database including tables and relationships",
          "table — the overall structure of a database including tables and relationships"
        ],
        "answerIndex": 0,
        "explanation": "A schema defines organization"
      },
      {
        "id": "database-design-development-mcq-196",
        "prompt": "What best defines view?",
        "options": [
          "a virtual table based on an SQL query",
          "a tool mainly used for database",
          "a concept mainly concerned with DBMS",
          "an item best described as table"
        ],
        "answerIndex": 0,
        "explanation": "Views simplify repeated queries"
      },
      {
        "id": "database-design-development-mcq-197",
        "prompt": "Which option is the best example of view?",
        "options": [
          "a view of passed students only",
          "using database instead of planning logic",
          "avoiding DBMS completely",
          "treating table as unrelated"
        ],
        "answerIndex": 0,
        "explanation": "Views simplify repeated queries"
      },
      {
        "id": "database-design-development-mcq-198",
        "prompt": "Which statement about view is correct?",
        "options": [
          "Views simplify repeated queries",
          "view is mainly used to replace every other topic in the subject",
          "view is only relevant after deployment and never during learning",
          "view always removes the need for planning and testing"
        ],
        "answerIndex": 0,
        "explanation": "a virtual table based on an SQL query"
      },
      {
        "id": "database-design-development-mcq-199",
        "prompt": "A learner is a view of passed students only. Which concept is most relevant?",
        "options": [
          "view",
          "database",
          "DBMS",
          "table"
        ],
        "answerIndex": 0,
        "explanation": "a virtual table based on an SQL query"
      },
      {
        "id": "database-design-development-mcq-200",
        "prompt": "Choose the correct term-definition match.",
        "options": [
          "view — a virtual table based on an SQL query",
          "database — a virtual table based on an SQL query",
          "DBMS — a virtual table based on an SQL query",
          "table — a virtual table based on an SQL query"
        ],
        "answerIndex": 0,
        "explanation": "Views simplify repeated queries"
      }
    ],
    "openEnded": [
      {
        "id": "database-design-development-open-1",
        "kind": "descriptive",
        "prompt": "Define database and give one practical example.",
        "sampleAnswer": "database: an organized collection of related data stored for easy access and management. Example: student records stored in one system. Databases support efficient storage and retrieval.",
        "markingGuide": "Award marks for a clear definition and a relevant example."
      },
      {
        "id": "database-design-development-open-2",
        "kind": "descriptive",
        "prompt": "Differentiate between DBMS and table.",
        "sampleAnswer": "DBMS: software used to create, manage, and manipulate databases. Example: MySQL or PostgreSQL managing tables and queries. A DBMS controls data operations.",
        "markingGuide": "Look for at least two clear differences with correct terminology."
      },
      {
        "id": "database-design-development-open-3",
        "kind": "descriptive",
        "prompt": "Explain the importance of table in Database Design and Development.",
        "sampleAnswer": "table: a database object that stores data in rows and columns. Example: a Students table with id, name, and class. Tables represent entities.",
        "markingGuide": "Credit explanation of purpose, benefits, and one application."
      },
      {
        "id": "database-design-development-open-4",
        "kind": "descriptive",
        "prompt": "List and explain three key points a student should remember about record.",
        "sampleAnswer": "record: a single row in a database table. Example: one student's full details in the Students table. A record contains field values.",
        "markingGuide": "Any three correct explained points earn marks."
      },
      {
        "id": "database-design-development-open-5",
        "kind": "descriptive",
        "prompt": "Describe a short scenario where field should be applied.",
        "sampleAnswer": "field: a single column in a database table. Example: name or date_of_birth. Fields describe attributes.",
        "markingGuide": "Marks for a realistic scenario and correct application."
      },
      {
        "id": "database-design-development-open-6",
        "kind": "descriptive",
        "prompt": "Define primary key and give one practical example.",
        "sampleAnswer": "primary key: a field that uniquely identifies each record in a table. Example: student_id uniquely identifying each student. Primary keys must be unique.",
        "markingGuide": "Award marks for a clear definition and a relevant example."
      },
      {
        "id": "database-design-development-open-7",
        "kind": "descriptive",
        "prompt": "Differentiate between foreign key and candidate key.",
        "sampleAnswer": "foreign key: a field that links one table to another. Example: class_id in Students referencing Classes. Foreign keys enforce relationships.",
        "markingGuide": "Look for at least two clear differences with correct terminology."
      },
      {
        "id": "database-design-development-open-8",
        "kind": "descriptive",
        "prompt": "Explain the importance of candidate key in Database Design and Development.",
        "sampleAnswer": "candidate key: a field or set of fields that could uniquely identify a record. Example: student_id or national_id if both are unique. One candidate key may be chosen as primary.",
        "markingGuide": "Credit explanation of purpose, benefits, and one application."
      },
      {
        "id": "database-design-development-open-9",
        "kind": "descriptive",
        "prompt": "List and explain three key points a student should remember about composite key.",
        "sampleAnswer": "composite key: a key formed from two or more fields together. Example: student_id and course_id in an enrollment table. Useful in junction tables.",
        "markingGuide": "Any three correct explained points earn marks."
      },
      {
        "id": "database-design-development-open-10",
        "kind": "descriptive",
        "prompt": "Describe a short scenario where relationship should be applied.",
        "sampleAnswer": "relationship: an association between tables or entities. Example: one class has many students. Relationships connect data.",
        "markingGuide": "Marks for a realistic scenario and correct application."
      },
      {
        "id": "database-design-development-open-11",
        "kind": "descriptive",
        "prompt": "Define one-to-many relationship and give one practical example.",
        "sampleAnswer": "one-to-many relationship: a relationship where one record in a table links to many records in another. Example: one class linked to many students. Very common in school systems.",
        "markingGuide": "Award marks for a clear definition and a relevant example."
      },
      {
        "id": "database-design-development-open-12",
        "kind": "descriptive",
        "prompt": "Differentiate between many-to-many relationship and ERD.",
        "sampleAnswer": "many-to-many relationship: a relationship where many records in one table link to many in another. Example: students taking many courses and courses taken by many students. Usually resolved with a junction table.",
        "markingGuide": "Look for at least two clear differences with correct terminology."
      },
      {
        "id": "database-design-development-open-13",
        "kind": "descriptive",
        "prompt": "Explain the importance of ERD in Database Design and Development.",
        "sampleAnswer": "ERD: a diagram that models entities, attributes, and relationships. Example: Student, Course, Enrollment diagram. It supports database design.",
        "markingGuide": "Credit explanation of purpose, benefits, and one application."
      },
      {
        "id": "database-design-development-open-14",
        "kind": "descriptive",
        "prompt": "List and explain three key points a student should remember about normalization.",
        "sampleAnswer": "normalization: the process of organizing tables to reduce redundancy and anomalies. Example: splitting repeated subject data into separate tables. It improves consistency.",
        "markingGuide": "Any three correct explained points earn marks."
      },
      {
        "id": "database-design-development-open-15",
        "kind": "descriptive",
        "prompt": "Describe a short scenario where first normal form should be applied.",
        "sampleAnswer": "first normal form: a normalization rule requiring atomic values and no repeating groups. Example: storing one phone number per field. 1NF removes repeating groups.",
        "markingGuide": "Marks for a realistic scenario and correct application."
      },
      {
        "id": "database-design-development-open-16",
        "kind": "descriptive",
        "prompt": "Define second normal form and give one practical example.",
        "sampleAnswer": "second normal form: a normalization rule removing partial dependency on part of a composite key. Example: moving course title out of an enrollment table. 2NF depends on full key dependence.",
        "markingGuide": "Award marks for a clear definition and a relevant example."
      },
      {
        "id": "database-design-development-open-17",
        "kind": "descriptive",
        "prompt": "Differentiate between third normal form and SQL.",
        "sampleAnswer": "third normal form: a normalization rule removing transitive dependency. Example: moving department name to its own table. 3NF reduces indirect dependency.",
        "markingGuide": "Look for at least two clear differences with correct terminology."
      },
      {
        "id": "database-design-development-open-18",
        "kind": "descriptive",
        "prompt": "Explain the importance of SQL in Database Design and Development.",
        "sampleAnswer": "SQL: a language used to define, manipulate, and query relational databases. Example: writing SELECT and INSERT commands. SQL is standard for relational databases.",
        "markingGuide": "Credit explanation of purpose, benefits, and one application."
      },
      {
        "id": "database-design-development-open-19",
        "kind": "descriptive",
        "prompt": "List and explain three key points a student should remember about SELECT.",
        "sampleAnswer": "SELECT: an SQL command used to retrieve data. Example: SELECT * FROM Students. It reads data.",
        "markingGuide": "Any three correct explained points earn marks."
      },
      {
        "id": "database-design-development-open-20",
        "kind": "descriptive",
        "prompt": "Describe a short scenario where INSERT should be applied.",
        "sampleAnswer": "INSERT: an SQL command used to add new records. Example: INSERT INTO Students .... It creates data.",
        "markingGuide": "Marks for a realistic scenario and correct application."
      },
      {
        "id": "database-design-development-open-21",
        "kind": "descriptive",
        "prompt": "Define UPDATE and give one practical example.",
        "sampleAnswer": "UPDATE: an SQL command used to modify existing records. Example: changing a student's class. It changes stored data.",
        "markingGuide": "Award marks for a clear definition and a relevant example."
      },
      {
        "id": "database-design-development-open-22",
        "kind": "descriptive",
        "prompt": "Differentiate between DELETE and WHERE clause.",
        "sampleAnswer": "DELETE: an SQL command used to remove records. Example: deleting an inactive account. It removes data.",
        "markingGuide": "Look for at least two clear differences with correct terminology."
      },
      {
        "id": "database-design-development-open-23",
        "kind": "descriptive",
        "prompt": "Explain the importance of WHERE clause in Database Design and Development.",
        "sampleAnswer": "WHERE clause: an SQL clause used to filter rows. Example: SELECT * FROM Students WHERE class='L5'. It narrows results.",
        "markingGuide": "Credit explanation of purpose, benefits, and one application."
      },
      {
        "id": "database-design-development-open-24",
        "kind": "descriptive",
        "prompt": "List and explain three key points a student should remember about ORDER BY.",
        "sampleAnswer": "ORDER BY: an SQL clause used to sort results. Example: ORDER BY name ASC. It organizes output.",
        "markingGuide": "Any three correct explained points earn marks."
      },
      {
        "id": "database-design-development-open-25",
        "kind": "descriptive",
        "prompt": "Describe a short scenario where GROUP BY should be applied.",
        "sampleAnswer": "GROUP BY: an SQL clause used to group rows for aggregation. Example: counting students per class. Often used with COUNT and SUM.",
        "markingGuide": "Marks for a realistic scenario and correct application."
      },
      {
        "id": "database-design-development-open-26",
        "kind": "code",
        "prompt": "Design tables for Students and Classes with a one-to-many relationship.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "database-design-development-open-27",
        "kind": "code",
        "prompt": "Write SQL to create a Students table with a primary key.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "database-design-development-open-28",
        "kind": "code",
        "prompt": "Write SQL to insert three student records.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "database-design-development-open-29",
        "kind": "code",
        "prompt": "Write SQL to update a student's class.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "database-design-development-open-30",
        "kind": "code",
        "prompt": "Write SQL to delete inactive users.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "database-design-development-open-31",
        "kind": "code",
        "prompt": "Write SQL to select students in class L5 ordered by name.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "database-design-development-open-32",
        "kind": "code",
        "prompt": "Explain primary key and foreign key with examples.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "database-design-development-open-33",
        "kind": "code",
        "prompt": "Normalize a simple unnormalized table to 3NF.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "database-design-development-open-34",
        "kind": "code",
        "prompt": "Draw or describe an ERD for orders and customers.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "database-design-development-open-35",
        "kind": "code",
        "prompt": "Write an INNER JOIN query for students and classes.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "database-design-development-open-36",
        "kind": "code",
        "prompt": "Write a LEFT JOIN query for students and payments.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "database-design-development-open-37",
        "kind": "code",
        "prompt": "Write SQL using GROUP BY to count students per class.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "database-design-development-open-38",
        "kind": "code",
        "prompt": "Explain transaction, commit, and rollback.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "database-design-development-open-39",
        "kind": "code",
        "prompt": "State constraints suitable for email, username, and created_at.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "database-design-development-open-40",
        "kind": "code",
        "prompt": "Prepare backup and restore steps for a school database.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "database-design-development-open-41",
        "kind": "code",
        "prompt": "Design tables for Students and Classes with a one-to-many relationship. Add brief comments to explain each major step.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "database-design-development-open-42",
        "kind": "code",
        "prompt": "Write SQL to create a Students table with a primary key. Add brief comments to explain each major step.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "database-design-development-open-43",
        "kind": "code",
        "prompt": "Write SQL to insert three student records. Add brief comments to explain each major step.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "database-design-development-open-44",
        "kind": "code",
        "prompt": "Write SQL to update a student's class. Add brief comments to explain each major step.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "database-design-development-open-45",
        "kind": "code",
        "prompt": "Write SQL to delete inactive users. Add brief comments to explain each major step.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "database-design-development-open-46",
        "kind": "code",
        "prompt": "Write SQL to select students in class L5 ordered by name. Add brief comments to explain each major step.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "database-design-development-open-47",
        "kind": "code",
        "prompt": "Explain primary key and foreign key with examples. Add brief comments to explain each major step.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "database-design-development-open-48",
        "kind": "code",
        "prompt": "Normalize a simple unnormalized table to 3NF. Add brief comments to explain each major step.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "database-design-development-open-49",
        "kind": "code",
        "prompt": "Draw or describe an ERD for orders and customers. Add brief comments to explain each major step.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      },
      {
        "id": "database-design-development-open-50",
        "kind": "code",
        "prompt": "Write an INNER JOIN query for students and classes. Add brief comments to explain each major step.",
        "sampleAnswer": "Students should write a correct, readable solution that matches the requirement and uses suitable syntax/logic for the subject.",
        "markingGuide": "Mark for correct structure, correct logic, valid syntax/notation, and meaningful output or explanation."
      }
    ]
  }
] as Subject[];

export function getSubject(slug: string) { return subjects.find((s) => s.slug === slug); }
