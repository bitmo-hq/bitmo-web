// 메일 주소 옆 "복사" 단추: 컴퓨터에 메일 앱이 설정되어 있지 않으면 mailto 링크를 눌러도 아무 일이 없어서, 주소를 바로 복사할 수 있게 한다
document.querySelectorAll('a[href^="mailto:"]').forEach(function (link) {
  var address = link.getAttribute("href").slice(7);
  var button = document.createElement("button");
  button.type = "button";
  button.className = "copy-mail";
  button.textContent = "복사";
  button.setAttribute("aria-label", address + " 주소 복사");
  button.addEventListener("click", function () {
    var done = function () {
      button.textContent = "복사했어요";
      setTimeout(function () { button.textContent = "복사"; }, 1600);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(address).then(done, function () { window.prompt("주소를 복사해 주세요", address); });
    } else {
      window.prompt("주소를 복사해 주세요", address);
    }
  });
  link.insertAdjacentElement("afterend", button);
});
