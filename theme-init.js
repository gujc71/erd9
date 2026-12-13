/* 테마를 CSS보다 먼저 적용해 첫 화면 깜빡임을 막는다 (src/theme.ts와 같은 규칙)
 * CSP가 인라인 스크립트를 막으므로 별도 파일로 두고, index.html에서 동기 스크립트로 불러온다. */
(function () {
	var choice = "system";
	try { choice = localStorage.getItem("erd9.theme") || "system"; } catch (e) {}
	var dark = choice === "dark" || (choice !== "light" && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
	document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
})();
