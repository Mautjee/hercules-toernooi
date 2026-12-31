# Hercules Toernooi

The [TanStack Start prototype](start/README.md) uses fictitious data. It does
not register teams, take payments or save check-ins. [Design studies](prototype/README.md)
are available at `/designs`. Share a specific layout with
`/designs?variant=A` (Festival), `?variant=B` (Toernooiposter) or
`?variant=C` (Ticket eerst). The main page at `/` is the newer design.

GitHub is the source repository. For a release, fetch GitHub `main`, review
the exact commit (including workflow changes), then fast-forward the Forgejo
release copy to that same commit. Never sync unreviewed branches or tags.
The [workflow](.forgejo/workflows/build.yml) rehearses on `ci/hercules-release`;
only protected Forgejo `main` can publish. Verify the release receipt and
both `/` and `/organisator` before sharing the preview.
