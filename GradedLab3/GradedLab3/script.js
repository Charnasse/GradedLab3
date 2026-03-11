document.getElementById('Execute').addEventListener('click', function() {
    const sentence = document.getElementById('sentence').value;
    const wordsContainer = document.getElementById('words');
    const wordCount = document.getElementById('sent-count');

    
    const wordsArray = sentence.replace(/[^a-zA-Z\s]/g, '').split(' ').filter(word => word);

    
    wordCount.value = `Word Count: ${wordsArray.length}`;

    
    setTimeout(() => {
        wordsContainer.innerHTML = `Words: ${wordsArray.map(word => `<u>${word}</u>`).join(' ')}`;
    }, 1000); 
    
});