# LLM Harness Glossary

The canonical language for this workspace. Terms are added only once you can use them
correctly. All lessons adhere to these definitions.

## Terms

**Harness**:
The ordinary program that wraps a language model and connects it to the outside world —
managing messages, tools, and the loop. The model is the engine; the harness is the car.
_Avoid_: wrapper, scaffolding, framework

**Message array**:
The ordered list of messages (each with a role and content) that you send to the model
on every request. It is the model's entire input.
_Avoid_: chat history, context (those are looser)

**Role**:
A label on each message saying who is speaking — typically `system`, `user`, or
`assistant`. It tells the model how to interpret that message.
_Avoid_: speaker, author

**Statelessness**:
The property that the model server remembers nothing between requests. Every turn you
resend the whole message array; continuity is the harness's job, not the server's.
_Avoid_: no memory, forgetfulness
