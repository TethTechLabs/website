// 購入リンクが押されたことを、記事名・店・商品・場所だけで記録する（Cookie なし、個人を特定する情報は送らない）。
// 数は管理画面「収益化 ▸ 記事ごとの購入リンク」に出る。記録に失敗しても、リンクの動きは変えない。
import { createMonetization } from "/js/monetization.js";

const article = location.pathname.match(/^\/articles\/([a-z0-9-]+)\//)?.[1];
const { track } = createMonetization({ propertyId: "site" });

function onClick(e) {
  // auxclick は中ボタン（新しいタブで開く）だけ数える。右クリックは数えない。
  if (e.type === "auxclick" && e.button !== 1) return;
  const link = e.target.closest?.("a[data-aff]");
  if (!link) return;
  const network = link.hostname.endsWith("amazon.co.jp") ? "amazon" : "rakuten";
  track("aff_click", { channel: "web_aff", network, format: "link", placement: article, creative: link.dataset.aff });
}

if (article && location.hostname === "tethtechlabs.com") {
  document.addEventListener("click", onClick);
  document.addEventListener("auxclick", onClick);
}
