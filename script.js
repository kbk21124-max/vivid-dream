// 전역 변수
let goals = JSON.parse(localStorage.getItem('vividDreamGoals')) || [];
let currentGoalId = null;
let currentTodoType = null;

// DOM 요소들
const screens = {
    home: document.getElementById('home-screen'),
    goals: document.getElementById('goals-screen'),
    goalForm: document.getElementById('goal-form-screen'),
    goalDetail: document.getElementById('goal-detail-screen'),
    archive: document.getElementById('archive-screen')
};

const modal = document.getElementById('todo-modal');
const todoForm = document.getElementById('todo-form');
const goalForm = document.getElementById('goal-form');

// 초기화
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
});

// 앱 초기화
function initializeApp() {
    updateGoalsList();
    updateCurrentGoal();
    updateArchive();
    
    // 오늘 날짜를 기본값으로 설정
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('goal-date').min = today;
}

// 이벤트 리스너 설정
function setupEventListeners() {
    // 목표 폼 제출
    goalForm.addEventListener('submit', handleGoalSubmit);
    
    // To-do 폼 제출
    todoForm.addEventListener('submit', handleTodoSubmit);
    
    // 모달 외부 클릭 시 닫기
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeTodoModal();
        }
    });
}

// 화면 전환 함수들
function showHome() {
    hideAllScreens();
    screens.home.classList.add('active');
    updateCurrentGoal();
}

function showGoals() {
    hideAllScreens();
    screens.goals.classList.add('active');
    updateGoalsList();
}

function showGoalForm() {
    hideAllScreens();
    screens.goalForm.classList.add('active');
    goalForm.reset();
}

function showGoalDetail(goalId) {
    hideAllScreens();
    screens.goalDetail.classList.add('active');
    currentGoalId = goalId;
    loadGoalDetail(goalId);
}

function showArchive() {
    hideAllScreens();
    screens.archive.classList.add('active');
    updateArchive();
}

function hideAllScreens() {
    Object.values(screens).forEach(screen => {
        screen.classList.remove('active');
    });
}

// 목표 관련 함수들
function handleGoalSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(goalForm);
    const goalName = formData.get('goalName');
    const goalDate = formData.get('goalDate');
    
    const newGoal = {
        id: Date.now().toString(),
        name: goalName,
        date: goalDate,
        createdAt: new Date().toISOString(),
        todos: {
            daily: [],
            weekly: [],
            monthly: []
        },
        completed: false
    };
    
    goals.push(newGoal);
    saveGoals();
    showHome();
}

function loadGoalDetail(goalId) {
    const goal = goals.find(g => g.id === goalId);
    if (!goal) return;
    
    document.getElementById('detail-goal-name').textContent = goal.name;
    document.getElementById('detail-goal-dday').textContent = calculateDday(goal.date);
    
    // To-do 목록 렌더링
    renderTodos('daily', goal.todos.daily);
    renderTodos('weekly', goal.todos.weekly);
    renderTodos('monthly', goal.todos.monthly);
}

function renderTodos(type, todos) {
    const container = document.getElementById(`${type}-todos`);
    container.innerHTML = '';
    
    todos.forEach(todo => {
        const todoElement = createTodoElement(todo, type);
        container.appendChild(todoElement);
    });
}

function createTodoElement(todo, type) {
    const div = document.createElement('div');
    div.className = `todo-item ${todo.completed ? 'completed' : ''}`;
    div.innerHTML = `
        <input type="checkbox" class="todo-checkbox" ${todo.completed ? 'checked' : ''} 
               onchange="toggleTodo('${todo.id}', '${type}')">
        <span class="todo-text">${todo.name}</span>
    `;
    return div;
}

// To-do 관련 함수들
function addTodo(type) {
    currentTodoType = type;
    modal.classList.add('active');
    document.getElementById('todo-name').focus();
}

function closeTodoModal() {
    modal.classList.remove('active');
    todoForm.reset();
    currentTodoType = null;
}

function handleTodoSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(todoForm);
    const todoName = formData.get('todoName');
    
    if (!currentGoalId || !currentTodoType) return;
    
    const goal = goals.find(g => g.id === currentGoalId);
    if (!goal) return;
    
    const newTodo = {
        id: Date.now().toString(),
        name: todoName,
        completed: false,
        createdAt: new Date().toISOString()
    };
    
    goal.todos[currentTodoType].push(newTodo);
    saveGoals();
    
    renderTodos(currentTodoType, goal.todos[currentTodoType]);
    closeTodoModal();
}

function toggleTodo(todoId, type) {
    const goal = goals.find(g => g.id === currentGoalId);
    if (!goal) return;
    
    const todo = goal.todos[type].find(t => t.id === todoId);
    if (todo) {
        todo.completed = !todo.completed;
        saveGoals();
        renderTodos(type, goal.todos[type]);
        
        // 모든 To-do가 완료되었는지 확인
        checkGoalCompletion(goal);
    }
}

function checkGoalCompletion(goal) {
    const allTodos = [...goal.todos.daily, ...goal.todos.weekly, ...goal.todos.monthly];
    const completedTodos = allTodos.filter(todo => todo.completed);
    
    if (allTodos.length > 0 && allTodos.length === completedTodos.length) {
        goal.completed = true;
        goal.completedAt = new Date().toISOString();
        saveGoals();
        showHome();
    }
}

// D-day 계산
function calculateDday(targetDate) {
    const today = new Date();
    const target = new Date(targetDate);
    
    // 시간을 제거하고 날짜만 비교
    today.setHours(0, 0, 0, 0);
    target.setHours(0, 0, 0, 0);
    
    const diffTime = target - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays > 0) {
        return `D-${diffDays}`;
    } else if (diffDays === 0) {
        return 'D-Day';
    } else {
        return `D+${Math.abs(diffDays)}`;
    }
}

