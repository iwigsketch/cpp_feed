/* C++ essentials: nine chapters, loaded before the main script in index.html.
   Level ids are the chapter key plus the level's position (e1-0, e1-1, ...). Saved progress uses them,
   so add new levels at the END of a chapter and never reorder. */
var ESSENTIALS = [], ESS_VIS = {};
(function () {
/* q(prompt, options, index of the right option, hint, explanation, optional code) */
function q(p, o, a, h, e, code) { var x = { p: p, o: o, a: a, h: h, e: e }; if (code) x.code = code; return x; }
/* s(line index, values in memory, note) */
function s(l, v, n) { return { l: l, v: v, n: n }; }

/* Pictures. rows: a label box with a short text beside it. flow: boxes joined by arrows. */
function rows(title, list) {
  return function () {
    var out = T(12, 16, title, "ml");
    list.forEach(function (r, i) { var y = 28 + i * 36; out += B(12, y, 118, 28, [r[0]], r[2] || "bf") + T(142, y + 18, r[1], "ml"); });
    return W(34 + list.length * 36, out, title + ": " + list.map(function (r) { return r[0] + ", " + r[1]; }).join("; "));
  };
}
function flow(list, note) {
  return function () {
    var n = list.length, gap = 20, w = (300 - gap * (n - 1)) / n, out = "";
    list.forEach(function (t, i) { var x = 10 + i * (w + gap); out += B(x, 22, w, 50, t, i === n - 1 ? "b g hl" : "b"); if (i < n - 1) out += A(x + w + 2, 47, x + w + gap - 2, 47); });
    return W(108, out + T(160, 98, note), list.map(function (t) { return [].concat(t).join(" "); }).join(", then ") + ". " + note);
  };
}
function cells(vals, title, note, hot) {
  return function () {
    var w = Math.min(56, 296 / vals.length), x0 = (320 - w * vals.length) / 2, out = T(160, 18, title);
    vals.forEach(function (v, i) { out += B(x0 + i * w, 30, w - 4, 40, [v], i === hot ? "b g hl" : "b") + T(x0 + i * w + (w - 4) / 2, 88, "[" + i + "]"); });
    return W(120, out + T(160, 112, note), title + ": " + vals.join(", ") + ". " + note);
  };
}
var V = ESS_VIS;
V.anatomy = rows("Parts of a program", [["#include", "borrow library code"], ["int main()", "the program starts here"], ["{ ... }", "a block of statements"], ["return 0;", "tells the system: all good"]]);
V.stmt = rows("Statement or expression?", [["a + 2", "expression: has a value"], ["x = a + 2;", "statement: does a step"], ["x", "identifier: a name"]]);
V.oop = rows("Four ideas of OOP", [["encapsulation", "keep data and code together"], ["abstraction", "show what, hide how"], ["inheritance", "build on another class"], ["polymorphism", "one call, many behaviours"]]);
V.modern = rows("Old style, modern style", [["new / delete", "std::make_unique"], ["int a[10]", "std::vector, std::array"], ["char*", "std::string"], ["NULL", "nullptr"]]);
V.build = flow([["your file"], ["# lines", "handled"], ["compiler"]], "the preprocessor edits the text first");
V.types = rows("Common built-in types", [["int", "whole number: 42"], ["double", "with decimals: 3.14"], ["char", "one character: 'A'"], ["bool", "true or false"]]);
V.ints = rows("Usual sizes", [["short", "16 bits, about ±32 thousand"], ["int", "32 bits, about ±2 billion"], ["long long", "64 bits, huge"], ["unsigned", "no negatives"]]);
V.floats = rows("Decimal types", [["float", "about 7 digits"], ["double", "about 15 digits (use this)"], ["long double", "at least as precise"]]);
V.quals = rows("What each word promises", [["const", "I will not change this"], ["constexpr", "known while compiling"], ["volatile", "may change from outside"]]);
V.enums = rows("enum class Light", [["Red", "0"], ["Yellow", "1"], ["Green", "2"]]);
V.struct = function () { return W(120, B(70, 10, 180, 100, [""]) + T(160, 30, "Point p", "t") + B(85, 46, 70, 44, ["x", "3"], "bf") + B(165, 46, 70, 44, ["y", "4"], "bf"), "One Point object holding x = 3 and y = 4."); };
V.cast = flow([["double", "9.99"], ["static_cast", "<int>"], ["int", "9"]], "the decimals are cut off, not rounded");
V.autov = rows("auto copies the right side's type", [["auto a = 5;", "int"], ["auto b = 2.5;", "double"], ["auto c = 'x';", "char"]]);
V.ops = rows("Operator families", [["+ - * / %", "arithmetic"], ["== != < >", "compare: gives a bool"], ["&& || !", "combine bools"], ["= += -=", "store a value"]]);
V.prec = flow([["2 + 3 * 4"], ["2 + 12"], ["14"]], "* goes before +");
V.incr = rows("Start with i = 5", [["x = ++i", "add first: x is 6, i is 6"], ["x = i++", "copy first: x is 5, i is 6"]]);
V.avg = flow([["sum", "7"], ["count", "2"], ["average", "3.5"]], "divide as double, not as int");
V.arr = cells(["5", "8", "2", "9"], "int a[4]", "4 items, last index is 3", 0);
V.ptr = function () { return W(110, B(20, 30, 100, 46, ["p", "address of x"]) + A(122, 53, 208, 53) + B(210, 30, 90, 46, ["x", "10"], "b g hl") + T(160, 100, "*p means: go to where p points"), "Pointer p holds the address of x, which contains 10."); };
V.ptrobj = rows("Reaching a member", [["d.bark()", "d is the object"], ["p->bark()", "p points to the object"], ["(*p).bark()", "same as the arrow"]]);
V.vec = cells(["3", "5", "8", "new"], "std::vector<int> v", "push_back adds at the end", 3);
V.vecobj = cells(["Rex", "Fido", "Luna"], "std::vector<Dog> dogs", "each slot is a whole Dog");
V.vecman = rows("Changing a vector", [["push_back(x)", "add at the end"], ["pop_back()", "remove the last"], ["insert(it, x)", "add before a position"], ["erase(it)", "remove at a position"]]);
V.cstr = cells(["H", "i", "\\0"], 'char s[] = "Hi"', "the hidden \\0 marks the end", 2);
V.str = rows('std::string s = "Hello"', [["s.size()", "5"], ["s + \"!\"", "Hello!"], ["s.substr(0, 4)", "Hell"], ["s.find('l')", "2"]]);

/* ================= 1. How a program is built ================= */
ESSENTIALS.push({ key: "e1", title: "How a program is built", blurb: "What each part of a C++ file is for, and the words used to describe it.", levels: [
  { t: "Anatomy of a C++ program", q: "Which part does what?", v: "anatomy",
    idea: "<code>#include</code> borrows code from a library. Every program starts in a <b>function</b> called <code>main</code>. The braces hold its instructions, which run from top to bottom. <code>std::cout</code> prints text, and <code>return 0;</code> tells the system that all went well.",
    code: '#include <iostream>\n\nint main() {\n  std::cout << "Hello";\n  return 0;\n}',
    trace: [s(2, {}, "The program starts at main, not at the first line of the file."), s(3, { screen: "Hello" }, "std::cout prints Hello on the screen."), s(4, { screen: "Hello", result: 0 }, "main returns 0, which means success.")],
    qs: [
      q("Where does a C++ program start running?", ["At the first line of the file", "In the function main", "At the first #include"], 1, "One function has a special name.", "The system calls main. Everything else runs because main uses it."),
      q("What is #include <iostream> for?", ["It makes input and output tools like std::cout available", "It prints text", "It starts the program"], 0, "io stands for input and output.", "It brings in the declarations for std::cout, std::cin and related tools."),
      q("What does return 0; in main tell the system?", ["The program printed nothing", "The program has no functions", "The program finished without a problem"], 2, "Zero problems.", "By convention 0 means success. Any other number signals an error.")
    ] },
  { t: "Statements, expressions, names", q: "Does this line have a value, or do a step?", v: "stmt",
    idea: "An <b>expression</b> is anything that has a value, like <code>a + 2</code>. A <b>statement</b> is one complete step and usually ends with <code>;</code>. An <b>identifier</b> is a name you choose. It can use letters, digits and <code>_</code>, cannot start with a digit, and <code>age</code> and <code>Age</code> are different names.",
    code: "int apples = 3;\nint total = apples + 2;\ntotal = total * 2;",
    trace: [s(0, { apples: 3 }, "A statement that creates the name apples."), s(1, { apples: 3, total: 5 }, "The expression apples + 2 has the value 5. The statement stores it."), s(2, { apples: 3, total: 10 }, "The expression total * 2 has the value 10. The statement stores it back.")],
    qs: [
      q("Which one is an expression but not a full statement?", ["int x = 4;", "return 0;", "x * 3"], 2, "Which one has a value but no semicolon?", "x * 3 has a value. Alone, without a semicolon, it is not a complete step."),
      q("Which identifier is allowed?", ["2players", "player_2", "player-2"], 1, "No digit first, and a dash means minus.", "player_2 uses only letters, a digit that is not first, and an underscore."),
      q("Are score and Score the same variable?", ["No, C++ sees upper and lower case as different", "Yes", "Only inside main"], 0, "C++ is case-sensitive.", "Upper and lower case letters make different names.")
    ] },
  { t: "The ideas behind OOP", q: "Which of the four ideas is this?", v: "oop",
    idea: "Object-oriented programming rests on four ideas. <b>Encapsulation</b>: data and its functions live together, with the data protected. <b>Abstraction</b>: users see what it does, not how. <b>Inheritance</b>: a class builds on another. <b>Polymorphism</b>: the same call behaves differently for different objects.",
    code: "class Account {\npublic:\n  void deposit(int amount) { balance += amount; }\n  int getBalance() const { return balance; }\nprivate:\n  int balance = 0;\n};",
    qs: [
      q("balance is private and only changes through deposit(). Which idea is this?", ["Polymorphism", "Inheritance", "Encapsulation"], 2, "The data is protected inside the class.", "Encapsulation keeps the data with the functions that manage it, and guards it."),
      q("You call shape.draw() and circles and squares each draw themselves. Which idea?", ["Polymorphism", "Encapsulation", "Abstraction"], 0, "One call, many behaviours.", "Polymorphism means the same call runs different code depending on the object."),
      q("You drive a car without knowing how the engine works. Which idea is this like?", ["Inheritance", "Abstraction", "Polymorphism"], 1, "You see what it does, not how.", "Abstraction offers a simple outside and hides the details.")
    ] },
  { t: "Standard library, old and modern C++", q: "Is this code old style or modern?", v: "modern",
    idea: "The <b>standard library</b> comes with C++: strings, containers, algorithms, files. Its names start with <code>std::</code>. <b>Modern C++</b> means C++11 (2011) and later. It added <code>auto</code>, range-based for, smart pointers, <code>nullptr</code> and lambdas. Older code still works, but it makes you do more by hand.",
    code: "// Before C++11\nint* a = new int(5);\ndelete a;\n\n// Modern\nauto b = std::make_unique<int>(5);\n// b cleans up by itself",
    qs: [
      q("Which version is seen as the start of modern C++?", ["C++98", "C++11", "C++23"], 1, "It came out in 2011.", "C++11 brought auto, smart pointers, lambdas, move semantics and more."),
      q("What does std:: in std::string tell you?", ["string comes from the standard library", "string is a static variable", "string is old style"], 0, "std is short for standard.", "std is the namespace, or name group, of the standard library."),
      q("You see new and delete used by hand in a codebase. What does that suggest?", ["The code cannot compile today", "The code is faster", "It is older style, and smart pointers would be safer"], 2, "What must you never forget after new?", "It still compiles, but modern code lets smart pointers do the cleanup.")
    ] },
  { t: "Preprocessor directives", q: "What happens before compiling?", v: "build",
    idea: "Lines that start with <code>#</code> are for the <b>preprocessor</b>. It edits the text of your file before the compiler sees it. <code>#include</code> pastes in a file. <code>#define</code> replaces a word with other text. <code>#ifdef</code> keeps or removes a part. For constants, prefer <code>constexpr</code>: it has a type and is safer.",
    code: '#include <iostream>\n#define LIMIT 10\n#define DEBUG\n\nint main() {\n  std::cout << LIMIT;\n#ifdef DEBUG\n  std::cout << " debug on";\n#endif\n}',
    trace: [s(1, { LIMIT: "10 (text)" }, "Before compiling: every LIMIT will be replaced by 10."), s(2, { LIMIT: "10 (text)", DEBUG: "defined" }, "DEBUG now exists, with no value."), s(5, { screen: "10" }, "The compiler sees std::cout << 10;"), s(7, { screen: "10 debug on" }, "DEBUG is defined, so this line was kept.")],
    qs: [
      q("When do # lines take effect?", ["While the program runs", "Before the code is compiled", "After main ends"], 1, "Pre-processor.", "The preprocessor changes the text first. Then the compiler reads the result."),
      q("If you remove #define DEBUG, what is printed?", ["10", "10 debug on", "Nothing, it fails to compile"], 0, "What does #ifdef DEBUG do when DEBUG does not exist?", "The part between #ifdef and #endif is removed, so only 10 is printed."),
      q("Why prefer constexpr int limit = 10; to #define LIMIT 10?", ["It is shorter", "#define is no longer allowed", "It has a type and follows normal scope rules"], 2, "#define only replaces text.", "A constexpr is a real, typed constant. A macro is blind text replacement.")
    ] }
] });

/* ================= 2. Data types ================= */
ESSENTIALS.push({ key: "e2", title: "Data types", blurb: "What kind of value fits in each box, and how to make your own types.", levels: [
  { t: "Data types and variables", q: "What kind of value can this box hold?", v: "types",
    idea: "Every variable has a <b>type</b>, fixed when you create it. The type decides which values fit and what you can do with them. Give a variable a first value right away. A local <code>int x;</code> without one holds garbage, and reading it is a bug.",
    code: "int age = 25;\ndouble price = 9.5;\nchar grade = 'A';\nbool open = true;\nage = 26;",
    trace: [s(0, { age: 25 }, "A box for whole numbers."), s(1, { age: 25, price: 9.5 }, "A box for numbers with decimals."), s(2, { age: 25, price: 9.5, grade: "'A'" }, "A box for one character, in single quotes."), s(3, { age: 25, price: 9.5, grade: "'A'", open: "true" }, "A box for true or false."), s(4, { age: 26, price: 9.5, grade: "'A'", open: "true" }, "The value changes. The type stays int.")],
    qs: [
      q("Which type fits the value true?", ["char", "int", "bool"], 2, "It has only two possible values.", "bool holds true or false."),
      q("What is the difference between 'A' and \"A\"?", ["'A' is one char, \"A\" is a string", "None", "\"A\" is one char, 'A' is a string"], 0, "Single quotes, single character.", "Single quotes make a char. Double quotes make text, even with one letter."),
      q("What does x hold after int x; inside a function?", ["Always 0", "An unknown value, so do not read it", "Nothing, x has no memory"], 1, "Did anyone put something in the box?", "Local ints are not set to zero for you. Reading one before storing a value is a bug.")
    ] },
  { t: "Integer types", q: "How big a number fits?", v: "ints",
    idea: "Integer types hold whole numbers. They differ in <b>size</b>. On most computers <code>int</code> has 32 bits and reaches about 2 billion. <code>long long</code> has at least 64 bits. <code>unsigned</code> has no negative values, and going below 0 wraps around to a huge number. Dividing two integers drops the decimals.",
    code: "int people = 7;\nint half = people / 2;\nint rest = people % 2;\nunsigned int u = 0;\nu = u - 1;",
    trace: [s(0, { people: 7 }, "A normal int."), s(1, { people: 7, half: 3 }, "7 / 2 is 3 for integers. The .5 is dropped."), s(2, { people: 7, half: 3, rest: 1 }, "% gives what is left over: 7 is 2 * 3 + 1."), s(3, { people: 7, half: 3, rest: 1, u: 0 }, "An unsigned int cannot be negative."), s(4, { people: 7, half: 3, rest: 1, u: 4294967295 }, "0 - 1 wraps around to the largest value (with 32 bits).")],
    qs: [
      q("What is 9 / 2 with two ints?", ["4", "4.5", "5"], 0, "Integers have no decimals.", "The result is 4. The decimal part is dropped, not rounded."),
      q("You need to count 5 billion views. Which type is safe?", ["int", "short", "long long"], 2, "int stops at about 2 billion on most systems.", "long long has at least 64 bits, which is far more than enough."),
      q("What is 10 % 3?", ["3", "1", "0"], 1, "What is left after taking out 3 as often as possible?", "3 fits three times, which makes 9. The rest is 1.")
    ] },
  { t: "Floating point types", q: "Is this number exact?", v: "floats",
    idea: "<code>double</code> and <code>float</code> hold numbers with decimals. They have a <b>limited number of digits</b>, so many values are only very close, not exact. That is why 0.1 + 0.2 is not exactly 0.3. Use <code>double</code> by default. Compare with a small tolerance instead of <code>==</code>.",
    code: "double a = 0.1 + 0.2;\nbool same = (a == 0.3);\nbool close = std::abs(a - 0.3) < 0.0001;",
    trace: [s(0, { a: "0.30000000000000004" }, "0.1 and 0.2 cannot be stored exactly, so the sum is a tiny bit off."), s(1, { a: "0.30000000000000004", same: "false" }, "An exact comparison fails."), s(2, { a: "0.30000000000000004", same: "false", close: "true" }, "The difference is tiny, so close is true.")],
    qs: [
      q("Which type should you pick for decimals by default?", ["float", "double", "int"], 1, "Which one keeps about 15 digits?", "double is precise enough for most work and is the usual choice."),
      q("Why is 0.1 + 0.2 == 0.3 false?", ["C++ cannot add decimals", "== only works with int", "These values are stored as very close approximations"], 2, "Think of writing 1/3 as 0.333.", "In binary, 0.1 has endless digits, so it is cut off. The small errors show up."),
      q("How do you compare two doubles safely?", ["Check that their difference is very small", "Use == twice", "Convert both to bool"], 0, "Close enough counts as equal.", "Check whether std::abs(a - b) is below a small limit that suits your problem.")
    ] },
  { t: "Qualifiers and constants", q: "What may never change here?", v: "quals",
    idea: "A <b>qualifier</b> adds a rule to a type. <code>const</code>: the value cannot change after it is set. <code>volatile</code>: the value may change from outside, for example in hardware, and it is rare. <code>constexpr</code> marks a <b>constant</b> that is known while compiling. Name your constants, so readers know what 60 means.",
    code: "constexpr int secondsPerMinute = 60;\nint minutes = 3;\nconst int total = minutes * secondsPerMinute;\n// total = 5;   // error: total is const",
    trace: [s(0, { secondsPerMinute: 60 }, "A constant, known while compiling."), s(1, { secondsPerMinute: 60, minutes: 3 }, "A normal variable."), s(2, { secondsPerMinute: 60, minutes: 3, total: 180 }, "Worked out once. After this, total cannot change.")],
    qs: [
      q("What happens if you write total = 5; after const int total = 180;?", ["The compiler reports an error", "total becomes 5", "total becomes 185"], 0, "const is a promise.", "The compiler refuses any change to a const variable."),
      q("What does constexpr add to const?", ["The value can change later", "The value is hidden", "The value is known while compiling"], 2, "Look for the word expr, for expression, worked out early.", "A constexpr value is computed by the compiler, before the program runs."),
      q("Why write secondsPerMinute instead of 60?", ["It runs faster", "The name explains the number, and you change it in one place", "60 is not allowed in C++"], 1, "Think about the reader.", "Unexplained numbers are called magic numbers. A name makes the meaning clear.")
    ] },
  { t: "Type aliases and enumerations", q: "Can a name make this clearer?", v: "enums",
    idea: "A <b>type alias</b> gives an existing type a second name: <code>using Score = int;</code>. Older code writes <code>typedef int Score;</code>. An <b>enumeration</b> is a type with a fixed list of named values. Prefer <code>enum class</code>: you must write <code>Light::Red</code>, and it does not turn into a number by accident.",
    code: "using Score = int;\nenum class Light { Red, Yellow, Green };\nScore points = 10;\nLight now = Light::Red;\nnow = Light::Green;",
    trace: [s(2, { points: 10 }, "Score is just another name for int."), s(3, { points: 10, now: "Light::Red" }, "now can only hold one of the three listed values."), s(4, { points: 10, now: "Light::Green" }, "It switches to another value from the list.")],
    qs: [
      q("What does using Score = int; do?", ["Creates a variable", "Gives int a second name", "Creates a new class"], 1, "Alias means other name.", "Score and int are the same type. The new name says what the number means."),
      q("When is an enum class a good choice?", ["For any number", "For long text", "For a fixed list of options, like days or states"], 2, "How many values does a traffic light have?", "An enumeration lists all the allowed values by name."),
      q("How do you refer to Red in enum class Light?", ["Light::Red", "Red", "Light.Red"], 0, "Use the scope operator.", "With enum class, you always write the type name and :: first.")
    ] },
  { t: "Structures", q: "Which values belong together?", v: "struct",
    idea: "A <b>struct</b> groups several values into one new type. You reach each part, called a <b>member</b>, with a dot. A struct is almost the same as a class. The difference: members of a struct are <b>public</b> by default, and members of a class are private.",
    code: "struct Point {\n  int x;\n  int y;\n};\nPoint p{3, 4};\np.x = 10;\nPoint other = p;\nother.y = 0;",
    trace: [s(4, { "p.x": 3, "p.y": 4 }, "One Point, with both members filled in order."), s(5, { "p.x": 10, "p.y": 4 }, "The dot reaches one member."), s(6, { "p.x": 10, "p.y": 4, "other.x": 10, "other.y": 4 }, "other is a full copy."), s(7, { "p.x": 10, "p.y": 4, "other.x": 10, "other.y": 0 }, "Changing the copy leaves p alone.")],
    qs: [
      q("How do you read the y member of p?", ["p->y", "y(p)", "p.y"], 2, "p is the object itself, not a pointer.", "Use a dot on an object. The arrow is for pointers."),
      q("What is the default access in a struct?", ["public", "private", "It has none"], 0, "It is the opposite of a class.", "Struct members are public unless you say otherwise."),
      q("After Point other = p; you change other.y. What happens to p.y?", ["It changes too", "It stays the same", "p is deleted"], 1, "Is other a copy or a reference?", "other is a separate copy, so p keeps its own values.")
    ] },
  { t: "Type casting", q: "What gets lost in the conversion?", v: "cast",
    idea: "<b>Casting</b> turns a value into another type. Some conversions happen by themselves, like int to double. To ask for one clearly, write <code>static_cast&lt;int&gt;(x)</code>. Going from double to int <b>cuts off</b> the decimals. Avoid the old style <code>(int)x</code>: it is hard to spot and allows dangerous conversions.",
    code: "double price = 9.99;\nint whole = static_cast<int>(price);\nint a = 7, b = 2;\ndouble wrong = a / b;\ndouble right = static_cast<double>(a) / b;",
    trace: [s(0, { price: 9.99 }, "A double."), s(1, { price: 9.99, whole: 9 }, "The .99 is cut off. It is not rounded to 10."), s(2, { price: 9.99, whole: 9, a: 7, b: 2 }, "Two ints."), s(3, { price: 9.99, whole: 9, a: 7, b: 2, wrong: 3 }, "int / int is worked out first and gives 3. Then 3 is stored as a double."), s(4, { price: 9.99, whole: 9, a: 7, b: 2, wrong: 3, right: 3.5 }, "Now one side is a double, so the division keeps the decimals.")],
    qs: [
      q("What is static_cast<int>(4.9)?", ["5", "4", "4.9"], 1, "Cut, not round.", "Converting to int drops everything after the decimal point."),
      q("int a = 5, b = 2; What is static_cast<double>(a) / b?", ["2.5", "2", "3"], 0, "One side is now a double.", "When one side is a double, the division is done with decimals."),
      q("Why is static_cast better than (int)x?", ["It is shorter", "It rounds correctly", "It is easy to find, and the compiler checks it more strictly"], 2, "Imagine searching a big codebase for casts.", "Named casts show your intent, and they refuse some unsafe conversions.")
    ] },
  { t: "Type inference with auto", q: "Which type did the compiler pick?", v: "autov",
    idea: "With <code>auto</code>, the compiler takes the type from the value on the right. The type is still <b>fixed</b>. auto is great for long type names. One trap: plain <code>auto</code> makes a <b>copy</b>. Write <code>auto&amp;</code> to work on the original, or <code>const auto&amp;</code> to only read it.",
    code: "auto count = 5;\nauto price = 2.5;\nauto copy = count;\nauto& ref = count;\ncopy = 100;\nref = 7;",
    trace: [s(0, { count: 5 }, "5 is an int, so count is an int."), s(1, { count: 5, price: 2.5 }, "2.5 is a double, so price is a double."), s(2, { count: 5, price: 2.5, copy: 5 }, "Plain auto: a separate copy."), s(3, { count: 5, price: 2.5, copy: 5, ref: "same as count" }, "auto&: another name for count."), s(4, { count: 5, price: 2.5, copy: 100, ref: "same as count" }, "Only the copy changes."), s(5, { count: 7, price: 2.5, copy: 100, ref: "same as count" }, "Changing ref changes count.")],
    qs: [
      q("What is the type of x in auto x = 3.0;?", ["int", "float", "double"], 2, "A number with a decimal point.", "3.0 is a double, so x is a double. A float would be written 3.0f."),
      q("Can a variable made with auto change its type later?", ["No, the type is fixed when it is created", "Yes, at any time", "Only inside a loop"], 0, "auto is only a shortcut for writing the type.", "The compiler decides once. After that it is a normal variable."),
      q("You want to read a big object without copying it. What do you write?", ["auto x = big;", "const auto& x = big;", "auto x;"], 1, "Reference, and read only.", "The & avoids the copy. const promises not to change it.")
    ] }
] });

/* ================= 3. Expressions and operators ================= */
ESSENTIALS.push({ key: "e3", title: "Expressions and operators", blurb: "Read any calculation or condition in the right order.", levels: [
  { t: "Expressions and operators", q: "What value does this give?", v: "ops",
    idea: "An <b>operator</b> combines values into a new value. Comparisons like <code>==</code> give a <b>bool</b>. <code>&amp;&amp;</code> means both must be true, <code>||</code> means at least one, <code>!</code> flips. Watch out: <code>=</code> stores, <code>==</code> compares. With <code>&amp;&amp;</code>, if the left side is false, the right side is not even looked at.",
    code: "int age = 20;\nbool adult = age >= 18;\nbool teen = age >= 13 && age <= 19;\nbool either = adult || teen;\nage += 5;",
    trace: [s(0, { age: 20 }, "Store 20."), s(1, { age: 20, adult: "true" }, "20 >= 18 is true."), s(2, { age: 20, adult: "true", teen: "false" }, "The left part is true, the right part is false. Both are needed, so false."), s(3, { age: 20, adult: "true", teen: "false", either: "true" }, "One true side is enough for ||."), s(4, { age: 25, adult: "true", teen: "false", either: "true" }, "age += 5 is short for age = age + 5. adult is not worked out again.")],
    qs: [
      q("What is the difference between = and ==?", ["None", "= stores a value, == compares two values", "= compares, == stores"], 1, "Which one changes a variable?", "Mixing them up is one of the most common C++ bugs."),
      q("When is a && b true?", ["When both are true", "When at least one is true", "When both are false"], 0, "Read && as and.", "&& needs both sides to be true."),
      q("In ok && check(), ok is false. Does check() run?", ["Yes, always", "Only in debug mode", "No, the answer is already known"], 2, "Can the result still become true?", "This is called short-circuiting: C++ stops as soon as the result is certain.")
    ] },
  { t: "Operator precedence", q: "Which part is worked out first?", v: "prec",
    idea: "<b>Precedence</b> decides which operator goes first, like in maths: <code>* / %</code> before <code>+ -</code>, then comparisons, then <code>&amp;&amp;</code>, then <code>||</code>, and <code>=</code> near the end. Operators of equal rank usually go left to right. You do not need the whole table. <b>When in doubt, add parentheses.</b>",
    code: "int a = 2 + 3 * 4;\nint b = (2 + 3) * 4;\nint c = 20 - 5 - 3;\nbool d = 1 + 1 == 2 && 3 > 2;",
    trace: [s(0, { a: 14 }, "3 * 4 = 12 first, then 2 + 12 = 14."), s(1, { a: 14, b: 20 }, "Parentheses win: 5 * 4 = 20."), s(2, { a: 14, b: 20, c: 12 }, "Same rank, so left to right: 15, then 12."), s(3, { a: 14, b: 20, c: 12, d: "true" }, "Sums first, then comparisons, then &&.")],
    qs: [
      q("What is 10 - 2 * 3?", ["24", "4", "18"], 1, "Multiply first.", "2 * 3 = 6, then 10 - 6 = 4."),
      q("What is 12 / 2 * 3?", ["2", "6", "18"], 2, "Same rank: go left to right.", "12 / 2 = 6, then 6 * 3 = 18."),
      q("a || b && c is read as:", ["a || (b && c)", "(a || b) && c", "It does not compile"], 0, "&& has the higher rank.", "&& goes before ||. Parentheses make this clear for everyone.")
    ] },
  { t: "Increment and decrement", q: "Is the value used before or after the change?", v: "incr",
    idea: "<code>++</code> adds 1 and <code>--</code> takes 1 away. In front, <code>++i</code> changes i <b>first</b> and then gives the new value. Behind, <code>i++</code> gives the <b>old</b> value and changes i anyway. On a line of its own there is no visible difference. Avoid using it twice on the same variable in one expression.",
    code: "int i = 5;\nint a = ++i;\nint b = i++;\ni--;",
    trace: [s(0, { i: 5 }, "Start at 5."), s(1, { i: 6, a: 6 }, "In front: i becomes 6 first, then a gets 6."), s(2, { i: 7, a: 6, b: 6 }, "Behind: b gets the old value 6, then i becomes 7."), s(3, { i: 6, a: 6, b: 6 }, "i goes down by 1.")],
    qs: [
      q("int i = 3; int x = i++; What is x?", ["4", "2", "3"], 2, "The ++ is behind.", "x gets the old value 3. After that, i is 4."),
      q("int i = 3; int x = ++i; What is x?", ["4", "3", "5"], 0, "The ++ is in front.", "i becomes 4 first, and x gets that new value."),
      q("On its own line, does i++; end with a different i than ++i;?", ["Yes, i++ adds 2", "No, both add 1 to i", "Yes, ++i does nothing"], 1, "Nobody uses the value here.", "The difference only matters when you use the result in the same expression.")
    ] },
  { t: "Calculating an average", q: "Why did my decimals disappear?", v: "avg",
    idea: "An average is the <b>sum</b> divided by the <b>count</b>. Two traps. First, int divided by int drops the decimals, so make the sum a <code>double</code>. Second, never divide by 0, so check that there is at least one value.",
    code: "int a = 3, b = 4;\ndouble bad = (a + b) / 2;\ndouble good = (a + b) / 2.0;",
    trace: [s(0, { a: 3, b: 4 }, "Two whole numbers."), s(1, { a: 3, b: 4, bad: 3 }, "7 / 2 with ints is 3. The .5 was lost before it was stored."), s(2, { a: 3, b: 4, bad: 3, good: 3.5 }, "2.0 is a double, so the decimals are kept.")],
    qs: [
      q("Why does (3 + 4) / 2 give 3 and not 3.5?", ["Both sides are ints, so the decimals are dropped", "C++ rounds down all doubles", "The parentheses are wrong"], 0, "What type are 7 and 2?", "int / int is always an int. Storing it in a double comes too late."),
      q("Which line keeps the decimals? (sum and n are ints)", ["double m = sum / n;", "int m = sum / n;", "double m = static_cast<double>(sum) / n;"], 2, "One side must be a double before dividing.", "The cast makes sum a double first, so the division keeps decimals."),
      q("What should you check before dividing by count?", ["That count is even", "That count is not 0", "That count is a double"], 1, "What if the list is empty?", "Dividing an integer by 0 is undefined behaviour and usually crashes.")
    ] }
] });

/* ================= 4. Arrays, pointers and strings ================= */
ESSENTIALS.push({ key: "e4", title: "Arrays, pointers and strings", blurb: "Many values in a row, addresses, and text.", levels: [
  { t: "Arrays", q: "Which index is the last one?", v: "arr",
    idea: "An <b>array</b> holds a fixed number of values of the same type, side by side. The first index is <b>0</b>, so with 4 items the last index is 3. C++ does <b>not</b> check the index. Reading <code>a[4]</code> here is a bug that may crash or silently give nonsense. <code>std::array</code> is the modern version.",
    code: "int a[4] = {5, 8, 2, 9};\nint first = a[0];\na[2] = 7;\nint last = a[3];",
    trace: [s(0, { a: "5 8 2 9" }, "Four ints side by side."), s(1, { a: "5 8 2 9", first: 5 }, "Index 0 is the first item."), s(2, { a: "5 8 7 9", first: 5 }, "Index 2 is the third item. It becomes 7."), s(3, { a: "5 8 7 9", first: 5, last: 9 }, "Index 3 is the last of 4 items.")],
    qs: [
      q("int a[5]; Which indexes are valid?", ["1 to 5", "0 to 4", "0 to 5"], 1, "Start at 0, five items.", "Five items have the indexes 0, 1, 2, 3 and 4."),
      q("What happens if you read a[10] from an array of 5?", ["You always get 0", "The array grows", "Undefined behaviour: anything can happen"], 2, "Does C++ check the index?", "There is no check. It may crash, or give a random value."),
      q("Can a built-in array grow after it is created?", ["No, its size is fixed", "Yes, with push_back", "Yes, by using a bigger index"], 0, "Which type is made for growing?", "The size is part of the array. Use std::vector when the size changes.")
    ] },
  { t: "Pointers", q: "The address, or the value?", v: "ptr",
    idea: "A <b>pointer</b> stores the address of another variable. <code>&amp;x</code> means the address of x. <code>*p</code> means: go to that address and use the value there. A pointer that points nowhere should be <code>nullptr</code>, and you must check for it before using <code>*</code>.",
    code: "int x = 10;\nint* p = &x;\n*p = 25;\nint y = *p;\np = nullptr;",
    trace: [s(0, { x: 10 }, "A normal int."), s(1, { x: 10, p: "address of x" }, "p points to x."), s(2, { x: 25, p: "address of x" }, "Go to where p points and store 25. That is x."), s(3, { x: 25, p: "address of x", y: 25 }, "Read the value through p."), s(4, { x: 25, p: "nullptr", y: 25 }, "p points to nothing now. x is unchanged.")],
    qs: [
      q("What does &x give you?", ["The address of x", "The value of x", "A copy of x"], 0, "Where does x live?", "In an expression, & means address of."),
      q("int x = 1; int* p = &x; *p = 9; What is x?", ["1", "The address of p", "9"], 2, "Where does *p lead?", "*p is x itself, so x becomes 9."),
      q("What must you do before using *p if p might be nullptr?", ["Nothing", "Check that p is not nullptr", "Delete p"], 1, "What is at the address of nothing?", "Using * on a null pointer is undefined behaviour and usually crashes.")
    ] },
  { t: "Objects with pointers", q: "Dot or arrow?", v: "ptrobj",
    idea: "A pointer can point to an object. Then you reach members with an <b>arrow</b>: <code>p-&gt;age</code>. It is short for <code>(*p).age</code>. Use the <b>dot</b> on the object itself. A pointer does not copy the object, so changes through the pointer change the original.",
    code: "struct Dog { int age = 0; };\nDog rex;\nDog* p = &rex;\nrex.age = 3;\np->age = 4;\n(*p).age += 1;",
    trace: [s(1, { "rex.age": 0 }, "One Dog object."), s(2, { "rex.age": 0, p: "address of rex" }, "p points to rex. No copy is made."), s(3, { "rex.age": 3, p: "address of rex" }, "A dot, because rex is the object."), s(4, { "rex.age": 4, p: "address of rex" }, "An arrow, because p is a pointer. It is the same dog."), s(5, { "rex.age": 5, p: "address of rex" }, "The long way to write p->age += 1.")],
    qs: [
      q("Dog* p = &rex; How do you call bark()?", ["p.bark()", "p->bark()", "&p.bark()"], 1, "p is a pointer.", "Use the arrow on a pointer."),
      q("p->age means the same as:", ["(*p).age", "*(p.age)", "&p.age"], 0, "First go to the object, then take the member.", "The arrow does both steps at once."),
      q("p points to rex and you write p->age = 9;. What is rex.age?", ["Unchanged", "0", "9"], 2, "Is there one dog or two?", "There is only one object. The pointer leads to it.")
    ] },
  { t: "The vector class", q: "What if I do not know how many?", v: "vec",
    idea: "<code>std::vector</code> is an array that can <b>grow</b>. <code>push_back</code> adds an item at the end, <code>size()</code> tells how many there are. <code>v[i]</code> is fast but not checked. <code>v.at(i)</code> checks the index and throws an exception if it is wrong. Make vector your default list.",
    code: "std::vector<int> v = {3, 5};\nv.push_back(8);\nint n = v.size();\nv[0] = 1;\nint last = v.back();",
    trace: [s(0, { v: "3 5" }, "Two items."), s(1, { v: "3 5 8" }, "8 is added at the end. The vector grows by itself."), s(2, { v: "3 5 8", n: 3 }, "Three items now."), s(3, { v: "1 5 8", n: 3 }, "Index 0 is the first item."), s(4, { v: "1 5 8", n: 3, last: 8 }, "back() is the last item.")],
    qs: [
      q("Which call adds an item at the end?", ["v.add(4)", "v.size(4)", "v.push_back(4)"], 2, "Push it to the back.", "push_back adds one item and grows the vector."),
      q("What does v.at(99) do on a vector of 3 items?", ["Throws an exception", "Returns 0", "Adds 96 items"], 0, "at() checks the index.", "at() throws std::out_of_range, so the mistake cannot stay hidden."),
      q("What is the main difference from a built-in array?", ["A vector can only hold ints", "A vector can change its size", "A vector starts at index 1"], 1, "Think of push_back.", "Vectors grow and shrink, and they clean up their memory by themselves.")
    ] },
  { t: "Objects in a vector", q: "Am I changing the object or a copy?", v: "vecobj",
    idea: "A vector can hold objects of your own class. <code>emplace_back(...)</code> builds a new object directly in the vector. <code>push_back(d)</code> stores a <b>copy</b> of d. In a loop, <code>auto&amp;</code> lets you change the real objects, and plain <code>auto</code> only gives you copies.",
    code: "struct Dog { std::string name; int age; };\nstd::vector<Dog> dogs;\nDog rex{\"Rex\", 3};\ndogs.push_back(rex);\nrex.age = 9;\ndogs[0].age = 4;",
    trace: [s(1, { dogs: "(empty)" }, "An empty list of dogs."), s(2, { dogs: "(empty)", "rex.age": 3 }, "A separate dog."), s(3, { dogs: "Rex 3", "rex.age": 3 }, "A copy of rex goes into the vector."), s(4, { dogs: "Rex 3", "rex.age": 9 }, "Only the outside dog changes."), s(5, { dogs: "Rex 4", "rex.age": 9 }, "This changes the dog in the vector.")],
    qs: [
      q("After dogs.push_back(rex); you change rex. What happens to dogs[0]?", ["Nothing, it is a copy", "It changes too", "It is removed"], 0, "push_back copies.", "The vector owns its own copy of the object."),
      q("Which loop really makes every dog a year older?", ["for (auto d : dogs) d.age++;", "for (const auto& d : dogs) d.age++;", "for (auto& d : dogs) d.age++;"], 2, "You need the originals, and permission to change them.", "auto copies each dog, const auto& forbids changes, auto& does what you want."),
      q("You need the name of the first dog. What do you write?", ["dogs.name[0]", "dogs[0].name", "dogs->name"], 1, "First pick the dog, then the member.", "dogs[0] is a Dog, and .name is its member.")
    ] },
  { t: "Changing a vector", q: "What is in the list after each line?", v: "vecman",
    idea: "<code>begin()</code> marks the first position, and <code>begin() + 1</code> the second. <code>insert(position, value)</code> puts a value before that position. <code>erase(position)</code> removes the item there. Both shift the items behind. <code>pop_back()</code> removes the last item, and <code>clear()</code> removes them all.",
    code: "std::vector<int> v = {10, 20, 30};\nv.insert(v.begin() + 1, 15);\nv.erase(v.begin());\nv.pop_back();\nv.clear();",
    trace: [s(0, { v: "10 20 30" }, "Three items."), s(1, { v: "10 15 20 30" }, "15 goes in before index 1. The rest moves right."), s(2, { v: "15 20 30" }, "The first item is removed. The rest moves left."), s(3, { v: "15 20" }, "The last item is removed."), s(4, { v: "(empty)" }, "Everything is removed. The size is 0.")],
    qs: [
      q("v is 1 2 3. What is it after v.erase(v.begin() + 1);?", ["2 3", "1 3", "1 2"], 1, "begin() + 1 is the second item.", "The item at index 1, which is 2, is removed."),
      q("v is 1 2. What is it after v.insert(v.begin(), 0);?", ["1 2 0", "1 0 2", "0 1 2"], 2, "It goes in before the first position.", "insert places the value before the given position."),
      q("Why is inserting at the front of a big vector slow?", ["All the items behind must move", "The vector is sorted again", "The compiler checks each item"], 0, "The items sit side by side.", "Every later item shifts by one place. Adding at the end avoids that.")
    ] },
  { t: "C strings", q: "How does C++ know where the text ends?", v: "cstr",
    idea: "A <b>C string</b> is an array of <code>char</code> that ends with a hidden zero, written <code>'\\0'</code>. So \"Hi\" needs 3 chars. <code>std::strlen</code> counts up to that zero. You cannot compare C strings with <code>==</code>, because that compares addresses. Use <code>std::strcmp</code>, which gives 0 when they are equal.",
    code: 'char s[] = "Hi";\nint bytes = sizeof(s);\nint length = std::strlen(s);\ns[0] = \'h\';\nint cmp = std::strcmp(s, "hi");',
    trace: [s(0, { s: "H i \\0" }, "Two letters and the hidden end mark."), s(1, { s: "H i \\0", bytes: 3 }, "The array has 3 chars."), s(2, { s: "H i \\0", bytes: 3, length: 2 }, "strlen does not count the end mark."), s(3, { s: "h i \\0", bytes: 3, length: 2 }, "You can change single letters."), s(4, { s: "h i \\0", bytes: 3, length: 2, cmp: 0 }, "0 means: the texts are equal.")],
    qs: [
      q("How many chars does the C string \"cat\" use?", ["3", "4", "5"], 1, "Do not forget the hidden one.", "c, a, t and the end mark '\\0' make 4."),
      q("What does std::strcmp(a, b) give when the texts are equal?", ["0", "1", "true"], 0, "It reports a difference. How big is it here?", "0 means no difference. This surprises many people."),
      q("What is the usual modern replacement for C strings?", ["char*", "int[]", "std::string"], 2, "It has size() and can grow.", "std::string manages its own memory and compares with ==.")
    ] },
  { t: "The string class", q: "What can text do for itself?", v: "str",
    idea: "<code>std::string</code> is text that <b>manages itself</b>. Join with <code>+</code>, compare with <code>==</code>, and get the length with <code>size()</code>. <code>substr(start, count)</code> copies a part. <code>find</code> gives the position of a match, or <code>std::string::npos</code> if there is none.",
    code: 'std::string s = "Hello";\ns += " Iris";\nint n = s.size();\nstd::string part = s.substr(0, 4);\nauto pos = s.find("Iris");',
    trace: [s(0, { s: "Hello" }, "Text with 5 letters."), s(1, { s: "Hello Iris" }, "+= adds to the end."), s(2, { s: "Hello Iris", n: 10 }, "The space counts too: 5 + 1 + 4."), s(3, { s: "Hello Iris", n: 10, part: "Hell" }, "4 letters, starting at index 0."), s(4, { s: "Hello Iris", n: 10, part: "Hell", pos: 6 }, "Iris starts at index 6.")],
    qs: [
      q("std::string s = \"code\"; What is s.substr(1, 2)?", ["co", "ode", "od"], 2, "Start at index 1, take 2 letters.", "Index 1 is o. Two letters from there give od."),
      q("How do you check if two std::string values are equal?", ["std::strcmp(a, b) == 1", "a == b", "a.equals(b)"], 1, "The class makes it easy.", "std::string supports ==, which compares the text itself."),
      q("s.find(\"x\") returns std::string::npos. What does that mean?", ["x was not found", "x is at the start", "s is empty"], 0, "npos stands for no position.", "Always compare with npos before you use the result as a position.")
    ] }
] });

/* ---- Pictures for the second half ---- */
V.iff = rows("if (temp > 25)", [["true", "run the first block", "b g hl"], ["false", "run the else block"]]);
V.tern = flow([["age >= 18", "?"], ["true: adult", "false: minor"], ["one value"]], "condition ? value if true : value if false");
V.sw = rows("switch (day)", [["case 1:", "Monday, then break"], ["case 2:", "Tuesday, then break"], ["default:", "anything else"]]);
V.wh = rows("Which loop checks when?", [["while", "check first: 0 or more runs"], ["do ... while", "run first: 1 or more runs"], ["for", "you know how many"]]);
V.fr = flow([["i = 0", "once"], ["i < 3 ?", "check"], ["body", "run it"], ["i++", "again"]], "check, body, i++ repeat until the check fails");
V.rfr = cells(["4", "7", "1"], "for (int x : v)", "x is each item in turn", 1);
V.fn = flow([["a = 2", "b = 3"], ["add", "a + b"], ["5"]], "inputs go in, one result comes out");
V.pass = rows("How the value travels", [["int x", "a copy"], ["int& x", "the original"], ["const T& x", "the original, read only"]]);
V.over = rows("One name, picked by the types", [["print(5)", "print(int)"], ["print(2.5)", "print(double)"], ["print(\"hi\")", "print(const char*)"]]);
V.defs = rows("greet(name, times = 1)", [["greet(\"Bo\")", "times is 1"], ["greet(\"Bo\", 3)", "times is 3"]]);
V.cls = rows("Inside a class", [["data members", "what it knows: age"], ["member functions", "what it does: birthday()"], ["object", "one real thing: rex"]]);
V.ctor = flow([["A built"], ["B built"], ["~B"], ["~A"]], "destroyed in reverse order");
V.person = function () { return W(130, B(60, 8, 200, 30, ["Person"], "b g hl") + B(60, 42, 200, 36, ["name, age"], "bf") + B(60, 82, 200, 40, ["Person(name, age)", "haveBirthday(), describe()"], "bf"), "The Person class: name and age as data, a constructor, haveBirthday and describe as functions."); };
V.files = function () { return W(150, B(15, 10, 130, 44, ["dog.h", "what exists"]) + B(15, 90, 130, 44, ["dog.cpp", "how it works"]) + B(205, 50, 100, 44, ["main.cpp", "uses it"], "b g hl") + A(80, 57, 80, 88) + A(147, 32, 203, 60) , "dog.h is included by both dog.cpp and main.cpp."); };
V.link = flow([["main.cpp", "dog.cpp"], ["main.o", "dog.o"], ["one", "program"]], "compile each file alone, then link them");
V.tmpl = rows("template <typename T> T biggest(T a, T b)", [["biggest(3, 7)", "T is int"], ["biggest(2.5, 1.0)", "T is double"]]);
V.box = rows("One template, many classes", [["Box<int>", "holds an int"], ["Box<std::string>", "holds text"]]);
V.stl = rows("What the STL gives you", [["containers", "vector, map, set, list"], ["adapters", "stack, queue"], ["iterators", "positions in a container"], ["algorithms", "sort, find, count_if"]]);
V.qs = rows("Put in 1, 2, 3. What comes out?", [["stack", "3, 2, 1: last in, first out"], ["queue", "1, 2, 3: first in, first out"]]);
V.iter = function () { return W(140, B(30, 20, 56, 40, ["4"], "b g hl") + B(90, 20, 56, 40, ["7"]) + B(150, 20, 56, 40, ["1"]) + B(210, 20, 70, 40, ["(past end)"], "bf") + A(58, 108, 58, 64) + A(245, 108, 245, 64) + T(58, 126, "begin()") + T(245, 126, "end()"), "begin points to the first item, end points just past the last item."); };
V.algo = flow([["5 2 8"], ["std::sort"], ["2 5 8"]], "begin and end say which items to use");
V.fobj = rows("Something you can call", [["function", "isBig(x)"], ["function object", "a class with operator()"], ["lambda", "written on the spot"]]);
V.wfile = flow([["program"], ["ofstream", "<<"], ["notes.txt"]], "ofstream: out of the program, into the file");
V.rfile = flow([["notes.txt"], ["ifstream", "getline"], ["program"]], "ifstream: from the file, into the program");
V.exc = flow([["throw"], ["skip the rest"], ["catch"]], "jumps to the nearest matching catch");

/* ================= 5. Control flow ================= */
ESSENTIALS.push({ key: "e5", title: "Control flow", blurb: "Decisions and loops: which lines run, and how often.", levels: [
  { t: "if statements", q: "Which block runs?", v: "iff",
    idea: "<code>if</code> runs a block only when its condition is <b>true</b>. <code>else if</code> is checked only when everything above it was false. <code>else</code> catches the rest. In one chain, <b>at most one</b> block runs. Always use braces, even for a single line.",
    code: 'int temp = 18;\nstd::string advice;\nif (temp > 25) {\n  advice = "shorts";\n} else if (temp > 15) {\n  advice = "sweater";\n} else {\n  advice = "coat";\n}',
    trace: [s(0, { temp: 18 }, "It is 18 degrees."), s(2, { temp: 18, "temp > 25": "false" }, "False, so skip this block."), s(4, { temp: 18, "temp > 15": "true" }, "True, so go into this block."), s(5, { temp: 18, advice: "sweater" }, "advice is set. The else block is skipped.")],
    qs: [
      q("temp is 30. Which advice do you get in this level's code?", ["sweater", "shorts", "Both shorts and sweater"], 1, "Start at the top. Stop at the first true.", "30 > 25 is true, so the first block runs and the others are skipped."),
      q("When does an else block run?", ["Always", "After every if block", "When all the conditions above it were false"], 2, "Else means otherwise.", "else is what happens when nothing above matched."),
      q("What is wrong with if (x = 5)?", ["It stores 5 in x instead of comparing", "Nothing", "x must be a bool"], 0, "One = or two?", "x = 5 stores 5, which counts as true, so the block always runs. Write x == 5.")
    ] },
  { t: "The ternary operator", q: "Can this if be one value?", v: "tern",
    idea: "<code>condition ? a : b</code> picks <b>one of two values</b>. Read ? as <b>then</b> and : as <b>otherwise</b>. It is an expression, so you can store the result directly, even in a const. Use it for short choices. If you need steps or nesting, use if.",
    code: 'int age = 20;\nconst std::string group = age >= 18 ? "adult" : "minor";\nint a = 4, b = 9;\nint bigger = a > b ? a : b;',
    trace: [s(0, { age: 20 }, "Start with age 20."), s(1, { age: 20, group: "adult" }, "20 >= 18 is true, so take the value before the colon."), s(2, { age: 20, group: "adult", a: 4, b: 9 }, "Two numbers."), s(3, { age: 20, group: "adult", a: 4, b: 9, bigger: 9 }, "4 > 9 is false, so take the value after the colon: b.")],
    qs: [
      q("What is 3 > 5 ? 10 : 20?", ["20", "10", "false"], 0, "Is 3 > 5 true?", "The condition is false, so you get the value after the colon."),
      q("Which if does x = ok ? 1 : 0; replace?", ["if (ok) x = 0; else x = 1;", "while (ok) x = 1;", "if (ok) x = 1; else x = 0;"], 2, "First value when true.", "When ok is true x gets 1, otherwise 0."),
      q("When is a normal if the better choice?", ["For picking one of two short values", "When each branch has several steps", "Never"], 1, "Think of the reader.", "The ternary is for one short choice. Longer logic is clearer as an if.")
    ] },
  { t: "switch statements", q: "Where does it jump in, and where does it stop?", v: "sw",
    idea: "<code>switch</code> compares one value with a list of <b>cases</b> and jumps to the match. <code>break</code> leaves the switch. Without break it <b>falls through</b> into the next case. <code>default</code> handles everything else. It works with whole numbers, chars and enums, not with strings.",
    code: 'int day = 2;\nstd::string name;\nswitch (day) {\n  case 1: name = "Monday"; break;\n  case 2: name = "Tuesday"; break;\n  default: name = "Other";\n}',
    trace: [s(0, { day: 2 }, "The value to compare."), s(2, { day: 2 }, "Look for a matching case."), s(4, { day: 2, name: "Tuesday" }, "case 2 matches. Set the name, then break leaves the switch.")],
    qs: [
      q("What happens if you forget break in case 1?", ["The program stops", "Case 1 runs again", "It goes on into the code of case 2"], 2, "It is called falling through.", "Without break, the next case runs too, even though it does not match."),
      q("day is 7 in this level's code. What is name?", ["Other", "Tuesday", "Empty"], 0, "No case matches.", "default runs when no case matches."),
      q("Which value can you not use in a switch?", ["A char", "A std::string", "An enum"], 1, "It must be whole-number-like.", "switch needs an integer, char or enum. For strings, use if and else if.")
    ] },
  { t: "while loops, and which one to pick", q: "Must it run at least once?", v: "wh",
    idea: "<code>while</code> checks <b>before</b> each round, so it may run zero times. <code>do ... while</code> checks <b>after</b>, so it runs at least once, which is handy for menus and asking for input. Pick <code>for</code> when you know how many rounds. Something inside must make the condition false one day, or the loop never ends.",
    code: "int n = 3;\nwhile (n > 0) {\n  n--;\n}\nint rounds = 0;\ndo {\n  rounds++;\n} while (rounds < 0);",
    trace: [s(0, { n: 3 }, "Start at 3."), s(2, { n: 2 }, "3 > 0, so one round."), s(2, { n: 1 }, "2 > 0, another round."), s(2, { n: 0 }, "1 > 0, another round."), s(1, { n: 0 }, "0 > 0 is false. The while loop ends."), s(6, { n: 0, rounds: 1 }, "do runs its body before any check."), s(7, { n: 0, rounds: 1 }, "1 < 0 is false, so it stops after one round.")],
    qs: [
      q("Ask for a password until it is right. You must ask at least once. Which loop fits best?", ["do ... while", "while", "A for loop over numbers"], 0, "Ask first, check after.", "do ... while runs the body once before it checks."),
      q("int n = 0; while (n > 0) { n--; } How many rounds?", ["1", "0", "It never ends"], 1, "Check first.", "0 > 0 is false right away, so the body never runs."),
      q("What usually causes an endless loop?", ["Too many variables", "Using braces", "Nothing in the loop changes the condition"], 2, "What has to happen for it to stop?", "If the condition can never become false, the loop never ends.")
    ] },
  { t: "The traditional for loop", q: "How many times does it run?", v: "fr",
    idea: "<code>for (start; check; step)</code> puts all the loop control on one line. Order: <b>start</b> once, then <b>check</b>, <b>body</b>, <b>step</b>, and check again. The usual form starts at 0 and uses <code>&lt;</code>, so <code>i &lt; 3</code> gives 3 rounds: 0, 1, 2. Use it when you need the index.",
    code: "int sum = 0;\nfor (int i = 0; i < 3; i++) {\n  sum += i;\n}",
    trace: [s(0, { sum: 0 }, "Before the loop."), s(1, { sum: 0, i: 0 }, "Start: i is 0. Check: 0 < 3 is true."), s(2, { sum: 0, i: 0 }, "0 + 0 = 0."), s(1, { sum: 0, i: 1 }, "Step: i is 1. Check: true."), s(2, { sum: 1, i: 1 }, "0 + 1 = 1."), s(1, { sum: 1, i: 2 }, "Step: i is 2. Check: true."), s(2, { sum: 3, i: 2 }, "1 + 2 = 3."), s(1, { sum: 3, i: 3 }, "Step: i is 3. Check: 3 < 3 is false. The loop ends.")],
    qs: [
      q("How often does for (int i = 0; i < 5; i++) run?", ["4 times", "5 times", "6 times"], 1, "Count: 0, 1, 2, 3, 4.", "Starting at 0 with < 5 gives exactly 5 rounds."),
      q("What changes with i <= 5 instead of i < 5?", ["One round more", "One round fewer", "Nothing"], 0, "Is 5 allowed now?", "i also takes the value 5, so there are 6 rounds. On an array of 5 that is a bug."),
      q("Can you use i after the loop when it was made in for (int i = 0; ...)?", ["Yes, always", "Only if i is 0", "No, it only exists inside the loop"], 2, "Think of scope.", "i belongs to the loop and disappears when the loop ends.")
    ] },
  { t: "Range-based for loops", q: "Do I need the index at all?", v: "rfr",
    idea: "<code>for (int x : v)</code> means: <b>for each x in v</b>. There is no index, so you cannot get it wrong. x is a copy of each item. Write <code>int&amp; x</code> to change the real items, and <code>const auto&amp; x</code> to read big items without copying. It came with C++11.",
    code: "std::vector<int> v = {4, 7, 1};\nint sum = 0;\nfor (int x : v) sum += x;\nfor (int& x : v) x *= 2;",
    trace: [s(0, { v: "4 7 1" }, "Three items."), s(1, { v: "4 7 1", sum: 0 }, "Start the sum at 0."), s(2, { v: "4 7 1", sum: 12 }, "x is 4, then 7, then 1. The sum is 12."), s(3, { v: "8 14 2", sum: 12 }, "With &, x is the real item, so every item doubles.")],
    qs: [
      q("for (int x : v) x = 0; What does this do to v?", ["Sets every item to 0", "Empties v", "Nothing, x is a copy"], 2, "Is there an & ?", "x is a copy of each item, so v does not change."),
      q("Which is best for only reading a vector of long strings?", ["for (const auto& s : v)", "for (auto s : v)", "for (auto& s : v)"], 0, "No copy, no change.", "const auto& avoids copying and makes it clear you only read."),
      q("When is the traditional for loop still better?", ["When you read every item", "When you need the index itself", "When the vector is long"], 1, "Think of printing 1. Rex, 2. Fido.", "A range-based for hides the index. Use the traditional one when you need it.")
    ] }
] });

/* ================= 6. Functions ================= */
ESSENTIALS.push({ key: "e6", title: "Functions", blurb: "Write your own functions, and understand what goes in and comes out.", levels: [
  { t: "Writing functions", q: "What goes in, and what comes out?", v: "fn",
    idea: "A function has a <b>return type</b>, a <b>name</b>, <b>parameters</b> in parentheses, and a body. <code>return</code> ends the function and hands back a value. <code>void</code> means no value comes back. A function must be <b>declared</b> above the place where you call it. One function should do one job.",
    extra: "int add(int a, int b) {\n  return a + b;\n}",
    code: "int x = add(2, 3);\nint y = add(x, 10);",
    trace: [s(0, { a: 2, b: 3, x: 5 }, "a is 2 and b is 3. add returns 5, which is stored in x."), s(1, { a: 5, b: 10, x: 5, y: 15 }, "A new call, with fresh a and b. It returns 15.")],
    qs: [
      q("In int add(int a, int b), what is the first int?", ["The type of the result", "A parameter", "The name"], 0, "What comes back?", "The type before the name is the type of the value it returns."),
      q("What does void mean as a return type?", ["It returns 0", "It returns no value", "It takes no input"], 1, "Void means empty.", "A void function does something, but hands nothing back."),
      q("What happens to the lines after a return that has just run?", ["They run next", "They run twice", "They are skipped"], 2, "return ends the function.", "The function stops at once and goes back to the caller.")
    ] },
  { t: "Passing values to functions", q: "Can the function change my variable?", v: "pass",
    idea: "<b>By value</b> (<code>int x</code>): the function gets a copy. <b>By reference</b> (<code>int&amp; x</code>): it works on your variable. <b>By const reference</b> (<code>const T&amp; x</code>): no copy, but read only. Rule of thumb: small types by value, big objects by const reference, and <code>&amp;</code> only when the function should change your variable.",
    extra: "void addOneCopy(int x) { x++; }\nvoid addOneReal(int& x) { x++; }",
    code: "int n = 5;\naddOneCopy(n);\naddOneReal(n);",
    trace: [s(0, { n: 5 }, "Your variable."), s(1, { n: 5, "x (copy)": 6 }, "The copy becomes 6 and is thrown away. n is still 5."), s(2, { n: 6, x: "another name for n" }, "x is n itself, so n becomes 6.")],
    qs: [
      q("void f(int x) { x = 0; }  n is 8. What is n after f(n);?", ["0", "Unknown", "8"], 2, "Is there an & ?", "f only changes its own copy."),
      q("How should you pass a big std::vector that you only read?", ["By const reference", "By value", "By reference without const"], 0, "No copy, no change.", "const std::vector<int>& avoids the copy and promises not to change it."),
      q("What does the & in void f(int& x) mean for the caller?", ["f gets a copy", "f may change the caller's variable", "f gets the address as a number"], 1, "Reference means same variable.", "x is another name for the caller's variable, so changes are kept.")
    ] },
  { t: "Overloading functions", q: "Which version is called?", v: "over",
    idea: "<b>Overloading</b> means several functions share one name but have <b>different parameters</b>. The compiler picks the version that best matches the types you pass. A different return type alone is not enough. Use it when the functions do the same job for different types.",
    extra: 'std::string kind(int) { return "int"; }\nstd::string kind(double) { return "double"; }\nstd::string kind(int, int) { return "two ints"; }',
    code: "auto a = kind(5);\nauto b = kind(2.5);\nauto c = kind(1, 2);",
    trace: [s(0, { a: "int" }, "5 is an int, so the first version runs."), s(1, { a: "int", b: "double" }, "2.5 is a double, so the second version runs."), s(2, { a: "int", b: "double", c: "two ints" }, "Two values, so the third version runs.")],
    qs: [
      q("How does the compiler choose between overloads?", ["By the order in the file", "By the types and number of arguments", "By the return type"], 1, "What is different between the versions?", "It looks for the best match with the arguments you pass."),
      q("Can int f(int) and double f(int) exist side by side?", ["No, only the return type differs", "Yes", "Only in a class"], 0, "Would the compiler know which one f(3) means?", "The parameters are the same, so a call would be unclear. This does not compile."),
      q("When is overloading a good idea?", ["To save lines", "For functions that have nothing in common", "For the same job on different types"], 2, "What should a shared name promise?", "One name should mean one idea, like print for any type.")
    ] },
  { t: "Default arguments", q: "What if I leave one out?", v: "defs",
    idea: "A parameter can have a <b>default value</b>, used when the caller leaves it out: <code>int price(int base, int tax = 2)</code>. Defaults must be the <b>last</b> parameters. If you split a function into a header and a .cpp file, write the default <b>once</b>, in the header.",
    extra: "int price(int base, int tax = 2, int tip = 0) {\n  return base + tax + tip;\n}",
    code: "int a = price(10);\nint b = price(10, 5);\nint c = price(10, 5, 1);",
    trace: [s(0, { a: 12 }, "tax and tip use their defaults: 10 + 2 + 0."), s(1, { a: 12, b: 15 }, "tax is 5, tip uses its default: 10 + 5 + 0."), s(2, { a: 12, b: 15, c: 16 }, "Everything is given: 10 + 5 + 1.")],
    qs: [
      q("Which declaration is allowed?", ["void f(int a = 1, int b);", "void f(int a, int b = 1);", "void f(int = a, int b);"], 1, "Defaults go last.", "Once one parameter has a default, all the ones after it need a default too."),
      q("int f(int a, int b = 3) { return a * b; }  What is f(4)?", ["4", "7", "12"], 2, "b was left out.", "b is 3, so the result is 4 * 3 = 12."),
      q("Can you give tip but leave out tax in price(base, tax, tip)?", ["No, arguments are filled from left to right", "Yes, with price(10, , 1)", "Yes, C++ guesses"], 0, "Which parameter gets the second argument?", "You can only leave out arguments at the end.")
    ] }
] });

/* ================= 7. Your own classes ================= */
ESSENTIALS.push({ key: "e7", title: "Your own classes", blurb: "From one small class to a program with several files.", levels: [
  { t: "Data members and member functions", q: "What does it know, and what can it do?", v: "cls",
    idea: "A class has <b>data members</b>, which are what an object knows, and <b>member functions</b>, which are what it can do. Each object has its own data, and they all share the same functions. Keep the data <code>private</code> and offer <code>public</code> functions. A function that only reads is marked <code>const</code>.",
    extra: "class Counter {\npublic:\n  void add() { value++; }\n  int get() const { return value; }\nprivate:\n  int value = 0;\n};",
    code: "Counter a;\nCounter b;\na.add();\na.add();\nb.add();",
    trace: [s(0, { "a.value": 0 }, "The first object, with its own value."), s(1, { "a.value": 0, "b.value": 0 }, "The second object, with its own value."), s(2, { "a.value": 1, "b.value": 0 }, "add() works on a."), s(3, { "a.value": 2, "b.value": 0 }, "Again on a."), s(4, { "a.value": 2, "b.value": 1 }, "The same function, now working on b.")],
    qs: [
      q("In Counter, which part is a data member?", ["add()", "get()", "value"], 2, "Which one stores something?", "value stores data. add and get are member functions."),
      q("Why is value private?", ["So it can only change through add()", "So it uses less memory", "So get() cannot read it"], 0, "Who is allowed to touch it?", "Private data can only be changed by the class's own functions, which keeps it correct."),
      q("a.add() is called. Does b change?", ["Yes, they share value", "No, each object has its own value", "Only if b was made first"], 1, "How many value boxes are there?", "Two objects, two separate values.")
    ] },
  { t: "Constructors and destructors in order", q: "Who is destroyed first?", v: "ctor",
    idea: "The <b>constructor</b> has the class's name and no return type. It sets up the object. The <b>destructor</b>, <code>~Name()</code>, runs when the object's life ends. Local objects are destroyed in <b>reverse order</b>: the last one created goes first, like a stack of plates.",
    extra: 'std::string out;\nstruct Item {\n  char id;\n  Item(char c) : id(c) { out += "+"; out += id; out += " "; }\n  ~Item() { out += "-"; out += id; out += " "; }\n};',
    code: "{\n  Item a('A');\n  Item b('B');\n}",
    trace: [s(1, { out: "+A" }, "A is built."), s(2, { out: "+A +B" }, "B is built."), s(3, { out: "+A +B -B -A" }, "The block ends. B goes first, then A.")],
    qs: [
      q("What is the return type of a constructor?", ["void", "It has none", "The class type"], 1, "Look at how it is written.", "A constructor has no return type at all, not even void."),
      q("You create x, then y, then z in a block. Which is destroyed first?", ["z", "x", "All at the same moment"], 0, "Reverse order.", "The last one created is destroyed first."),
      q("When do you need to write your own destructor?", ["Always", "When the class has an int", "When the object holds something that must be released by hand"], 2, "Do std::string and std::vector clean up by themselves?", "Members like string and vector clean up by themselves. Only raw resources need your help.")
    ] },
  { t: "Create a person", q: "Can I build a whole class myself?", v: "person",
    idea: "Build a class in four steps. <b>1.</b> What does it know? A name and an age. <b>2.</b> Make that data private. <b>3.</b> Write a constructor that sets it. <b>4.</b> Add what it can do. Try typing this one yourself on godbolt.org: building it once teaches more than reading it three times.",
    extra: 'class Person {\npublic:\n  Person(std::string n, int a) : name(n), age(a) {}\n  void haveBirthday() { age++; }\n  std::string describe() const {\n    return name + ", " + std::to_string(age);\n  }\nprivate:\n  std::string name;\n  int age;\n};',
    code: 'Person p("Ada", 36);\np.haveBirthday();\nstd::string text = p.describe();',
    trace: [s(0, { "p.name": "Ada", "p.age": 36 }, "The constructor fills in both members."), s(1, { "p.name": "Ada", "p.age": 37 }, "One year older."), s(2, { "p.name": "Ada", "p.age": 37, text: "Ada, 37" }, "describe builds a text and changes nothing.")],
    qs: [
      q("What does : name(n), age(a) do?", ["It calls two other functions", "It checks the values", "It sets the members before the body runs"], 2, "It is the initializer list.", "The members are built directly with these values."),
      q("Why is describe() marked const?", ["It only reads the person", "It returns a constant", "It runs once"], 0, "Does it change name or age?", "const promises that calling it does not change the object."),
      q("Outside the class, you write p.age = -5;. What happens?", ["age becomes -5", "The compiler refuses it", "The program crashes"], 1, "Is age public?", "age is private, so outside code cannot touch it. That protects the data.")
    ] },
  { t: "Header and implementation files", q: "What goes in .h, and what in .cpp?", v: "files",
    idea: "The <b>header</b> (<code>.h</code>) says <b>what</b> exists: the class and its function declarations. The <b>implementation file</b> (<code>.cpp</code>) says <b>how</b> it works. <code>Dog::bark</code> means: the bark that belongs to Dog. <code>#pragma once</code> at the top stops the header being included twice in one file.",
    code: '// dog.h\n#pragma once\n#include <string>\nclass Dog {\npublic:\n  std::string bark() const;\n};\n\n// dog.cpp\n#include "dog.h"\nstd::string Dog::bark() const {\n  return "Woof";\n}',
    qs: [
      q("What does Dog:: mean in std::string Dog::bark() const?", ["bark belongs to the class Dog", "bark is static", "bark returns a Dog"], 0, ":: means inside of.", "It tells the compiler which class this function belongs to."),
      q("Someone wants to know what a Dog can do. Which file is quickest to read?", ["dog.cpp", "main.cpp", "dog.h"], 2, "What or how?", "The header lists everything the class offers, without the details."),
      q("What is the difference between #include \"dog.h\" and #include <string>?", ["None", "Quotes are for your own files, angle brackets for libraries", "Quotes are for text files"], 1, "Who wrote the file?", "With quotes, the compiler looks in your project first.")
    ] },
  { t: "Working with several source files", q: "How do the pieces become one program?", v: "link",
    idea: "Each <code>.cpp</code> file is compiled <b>alone</b> into an object file. Then the <b>linker</b> joins them into one program. You include headers, never .cpp files. The error <b>undefined reference</b> comes from the linker: something was declared but its code was not found. Often a .cpp file is missing from the build.",
    code: '// main.cpp\n#include <iostream>\n#include "dog.h"\n\nint main() {\n  Dog d;\n  std::cout << d.bark();\n}\n\n// Build both files together:\n// g++ main.cpp dog.cpp -o app',
    qs: [
      q("You see: undefined reference to Dog::bark(). What is the likely cause?", ["A missing semicolon", "dog.cpp was not part of the build", "The header is missing"], 1, "The declaration was found, the code was not.", "The linker could not find the body of bark, which is in dog.cpp."),
      q("Which file should main.cpp include?", ["dog.cpp", "Both", "dog.h"], 2, "It only needs to know what exists.", "Include the header. The linker brings in the code from dog.cpp."),
      q("Why split a program into several files?", ["Easier to find things, and only changed files are compiled again", "C++ limits the length of a file", "The program runs faster"], 0, "Think of a project with 500 classes.", "Smaller files are easier to read, share and rebuild.")
    ] },
  { t: "Overloading operators", q: "How can std::cout print my class?", v: "op",
    idea: "You can teach operators to work with your class. <code>operator==</code> compares two objects. <code>operator&lt;&lt;</code> prints one. The print operator takes the stream by reference and <b>returns it</b>, so you can chain: <code>cout &lt;&lt; a &lt;&lt; b</code>. It is a free function, because the left side is the stream, not your class.",
    extra: 'struct Point { int x; int y; };\n\nPoint operator+(Point a, Point b) {\n  return {a.x + b.x, a.y + b.y};\n}\nbool operator==(Point a, Point b) {\n  return a.x == b.x && a.y == b.y;\n}\nstd::ostream& operator<<(std::ostream& os, Point p) {\n  return os << "(" << p.x << ", " << p.y << ")";\n}',
    code: "Point a{1, 2};\nPoint b{3, 4};\nPoint c = a + b;\nbool same = (a == b);\nstd::cout << c;",
    trace: [s(0, { a: "(1, 2)" }, "The first point."), s(1, { a: "(1, 2)", b: "(3, 4)" }, "The second point."), s(2, { a: "(1, 2)", b: "(3, 4)", c: "(4, 6)" }, "Calls operator+: x with x, y with y."), s(3, { a: "(1, 2)", b: "(3, 4)", c: "(4, 6)", same: "false" }, "Calls operator==."), s(4, { a: "(1, 2)", b: "(3, 4)", c: "(4, 6)", same: "false", screen: "(4, 6)" }, "Calls operator<<.")],
    qs: [
      q("Why does operator<< return the stream?", ["So the output is saved", "The compiler ignores it", "So that you can chain several <<"], 2, "Look at cout << a << b.", "The result of cout << a is the stream again, ready for << b."),
      q("What does a == b call for two Points?", ["operator==(a, b)", "a.equals(b)", "std::strcmp(a, b)"], 0, "Operators are functions.", "The compiler turns it into a call to your operator== function."),
      q("Which overload would confuse readers?", ["+ that adds two prices", "+ that deletes an item", "== that compares two dates"], 1, "Would you guess what it does?", "Operators should do what people expect from the symbol.")
    ] },
  { t: "Inheritance and polymorphism", q: "One list, different behaviour?", v: "virt",
    idea: "A <b>derived</b> class gets everything from its <b>base</b> class and can add or replace parts. With <code>virtual</code> functions, a base pointer calls the version of the <b>real object</b>. So one list can hold different kinds. The base class needs a <b>virtual destructor</b>, so that deleting through it cleans up correctly.",
    extra: 'struct Animal {\n  virtual ~Animal() = default;\n  virtual std::string sound() const { return "..."; }\n};\nstruct Dog : Animal {\n  std::string sound() const override { return "Woof"; }\n};\nstruct Cat : Animal {\n  std::string sound() const override { return "Meow"; }\n};',
    code: 'std::vector<std::unique_ptr<Animal>> zoo;\nzoo.push_back(std::make_unique<Dog>());\nzoo.push_back(std::make_unique<Cat>());\nstd::string all;\nfor (const auto& a : zoo) all += a->sound() + " ";',
    trace: [s(0, { zoo: "(empty)" }, "A list of pointers to any kind of Animal."), s(1, { zoo: "Dog" }, "A Dog is an Animal, so it fits."), s(2, { zoo: "Dog, Cat" }, "So does a Cat."), s(3, { zoo: "Dog, Cat", all: "" }, "Empty text."), s(4, { zoo: "Dog, Cat", all: "Woof Meow" }, "The same call, sound(), runs a different version for each object.")],
    qs: [
      q("Why does a->sound() give Woof for the first item?", ["Animal always says Woof", "sound is virtual and the real object is a Dog", "The vector sorts them"], 1, "What is the real type behind the pointer?", "A virtual call uses the version of the real object."),
      q("What does override do?", ["It asks the compiler to check that a base function is really replaced", "It makes the function faster", "It hides the function"], 0, "What if you misspell the name?", "If nothing matches in the base class, you get an error instead of a silent bug."),
      q("Why use pointers instead of std::vector<Animal>?", ["Pointers are always faster", "Animal cannot be stored", "Storing a Dog as an Animal copies only the Animal part"], 2, "The slot is only big enough for an Animal.", "This is called slicing: the Dog part is cut off. Pointers keep the whole object.")
    ] }
] });

/* ================= 8. Templates and the STL ================= */
ESSENTIALS.push({ key: "e8", title: "Templates and the STL", blurb: "Code that works for any type, and the ready-made tools built with it.", levels: [
  { t: "Templates and template functions", q: "How can one function fit every type?", v: "tmpl",
    idea: "A <b>template</b> is a pattern for code. <code>T</code> stands for a type that is filled in later. When you call <code>biggest(3, 7)</code>, the compiler writes a version with T = int. This happens while compiling, so it costs no time when the program runs. Template code normally lives in the <b>header</b>.",
    extra: "template <typename T>\nT biggest(T a, T b) {\n  return a > b ? a : b;\n}",
    code: "int i = biggest(3, 7);\ndouble d = biggest(2.5, 1.0);\ndouble m = biggest<double>(3, 4.5);",
    trace: [s(0, { T: "int", i: 7 }, "The compiler makes a version for int."), s(1, { T: "double", i: 7, d: 2.5 }, "Another version, for double."), s(2, { T: "double", i: 7, d: 2.5, m: 4.5 }, "3 and 4.5 have different types, so you say which T you want.")],
    qs: [
      q("What is T in template <typename T>?", ["A variable", "A stand-in for a type", "A class named T"], 1, "It is filled in later.", "T is replaced by a real type, such as int, when you use the template."),
      q("When does the compiler create the int version?", ["When you use the template with int", "When the program runs", "As soon as the template is written"], 0, "Only when it is needed.", "Each version is made at compile time, for the types you really use."),
      q("Why does biggest(3, 4.5) not compile?", ["Templates only work with int", "4.5 is too big", "T cannot be both int and double"], 2, "Both parameters use the same T.", "Give T yourself: biggest<double>(3, 4.5).")
    ] },
  { t: "Template classes", q: "How does vector<int> work?", v: "box",
    idea: "A class can be a template too. <code>Box&lt;int&gt;</code> and <code>Box&lt;std::string&gt;</code> come from the same pattern, but they are <b>two different types</b>. You know this already: <code>std::vector&lt;int&gt;</code> is a template class. The type goes between the angle brackets.",
    extra: "template <typename T>\nclass Box {\npublic:\n  Box(T v) : value(v) {}\n  T get() const { return value; }\nprivate:\n  T value;\n};",
    code: 'Box<int> a(5);\nBox<std::string> b("hi");\nint x = a.get();\nstd::string y = b.get();',
    trace: [s(0, { "a.value": 5 }, "A Box made for int."), s(1, { "a.value": 5, "b.value": "hi" }, "A Box made for text."), s(2, { "a.value": 5, "b.value": "hi", x: 5 }, "get() returns an int here."), s(3, { "a.value": 5, "b.value": "hi", x: 5, y: "hi" }, "get() returns a string here.")],
    qs: [
      q("Are Box<int> and Box<double> the same type?", ["Yes", "Only if they hold the same value", "No, they are two different types"], 2, "The compiler writes a class for each.", "Each choice of T makes a separate class."),
      q("Which of these is a template class you already use?", ["std::vector<int>", "int", "main"], 0, "Look for the angle brackets.", "vector is a template. int fills in its T."),
      q("What does get() return in Box<std::string>?", ["An int", "A std::string", "T, as text"], 1, "Replace T with std::string.", "Everywhere the pattern says T, this version has std::string.")
    ] },
  { t: "The STL: containers and adapters", q: "Which container fits the job?", v: "stl",
    idea: "The <b>STL</b> is the part of the standard library with containers, iterators and algorithms. <code>vector</code>: a list, and your default. <code>map</code>: look up a value by key, sorted. <code>set</code>: each value once, sorted. <b>Adapters</b> like <code>stack</code> and <code>queue</code> wrap a container and allow only a few actions.",
    code: 'std::map<std::string, int> age;\nage["Rex"] = 4;\nage["Bo"] = 2;\nstd::set<int> s = {5, 1, 5};\nint n = s.size();',
    trace: [s(0, { age: "(empty)" }, "A map from names to ages."), s(1, { age: "Rex: 4" }, "Store 4 under the key Rex."), s(2, { age: "Bo: 2, Rex: 4" }, "A map keeps its keys sorted."), s(3, { age: "Bo: 2, Rex: 4", s: "1 5" }, "A set keeps each value once, sorted."), s(4, { age: "Bo: 2, Rex: 4", s: "1 5", n: 2 }, "Two different values.")],
    qs: [
      q("You want to find a phone number by name. Which container?", ["std::map", "std::vector", "std::stack"], 0, "Key and value.", "A map links each name, the key, to a number, the value."),
      q("You want a list without duplicates. Which container?", ["std::queue", "std::set", "std::vector"], 1, "Each value once.", "A set ignores a value that is already there."),
      q("What makes std::stack an adapter?", ["It is faster", "It can hold any type", "It wraps another container and limits what you can do"], 2, "Think of a power plug adapter.", "It uses a container inside, and only offers push, pop, top and a few more.")
    ] },
  { t: "Queues and stacks", q: "Who comes out first?", v: "qs",
    idea: "A <b>stack</b> is last in, first out, like plates. Look with <code>top()</code>. A <b>queue</b> is first in, first out, like a line in a shop. Look with <code>front()</code>. Both add with <code>push</code> and remove with <code>pop</code>. Careful: <code>pop()</code> returns <b>nothing</b>, so read first. Never pop an empty one.",
    code: "std::stack<int> st;\nst.push(1); st.push(2);\nint a = st.top();\nst.pop();\nstd::queue<int> qu;\nqu.push(1); qu.push(2);\nint b = qu.front();\nqu.pop();",
    trace: [s(0, { st: "(empty)" }, "An empty stack."), s(1, { st: "1 2" }, "2 is on top."), s(2, { st: "1 2", a: 2 }, "Look at the top. It stays there."), s(3, { st: "1", a: 2 }, "Remove the top."), s(4, { st: "1", a: 2, qu: "(empty)" }, "An empty queue."), s(5, { st: "1", a: 2, qu: "1 2" }, "1 is at the front."), s(6, { st: "1", a: 2, qu: "1 2", b: 1 }, "Look at the front: the oldest item."), s(7, { st: "1", a: 2, qu: "2", b: 1 }, "Remove the front.")],
    qs: [
      q("Push 1, 2, 3 on a stack. What is top()?", ["1", "3", "2"], 1, "Last in, first out.", "3 was added last, so it is on top."),
      q("Which one fits a print waiting list?", ["A queue", "A stack", "Neither"], 0, "First come, first served.", "The job that came first should be printed first."),
      q("Why does int x = st.pop(); not compile?", ["pop needs a number", "The stack is empty", "pop returns nothing"], 2, "How do you read the value?", "Read it with top() first, then call pop() to remove it.")
    ] },
  { t: "Iterators", q: "Where am I in the container?", v: "iter",
    idea: "An <b>iterator</b> marks a position in a container. <code>*it</code> gives the item there and <code>++it</code> moves on. <code>begin()</code> is the first item. <code>end()</code> is <b>one past the last</b>, so never read it. Iterators work the same for every container. After a vector grows or erases, old iterators may be invalid.",
    code: "std::vector<int> v = {4, 7, 1};\nauto it = v.begin();\nint a = *it;\n++it;\n*it = 9;\nbool atEnd = (it == v.end());",
    trace: [s(0, { v: "4 7 1" }, "Three items."), s(1, { v: "4 7 1", it: "at index 0" }, "it marks the first item."), s(2, { v: "4 7 1", it: "at index 0", a: 4 }, "Read the item at that position."), s(3, { v: "4 7 1", it: "at index 1", a: 4 }, "Move one forward."), s(4, { v: "4 9 1", it: "at index 1", a: 4 }, "Change the item at that position."), s(5, { v: "4 9 1", it: "at index 1", a: 4, atEnd: "false" }, "Not past the last item yet.")],
    qs: [
      q("What does *it do?", ["Moves to the next item", "Multiplies the item", "Gives the item at that position"], 2, "It is like a pointer.", "The star means: the item here."),
      q("What does v.end() point to?", ["Just past the last item", "The last item", "The first item"], 0, "One further than you may think.", "end() is a stop sign, not an item. Reading it is a bug."),
      q("Why do algorithms use iterators and not indexes?", ["Indexes are slower", "Iterators work for every container, even ones without indexes", "Iterators are shorter to type"], 1, "Does a std::list have v[2]?", "map, set and list have no index by position, but they all have iterators.")
    ] },
  { t: "Algorithms", q: "Has somebody already written this loop?", v: "algo",
    idea: "<code>&lt;algorithm&gt;</code> has ready-made loops: <code>sort</code>, <code>find</code>, <code>count</code>, <code>max_element</code>. <code>&lt;numeric&gt;</code> has <code>accumulate</code> for sums. You pass <b>begin and end</b> to say which items. <code>find</code> returns an iterator, or <code>end()</code> if nothing was found. A named algorithm says what a loop is for.",
    code: "std::vector<int> v = {5, 2, 8, 2};\nstd::sort(v.begin(), v.end());\nint twos = std::count(v.begin(), v.end(), 2);\nint sum = std::accumulate(v.begin(), v.end(), 0);\nbool has7 = std::find(v.begin(), v.end(), 7) != v.end();",
    trace: [s(0, { v: "5 2 8 2" }, "Not sorted."), s(1, { v: "2 2 5 8" }, "sort changes the vector itself."), s(2, { v: "2 2 5 8", twos: 2 }, "2 appears twice."), s(3, { v: "2 2 5 8", twos: 2, sum: 17 }, "Start at 0 and add everything."), s(4, { v: "2 2 5 8", twos: 2, sum: 17, has7: "false" }, "find returned end(), so there is no 7.")],
    qs: [
      q("What does std::find return when the value is not there?", ["The end iterator", "-1", "0"], 0, "It must return a position.", "Always compare the result with end() before you use it."),
      q("Does std::sort return a new, sorted vector?", ["Yes", "No, it sorts the items in place", "Only for ints"], 1, "Look at the trace.", "sort moves the items inside the container you give it."),
      q("Why prefer std::count to your own loop?", ["Loops are not allowed", "It uses no memory", "It is shorter, tested, and its name says what it does"], 2, "Think of the reader.", "Less code to get wrong, and the purpose is clear at a glance.")
    ] },
  { t: "Function objects and lambdas", q: "Can I hand over a rule?", v: "fobj",
    idea: "A <b>function object</b> is an object you can call like a function, because its class defines <code>operator()</code>. It can remember data. A <b>lambda</b> is a short way to write one on the spot: <code>[](int x) { return x &gt; 3; }</code>. The square brackets list outside variables it may use. Algorithms take them as rules.",
    extra: "struct BiggerThan {\n  int limit;\n  bool operator()(int x) const { return x > limit; }\n};",
    code: "std::vector<int> v = {1, 5, 9};\nBiggerThan big{4};\nbool yes = big(5);\nint a = std::count_if(v.begin(), v.end(), big);\nint min = 6;\nint b = std::count_if(v.begin(), v.end(), [min](int x) { return x > min; });",
    trace: [s(0, { v: "1 5 9" }, "Three numbers."), s(1, { v: "1 5 9", "big.limit": 4 }, "An object that remembers the limit 4."), s(2, { v: "1 5 9", "big.limit": 4, yes: "true" }, "Called like a function: 5 > 4."), s(3, { v: "1 5 9", "big.limit": 4, yes: "true", a: 2 }, "count_if asks big about each item: 5 and 9 pass."), s(4, { v: "1 5 9", "big.limit": 4, yes: "true", a: 2, min: 6 }, "A normal variable."), s(5, { v: "1 5 9", "big.limit": 4, yes: "true", a: 2, min: 6, b: 1 }, "The lambda takes a copy of min. Only 9 is bigger than 6.")],
    qs: [
      q("What makes a class callable like a function?", ["A static member", "It defines operator()", "It has a constructor"], 1, "Which operator looks like a call?", "big(5) calls big.operator()(5)."),
      q("What does [min] at the start of a lambda do?", ["It creates an array", "It names the lambda", "It lets the lambda use a copy of min"], 2, "It is called the capture.", "The brackets list the outside variables that the lambda may use."),
      q("What does std::count_if need besides begin and end?", ["A rule that says yes or no for each item", "A sorted vector", "A number to count"], 0, "Count if ... what?", "The rule is any callable that returns true or false.")
    ] }
] });

/* ================= 9. Files and errors ================= */
ESSENTIALS.push({ key: "e9", title: "Files and errors", blurb: "Save text, read it back, and handle what goes wrong.", levels: [
  { t: "Writing to a text file", q: "Does this erase my file?", v: "wfile",
    idea: "<code>#include &lt;fstream&gt;</code> gives you files. <code>std::ofstream</code> <b>writes</b>: o for output. It works like <code>std::cout</code>. Opening a file for writing creates it, and <b>erases</b> what was in it. To add at the end instead, open it with <code>std::ios::app</code>. The file closes by itself when the object's life ends.",
    code: '{\n  std::ofstream out("notes.txt");\n  out << "milk\\n";\n}\n{\n  std::ofstream more("notes.txt", std::ios::app);\n  more << "eggs\\n";\n}',
    trace: [s(1, { "notes.txt": "(empty)" }, "The file is created, or emptied if it was there."), s(2, { "notes.txt": "milk" }, "Write one line. \\n ends the line."), s(3, { "notes.txt": "milk" }, "out goes away, so the file is closed."), s(5, { "notes.txt": "milk" }, "Opened with app: the old text stays."), s(6, { "notes.txt": "milk, eggs" }, "The new line is added at the end.")],
    qs: [
      q("Which type writes to a file?", ["std::ifstream", "std::cin", "std::ofstream"], 2, "o for output.", "ofstream sends data out of the program into a file."),
      q("notes.txt has 100 lines. You open it with std::ofstream out(\"notes.txt\");. What happens?", ["The old text is erased", "New text is added at the end", "It fails to open"], 0, "What is the default?", "Without std::ios::app, opening for writing empties the file."),
      q("Why is there no out.close() in the code?", ["It is a mistake", "The destructor closes the file", "Files never need closing"], 1, "What happens at the closing brace?", "This is RAII: when the object goes away, it closes its file.")
    ] },
  { t: "Reading a text file", q: "Did the file really open?", v: "rfile",
    idea: "<code>std::ifstream</code> <b>reads</b>: i for input. Unlike writing, the file must already exist, so <b>check</b> with <code>if (!in)</code>. <code>std::getline(in, line)</code> reads one line and stops being true at the end, so it fits in a while loop. <code>in &gt;&gt; word</code> reads one word at a time.",
    code: 'std::ifstream in("notes.txt");   // holds: milk, eggs\nif (!in) return 1;\nstd::string line;\nint count = 0;\nwhile (std::getline(in, line)) {\n  count++;\n}',
    trace: [s(0, { in: "open" }, "Open an existing file for reading."), s(1, { in: "open" }, "It opened, so go on."), s(3, { in: "open", count: 0 }, "Ready to count lines."), s(4, { in: "open", line: "milk", count: 0 }, "The first line is read."), s(5, { in: "open", line: "milk", count: 1 }, "One line."), s(4, { in: "open", line: "eggs", count: 1 }, "The second line is read."), s(5, { in: "open", line: "eggs", count: 2 }, "Two lines."), s(4, { in: "at the end", count: 2 }, "Nothing left to read, so the loop ends.")],
    qs: [
      q("What happens if ifstream opens a file that does not exist?", ["It creates the file", "It fails, and if (!in) is true", "The program always crashes"], 1, "Reading needs something to read.", "The stream goes into a failed state. Check it before reading."),
      q("What does std::getline read?", ["One whole line", "One word", "The whole file"], 0, "Look at its name.", "It reads up to the end of the line, spaces included."),
      q("Opening for reading or writing: which one can destroy the old content?", ["Reading", "Both", "Writing"], 2, "ifstream or ofstream?", "ofstream empties the file by default. ifstream never changes it.")
    ] },
  { t: "Exception handling", q: "Where does the program jump to?", v: "exc",
    idea: "When a function cannot do its job, it can <code>throw</code> an <b>exception</b>. The normal flow stops and the program jumps to the nearest matching <code>catch</code>. On the way, local objects are destroyed properly. Catch by <code>const std::exception&amp;</code>, and read the message with <code>what()</code>. If nobody catches it, the program ends.",
    extra: 'int divide(int a, int b) {\n  if (b == 0) throw std::invalid_argument("divide by zero");\n  return a / b;\n}',
    code: 'std::string msg = "ok";\ntry {\n  int x = divide(8, 2);\n  int y = divide(8, 0);\n  msg = "never reached";\n} catch (const std::exception& e) {\n  msg = e.what();\n}',
    trace: [s(0, { msg: "ok" }, "Before anything goes wrong."), s(2, { msg: "ok", x: 4 }, "This works: 8 / 2 = 4."), s(3, { msg: "ok", x: 4 }, "divide throws. Line 5 is skipped."), s(5, { msg: "ok", e: "invalid_argument" }, "The matching catch takes over. x is gone."), s(6, { msg: "divide by zero", e: "invalid_argument" }, "what() gives the message.")],
    qs: [
      q("After a throw inside try, which code runs next?", ["The matching catch block", "The next line in try", "main starts again"], 0, "It jumps.", "The rest of the try block is skipped."),
      q("What happens to an exception that nobody catches?", ["It is ignored", "It becomes a 0", "The program is ended"], 2, "It has nowhere to go.", "C++ calls std::terminate, which stops the program."),
      q("When is an exception a good choice?", ["To leave a normal loop", "When a function cannot do its job, like a missing file", "For every if"], 1, "Exceptions are for exceptional cases.", "Use them for real failures. Use if and return for normal decisions.")
    ] }
] });
})();

