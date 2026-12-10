#!/usr/bin/env bash
# Link this repository's skills and omp extension into the user's agent folders.
#
#   ./install.sh
#
# skills/jckim-*            -> $JCKIM_SKILLS_HOME/<name>      (default ~/.agents/skills)
# extensions/jckim-harness.ts -> $JCKIM_OMP_HOME/extensions/  (default ~/.omp/agent)
#
# A link that already points at the same target is left alone; a link pointing
# elsewhere is repointed. If any target is a real file or folder, nothing is
# changed: the names are printed and the script exits 1.
set -euo pipefail

repo=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)
skills_home=${JCKIM_SKILLS_HOME:-$HOME/.agents/skills}
omp_home=${JCKIM_OMP_HOME:-$HOME/.omp/agent}

sources=()
dests=()
for dir in "$repo"/skills/jckim-*/; do
	dir=${dir%/}
	sources+=("$dir")
	dests+=("$skills_home/$(basename "$dir")")
done
sources+=("$repo/extensions/jckim-harness.ts")
dests+=("$omp_home/extensions/jckim-harness.ts")

conflicts=()
for dest in "${dests[@]}"; do
	if [[ -e $dest && ! -L $dest ]]; then conflicts+=("$dest"); fi
done
if ((${#conflicts[@]})); then
	echo "install.sh: not a symlink, refusing to overwrite (move it aside and re-run):" >&2
	printf '  %s\n' "${conflicts[@]}" >&2
	exit 1
fi

mkdir -p "$skills_home" "$omp_home/extensions"
for i in "${!sources[@]}"; do
	src=${sources[$i]}
	dest=${dests[$i]}
	if [[ -L $dest && $(readlink "$dest") == "$src" ]]; then
		echo "ok      $dest"
		continue
	fi
	if [[ -L $dest ]]; then
		echo "relink  $dest (was $(readlink "$dest"))"
	else
		echo "link    $dest"
	fi
	ln -sfn "$src" "$dest"
done
