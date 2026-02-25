export const LANGUAGE_VERSIONS = {
    python: "3.10.0",
    c: "C17",

};

export const CODE_SNIPPETS = {

    python: `\ndef greet(name):\n\tprint("Hello, " + name + "!")\n\ngreet("Alex")\n`,
    c: `\n#include <stdio.h>\n\nvoid greet(const char* name) {\n\tprintf("Hello, %s!\\n", name);\n}\n\nint main() {\n\tgreet("Alex");\n\treturn 0;\n}\n`,
};