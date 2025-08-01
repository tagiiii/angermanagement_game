/**
 * Anger Management Game Application
 * Main application for managing anger scenarios and coping strategies
 */

class AngerManagementApp {
    constructor() {
        this.questionSets = [];
        this.scenarios = [];
        this.currentIndex = 0;
        this.showingOptions = false;
        this.isLoading = false;
        this.selectedQuestionSet = null;
        this.selectedQuestions = [];
        
        this.initialize();
    }
    
    async initialize() {
        console.log('初期化開始...');
        try {
            await this.loadQuestionSets();
            this.setupEventListeners();
            this.showTopScreen();
            console.log('初期化完了');
        } catch (error) {
            console.error('初期化エラー:', error);
            this.showError(`初期化に失敗しました: ${error.message}`);
        }
    }
    
    async loadQuestionSets() {
        try {
            const response = await fetch('data/question-sets.json');
            if (!response.ok) {
                throw new Error(`HTTPエラー: ${response.status}`);
            }
            
            this.questionSets = await response.json();
            console.log(`${this.questionSets.length}個の質問セットを読み込みました`);
            
        } catch (error) {
            throw new Error(`質問セット情報の読み込みに失敗しました: ${error.message}`);
        }
    }
    
    async loadScenarios(questionSetFile) {
        this.showLoading();
        
        try {
            const response = await fetch(questionSetFile);
            if (!response.ok) {
                throw new Error(`HTTPエラー: ${response.status}`);
            }
            
            this.scenarios = await response.json();
            
            if (!Array.isArray(this.scenarios) || this.scenarios.length === 0) {
                throw new Error('シナリオデータが正しくありません');
            }
            
            console.log(`${this.scenarios.length}個のシナリオを読み込みました`);
            
        } catch (error) {
            throw new Error(`データの読み込みに失敗しました: ${error.message}`);
        }
    }
    
    setupEventListeners() {
        const nextButton = document.getElementById('nextButton');
        const backButton = document.getElementById('backButton');
        const restartButton = document.getElementById('restartButton');
        const retryButton = document.getElementById('retryButton');
        const backToTopButton = document.getElementById('backToTopButton');
        const startSessionButton = document.getElementById('startSessionButton');
        const startAllButton = document.getElementById('startAllButton');
        const selectAllButton = document.getElementById('selectAllButton');
        const deselectAllButton = document.getElementById('deselectAllButton');
        const copyScenarioBtn = document.getElementById('copyScenarioBtn');
        const copyOptionsBtn = document.getElementById('copyOptionsBtn');
        
        if (nextButton) {
            nextButton.addEventListener('click', () => this.nextStep());
        }
        if (backButton) {
            backButton.addEventListener('click', () => this.showTopScreen());
        }
        if (restartButton) {
            restartButton.addEventListener('click', () => this.restart());
        }
        if (retryButton) {
            retryButton.addEventListener('click', () => this.initialize());
        }
        if (backToTopButton) {
            backToTopButton.addEventListener('click', () => this.showTopScreen());
        }
        if (startSessionButton) {
            startSessionButton.addEventListener('click', () => this.startSelectedSession());
        }
        if (startAllButton) {
            startAllButton.addEventListener('click', () => this.startAllSession());
        }
        if (selectAllButton) {
            selectAllButton.addEventListener('click', () => this.selectAllQuestions());
        }
        if (deselectAllButton) {
            deselectAllButton.addEventListener('click', () => this.deselectAllQuestions());
        }
        if (copyScenarioBtn) {
            copyScenarioBtn.addEventListener('click', () => this.copyCurrentScenario());
        }
        if (copyOptionsBtn) {
            copyOptionsBtn.addEventListener('click', () => this.copyCurrentOptions());
        }
    }
    
    showTopScreen() {
        console.log('TOP画面表示');
        this.hideAllSections();
        this.renderQuestionSets();
        
        const topScreen = document.getElementById('topScreen');
        if (topScreen) {
            topScreen.style.display = 'block';
        }
        
        this.hideButtons();
    }
    
