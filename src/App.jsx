import './App.css'
import { Provider } from 'react-redux';
import store from './redux/store';
import User from './User';
import UserForm from './UserForm';



function App() {
  return (
    <Provider store={store}>
      <div className="container">
        <h1>User Info</h1>
      <User />
      <UserForm />
      </div>
    </Provider>
    );
  }


export default App;