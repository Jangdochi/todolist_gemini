document.addEventListener('DOMContentLoaded', () => {
    const todoForm = document.getElementById('todo-form');
    const todoTitleInput = document.getElementById('todo-title');
    const todoDetailsInput = document.getElementById('todo-details');
    const todoList = document.getElementById('todo-list');

    // 로컬 스토리지에서 Todo 목록을 가져오거나 빈 배열로 초기화합니다.
    const getTodos = () => {
        const todos = localStorage.getItem('todos');
        return todos ? JSON.parse(todos) : [];
    };

    // Todo 목록을 로컬 스토리지에 저장합니다.
    const saveTodos = (todos) => {
        localStorage.setItem('todos', JSON.stringify(todos));
    };

    // Todo 목록을 화면에 렌더링합니다.
    const renderTodos = () => {
        const todos = getTodos();
        todoList.innerHTML = ''; // 기존 목록을 비웁니다.

        todos.forEach((todo, index) => {
            const li = document.createElement('li');
            // 상세 내용이 비어있지 않은 경우에만 상세 내용 div를 추가합니다.
            const detailsHTML = todo.details ? `<div class="todo-details">${todo.details}</div>` : '';
            
            li.innerHTML = `
                <div class="todo-item">
                    <div class="todo-title">${todo.title}</div>
                    ${detailsHTML}
                </div>
                <button class="delete-btn" data-index="${index}">삭제</button>
            `;
            todoList.appendChild(li);
        });
    };

    // 폼 제출 이벤트를 처리합니다.
    todoForm.addEventListener('submit', (e) => {
        e.preventDefault(); // 폼의 기본 제출 동작(페이지 새로고침)을 막습니다.

        const title = todoTitleInput.value.trim();
        const details = todoDetailsInput.value.trim();

        if (title) {
            const todos = getTodos();
            todos.push({ title, details });
            saveTodos(todos);
            renderTodos();

            // 입력 필드를 초기화합니다.
            todoTitleInput.value = '';
            todoDetailsInput.value = '';
        }
    });

    // 삭제 및 제목 클릭 이벤트를 처리합니다. (이벤트 위임 사용)
    todoList.addEventListener('click', (e) => {
        const target = e.target;

        // 삭제 버튼 클릭 시
        if (target.classList.contains('delete-btn')) {
            const index = parseInt(target.getAttribute('data-index'), 10);
            const todos = getTodos();
            todos.splice(index, 1); // 배열에서 해당 인덱스의 항목을 제거합니다.
            saveTodos(todos);
            renderTodos();
            return; // 이벤트 처리를 여기서 중단합니다.
        }

        // 제목 클릭 시
        const titleDiv = target.closest('.todo-title');
        if (titleDiv) {
            const detailsDiv = titleDiv.nextElementSibling;
            if (detailsDiv && detailsDiv.classList.contains('todo-details')) {
                detailsDiv.style.display = detailsDiv.style.display === 'block' ? 'none' : 'block';
            }
        }
    });

    // 페이지 로드 시 Todo 목록을 렌더링합니다.
    renderTodos();
});
