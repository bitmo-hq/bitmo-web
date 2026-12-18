// 메일 주소 옆 "복사" 단추: 컴퓨터에 메일 앱이 설정되어 있지 않으면 mailto 링크를 눌러도 아무 일이 없어서, 주소를 바로 복사할 수 있게 한다
// 영어 페이지(<html lang="en">)에서는 영어로 쓴다
var en = (document.documentElement.lang || "").indexOf("en") === 0;
var text = en
  ? { copy: "Copy", done: "Copied", ask: "Copy this address" }
  : { copy: "복사", done: "복사했어요", ask: "주소를 복사해 주세요" };
document.querySelectorAll('a[href^="mailto:"]').forEach(function (link) {
  var address = link.getAttribute("href").slice(7);
  var button = document.createElement("button");
  button.type = "button";
  button.className = "copy-mail";
  button.textContent = text.copy;
  button.setAttribute("aria-label", en ? "Copy " + address : address + " 주소 복사");
  button.addEventListener("click", function () {
    var done = function () {
      button.textContent = text.done;
      setTimeout(function () { button.textContent = text.copy; }, 1600);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(address).then(done, function () { window.prompt(text.ask, address); });
    } else {
      window.prompt(text.ask, address);
    }
  });
  link.insertAdjacentElement("afterend", button);
});
