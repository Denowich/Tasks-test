import { TaskDetail } from './TaskDetails';
import { TasksList } from './TasksList';

function MainPage() {
  return (
    <div style={{ display: 'flex', gap: '40px' }}>
      <TasksList />
      <TaskDetail />
    </div>
  );
}

export default MainPage;
