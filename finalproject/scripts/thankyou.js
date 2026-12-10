const getString = window.location.search;
const formInfo = new URLSearchParams(getString);

const email = formInfo.get("email") || "Not Provided";
const phone = formInfo.get("phone") || "Not Provided";

document.querySelector("#results").innerHTML = `
<p>Name: ${formInfo.get('name')}</p>
<p>Email: ${email}</p>
<p>Phone: ${phone}</p>
<p>AI in code (1 bad, 5 good): ${formInfo.get('code')}</p>
<p>AI in art (1 bad, 5 good): ${formInfo.get('art')}</p>
`;