# Paperbench visual flow

Run this export in a working copy of this folder. Node-RED stores runtime files in the user directory. Node.js 24 was used for the lab.

```sh
npm ci
npx --no-install node-red --userDir . --settings ./settings.cjs flows.json
```

Open http://127.0.0.1:1880/dashboard/press. Try 61 sheets of MIST. For SLATE, the result suggests MIST. Edit the stock field and press **Estimate packs** to confirm. Dashes in the numeric fields mean that no estimate was produced.

The free, self-hosted Node-RED runtime uses FlowFuse Dashboard. The normal run binds to loopback and disables the editor. To inspect or edit the flow on your own computer, stop the running instance and start it in editor mode:

```sh
PAPERBENCH_EDIT=1 npx --no-install node-red --userDir . --settings ./settings.cjs flows.json
```

Open http://127.0.0.1:1880/editor. The tab property STOCKS holds the three fictional records. The flow checks quantity, stock membership and hold status in that order. Node-RED Change nodes produce the outputs. The dashboard shows the last submitted request. Install neither runtime nor dependencies inside the repository copy submitted to the course checker.