    renderQuestionSets() {
        const questionSetsContainer = document.getElementById('questionSets');
        if (!questionSetsContainer) return;
        
        questionSetsContainer.innerHTML = '';
        
        this.questionSets.forEach(questionSet => {
            const card = document.createElement('div');
            card.className = 'question-set-card';
            card.onclick = () => this.showPreview(questionSet);
            
            card.innerHTML = `
                <div class="question-set-header">
                    <div class="question-set-icon" style="background-color: ${questionSet.color}"></div>
                    <h3 class="question-set-title">${questionSet.title}</h3>
                </div>
                <p class="question-set-description">${questionSet.description}</p>
                <div class="question-set-meta">
                    <span class="difficulty-badge ${questionSet.difficulty}">${this.getDifficultyText(questionSet.difficulty)}</span>
                    <span>問題を確認する →</span>
                </div>
            `;
            
            questionSetsContainer.appendChild(card);
        });
    }
    
    getDifficultyText(difficulty) {
        const difficultyMap = {
            'beginner': '初級',
            'intermediate': '中級',
            'advanced': '上級'
        };
        return difficultyMap[difficulty] || difficulty;
    }
    
    async showPreview(questionSet) {
        console.log(`プレビュー表示: ${questionSet.title}`);
        this.selectedQuestionSet = questionSet;
        
        try {
            this.showLoading();
            await this.loadScenarios(questionSet.file);
            this.renderPreview(questionSet);
        } catch (error) {
            console.error('プレビュー表示エラー:', error);
            this.showError(`問題の読み込みに失敗しました: ${error.message}`);
        }
    }
    
    renderPreview(questionSet) {
        // プレビュー情報を設定
        const previewInfo = document.getElementById('previewInfo');
        const previewTitle = document.getElementById('previewTitle');
        const questionsPreview = document.getElementById('questionsPreview');
        
        if (previewTitle) {
            previewTitle.textContent = `${questionSet.title} - 問題一覧`;
        }
        
        if (previewInfo) {
            previewInfo.innerHTML = `
                <div class="preview-info-header">
                    <div class="preview-info-icon" style="background-color: ${questionSet.color}"></div>
                    <h3 class="preview-info-title">${questionSet.title}</h3>
                </div>
                <p class="preview-info-description">${questionSet.description}</p>
                <div class="preview-info-meta">
                    <span><strong>問題数:</strong> ${this.scenarios.length}問</span>
                    <span><strong>難易度:</strong> ${this.getDifficultyText(questionSet.difficulty)}</span>
                    <span><strong>予想時間:</strong> 約${this.scenarios.length * 3}分</span>
                </div>
            `;
        }
        
        // 問題一覧を表示
        if (questionsPreview) {
            questionsPreview.innerHTML = '';
            
            this.scenarios.forEach((scenario, index) => {
                const questionItem = document.createElement('div');
                questionItem.className = 'question-item';
                questionItem.dataset.questionIndex = index;
                
                questionItem.innerHTML = `
                    <div class="question-checkbox">
                        <input type="checkbox" id="question-${index}" data-question-index="${index}">
                    </div>
                    <div class="question-header">
                        <div class="question-number">${index + 1}</div>
                        <h4 class="question-title">${scenario.title}</h4>
                    </div>
                    <p class="question-description">${scenario.description}</p>
                    <div class="question-options">
                        <div class="question-options-title">対処法の選択肢:</div>
                        <ul>
                            ${scenario.options.map((option, i) => `<li>${i + 1}. ${option}</li>`).join('')}
                            <li>4. その他（他の方法がある場合）</li>
                        </ul>
                    </div>
                `;
                
                // チェックボックスのイベントリスナーを追加
                const checkbox = questionItem.querySelector('input[type="checkbox"]');
                checkbox.addEventListener('change', (e) => this.toggleQuestionSelection(index, e.target.checked));
                
                // 問題アイテム全体のクリックでチェックボックスを切り替え
                questionItem.addEventListener('click', (e) => {
                    if (e.target.type !== 'checkbox') {
                        const checkbox = questionItem.querySelector('input[type="checkbox"]');
                        checkbox.checked = !checkbox.checked;
                        this.toggleQuestionSelection(index, checkbox.checked);
                    }
                });
                
                questionsPreview.appendChild(questionItem);
            });
        }
        
        // 選択状況を初期化
        this.selectedQuestions = [];
        this.updateSelectionCount();
        
        this.hideAllSections();
        const previewScreen = document.getElementById('previewScreen');
        if (previewScreen) {
            previewScreen.style.display = 'block';
        }
    }
    
    toggleQuestionSelection(index, isSelected) {
        const questionItem = document.querySelector(`[data-question-index="${index}"]`);
        
        if (isSelected) {
            if (!this.selectedQuestions.includes(index)) {
                this.selectedQuestions.push(index);
            }
            questionItem.classList.add('selected');
        } else {
            this.selectedQuestions = this.selectedQuestions.filter(i => i !== index);
            questionItem.classList.remove('selected');
        }
        
        this.updateSelectionCount();
    }
    
