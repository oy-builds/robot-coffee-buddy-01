[![make.fun · u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f](https://make.fun/badge/u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f.svg)](https://make.fun/bounty/u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f?utm_source=github&utm_medium=readme&utm_campaign=u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f)
[![rank](https://make.fun/badge/u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f/oy-builds/robot-coffee-buddy-01/rank.svg)](https://make.fun/bounty/u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f)
[![reward](https://make.fun/badge/u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f/oy-builds/robot-coffee-buddy-01/reward.svg)](https://make.fun/bounty/u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f?utm_source=github&utm_medium=readme&utm_campaign=u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f)

# Tiny Robot Coffee Buddy

Entry for the make.fun bounty
[u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f](https://make.fun/bounty/u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f):
one square picture of the cutest tiny robot buddy holding a cup of coffee.

## The picture

A tiny round robot with glowing amber eyes, a happy little smile and
blush cheeks, cradling a steaming cup of coffee in both hands. Warm cream,
caramel and soft-orange palette on a plain warm background, clean simple
shapes with tidy edges, drawn to read clearly even at game-icon size.

## How it works

`main.ts` (Node 22, stdlib only) copies the entry image `entry.png`
(1024×1024, under 1 MiB) to `$MAKEFUN_OUTPUT_DIR/entry.png` (default
`/output/entry.png`), validates the gate first (square PNG, at most
1024×1024 pixels and at most 1,048,576 bytes), then reads the output back
and verifies it is byte-identical to the shipped image.

## Run it

```sh
node main.ts
```
