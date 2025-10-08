import {
  UseRequestGetList,
  UseRequestAddItem,
  UseRequestDeleteItem,
  UseRequestDeleteAll,
  UseRequestEditItem,
} from './hooks/index';
import { Tools } from './components/Tools';
import { useState } from 'react';
import styles from './App.module.css';

export const App = () => {
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState(false);
  const [list, setList] = useState([]);
  const [editValue, setEditValue] = useState('');
  const [editId, setEditId] = useState(false);
  const [taskValue, setTaskValue] = useState('');
  const [refresh, setRefresh] = useState(false);
  UseRequestGetList(refresh, setList);
  const requestAddItem = UseRequestAddItem(setRefresh);
  const requestDeleteItem = UseRequestDeleteItem(setRefresh);
  const requestDeleteAll = UseRequestDeleteAll(setRefresh);
  const requestEditItem = UseRequestEditItem(setRefresh);

  const handleSubmit = (e) => {
    e.preventDefault();
    const id = Date.now();
    setTaskValue('');
    requestAddItem(id, taskValue);
  };

  const handleDelete = (id) => {
    requestDeleteItem(id);
  };

  const handleEdit = (id) => {
    setEditId(id);
  };
  const handleSave = (id) => {
    requestEditItem(id, editValue);
    setEditId('');
  };
  let displayedList = sort
    ? [...list].sort((a, b) => a.task.localeCompare(b.task))
    : list;
  const filteredList = displayedList.filter((task) =>
    task.task.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className={styles.App}>
      <button
        className={styles.deleteAllButton}
        onClick={() => requestDeleteAll(list)}
      >
        Очистить список
      </button>
      <div className={styles.toDoContainer}>
        <h1>TODO лист</h1>
        <form className={styles.addTaskForm} onSubmit={handleSubmit}>
          <input
            className={styles.input}
            type="text"
            value={taskValue}
            onChange={(e) => setTaskValue(e.target.value)}
          />
          <button className={styles.button} type="submit">
            Добавить
          </button>
        </form>
        <Tools setSort={setSort} query={query} setQuery={setQuery} />

        <ul className={styles.tasks}>
          {list.length === 0 && (
            <div className={styles.emptyList}>Нет задач...</div>
          )}

          {filteredList.map(({ id, task }) =>
            editId === id ? (
              <li className={styles.taskValue} key={id}>
                <input
                  className={styles.taskEditor}
                  type="text"
                  onBlur={() => setEditId('')}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleSave(id);
                  }}
                  onChange={(e) => setEditValue(e.target.value)}
                  defaultValue={task}
                />
                <div className={styles.taskButtons}>
                  <button onClick={() => handleSave(id)}>Сохранить</button>
                  <button onClick={() => setEditId('')}>Отмена</button>
                </div>
              </li>
            ) : (
              <li className={styles.taskValue} key={id}>
                <label className={styles.taskValue}>
                  <input className={styles.checkbox} type="checkbox" />
                  {task}
                </label>
                <div className={styles.taskButtons}>
                  <button onClick={() => handleEdit(id)}>Изменить</button>
                  <button onClick={() => handleDelete(id)}>Удалить</button>
                </div>
              </li>
            )
          )}
        </ul>
      </div>
    </div>
  );
};