    selectAllQuestions() {
        this.selectedQuestions = this.scenarios.map((_, index) => index);
        
        this.scenarios.forEach((_, index) => {
            const checkbox = document.getElementById(`question-${index}`);
            const questionItem = document.querySelector(`[data-question-index="${index}"]`);
            
            if (checkbox) checkbox.checked = true;
            if (questionItem) questionItem.classList.add('selected');
        });
        
        this.updateSelectionCount();
    }
    
    deselectAllQuestions() {
        this.selectedQuestions = [];
        
        this.scenarios.forEach((_, index) => {
            const checkbox = document.getElementById(`question-${index}`);
            const questionItem = document.querySelector(`[data-question-index="${index}"]`);
            
            if (checkbox) checkbox.checked = false;
            if (questionItem) questionItem.classList.remove('selected');
        });
        
        this.updateSelectionCount();
    }
    
    updateSelectionCount() {
        const selectedCountNumber = document.getElementById('selectedCountNumber');
        const startButton = document.getElementById('startSessionButton');
        
        if (selectedCountNumber) {
            selectedCountNumber.textContent = this.selectedQuestions.length;
        }
        
        if (startButton) {
            startButton.disabled = this.selectedQuestions.length === 0;
        }
    }
    
    async copyContent(copyType, questionIndex, buttonElement) {
        const scenario = this.scenarios[questionIndex];
        let textToCopy = '';
        
        if (copyType === 'question') {
            textToCopy = `${scenario.title}\n\n${scenario.description}`;
        } else if (copyType === 'options') {
            const optionsList = scenario.options.map((option, i) => `${i + 1}. ${option}`).join('\n');
            textToCopy = `対処法の選択肢:\n${optionsList}\n4. その他（他の方法がある場合）`;
        }
        
        try {
            await navigator.clipboard.writeText(textToCopy);
            this.showCopyFeedback(buttonElement, true);
            console.log(`コピーしました (${copyType}):`, textToCopy);
        } catch (err) {
            console.error('コピーに失敗しました:', err);
            this.showCopyFeedback(buttonElement, false);
            
            // フォールバック: テキストエリアを使用
            try {
                this.fallbackCopy(textToCopy);
                this.showCopyFeedback(buttonElement, true);
            } catch (fallbackErr) {
                console.error('フォールバックコピーも失敗しました:', fallbackErr);
                alert('コピーに失敗しました。手動でテキストを選択してコピーしてください。');
            }
        }
    }
    
    fallbackCopy(text) {
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.left = '-9999px';
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
    }
    
    showCopyFeedback(buttonElement, success) {
        const originalContent = buttonElement.innerHTML;
        const feedbackIcon = success ? '✓' : '✗';
        const feedbackColor = success ? '#4CAF50' : '#F44336';
        
        buttonElement.innerHTML = `<span style="color: ${feedbackColor}">${feedbackIcon}</span>`;
        buttonElement.style.backgroundColor = success ? '#E8F5E8' : '#FFEBEE';
        
        setTimeout(() => {
            buttonElement.innerHTML = originalContent;
            buttonElement.style.backgroundColor = '';
        }, 1500);
    }
    
    async copyCurrentScenario() {
        if (this.currentIndex >= this.scenarios.length) return;
        
        const scenario = this.scenarios[this.currentIndex];
        const angerLevels = `怒りレベルの目安:\n0. 怒らない\n1. 少し怒る\n2. 怒る\n3. かなり怒る\n4. とても怒る\n5. 激怒する`;
        const textToCopy = `${scenario.title}\n\n${scenario.description}\n\n${angerLevels}`;
        const buttonElement = document.getElementById('copyScenarioBtn');
        
        try {
            await navigator.clipboard.writeText(textToCopy);
            this.showCopyFeedback(buttonElement, true);
            console.log('シナリオをコピーしました:', textToCopy);
        } catch (err) {
            console.error('シナリオのコピーに失敗しました:', err);
            try {
                this.fallbackCopy(textToCopy);
                this.showCopyFeedback(buttonElement, true);
            } catch (fallbackErr) {
                this.showCopyFeedback(buttonElement, false);
                alert('コピーに失敗しました。手動でテキストを選択してコピーしてください。');
            }
        }
    }
    
