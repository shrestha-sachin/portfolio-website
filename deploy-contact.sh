#!/usr/bin/env bash
# Run in Azure Cloud Shell (Bash). Only deploy the portfolio API.
set +x
set -euo pipefail
umask 077
cd "$(dirname "$0")"
host=sachin-portfolio-api-bwf4bde4bmaxcefc.eastus-01.azurewebsites.net
app=$(az webapp list --query "[?defaultHostName=='$host'].name | [0]" -o tsv)
if [[ -z "$app" || "$app" == None ]]; then
  echo "Portfolio API not found. Select its Azure subscription and retry." >&2
  exit 1
fi
group=$(az webapp list --query "[?defaultHostName=='$host'].resourceGroup | [0]" -o tsv)
target=(--resource-group "$group" --name "$app")
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
python3 - "$tmp/api.zip" <<'PY'
from zipfile import ZipFile, ZIP_DEFLATED
import sys
with ZipFile(sys.argv[1], "w", ZIP_DEFLATED) as z:
    for f in ("package.json", "package-lock.json", "server.js", "contact.js",
              "frontend/package.json", "frontend/src/data.js",
              "frontend/src/answers.js", "frontend/src/profile.js"):
        z.write(f)
PY
echo "Updating the portfolio API on $host in $group. This will restart the service."
if [[ ${1:-} == --retry ]]; then
  count=$(az webapp config appsettings list "${target[@]}" --query "length([?name=='CONTACT_GMAIL_USER' || name=='CONTACT_GMAIL_APP_PASSWORD'])" -o tsv)
  [[ "$count" == 2 ]] || { echo "Missing mail settings. Run setup without --retry."; exit 1; }
  echo "Reusing existing Azure mail settings."
else
echo "Use a separate Gmail account to send Portfolio notifications."
read -rs -p "Sending Gmail address (hidden): " mailbox
echo
read -rs -p "16-character Gmail app password (hidden): " password
echo
read -rs -p "Receiving Gmail address (hidden, Enter for same mailbox): " recipient
echo
printf '%s\n%s\n%s\n' "$mailbox" "$password" "$recipient"  | python3 -c '
import json, re, sys
user = input().strip()
password = input().replace(" ", "")
recipient = input().strip() or user
if not all(re.fullmatch(r"[a-zA-Z0-9.]+@gmail\.com", x) for x in (user, recipient)):
    sys.exit("Expected a Gmail address. No changes made.")
if not re.fullmatch("[a-zA-Z]{16}", password):
    sys.exit("Expected a Gmail app password. No changes made.")
output = sys.stdout
json.dump({"CONTACT_RECIPIENT":recipient, "CONTACT_GMAIL_USER":user, "CONTACT_GMAIL_APP_PASSWORD":password,
               "SCM_DO_BUILD_DURING_DEPLOYMENT":"true"}, output)
' > "$tmp/settings.json"
unset mailbox password recipient
az webapp config appsettings set "${target[@]}" --settings "@$tmp/settings.json" --output none --only-show-errors
rm -f "$tmp/settings.json"
fi

# Kudu may have a stored branch independent of App Service environment settings.
scm="https://${host/.eastus-01./.scm.eastus-01.}/api/settings"
kudu=(az rest --resource https://management.azure.com/ --url "$scm" --only-show-errors)
branch=$("${kudu[@]}" --method get --query "branch || BRANCH" -o tsv)
if [[ -n "$branch" && "$branch" != main && "$branch" != master ]]; then
  echo "No supported Kudu branch found. No deployment changes made." >&2
  exit 1
fi
set_branch() {
  "${kudu[@]}" --method post --headers Content-Type=application/json --body "{\"branch\":\"$1\"}" --output none
}
restore() {
  rm -rf "$tmp"
  if [[ -n "$branch" ]]; then
    set_branch "$branch"
  else
    az rest --resource https://management.azure.com/ --url "$scm/branch" --method delete --output none
  fi
}
if [[ "$branch" != master ]]; then
  trap restore EXIT
  set_branch master
  [[ $("${kudu[@]}" --method get --query "branch || BRANCH" -o tsv) == master ]] || {
    echo "Kudu did not accept the temporary branch." >&2
    exit 1
  }
fi
az webapp deploy "${target[@]}" --type zip --src-path "$tmp/api.zip" --output none --only-show-errors
if [[ "$branch" != master ]]; then
  restore
  trap - EXIT
fi
for attempt in {1..24}; do
  if curl --max-time 12 -fsS "https://$host/api/contact" | python3 -c 'import json,sys; sys.exit(json.load(sys.stdin).get("ready") is not True)' 2>/dev/null; then
    echo "Gmail authentication succeeded. Refresh https://sachinshrestha.com/#contact to use the form."
    exit 0
  fi
  sleep 5
done
echo "Delivery not verified. Check deployment status and Gmail app password in Azure App Service." >&2
exit 1
