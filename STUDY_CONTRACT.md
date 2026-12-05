# Study Contract: Mastery before progression

## Rules
1. **Never advance before PASS.** Only one active day; a calendar deadline does not unlock new content.
2. Each day includes a concept/build task and **one Java DSA problem**. Both are mandatory.
3. Definitions in English, explanations and intuitive examples in Hinglish, code in English.
4. Every submission includes original Java source, explanation, actual test evidence, ≥3 DSA edge cases, complexity analysis, and one concept pitfall.
5. If incomplete or wrong: review verdict **NEEDS_REVISION**. Fix and resubmit the *same day*.
6. PASS only when there is no blocking correctness issue and the review score is at least 80/100.
7. Do not copy solutions. Use official references and write original code.

## Rubric
- Correctness: 40
- Tests and edge cases: 20
- Explanation: 15
- Maintainability: 15
- Complexity, alternatives and tradeoffs: 10

## Review process
`NOT_SUBMITTED -> SUBMITTED -> NEEDS_REVISION -> SUBMITTED -> PASS`

For each day, create a branch `day-XXX/attempt`. Open a pull request with the relevant concept notes, Java implementation, tests and actual output. Request review in chat, or link the PR. No next lesson until the reviewer explicitly grants PASS. Automation checks sequence but cannot replace the review of design/logic.

## Completion checks
- Concept definition (English) and explanation (Hinglish)
- Implemented or diagrammed concept
- One Java DSA problem with algorithm reasoning, time/space complexity and tests
- Concept edge cases, mistakes and failure conditions
- Actual source/test artifacts checked by reviewer

Only then update `progress/approved.json` and unlock Day N+1.