/* Every topic from the course outline, in order, with the levels that cover it. Shown on the topic checklist. */
var TOPICS = [
  ["Start", [["Anatomy of C++", "e1-0"], ["Functions, first look", "e1-0"], ["Statements and expressions", "e1-1"], ["Identifiers", "e1-1"], ["Elements of object-oriented programming", "e1-2"], ["C++ standard library", "e1-3"], ["Modern C++ vs before", "e1-3"]]],
  ["Types", [["Data types", "e2-0"], ["Integer types", "e2-1"], ["Floating point types", "e2-2"], ["Variables", "e2-0"], ["Qualifiers", "e2-3"], ["Type aliases", "e2-4"], ["Enumerations", "e2-4"], ["Structures", "e2-5"], ["Type casting", "e2-6"], ["Type inference with auto", "e2-7"]]],
  ["Expressions", [["Expressions", "e3-0"], ["Operators", "e3-0"], ["Operator precedence", "e3-1"], ["Increment and decrement operators", "e3-2"], ["Preprocessor directives", "e1-4"], ["Constants", "e2-3"], ["Calculating an average", "e3-3"]]],
  ["Arrays, pointers and strings", [["Arrays", "e4-0"], ["Pointers", "e4-1"], ["Objects with pointers", "e4-2"], ["Vector class", "e4-3"], ["Objects with vectors", "e4-4"], ["Vector manipulation", "e4-5"], ["C strings", "e4-6"], ["String class", "e4-7"]]],
  ["Control flow", [["if statements", "e5-0"], ["Ternary conditional operator", "e5-1"], ["switch statements", "e5-2"], ["while loops", "e5-3"], ["Selecting the right while loop", "e5-3"], ["Traditional for loop", "e5-4"], ["Range-based for loops", "e5-5"]]],
  ["Functions", [["Functions", "e6-0"], ["Passing values to functions", "e6-1"], ["Writing functions", "e6-0"], ["Overloading functions", "e6-2"], ["Default arguments", "e6-3"]]],
  ["Classes", [["Overview of classes and objects", "1"], ["Data members", "e7-0"], ["Function members", "e7-0"], ["Constructors and destructors", "e7-1"], ["Classes", "c3-0"], ["Header and implementation files", "e7-3"], ["Working with several source files", "e7-4"], ["Operator overloading", "e7-5"], ["Inheritance and polymorphism", "e7-6"], ["Create a person", "e7-2"]]],
  ["Templates and the STL", [["Understanding templates", "e8-0"], ["Template functions", "e8-0"], ["Template classes", "e8-1"], ["The STL", "e8-2"], ["Containers and adapters", "e8-2"], ["Queues and stacks", "e8-3"], ["Iterators", "e8-4"], ["Algorithms", "e8-5"], ["Function objects", "e8-6"]]],
  ["Files and errors", [["Working with files", "e9-0"], ["Opening a text file for writing", "e9-0"], ["Opening a text file for reading", "e9-1"], ["Exception handling", "e9-2"]]]
];
