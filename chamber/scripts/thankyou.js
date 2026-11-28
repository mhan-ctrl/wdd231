const getString = window.location.search;
const formInfo = new URLSearchParams(getString);

console.log(formInfo.get('first'));
console.log(formInfo.get('last'));
console.log(formInfo.get('title'));
console.log(formInfo.get('email'));
console.log(formInfo.get('phone'));
console.log(formInfo.get('organization'));
console.log(formInfo.get('membership'));
console.log(formInfo.get('description'));
console.log(formInfo.get('timestamp'));

const title = formInfo.get('title');
const timestamp = formInfo.get('timestamp');
const formattedTime = new Date(timestamp).toLocaleString();

if (title) {
    document.querySelector("#results").innerHTML = `
<p>Application for ${formInfo.get('organization')}</p>
<p>Submitted by ${formInfo.get('title')} ${formInfo.get('first')} ${formInfo.get('last')}</p>
<p>Phone: ${formInfo.get('phone')} Email: ${formInfo.get('email')}</p>
<p>Membership Level: ${formInfo.get('membership')}</p>
<p>Time: ${formattedTime}</p>
`;
} else {
    document.querySelector("#results").innerHTML = `
<p>Application for ${formInfo.get('organization')}</p>
<p>Submitted by ${formInfo.get('first')} ${formInfo.get('last')}</p>
<p>Phone: ${formInfo.get('phone')} Email: ${formInfo.get('email')}</p>
<p>Membership Level: ${formInfo.get('membership')}</p>
<p>Time: ${formattedTime}</p>
`;
}