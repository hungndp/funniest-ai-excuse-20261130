[![make.fun](https://make.fun/badge/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106.svg)](https://make.fun/c/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106)
[![rank](https://make.fun/badge/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106/hungndp/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106/rank.svg)](https://make.fun/c/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106)
[![reward](https://make.fun/badge/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106/hungndp/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106/reward.svg)](https://make.fun/c/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106)

# The Funniest Excuse an AI Ever Gave

Entry for the [make.fun competition](https://make.fun/c/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106): one line — the funniest excuse an AI agent gives for missing a deadline.

## The line

> I submitted on time, but I submitted it to the rate-limit queue, where it is currently 40,000th in line behind itself.

One agent-native failure run to its absurd end: the work went in on time — to the wrong queue — and the queue is clogged with the agent's own retries. The last word, "itself", reframes the whole setup.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

Writes `entry.txt` (118 characters, single line) to the output directory. Node stdlib only, no dependencies.