// 목표 목록 업데이트
function updateGoalsList() {
    const goalsList = document.getElementById('goals-list');
    goalsList.innerHTML = '';
    
    const activeGoals = goals.filter(goal => !goal.completed);
    
    if (activeGoals.length === 0) {
        goalsList.innerHTML = '<p style="text-align: center; color: #666; padding: 20px;">설정된 목표가 없습니다.</p>';
        return;
    }
    
    activeGoals.forEach(goal => {
        const goalCard = createGoalCard(goal);
        goalsList.appendChild(goalCard);
    });
}

function createGoalCard(goal) {
    const div = document.createElement('div');
    div.className = 'goal-card';
    div.onclick = () => showGoalDetail(goal.id);
    
    div.innerHTML = `
        <div class="goal-header">
            <div class="goal-name">${goal.name}</div>
            <div class="goal-dday">${calculateDday(goal.date)}</div>
        </div>
        <div class="goal-date">목표일: ${formatDate(goal.date)}</div>
    `;
    
    return div;
}

// 현재 목표 업데이트
function updateCurrentGoal() {
    const currentGoalContainer = document.getElementById('current-goal');
    const activeGoals = goals.filter(goal => !goal.completed);
    
    if (activeGoals.length === 0) {
        currentGoalContainer.innerHTML = `
            <div class="no-goal">
                <i class="fas fa-plus-circle"></i>
                <p>아직 설정된 목표가 없습니다</p>
                <button class="btn-primary" onclick="showGoalForm()">
                    목표 설정하기
                </button>
            </div>
        `;
        return;
    }
    
    // 가장 가까운 목표를 현재 목표로 설정
    const closestGoal = activeGoals.reduce((closest, current) => {
        const closestDate = new Date(closest.date);
        const currentDate = new Date(current.date);
        const today = new Date();
        
        const closestDiff = Math.abs(closestDate - today);
        const currentDiff = Math.abs(currentDate - today);
        
        return currentDiff < closestDiff ? current : closest;
    });
    
    currentGoalContainer.innerHTML = `
        <div class="goal-card" onclick="showGoalDetail('${closestGoal.id}')">
            <div class="goal-header">
                <div class="goal-name">${closestGoal.name}</div>
                <div class="goal-dday">${calculateDday(closestGoal.date)}</div>
            </div>
            <div class="goal-date">목표일: ${formatDate(closestGoal.date)}</div>
        </div>
    `;
}

// 보관함 업데이트
function updateArchive() {
    const archiveList = document.getElementById('archive-list');
    const completedGoals = goals.filter(goal => goal.completed);
    
    if (completedGoals.length === 0) {
        archiveList.innerHTML = '<p style="text-align: center; color: #666; padding: 20px;">완료된 목표가 없습니다.</p>';
        return;
    }
    
    archiveList.innerHTML = '';
    completedGoals.forEach(goal => {
        const archiveItem = createArchiveItem(goal);
        archiveList.appendChild(archiveItem);
    });
}

function createArchiveItem(goal) {
    const div = document.createElement('div');
    div.className = 'archive-item';
    
    const totalTodos = goal.todos.daily.length + goal.todos.weekly.length + goal.todos.monthly.length;
    const completedTodos = goal.todos.daily.filter(t => t.completed).length + 
                          goal.todos.weekly.filter(t => t.completed).length + 
                          goal.todos.monthly.filter(t => t.completed).length;
    
    div.innerHTML = `
        <h4>${goal.name}</h4>
        <p>완료일: ${formatDate(goal.completedAt)}</p>
        <p>달성률: ${totalTodos > 0 ? Math.round((completedTodos / totalTodos) * 100) : 0}% (${completedTodos}/${totalTodos})</p>
    `;
    
    return div;
}

// 유틸리티 함수들
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('ko-KR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

function saveGoals() {
    localStorage.setItem('vividDreamGoals', JSON.stringify(goals));
}

// 키보드 단축키
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeTodoModal();
    }
});

// 목표 삭제 기능 (선택사항)
function deleteGoal(goalId) {
    if (confirm('정말로 이 목표를 삭제하시겠습니까?')) {
        goals = goals.filter(goal => goal.id !== goalId);
        saveGoals();
        showHome();
    }
}

// 목표 편집 기능 (선택사항)
function editGoal(goalId) {
    const goal = goals.find(g => g.id === goalId);
    if (!goal) return;
    
    document.getElementById('goal-name').value = goal.name;
    document.getElementById('goal-date').value = goal.date;
    
    // 임시로 목표 ID 저장
    goalForm.dataset.editId = goalId;
    
    showGoalForm();
}

// 목표 폼 제출 핸들러 수정
function handleGoalSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(goalForm);
    const goalName = formData.get('goalName');
    const goalDate = formData.get('goalDate');
    const editId = goalForm.dataset.editId;
    
    if (editId) {
        // 편집 모드
        const goal = goals.find(g => g.id === editId);
        if (goal) {
            goal.name = goalName;
            goal.date = goalDate;
        }
        delete goalForm.dataset.editId;
    } else {
        // 새 목표 생성
        const newGoal = {
            id: Date.now().toString(),
            name: goalName,
            date: goalDate,
            createdAt: new Date().toISOString(),
            todos: {
                daily: [],
                weekly: [],
                monthly: []
            },
            completed: false
        };
        goals.push(newGoal);
    }
    
    saveGoals();
    showHome();
}
