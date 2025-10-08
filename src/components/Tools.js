import styles from './tools.module.css';

export const Tools = ({ setSort, query, setQuery, handleSearch }) => {
  const toggleSort = () => {
    setSort((prev) => !prev);
  };

  return (
    <div className={styles.tools}>
      <div className={styles.tools_search}>
        <input
          className={styles.tools_search__input}
          placeholder="Поиск..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        ></input>
      </div>
      <button onClick={toggleSort}>Сортировать</button>
    </div>
  );
};
