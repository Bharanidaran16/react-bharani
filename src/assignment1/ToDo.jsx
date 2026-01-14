import { useSelector, useDispatch } from 'react-redux';
import { useState } from 'react';
import { addTodo, deleteTodo } from './todoSlice';

const Todo = () => {
    const [text, setText] = useState('');
    const todoData = useSelector((state) => state.todo);
    const dispatch = useDispatch();

    const handleAdd = (e) => {
        e.preventDefault();
        if(text.trim() === '') return;
        dispatch(addTodo(text));
        setText('');
    };

    const handleTodoDelete = (id) => {
        dispatch(deleteTodo(id));
    };

    return (
        <>
            <h2>Todo Component</h2>

            <div>
                <form onSubmit={handleAdd}>
                    <input 
                        name="todo" 
                        type="text" 
                        placeholder="enter todo item"
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                    />
                    <button style={{ marginLeft: '10px' }} type="submit">Add My Todo</button>
                </form>

                <div>
                    {
                        todoData.map((todo) => {
                            return (
                                <div key={todo.id}>
                                    <div style={{ margin: '10px', padding: '5px', border: '2px solid black', borderRadius: '20px', display: 'inline-block', width: '140px', position: 'relative' }}>{todo.text}</div>
                                    <button onClick={() => handleTodoDelete(todo.id)}>
                                        Delete Todo
                                        </button>
                                </div>
                            )
                        })

                    }
                </div>
            </div>
        </>
    )
}

export default Todo;