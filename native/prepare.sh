set -eu
base=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
revision=a643ba8d49e1f0b2a72ed8dff9b0d30d73d734f5
out=${1:-tacit-next}
mkdir "$out"
unzip -q "$base/tacit.zip" -d "$out"
project="$out/tacit-$revision"
test -f "$project/gradlew"
for file in SearchActivity.kt ResultAdapter.kt; do
  path=app/src/main/java/app/tacit/ui/$file
  test -f "$project/$path"
  cp "$base/$path" "$project/$path"
done
chmod +x "$project/gradlew"
printf '%s\n' "$project"
