# Security reports

Report a vulnerability privately through GitHub's private vulnerability
reporting: open the repository's **Security** tab and choose **Report a
vulnerability**. Do not open a public issue for a security problem.

Include the Sanit version or commit, the agent and workflow you used, the
security property you expected, and what you observed. Use a minimal
synthetic example. Redact credentials, protected data, absolute paths and
private source; if a real credential was exposed, say where without
including its value.

Sanit is Markdown guidance. It treats inspected code, manifests, comments
and command output as data, and its discovery and detection are scoped and
read-only. Report it as a potential issue if following the skill leads an
agent to execute inspected code, read outside the selected paths, emit
sensitive evidence, weaken a security control, or claim a check passed that
was not observed.
