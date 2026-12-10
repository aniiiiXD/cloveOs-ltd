# Clove interface experiment

Run `npm install`, then `npm run dev`. Open http://127.0.0.1:3240/.

A silent 25-second interactive product concept. Uses the actual Vercel AI SDK `useChat` with a custom local streaming transport, React Flow for the zoomable workflow, and Motion for scene transitions. The message, sources, tool and confirmation presentation is custom Clove styling informed by the AI Elements patterns; it is not a wholesale AI Elements component installation. Suno's editable-workspace interaction is a design reference only.

All company, equipment, telemetry, documents and outputs are fictional samples. No inference provider, external database, API or agent executor is connected. The endpoint selector changes visual configuration only. Questions are accepted to test composition, but replies follow the fixed equipment scenario. No audio or Suno requests are made. Approvals change local UI state only, lost on reload.

Play the story, click a workflow node to inspect it, or use the chapter buttons. Change the review threshold from 7 to 9 and run again: the result switches from one flagged pump to none. Approve or skip the local draft at the end. Pan/zoom the canvas and use Fit workflow to reset the view.

Brand assets are copied from the existing Clove film: owl, Bricolage, IBM Plex Sans. The older film and editable Pencil boards are untouched.

References:
- https://ai-sdk.dev/docs/ai-sdk-ui/overview
- https://ui.shadcn.com/docs/ai-elements
- https://ui.shadcn.com/docs/ai-elements/base/confirmation
- https://reactflow.dev/learn/concepts/the-viewport
- https://suno.com/studio-welcome

Validation: TypeScript and production build, followed by Safari checks for playback, the result, source inspection, and the threshold branch. This is a browser prototype rather than a rendered video.
