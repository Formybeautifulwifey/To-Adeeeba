// Global variables
let currentEditType = '';

// Countdown Timer for December 15, 2026
function updateCountdown() {
    const meetDate = '2026-12-15T00:00:00'; // December 15, 2026
    
    const now = new Date().getTime();
    const target = new Date(meetDate).getTime();
    const difference = target - now;

    if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        document.getElementById('days').textContent = String(days).padStart(2, '0');
        document.getElementById('hours').textContent = String(hours).padStart(2, '0');
        document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
        document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
    } else {
        document.getElementById('days').textContent = '0';
        document.getElementById('hours').textContent = '0';
        document.getElementById('minutes').textContent = '0';
        document.getElementById('seconds').textContent = '0';
        document.getElementById('meetDateDisplay').textContent = '🎉 We are finally together! 🎉';
    }
}

// Update countdown every second
setInterval(updateCountdown, 1000);
updateCountdown();

// Load on page load
window.addEventListener('load', function() {
    loadMessages();
    loadReasons();
    loadStories();
    loadEvents();
});

// Love Messages functionality
function addMessage() {
    const messageInput = document.getElementById('messageInput');
    const message = messageInput.value.trim();

    if (message === '') {
        alert('Please write a message first! 💕');
        return;
    }

    const messagesList = document.getElementById('messagesList');
    
    const messageItem = document.createElement('div');
    messageItem.className = 'message-item';
    
    const now = new Date();
    const timeString = now.toLocaleString();
    
    messageItem.innerHTML = `
        <p>${escapeHtml(message)}</p>
        <div class="message-time">${timeString}</div>
    `;

    messagesList.insertBefore(messageItem, messagesList.firstChild);
    
    saveMessage(message, timeString);
    messageInput.value = '';
    messageInput.focus();
}

function saveMessage(message, time) {
    let messages = JSON.parse(localStorage.getItem('loveMessages')) || [];
    messages.unshift({ message, time });
    messages = messages.slice(0, 200);
    localStorage.setItem('loveMessages', JSON.stringify(messages));
}

function loadMessages() {
    const messages = JSON.parse(localStorage.getItem('loveMessages')) || [];
    const messagesList = document.getElementById('messagesList');
    messagesList.innerHTML = '';

    // If first time, add the initial message
    if (messages.length === 0) {
        const initialMessage = {
            message: "I am making this website and thinking about you 💕",
            time: new Date().toLocaleString()
        };
        messages.push(initialMessage);
        localStorage.setItem('loveMessages', JSON.stringify(messages));
    }

    messages.forEach(msg => {
        const messageItem = document.createElement('div');
        messageItem.className = 'message-item';
        messageItem.innerHTML = `
            <p>${escapeHtml(msg.message)}</p>
            <div class="message-time">${msg.time}</div>
        `;
        messagesList.appendChild(messageItem);
    });
}

// Reasons functionality
function addReason() {
    const reasonInput = document.getElementById('reasonInput');
    const reason = reasonInput.value.trim();

    if (reason === '') {
        alert('Please write a reason! ❤️');
        return;
    }

    const reasonsList = document.getElementById('reasonsList');
    let reasons = JSON.parse(localStorage.getItem('reasons')) || [];
    
    reasons.unshift(reason);
    reasons = reasons.slice(0, 99);
    
    localStorage.setItem('reasons', JSON.stringify(reasons));
    
    renderReasons();
    reasonInput.value = '';
    reasonInput.focus();
}

function renderReasons() {
    const reasons = JSON.parse(localStorage.getItem('reasons')) || [];
    const reasonsList = document.getElementById('reasonsList');
    reasonsList.innerHTML = '';

    reasons.forEach((reason, index) => {
        const reasonItem = document.createElement('div');
        reasonItem.className = 'reason-item';
        reasonItem.innerHTML = `
            <div class="reason-number">#${index + 1}</div>
            <p>${escapeHtml(reason)}</p>
        `;
        reasonsList.appendChild(reasonItem);
    });
}

function loadReasons() {
    let reasons = JSON.parse(localStorage.getItem('reasons')) || [];
    
    // If first time, add the initial reasons
    if (reasons.length === 0) {
        const initialReasons = [
            "She is beautiful",
            "She is kind",
            "She is understanding",
            "She is nice to me"
        ];
        reasons = initialReasons;
        localStorage.setItem('reasons', JSON.stringify(reasons));
    }
    
    renderReasons();
}

// Story editing
function editStory(type) {
    currentEditType = type;
    const modal = document.getElementById('editModal');
    const modalTitle = document.getElementById('modalTitle');
    const editInput = document.getElementById('editInput');
    
    let currentText = '';
    if (type === 'meet') {
        currentText = document.getElementById('meetStory').textContent;
        modalTitle.textContent = 'Edit: How We Met';
    } else if (type === 'why') {
        currentText = document.getElementById('whyStory').textContent;
        modalTitle.textContent = 'Edit: Why We Love Each Other';
    } else if (type === 'promise') {
        currentText = document.getElementById('promiseStory').textContent;
        modalTitle.textContent = 'Edit: Our Promise';
    }
    
    editInput.value = currentText;
    modal.style.display = 'block';
}

function saveEdit() {
    const editInput = document.getElementById('editInput');
    const text = editInput.value.trim();
    
    if (text === '') {
        alert('Please write something!');
        return;
    }
    
    if (currentEditType === 'meet') {
        document.getElementById('meetStory').textContent = text;
        localStorage.setItem('storyMeet', text);
    } else if (currentEditType === 'why') {
        document.getElementById('whyStory').textContent = text;
        localStorage.setItem('storyWhy', text);
    } else if (currentEditType === 'promise') {
        document.getElementById('promiseStory').textContent = text;
        localStorage.setItem('storyPromise', text);
    } else if (currentEditType.startsWith('event')) {
        const eventNumber = currentEditType.replace('event', '');
        const eventElement = document.getElementById(`event${eventNumber}`);
        eventElement.textContent = text;
        localStorage.setItem(`event${eventNumber}`, text);
    }
    
    closeModal();
}

function closeModal() {
    document.getElementById('editModal').style.display = 'none';
}

function loadStories() {
    const meet = localStorage.getItem('storyMeet');
    const why = localStorage.getItem('storyWhy');
    const promise = localStorage.getItem('storyPromise');
    
    if (meet) document.getElementById('meetStory').textContent = meet;
    if (why) document.getElementById('whyStory').textContent = why;
    if (promise) document.getElementById('promiseStory').textContent = promise;
}

// Event editing
function editEvent(eventNumber) {
    currentEditType = `event${eventNumber}`;
    const modal = document.getElementById('editModal');
    const modalTitle = document.getElementById('modalTitle');
    const editInput = document.getElementById('editInput');
    
    const eventElement = document.getElementById(`event${eventNumber}`);
    const currentText = eventElement.textContent;
    
    modalTitle.textContent = `Edit: ${eventElement.parentElement.querySelector('h3').textContent}`;
    editInput.value = currentText;
    modal.style.display = 'block';
}

function loadEvents() {
    for (let i = 1; i <= 4; i++) {
        const saved = localStorage.getItem(`event${i}`);
        if (saved) {
            document.getElementById(`event${i}`).textContent = saved;
        }
    }
}

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    const modal = document.getElementById('editModal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
});

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Allow Enter key to send message (Ctrl+Enter)
document.getElementById('messageInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter' && e.ctrlKey) {
        addMessage();
    }
});

// Allow Enter key to add reason
document.getElementById('reasonInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addReason();
    }
});

// Smooth scrolling for nav links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});