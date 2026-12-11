# SANIT-SHELL-001 maintainer notes

Installed control: [SANIT-SHELL-001](../../skills/sanit/references/controls/SANIT-SHELL-001.md).

## Mapping

[CWE-78](<https://cwe.mitre.org/data/definitions/78.html>)
[CWE-77](<https://cwe.mitre.org/data/definitions/77.html>)
[CWE-88](<https://cwe.mitre.org/data/definitions/88.html>)

Reviewed 2026-12-09 against [MITRE CWE-78, edition 5.0](https://cwe.mitre.org/data/definitions/78.html).

Reviewed 2026-12-10 against [MITRE CWE-77, edition 5.0](https://cwe.mitre.org/data/definitions/77.html).

Reviewed 2026-12-10 against [MITRE CWE-88, edition 5.0](https://cwe.mitre.org/data/definitions/88.html).

## Review samples

Positive (Node.js):

```js
const { exec } = require("child_process");
exec("grep -F " + req.query.term + " app.log");
```

Positive because `exec` runs the concatenated string through a shell.

Negative (Go):

```go
cmd := exec.Command("grep", "-F", "--", term, "app.log")
out, err := cmd.Output()
```

Negative because the executable is fixed, no shell is involved, and `--` makes `grep` treat the value as a plain search term.

Ambiguous (Java):

```java
ProcessBuilder pb = new ProcessBuilder("tar", "-xf", archive);
pb.directory(new File(workDir)).start();
```

Ambiguous because arguments are separate, but whether archive entries (absolute paths, `..`, symlinks) can write outside `workDir` depends on the tar implementation and flags, which [SANIT-PATH-001](../../skills/sanit/references/controls/SANIT-PATH-001.md) covers.

Positive (Python), argument injection:

```python
subprocess.run(["git", "log", user_text])
```

Positive because no shell runs, yet the value is its own argument with no `--` separator, so a value starting with a dash, such as `--output=...`, is read as an option to the command; this is CWE-88, not CWE-78.
