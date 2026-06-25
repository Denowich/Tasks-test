import { useState } from 'react';

export const TaskDetail = (props) => {
  const [taskDetail, setTaskDetail] = useState(null);
  const [selectedTaskId, setSelectedTaskId] = useState(null);

  return (
    <div>
      <div>
        <h2>Descriptions: </h2>
        <h3>Details: </h3>
        {!selectedTaskId && !taskDetail && 'Task is not selected'}
        {selectedTaskId && !taskDetail && 'Loading...'}
      </div>
    </div>
  );
};
