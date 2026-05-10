class LottoHeader extends HTMLElement {
    constructor() {
        super();
        const shadow = this.attachShadow({ mode: 'open' });
        const h1 = document.createElement('h1');
        h1.textContent = '금주의 로또 번호 추천';
        shadow.appendChild(h1);
    }
}

class LottoBall extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    static get observedAttributes() {
        return ['number'];
    }

    attributeChangedCallback(name, oldValue, newValue) {
        if (name === 'number') {
            this.render();
        }
    }

    getBackgroundColor(number) {
        if (number <= 10) return '#fbc400'; // Yellow
        if (number <= 20) return '#69c8f2'; // Blue
        if (number <= 30) return '#ff7272'; // Red
        if (number <= 40) return '#aaaaaa'; // Gray
        return '#b0d840'; // Green
    }

    render() {
        const number = this.getAttribute('number');
        this.shadowRoot.innerHTML = `
            <style>
                .lotto-ball {
                    width: 50px;
                    height: 50px;
                    border-radius: 50%;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    font-size: 1.5rem;
                    font-weight: bold;
                    color: white;
                    background-color: ${this.getBackgroundColor(number)};
                    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
                }
            </style>
            <div class="lotto-ball">${number}</div>
        `;
    }
}

class LottoGenerator extends HTMLElement {
    constructor() {
        super();
        const shadow = this.attachShadow({ mode: 'open' });
        this.numbers = [];

        const container = document.createElement('div');
        container.innerHTML = `
            <div class="lotto-ball-container"></div>
            <button>번호 생성</button>
        `;
        shadow.appendChild(container);

        shadow.querySelector('button').addEventListener('click', () => this.generateNumbers());
        this.render();
    }

    generateNumbers() {
        const numbers = new Set();
        while (numbers.size < 6) {
            numbers.add(Math.floor(Math.random() * 45) + 1);
        }
        this.numbers = [...numbers].sort((a, b) => a - b);
        this.render();
    }

    render() {
        const container = this.shadowRoot.querySelector('.lotto-ball-container');
        container.innerHTML = '';
        this.numbers.forEach(number => {
            const lottoBall = document.createElement('lotto-ball');
            lottoBall.setAttribute('number', number);
            container.appendChild(lottoBall);
        });
    }
}

customElements.define('lotto-header', LottoHeader);
customElements.define('lotto-ball', LottoBall);
customElements.define('lotto-generator', LottoGenerator);
