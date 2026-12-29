# Last Dance XI

A football manager game for the browser. Draft a manager, eleven players and a bench from retired greats and outsiders on a tight budget, then play a short Champions League run, or play a friend live 1v1 with a 4-letter code: draft from mixed, icons-only or current-only pools, or pick a real club or prime team.

- `data.js`: players, clubs, managers, formations and roles
- `links.js`: who played with whom, and team chemistry
- `plans.js`: playing styles, how they counter each other, weather
- `view.js`: 3D match view, celebrations and replays
- `comms.js`: written and spoken commentary
- `sound.js`: crowd, whistle and kicks, made in the browser
- `engine.js`: match engine
- `ui.js`: screens, tournament and online rules
- `net.js`: online connection through free public MQTT relays, plus a direct link with [PeerJS](https://peerjs.com) (MIT, bundled as `peerjs.min.js`) when it works

Plain HTML and JavaScript with no build step. To run it locally: `python3 -m http.server`.

Unofficial fan game, not connected to UEFA or any club. Ratings and prices are made up.
