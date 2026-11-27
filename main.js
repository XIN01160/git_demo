// main.js
// Git 实验：新建的 JavaScript 文件，提交后同步到 GitHub

const message = 'Hello Git! 这是 main.js 输出的内容。';

function sayHello(text) {
  console.log(text);
}

sayHello(message);

document.addEventListener('DOMContentLoaded', function () {
  const tip = document.createElement('p');
  tip.textContent = message;
  document.body.appendChild(tip);
});
