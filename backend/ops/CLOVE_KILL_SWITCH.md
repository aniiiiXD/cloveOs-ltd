# CloveOS emergency switch

Prepared on 12 November 2026. **Creating this tool does not activate it.**

This returns `cloveos.com` and `www.cloveos.com` to the original factory-focused
CloveOS site that was live before the Sova rebrand. The apex keeps its existing
redirect to `www`. No build, deployment, GitHub repository change, DNS change, or
model job is needed. Authentication uses your existing Vercel CLI login.

## Commands

Check the live assignment and the availability of the original deployment:

```sh
python3 /Users/anixd/Documents/CLOVEltd/backend/ops/clove_kill_switch.py status
```

Preview the switch without changing anything:

```sh
python3 /Users/anixd/Documents/CLOVEltd/backend/ops/clove_kill_switch.py restore
```

**Activate the emergency switch:**

```sh
python3 /Users/anixd/Documents/CLOVEltd/backend/ops/clove_kill_switch.py restore --execute
```

Return to the site captured immediately before activation:

```sh
python3 /Users/anixd/Documents/CLOVEltd/backend/ops/clove_kill_switch.py undo --execute
```

Use `undo` without `--execute` to preview that operation. Execute commands only on
the operator's explicit instruction. These are routing changes, not permission
to run a new build or deploy. This script never invokes either.

## Pinned destination

| Setting | Value |
| --- | --- |
| Vercel project | `clove-landing` / `prj_lZWCPdytkjBHPUghppxsGnh9R944` |
| Team | `aniiiixds-projects` / `team_zcbEimdSFL8pdTGWdgazPLm6` |
| Original deployment | `dpl_FgrJwzygULoQ6o6u6XKVFs4MSS8z` |
| Original URL | `clove-landing-a3a566t61-aniiiixds-projects.vercel.app` |
| Original source | `aniiiiXD/Clove`, branch `frontend` |
| Original commit | `50e9a6d6f0699ba0299634f447a5c735f702a954` |

This is an exact pre-rebrand deployment, not a rolling “yesterday” lookup. Its
build dates from August; it continued serving the original site before the
November rebrand. The destination stays fixed when this script is run later.

## What activation does

1. Verify the project, team, domain ownership, redirects, destination URL,
   destination commit and deployment readiness.
2. Save the currently served deployment and automatic domain-assignment setting
   to a private local checkpoint **before making any remote change**.
3. Set `autoAssignCustomDomains=false` and wait for any existing alias job.
4. Assign `www.cloveos.com` to the original deployment and verify the assignment.

Automatic domain assignment stays disabled until `undo` restores its previous
setting. Future Git pushes can still build, but should not automatically replace
the public domain while this hold is active. A teammate can still override the
assignment manually in Vercel. The dashboard's production target may differ from
the manually assigned domain; `status` reads the actual `www` alias.

The checkpoint is normally here (or under `$XDG_STATE_HOME` when configured):

```text
/Users/anixd/.local/state/clove-kill-switch/prj_lZWCPdytkjBHPUghppxsGnh9R944/checkpoint.json
```

It contains deployment IDs, URLs and the previous publishing setting; no tokens.
Keep this file until recovery is complete. Repeated activation preserves the
first saved site. After a successful undo, the next activation captures a fresh
checkpoint. The same computer and state path are needed for automatic undo;
`--state-file /absolute/path/checkpoint.json` can select a copied checkpoint.

## If a command stops

Run `status`, read its output and keep the checkpoint. A partial activation can
leave automatic publishing held even if the alias did not move. Retry `restore
--execute`, or use `undo --execute` to restore the captured state. A partial undo
also attempts to retain the hold and keeps the checkpoint for retry.

If the script needs repair, the checkpoint's `saved_site.url` and
`auto_assign_before` are the manual recovery values. Using the same signed-in
Vercel team, hold automatic assignment, restore the saved alias, then restore the
saved boolean. Substitute the **saved** values before running these commands:

```sh
vercel api /v9/projects/prj_lZWCPdytkjBHPUghppxsGnh9R944 --method PATCH --field autoAssignCustomDomains=false --raw --scope aniiiixds-projects --non-interactive
vercel alias set SAVED_DEPLOYMENT_URL www.cloveos.com --scope aniiiixds-projects --non-interactive
vercel api /v9/projects/prj_lZWCPdytkjBHPUghppxsGnh9R944 --method PATCH --field autoAssignCustomDomains=SAVED_BOOLEAN --raw --scope aniiiixds-projects --non-interactive
```

The switch depends on the retained deployment still existing, the current CLI
login remaining valid and Vercel accepting the alias change. Do not delete the
original or saved deployment. Source is also preserved in the retired Clove
repository, but rebuilding it is a separate operation. Routing back does not
rewind databases, external services, account changes or runtime data.

## Verification

Offline failure-path tests, with no network access:

```sh
python3 -m unittest discover -s /Users/anixd/Documents/CLOVEltd/backend/ops/tests -p 'test_clove_kill_switch.py' -v
```

Real read-only preflight and dry-run checks verify the account, domains and pinned
deployment. No live failover drill was performed when this tool was prepared.

Vercel Hobby's [Instant Rollback](https://vercel.com/docs/instant-rollback) is
limited to the immediately previous production deployment. This older baseline
therefore uses documented [manual alias assignment](https://vercel.com/docs/cli/alias)
and the project's documented
[`autoAssignCustomDomains` setting](https://vercel.com/docs/rest-api/projects/update-an-existing-project).
