export const CODE_LANGUAGES = [
  {
    id: "javascript",
    label: "JavaScript",
    monaco: "javascript",
    boilerplate: `/**
 * @param {string} input - stdin content (if any)
 * @returns {void}
 */
function solve(input) {
  // Write your solution here
}

// Read stdin when the platform provides input
const fs = require("fs");
const input = fs.readFileSync(0, "utf8").trim();
solve(input);
`,
  },
  {
    id: "python",
    label: "Python 3",
    monaco: "python",
    boilerplate: `import sys

def solve(data: str) -> None:
    # Write your solution here
    pass

if __name__ == "__main__":
    data = sys.stdin.read().strip()
    solve(data)
`,
  },
  {
    id: "java",
    label: "Java",
    monaco: "java",
    boilerplate: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        StringBuilder input = new StringBuilder();
        while (scanner.hasNextLine()) {
            if (input.length() > 0) input.append("\\n");
            input.append(scanner.nextLine());
        }
        solve(input.toString());
        scanner.close();
    }

    static void solve(String data) {
        // Write your solution here
    }
}
`,
  },
  {
    id: "cpp",
    label: "C++",
    monaco: "cpp",
    boilerplate: [
      "#include <iostream>",
      "#include <string>",
      "using namespace std;",
      "",
      "int main() {",
      "    ios::sync_with_stdio(false);",
      "    cin.tie(nullptr);",
      "",
      "    // Read stdin (if test cases provide input)",
      "    string input, line;",
      "    while (getline(cin, line)) {",
      "        if (!input.empty()) input += '\\n';",
      "        input += line;",
      "    }",
      "",
      "    // Write your solution here",
      "",
      "    return 0;",
      "}",
      "",
    ].join("\n"),
  },
];

export function getLanguageById(languageId) {
  return CODE_LANGUAGES.find((lang) => lang.id === languageId) || CODE_LANGUAGES[0];
}

export function getBoilerplate(languageId) {
  return getLanguageById(languageId).boilerplate;
}

export function getEffectiveTestCases(question) {
  if (question.testCases?.length) {
    const withOutput = question.testCases.filter((tc) => tc.output?.trim());
    if (withOutput.length) return withOutput;
  }
  if (question.correctAnswer?.trim()) {
    return [{ input: "", output: question.correctAnswer.trim() }];
  }
  return [];
}
