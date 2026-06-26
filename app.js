// FitFlux App Logic

document.addEventListener('DOMContentLoaded', () => {
    
    // Animate Activity Rings
    setTimeout(() => {
        const rings = document.querySelectorAll('.ring-progress');
        rings.forEach(ring => {
            const percent = ring.getAttribute('style').match(/--percent:\s*(\d+)/)[1];
            // The stroke-dashoffset transition handles the animation natively
            // Just need a slight delay to ensure CSS has loaded
        });
    }, 100);

    // Generate Chart Data
    const generateChartData = () => {
        const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
        const data = [450, 520, 300, 650, 480, 800, 200]; // sample calories
        const maxVal = Math.max(...data);
        
        const chartContainer = document.getElementById('barChartContainer');
        chartContainer.innerHTML = '';
        
        data.forEach((val, index) => {
            const heightPercent = (val / maxVal) * 100;
            
            const barWrap = document.createElement('div');
            barWrap.className = 'bar-wrapper';
            
            barWrap.innerHTML = `
                <div class="bar" style="height: 100%;">
                    <div class="fill" style="height: 0%;" data-target="${heightPercent}%"></div>
                </div>
                <span class="day-label">${days[index]}</span>
            `;
            
            chartContainer.appendChild(barWrap);
        });

        // Animate bars
        setTimeout(() => {
            const fills = document.querySelectorAll('.bar .fill');
            fills.forEach(fill => {
                fill.style.height = fill.getAttribute('data-target');
            });
        }, 300);
    };

    generateChartData();

    // AI Chat Interaction
    const chatInput = document.querySelector('.chat-input input');
    const chatBtn = document.querySelector('.chat-input button');
    const chatBox = document.querySelector('.coach-chat');

    const addMessage = (text, isUser = true) => {
        const bubble = document.createElement('div');
        bubble.className = `chat-bubble ${isUser ? 'user' : 'ai'}`;
        bubble.innerHTML = `<p>${text}</p>`;
        chatBox.appendChild(bubble);
        chatBox.scrollTop = chatBox.scrollHeight;
    };

    const handleSend = () => {
        const text = chatInput.value.trim();
        if (text) {
            addMessage(text, true);
            chatInput.value = '';
            
            // Mock AI Response
            setTimeout(() => {
                const responses = [
                    "Great job today! Make sure to hydrate.",
                    "Your consistency is impressive. Keep it up! 💪",
                    "Based on your recent activity, I suggest some light cardio tomorrow."
                ];
                const randomRes = responses[Math.floor(Math.random() * responses.length)];
                addMessage(randomRes, false);
            }, 1500);
        }
    };

    chatBtn.addEventListener('click', handleSend);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSend();
    });
});
