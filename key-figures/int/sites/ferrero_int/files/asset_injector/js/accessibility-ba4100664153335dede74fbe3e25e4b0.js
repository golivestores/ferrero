(function(){var s = document.createElement('script'),e = !document.body ? document.querySelector('head') :document.body;s.src = 'https://acsbapp.com/apps/app/dist/js/app.js';s.async = true;s.onload = function(){acsbJS.init({statementLink : '',footerHtml : '<a  target="_blank" href="https://www.accessiway.com/">AccessiWay. The Web Accessibility Solution</a>',hideMobile : false,hideTrigger : false,language : 'en',position : 'left',leadColor : '#6b4b2c',triggerColor : '#6b4b2c',triggerRadius : '50%',triggerPositionX : 'left',triggerPositionY : 'bottom',triggerIcon : 'people',triggerSize : 'medium',triggerOffsetX : 20,triggerOffsetY : 20,mobile : {
triggerSize : 'medium',triggerPositionX : 'left',triggerPositionY : 'bottom',triggerOffsetX : 10,triggerOffsetY : 10,triggerRadius : '50%'}});};e.appendChild(s);}());

var waitAW;
 
function removeLangs() {
var accessWidget = document.getElementsByTagName("access-widget-ui")[3];
if (accessWidget && accessWidget.shadowRoot) {
var arLang = accessWidget.shadowRoot.querySelector(
'button[data-language="ar"]'
);
var twLang = accessWidget.shadowRoot.querySelector(
'button[data-language="tw"]'
);
var zhLang = accessWidget.shadowRoot.querySelector(
'button[data-language="zh"]'
);
var currentFlag = accessWidget.shadowRoot.querySelector(".flag");
var flags = accessWidget.shadowRoot.querySelectorAll(".language__flag");
 
if (currentFlag) {
currentFlag.remove();
}
 
if (arLang) {
arLang.remove();
twLang.remove();
zhLang
.querySelector(".language__flag")
.getElementsByTagName("img")[0].style.width = "auto";
 
for (var flag in flags) {
if (Object.hasOwnProperty.call(flags, flag)) {
var element = flags[flag];
element.remove();
}
}
 
clearInterval(waitAW);
startObserver();
}
}
}
 
function startObserver() {
var accessWidget = document.getElementsByTagName("access-widget-ui")[3];
if (accessWidget) {
var observer = new MutationObserver(function (mutationsList, observer) {
removeLangs();
});
 
observer.observe(accessWidget.shadowRoot, {
childList: true,
subtree: true,
});
}
}
 
function initialize() {
waitAW = setInterval(removeLangs, 500);
}
 
initialize();

