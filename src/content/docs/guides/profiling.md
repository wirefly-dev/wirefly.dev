---
title: Profiling
description: See on the canvas how long each node takes, how many messages it handles, and which one slows the others.
---

The dashboard answers late, a flow lags behind: profiling shows which node is the cause.

## Start it

Press the gauge button in the canvas toolbar, at the bottom left, and let the flows work. Each node that does something shows two
numbers, such as `42 ms · 12/min`:

- the average time it takes with a message, waits included;
- how many messages it handles. For a node without an input, how many it sends.

Point at them for more: the longest message, the errors, and how many messages wait. A subflow shows the
share of the time its nodes are busy; open it to see each of them, all its instances added up.

The gauge button again, or the panel's cross, stops the profiling and hides the numbers. The square stops it and leaves them to
read. It has little effect on the flows, and goes on when you close the editor.

## Read it

**Long is not always a problem.** A node that asks a web service waits 400 ms, and the others work meanwhile. A node
that computes, or whose Python code calls something like `time.sleep()` or `requests.get()`, holds Wirefly: all
nodes share one thread, so nothing else moves. The panel lists the nodes that hold Wirefly the most, in every tab.

A node is **red** when it held Wirefly for 100 ms or more in one go, or when messages wait in front of it.

| What you see | What to do |
|---|---|
| It *blocks* for long | In a Function, use `await`: `asyncio.sleep` rather than `time.sleep`, `httpx.AsyncClient` rather than `requests`. For a heavy computation, `await asyncio.to_thread(work)` |
| Messages wait, but it does not block | It is slower than what comes in: send it fewer messages, or make each one shorter |

Only the handling of messages is timed. What a node does in the background, such as listening to a broker, is not.
