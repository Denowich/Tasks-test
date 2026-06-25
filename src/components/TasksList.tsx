import { useState } from 'react';
import styles from './TasksList.module.css';

export const TasksList = (props) => {
  const [selectedTaskId, setSelectedTaskId] = useState(null);
  //   const [tasks, setTasks] = useState(null)

  //   useEffect(() => {
  //     fetch('https://trelly.it-incubator.app/api/1.0/boards/tasks', {
  //       headers: {
  //         'api-key': 'a05082ad-f5dc-4fc2-8cfd-9107bfef54be',
  //       },
  //     })
  //       .then((res) => res.json())
  //       .then((json) => setTasks(json.data));
  //   }, []);

  const tasks = [
    {
      id: '4f310604-82b5-4afd-b9a4-ddf12dfac0a3',
      type: 'tasks',
      attributes: {
        title: 'learn useEffect',
        boardId: '13923117-72de-4788-a7f0-4c42f162a5ab',
        status: 2,
        priority: 3,
        addedAt: '2025-09-09T08:30:59.034Z',
        attachmentsCount: 0,
      },
    },

    {
      id: '07b51554-f680-4b5f-8e81-dbcbe32d08cc',
      type: 'tasks',
      attributes: {
        title: 'html',
        boardId: 'e11c9480-dd73-4b08-a5fd-452465467805',
        status: 0,
        priority: 1,
        addedAt: '2025-08-27T17:51:48.031Z',
        attachmentsCount: 0,
      },
    },
  ];

  return (
    <div>
      <h1>TasksList</h1>
      <button className={styles.buttonAdd}>+</button>
      <input
        type='text'
        placeholder='Enter new task...'
        className={styles.input}
      ></input>
      <br />

      <button
        className={styles.button}
        onClick={() => {
          setSelectedTaskId(null);
        }}
      >
        Reset selection
      </button>

      {tasks === null && <span>Loading...</span>}
      {tasks.length === 0 && <span>No tasks</span>}

      <div>
        <ul>
          <ol>
            {tasks?.map((task) => {
              return (
                <li key={task.id}>
                  <div
                    className={styles.track}
                    // style={{
                    //   border:
                    //     task.id === selectedTaskId
                    //       ? '5px solid blue'
                    //       : '5px solid black',
                    // }}
                  >
                    <div
                      onClick={() => {
                        setSelectedTaskId(task.id);
                      }}
                    >
                      <b>Заголовок: </b>
                      {task.attributes.title}
                    </div>

                    <div className={styles.b}>
                      <b>Статус: </b>
                      <input
                        type='checkbox'
                        checked={task.attributes.status}
                        className={styles.checkbox}
                      ></input>
                    </div>

                    <div>
                      <b>Дата создания задачи: </b>
                      {new Date(task.attributes.addedAt).toLocaleDateString()}
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </ul>
      </div>
    </div>
  );
};
