## Why it's hard

A modern Copilot answer isn't one LLM call. It's a small pipeline: rewrite the question, call tools, summarize, reply. When quality breaks, it almost never breaks at the first or last step. It breaks somewhere in the middle: a missing filter, a wrong `GROUP BY`, a tool the model decided not to call. The final reply still looks plausible, and the assertion still passes, but the user still notices the regression.

Quality doesn't improve in one day or from one failure report. You find a pattern across many failures, form a guess about the cause, and fix the class of failure, not the single query.

## How it was measured

The numbers come straight from our test dashboard. They aren't a one-off spot check. The dashboard combines three signals:

- **Test failures:** the eval pass rate, run continuously against the agent.
- **Failure dimensions:** each failure is tagged with what broke, such as a wrong column, a missing filter, a skipped tool call or a content filter block. That's how the five patterns below were found and how each fix was confirmed.
- **Product error signals:** errors, timeouts and abandoned sessions from production. They catch regressions that a passing assertion can miss.

A reply that looks plausible can still pass an assertion. But a mistake in a middle step still shows up as a tagged failure dimension or a production error signal.

## 1. Columns that mean the same thing

- **Pattern:** Several columns can answer the same question. In Microsoft 365 org data, job title, second job title and level designation can all describe a "senior software engineer". The model picks one, and different picks give different answers.
- **Fix:** Where the system allows it, expose only one column. Otherwise, return the reasoning with the answer: "Several columns can answer this. This query filters job title = 'senior'. You can also filter by second job title."
- **Honest limit:** This was never fully solved. The fixes lowered how often it happened.

## 2. Planning and parallel calls

- **Signals from production:** API calls per user query, timeouts, and users abandoning the session.
- **Pattern:** "How many people are in my org, broken down by direct reports?" got planned as one query per direct report, when one grouped query answers it. In the worst case, a question like "which VPs are not in a given exec's org" fanned out into more than 50 queries within seconds and hit per-user LLM throttling.
- **Fix:** Steer the planner toward one aggregate query instead of many small ones.

## 3. Content filters and responsible AI

- **Pattern 1:** A column named `sex` instead of `gender` is more likely to be blocked by the model's own filter.
- **Pattern 2:** Some questions can be answered but must not be, for legal reasons. Example: "I'm doing a layoff, list the people who didn't perform well."
- **Limit:** There is no single fix. The LLM and a separate classifier model can disagree, so these test cases are flaky.

## 4. Data schema and design

| Problem | Example | Fix |
|---|---|---|
| Wrong data type | Level stored as a string. "Level 64 and above" makes the LLM do string math | Use real numeric and date types |
| Null vs empty | "Users with no phone number": `WHERE phone IS NULL` misses `''` | `WHERE phone IS NULL OR phone = ''`, and state it in the prompt, column descriptions and code |
| Float equality | "Hourly rate is 50" | Turn it into a range query and show it: "filtered on 49 &lt; rate &lt; 51" |
| Booleans | Gender stored as a bool (true = man) leaves null, false and a missing column unclear | Use a string column |

## 5. External dependencies

- **Pattern:** Many regressions came from outside our own code and prompts, for example the platform switching to a newer GPT model version.
- **Fix:** Continuous evals catch these, along with the AI quality dashboard that joins production telemetry with eval results. It catches upstream regressions every week.
