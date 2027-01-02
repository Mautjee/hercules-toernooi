# Hercules Toernooi

The [TanStack Start prototype](start/README.md) uses fictitious data. It does
not register teams, take payments or save check-ins. Share the tournament
page at `/`. The earlier [design studies](prototype/README.md) are local only.

GitHub is the source repository. For a release, fetch GitHub `main`, review
the exact commit (including workflow changes), then fast-forward the Forgejo
release copy to that same commit. Never sync unreviewed branches or tags.
The [workflow](.forgejo/workflows/build.yml) rehearses on `ci/hercules-release`;
only protected Forgejo `main` can publish. Verify the release receipt and
both `/` and `/organisator` before sharing the preview.
