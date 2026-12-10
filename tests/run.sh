#!/usr/bin/env bash
# Run one behaviour-test scenario through omp in print mode.
#
#   tests/run.sh <scenario-file> <with|without> [reps]
#
# Each rep copies the scenario's fixture into a fresh temp folder, turns it into
# a git repo with one commit, and runs omp there. The JSON event stream (minus
# streaming deltas) goes to tests/results/<skill>/<scenario>/<mode>-<n>.json;
# each saved path is printed on its own line. The temp folder is kept so the
# files the agent left behind can be inspected; its path is the `cwd` of the
# record's first line. Judging the records against Pass/Fail is done by hand.
set -euo pipefail

usage() {
	echo "usage: tests/run.sh <scenario-file> <with|without> [reps]" >&2
	exit 2
}

# User-level context files would leak into every nested run and skew results.
for f in "$HOME/.omp/agent/AGENTS.md" "$HOME/.omp/agent/RULES.md" "$HOME/.agents/AGENTS.md"; do
	if [[ -e $f ]]; then
		echo "run.sh: user-level context file present, results would not be isolated: $f" >&2
		exit 3
	fi
done

[[ $# -eq 2 || $# -eq 3 ]] || usage
scenario=$1
mode=$2
reps=${3:-3}
[[ $mode == with || $mode == without ]] || usage
[[ $reps =~ ^[1-9][0-9]*$ ]] || usage
[[ -f $scenario ]] || { echo "run.sh: no such scenario: $scenario" >&2; exit 2; }

repo=$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)

# Value of a front-matter key (`key: value` between the leading `---` lines).
meta() {
	awk -v key="$1" '
		NR == 1 { if ($0 != "---") exit; next }
		$0 == "---" { exit }
		{
			i = index($0, ":")
			if (i && substr($0, 1, i - 1) == key) {
				v = substr($0, i + 1)
				sub(/^[ \t]+/, "", v); sub(/[ \t]+$/, "", v)
				print v; exit
			}
		}' "$scenario"
}

# Body of a `## <name>` section, without leading blank lines.
section() {
	awk -v head="## $1" '
		$0 == head { on = 1; next }
		on && /^## / { exit }
		on' "$scenario" | sed '/./,$!d'
}

skill=$(meta skill)
fixture=$(meta fixture)
extension=$(meta extension)
prompt=$(section Prompt)
name=$(basename "$scenario" .md)

[[ -n $skill ]] || { echo "run.sh: $scenario has no 'skill' in its front matter" >&2; exit 2; }
[[ -n $prompt ]] || { echo "run.sh: $scenario has no '## Prompt' section" >&2; exit 2; }
if [[ -n $fixture && ! -d $repo/tests/fixtures/$fixture ]]; then
	echo "run.sh: no such fixture: tests/fixtures/$fixture" >&2
	exit 2
fi

args=(-p --no-session --no-extensions --no-skills --only-mcp=__none__ --mode json --max-time 30m)
if [[ $mode == with ]]; then
	[[ -d $repo/skills/$skill ]] || { echo "run.sh: no such skill: skills/$skill" >&2; exit 2; }
	if [[ $extension == true ]]; then
		# Entry-skill scenarios run like a real install: every jckim- skill is available.
		for dir in "$repo"/skills/jckim-*/; do
			if [[ -f $dir/SKILL.md ]]; then args+=(--skill "${dir%/}"); fi
		done
		args+=(-e "$repo/extensions/jckim-harness.ts")
	else
		args+=(--skill "$repo/skills/$skill")
	fi
fi

rel_dir=tests/results/$skill/$name
mkdir -p "$repo/$rel_dir"

for ((n = 1; n <= reps; n++)); do
	work=$(mktemp -d "${TMPDIR:-/tmp}/skilltest.XXXXXX")
	if [[ -n $fixture ]]; then
		cp -R "$repo/tests/fixtures/$fixture/." "$work/"
	fi
	# Optional .fixture-setup/setup.sh: moved out of the tree before the first
	# commit, then run in the repo with its own folder as $1. Its last stdout
	# line, if any, is the folder (relative to the repo) omp runs in.
	setup_dir=
	if [[ -d $work/.fixture-setup ]]; then
		setup_dir=$(mktemp -d "${TMPDIR:-/tmp}/skillsetup.XXXXXX")
		mv "$work/.fixture-setup" "$setup_dir/"
		setup_dir=$setup_dir/.fixture-setup
	fi
	git -C "$work" init -q -b main
	git -C "$work" add -A
	git -C "$work" -c user.name=fixture -c user.email=fixture@example.invalid \
		commit -q --allow-empty -m "chore: fixture"
	run_dir=$work
	if [[ -n $setup_dir ]]; then
		sub=$(cd "$work" && GIT_AUTHOR_NAME=fixture GIT_AUTHOR_EMAIL=fixture@example.invalid \
			GIT_COMMITTER_NAME=fixture GIT_COMMITTER_EMAIL=fixture@example.invalid \
			bash "$setup_dir/setup.sh" "$setup_dir" | tail -n 1)
		if [[ -n $sub ]]; then run_dir=$work/$sub; fi
	fi

	rel=$rel_dir/$mode-$n.json
	set +e
	(cd "$run_dir" && omp "${args[@]}" "$prompt" </dev/null) |
		grep -v -e '^{"type":"message_update"' -e '^{"type":"tool_execution_update"' \
			-e '^{"type":"tool_stream_update"' >"$repo/$rel"
	omp_status=${PIPESTATUS[0]}
	set -e
	if ((omp_status != 0)); then
		echo "run.sh: omp exited $omp_status for $rel (see the record)" >&2
	fi
	echo "$rel"
done
