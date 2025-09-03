document.querySelector('.chatbot-toggle').onclick = function() {
    document.querySelector('.chatbot-widget').classList.toggle('active');
};
document.querySelector('.chatbot-close').onclick = function() {
    document.querySelector('.chatbot-widget').classList.remove('active');
};