    async copyCurrentOptions() {
        if (this.currentIndex >= this.scenarios.length) return;
        
        const scenario = this.scenarios[this.currentIndex];
        const optionsList = scenario.options.map((option, i) => `${i + 1}. ${option}`).join('\n');
        const textToCopy = `対処法の選択肢:\n${optionsList}\n4. その他（他の方法がある場合）`;
        const buttonElement = document.getElementById('copyOptionsBtn');
        
        try {
            await navigator.clipboard.writeText(textToCopy);
            this.showCopyFeedback(buttonElement, true);
            console.log('選択肢をコピーしました:', textToCopy);
        } catch (err) {
            console.error('選択肢のコピーに失敗しました:', err);
            try {
                this.fallbackCopy(textToCopy);
                this.showCopyFeedback(buttonElement, true);
            } catch (fallbackErr) {
                this.showCopyFeedback(buttonElement, false);
                alert('コピーに失敗しました。手動でテキストを選択してコピーしてください。');
            }
        }
    }
    
    async startSelectedSession() {
        if (this.selectedQuestions.length === 0) {
            alert('問題を選択してください。');
            return;
        }
        
        console.log('選択した問題でセッション開始:', this.selectedQuestions);
        
        // 選択された問題のみでシナリオ配列を作成
        const selectedScenarios = this.selectedQuestions
            .sort((a, b) => a - b) // インデックス順にソート
            .map(index => this.scenarios[index]);
        
        this.scenarios = selectedScenarios;
        this.currentIndex = 0;
        this.showingOptions = false;
        this.showScenario(0);
        this.showButtons();
    }
    
    async startAllSession() {
        console.log('全問題でセッション開始');
        this.currentIndex = 0;
        this.showingOptions = false;
        this.showScenario(0);
        this.showButtons();
    }
    
    async startSession() {
        console.log('セッション開始');
        this.currentIndex = 0;
        this.showingOptions = false;
        this.showScenario(0);
        this.showButtons();
    }
    
    async selectQuestionSet(questionSet) {
        console.log(`質問セット選択: ${questionSet.title}`);
        this.selectedQuestionSet = questionSet;
        
        try {
            await this.loadScenarios(questionSet.file);
            this.currentIndex = 0;
            this.showingOptions = false;
            this.showScenario(0);
            this.showButtons();
        } catch (error) {
            console.error('質問セット読み込みエラー:', error);
            this.showError(`質問セットの読み込みに失敗しました: ${error.message}`);
        }
    }
    
    showLoading() {
        this.hideAllSections();
        const loadingState = document.getElementById('loadingState');
        if (loadingState) {
            loadingState.style.display = 'block';
        }
    }
    
    showScenario(index) {
        if (index >= this.scenarios.length) {
            this.showCompletion();
            return;
        }
        
        const scenario = this.scenarios[index];
        console.log(`シナリオ表示: ${scenario.title}`);
        
        // 画像を設定
        const scenarioImage = document.getElementById('scenarioImage');
        if (scenarioImage) {
            scenarioImage.src = scenario.image;
            scenarioImage.onerror = () => {
                scenarioImage.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDQwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjRjhGOUZBIiBzdHJva2U9IiNFMkU4RjAiLz4KPHRleHQgeD0iMjAwIiB5PSIxNTAiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxOCIgZmlsbD0iIzY2NiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPuOCpOODoeODvOOCuOOBjOiqreOBv+i+vOOBvuOBvuOBm+OCkzwvdGV4dD4KPC9zdmc+';
            };
        }
        
        // タイトルと説明を設定
        const scenarioTitle = document.getElementById('scenarioTitle');
        const scenarioDescription = document.getElementById('scenarioDescription');
        
        if (scenarioTitle) scenarioTitle.textContent = scenario.title;
        if (scenarioDescription) scenarioDescription.textContent = scenario.description;
        
        this.showingOptions = false;
        this.hideAllSections();
        
        const scenarioContent = document.getElementById('scenarioContent');
        if (scenarioContent) {
            scenarioContent.style.display = 'block';
        }
        
        this.enableNextButton();
        this.updateProgress();
    }
    
    showOptions(index) {
        const scenario = this.scenarios[index];
        console.log(`選択肢表示: ${scenario.title}`);
        
        const optionsList = document.getElementById('optionsList');
        if (optionsList) {
            optionsList.innerHTML = '';
            
            // 3つの基本選択肢を追加
            scenario.options.forEach((option, i) => {
                const li = document.createElement('li');
                li.textContent = `${i + 1}. ${option}`;
                optionsList.appendChild(li);
            });
            
            // "その他"選択肢を追加
            const otherLi = document.createElement('li');
            otherLi.textContent = '4. その他（他の方法がある場合）';
            optionsList.appendChild(otherLi);
        }
        
        this.showingOptions = true;
        this.hideAllSections();
        
        const optionsContent = document.getElementById('optionsContent');
        if (optionsContent) {
            optionsContent.style.display = 'block';
        }
        
        this.enableNextButton();
        this.updateProgress();
    }
    
