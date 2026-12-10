# Clove platform concept

Editable OpenPencil document: clove-platform-concepts.fig
Five 1920×1080 boards; platform-1.png through platform-5.png.

1. Chat: ask questions grounded in a knowledge collection.
2. Agents: records → rules → structured result or human review. Tools, knowledge and model configuration remain separate.
3. Data: files, databases, storage and events → preparation → access rules → retrieval for chat and agents.
4. Models: self-hosted endpoint, managed API or local runtime. Connection details are independent of conversations and workflows.
5. Chatbot builder: name, instructions, knowledge, response preview and delivery surface (internal, widget, API).

These are proposed capabilities and illustrative examples, not verified shipped features. No new inference or external connection was performed. The chatbot answer and procedure changes are authored sample content, not a claim about an actual source file.

Agnostic design means the common workspace does not encode an industry, model vendor, or data-storage vendor. Production implementation would require adapters and per-model checks for tools, structured output, context limits and image support; changing models does not guarantee identical behavior. Endpoint fields are visual configuration examples.

Film sequence: data collection becomes the chatbot's knowledge attachment; a response becomes the input of an agent workflow; the model settings open while the knowledge and workflow remain in place. Animate those shared objects, with close-ups on the meaningful action. These are still keyframes, not a newly rendered film.
