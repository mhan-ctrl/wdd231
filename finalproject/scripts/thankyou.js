const getString = window.location.search;
const formInfo = new URLSearchParams(getString);

document.querySelector("#results").innerHTML = `
<p>Name: ${formInfo.get('name')}</p>
<p>Email: ${formInfo.get('email')}</p>
<p>Phone: ${formInfo.get('phone')}</p>
<p>AI in code (1 bad, 5 good): ${formInfo.get('code')}</p>
<p>AI in art (1 bad, 5 good): ${formInfo.get('art')}</p>
`;