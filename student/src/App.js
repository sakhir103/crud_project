
import './App.css';
import {createBrowserRouter, RouterProvider} from "react-router-dom";
import Applicant from './components/getstudent/Applicant';
import Put from './components/addstudent/Put';
import Edit from './components/updatestudent/Edit';

function App() {

  const route = createBrowserRouter([
    {
      path:"/",
      element: <Applicant/>
    },
    {
      path:"/add",
      element: <Put/>
    },
    {
      path:"/edit/:id",
      element: <Edit/>
    }

  ])

  return (
    <div className="App">
      <RouterProvider router={route}></RouterProvider>
    </div>
  );
}

export default App;
