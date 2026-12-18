// 메일 주소 옆 복사 아이콘: 컴퓨터에 메일 앱이 설정되어 있지 않으면 mailto 링크를 눌러도 아무 일이 없어서, 주소를 바로 복사할 수 있게 한다
// 글자 대신 아이콘이라 두 언어 페이지에서 모양이 같다. 읽어 주기 글만 페이지 언어(<html lang>)를 따른다
var en = (document.documentElement.lang || "").indexOf("en") === 0;
var ICON_COPY = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="5.5" y="5.5" width="8" height="8" rx="1.5"/><path d="M10.5 3.5v-.5a1.5 1.5 0 0 0-1.5-1.5H4A1.5 1.5 0 0 0 2.5 3v5A1.5 1.5 0 0 0 4 9.5h.5"/></svg>';
var ICON_DONE = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 8.5l3.2 3L13 4.5"/></svg>';
document.querySelectorAll('a[href^="mailto:"]').forEach(function (link) {
  var address = link.getAttribute("href").slice(7);
  var label = en ? "Copy email address" : "메일 주소 복사";
  var doneLabel = en ? "Copied" : "복사했어요";
  var button = document.createElement("button");
  button.type = "button";
  button.className = "copy-mail";
  button.innerHTML = ICON_COPY;
  button.title = label;
  button.setAttribute("aria-label", label);
  button.addEventListener("click", function () {
    var done = function () {
      button.innerHTML = ICON_DONE;
      button.classList.add("done");
      button.title = doneLabel;
      button.setAttribute("aria-label", doneLabel);
      setTimeout(function () {
        button.innerHTML = ICON_COPY;
        button.classList.remove("done");
        button.title = label;
        button.setAttribute("aria-label", label);
      }, 1600);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(address).then(done, function () { window.prompt(label, address); });
    } else {
      window.prompt(label, address);
    }
  });
  // 링크와 아이콘을 한 덩어리로 묶어 바닥 메뉴의 칸 간격에 벌어지지 않게 한다
  var pair = document.createElement("span");
  pair.className = "mail-pair";
  link.parentNode.insertBefore(pair, link);
  pair.appendChild(link);
  pair.appendChild(button);
});
