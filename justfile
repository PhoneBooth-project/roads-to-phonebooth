# show the current and the next version; `just calver --apply` writes it to package.json
calver *args:
    @bun calver.ts {{args}}
