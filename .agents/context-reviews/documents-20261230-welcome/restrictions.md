# Frozen setup restrictions

Consumer root: /Users/mabelxian/Prototypes/my-prototype
Activation root: .agents/context (no active context root exists yet)
Welcome marker: .agents/welcome-setup.pending (regular, empty file)

Source registry: version 2 complete. Design-system documentation source: /Users/mabelxian/Documents/CC documents/DESIGN.md. It was inaccessible to the coordinator (EACCES), so treat it as unavailable unless an author has authorized direct access. Other design-system, token, MCP/CLI and product sources are explicitly skipped in the saved intake.

Repository scope: read applicable instructions, README and linked local docs, then manifests/scripts and targeted source/config only for repository-owned decisions. Resolve only within the consumer checkout. Do not inspect secrets or credentials, follow symlinks outside the checkout, fetch private repositories, install dependencies, mutate app behavior, activate context, commit, or publish.

No user-named packages are declared. Browser setup is deferred: no concrete required check established a capability gap, and no MCP/CLI setup or package installation is authorized.