    showCompletion() {
        console.log('完了画面表示');
        this.hideAllSections();
        
        const completionContent = document.getElementById('completionContent');
        if (completionContent) {
            completionContent.style.display = 'block';
        }
        
        this.disableNextButton();
        this.showButtons();
    }
    
    showError(message) {
        console.error('エラー表示:', message);
        this.hideAllSections();
        
        const errorContent = document.getElementById('errorContent');
        const errorMessage = document.getElementById('errorMessage');
        
        if (errorMessage) errorMessage.textContent = message;
        if (errorContent) errorContent.style.display = 'block';
        
        this.disableNextButton();
        this.showButtons();
    }
    
    hideAllSections() {
        const sections = [
            'topScreen', 'previewScreen', 'loadingState', 'scenarioContent', 'optionsContent', 
            'completionContent', 'errorContent'
        ];
        
        sections.forEach(id => {
            const element = document.getElementById(id);
            if (element) {
                element.style.display = 'none';
            }
        });
    }
    
    updateProgress() {
        if (!this.scenarios || this.scenarios.length === 0) return;
        
        const currentStep = this.showingOptions ? this.currentIndex + 1 : this.currentIndex + 1;
        const totalSteps = this.scenarios.length;
        const progressPercent = (currentStep / totalSteps) * 100;
        
        // シナリオ画面の進捗バー
        const progressFill = document.getElementById('progressFill');
        const progressText = document.getElementById('progressText');
        
        if (progressFill) {
            progressFill.style.width = `${progressPercent}%`;
        }
        if (progressText) {
            progressText.textContent = `${currentStep} / ${totalSteps}`;
        }
        
        // 選択肢画面の進捗バー
        const progressFill2 = document.getElementById('progressFill2');
        const progressText2 = document.getElementById('progressText2');
        
        if (progressFill2) {
            progressFill2.style.width = `${progressPercent}%`;
        }
        if (progressText2) {
            progressText2.textContent = `${currentStep} / ${totalSteps}`;
        }
    }
    
    nextStep() {
        if (this.isLoading) return;
        
        console.log('次のステップ:', this.showingOptions ? '次のシナリオ' : '選択肢表示');
        
        if (!this.showingOptions) {
            this.showOptions(this.currentIndex);
        } else {
            this.currentIndex++;
            this.showScenario(this.currentIndex);
        }
    }
    
    restart() {
        console.log('リスタート');
        if (this.selectedQuestionSet) {
            this.selectQuestionSet(this.selectedQuestionSet);
        } else {
            this.showTopScreen();
        }
    }
    
    showButtons() {
        const nextButton = document.getElementById('nextButton');
        const backButton = document.getElementById('backButton');
        
        if (nextButton) nextButton.style.display = 'inline-block';
        if (backButton) backButton.style.display = 'inline-block';
    }
    
    hideButtons() {
        const nextButton = document.getElementById('nextButton');
        const backButton = document.getElementById('backButton');
        
        if (nextButton) nextButton.style.display = 'none';
        if (backButton) backButton.style.display = 'none';
    }
    
    enableNextButton() {
        const nextButton = document.getElementById('nextButton');
        if (nextButton) {
            nextButton.disabled = false;
            nextButton.textContent = '次へ';
        }
    }
    
    disableNextButton() {
        const nextButton = document.getElementById('nextButton');
        if (nextButton) {
            nextButton.disabled = true;
            nextButton.textContent = '完了';
        }
    }
}

// アプリケーション初期化
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM読み込み完了、アプリ初期化中...');
    try {
        window.angerManagementApp = new AngerManagementApp();
    } catch (error) {
        console.error('アプリケーション初期化エラー:', error);
        document.body.innerHTML = `
            <div style="padding: 40px; text-align: center; color: #E53E3E;">
                <h2>エラーが発生しました</h2>
                <p>アプリケーションの起動に失敗しました。</p>
                <p>ブラウザの開発ツールでコンソールを確認してください。</p>
                <button onclick="location.reload()" style="padding: 10px 20px; margin-top: 20px;">再読み込み</button>
            </div>
        `;
    }
});