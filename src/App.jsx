import { useCallback, useEffect, useState } from 'react'
import '@ant-design/v5-patch-for-react-19';
import "bootstrap/dist/js/bootstrap.bundle";
import './App.scss'
import { Button, Col, Input, message, Row, Space } from 'antd'
import axios from 'axios';
import Register from './Register';


const initialState = { title: "", location: "", description: "" }
function App() {
  const [state, setState] = useState(initialState)
  const [todos, setTodos] = useState([])
  const [datas, setDatas] = useState([])
  const [isProcessing, setIsProcessing] = useState(false)


  const handleChange = (e) => setState(s => ({ ...s, [e.target.name]: e.target.value }))

  const getTodo = useCallback(() => {

    const token = localStorage.getItem("jwt")
    const config = { headers: { Authorization: `Bearer ${token}` } }
    setIsProcessing(true)
    axios.get("http://localhost:8000/todos/get", config)
      .then(({ status, data }) => {
        if (status === 200) {
          setTodos(data.todo)
          // console.log('data.todo', data.todo)
          // console.log('todos', todos)
        }
      })
      .catch((error) => {
        message.error("Something went wrong while getting todo")
        console.error(error)
        setIsProcessing(false)
      })
      .finally(() => {

        setIsProcessing(false)
      })

  }, [])

  useEffect(() => {
    const token = localStorage.getItem("jwt");
    console.log("JWT on refresh:", token); 

    if (token) {
      getTodo();
    } else {
      message.error("JWT not found — please login again.");
    }
  }, [getTodo]);

  // useEffect(() => { getTodo() }, [getTodo])

  const getRandomId = () => Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2)

  const handleSumbit = () => {
    let { title, location, description } = state
    const id = getRandomId()
    const todo = { id, title, location, description }
    const token = localStorage.getItem("jwt")
    const config = { headers: { Authorization: `Bearer ${token}` } }
    setIsProcessing(true)
    axios.post("http://localhost:8000/todos/create", todo, config)
      .then(({ status, data }) => {
        if (status === 201) {
          message.success(data.message)
          setTodos(todos => [data.todo, ...todos])
        }
      })
      .catch((error) => {
        message.error("Something went wrong while adding new todo")
        console.error(error)
        setIsProcessing(false)
      })
      .finally(() => {

        setIsProcessing(false)
      })
  }

  const handleGetting = () => {
    setIsProcessing(true)
    axios.get("http://localhost:8000/todos/get-all")
      .then(({ status, data }) => {
        if (status === 200) {
          setDatas(data.todo)
          console.log('todos all', datas)
        }
      })
      .catch((error) => {
        message.error("Something went wrong while getting todo")
        console.error(error)
        setIsProcessing(false)
      })
      .finally(() => {

        setIsProcessing(false)
      })

  }

  const handleUpdate = () => {
    const todo = todos[0]
    console.log('todo.id', todo.id)
    console.log('todo', todo)
    if (todo) {
      message.success("Todo Update success fully")
    }
    let { title, location, description } = state

    const updatedData = { title, location, description };
    const token = localStorage.getItem("jwt")
    const config = { headers: { Authorization: `Bearer ${token}` } }
    setIsProcessing(true)
    axios.patch(`http://localhost:8000/todos/update/${todo.id}`, updatedData, config)
      .then(({ status, data }) => {
        if (status === 200) {
          message.success(data.message)
           const updatedTodos = todos.map(item => {
          if (item.id === todo.id) return data.todo;
          return item;
        });
          setTodos(updatedTodos)
          console.log('todos', todos)
          message.success("Todo update correctly")
        }
      })
      .catch((error) => {
        message.error("Something went wrong while adding new todo")
        console.error(error)
        setIsProcessing(false)
      })
      .finally(() => {

        setIsProcessing(false)
      })
  }
const handleDelete = (id) => {
    
    const token = localStorage.getItem("jwt")
    const config = { headers: { Authorization: `Bearer ${token}` } }
    setIsProcessing(true)
    axios.delete(`http://localhost:8000/todos/delete/${id}`, config)
      .then(({ status, data }) => {
        if (status === 200) {
          message.success(data.message)
           const deletedTodo = todos.filter(item=>item.id !== id);
          setTodos(deletedTodo)
          console.log('todos', todos)
          message.success("Todo Deleted Successfully")
        }
      })
      .catch((error) => {
        message.error("Something went wrong while adding new todo")
        console.error(error)
        setIsProcessing(false)
      })
      .finally(() => {

        setIsProcessing(false)
      })
  }



 

  return (
    <>
      <div className="container">
        <main className='mb-4' style={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", minHeight: "100vh" }}>

          <Row gutter={[16, 16]} className='mt-5'>
            <Col span={24}>

              <Input type='text' name='title' placeholder='Enter Title' onChange={handleChange} />

            </Col>
            <Col span={24}>
              <Input type='text' name='location' placeholder='Enter Your Location' onChange={handleChange} />
            </Col>
            <Col span={24}>
              <Input.TextArea className='mb-2' type='text' name='description' placeholder='Enter Your description' onChange={handleChange} />
            </Col>
            <Col span={24}>
              <Space>

                <Button className='mt-5 me-2' loading={isProcessing} onClick={handleSumbit}>
                  Add Todo
                </Button>
                <Button className='mt-5' onClick={getTodo}>
                  Get Todo
                </Button> 
                <Button className='mt-5' onClick={handleGetting} >Get All</Button>
                <Button className='mt-5' onClick={handleUpdate}>Update</Button>

              </Space>

            </Col>
           
            <Col span={24}>
            <pre>{JSON.stringify(todos, null, 2)}</pre>
              {todos.map((todo) => (
                <div key={todo.id}>
                  <h3>{todo.title}</h3>
                  <h3>{todo.location}</h3>
                  <h3>{todo.description}</h3>
                  <Button className='mt-5'  onClick={()=>handleDelete(todo.id)}>Delete Single todo</Button>
                  {/* <button onClick={() => setEditId(todo.id)}>Edit</button> */}
                </div>
              ))}
            </Col>
            <Col span={24}>

              {todos.map((todo) => (
                <div key={todo.id} style={{ marginBottom: '16px', border: '1px solid #ddd', padding: '12px', borderRadius: '8px' }}>
                  <h3>{todo.title}</h3>
                  <p><strong>Location:</strong> {todo.location}</p>
                  <p><strong>Description:</strong> {todo.description}</p>
                  <Space>
                    <Button onClick={() => handleUpdate(todo.id)}>Update</Button>
                    <Button danger onClick={() => handleDelete(todo.id)}>skjdhfkljshdjklfhsjkldhfkljsdhflkjshdklfjshdf</Button>
                  </Space>
                </div>
              ))}
            </Col>
            <Col span={24}>

              {todos.map((todo) => (
                <div key={todo.id} style={{ marginBottom: '16px', border: '1px solid #ddd', padding: '12px', borderRadius: '8px' }}>
                  <h3>{todo.title}</h3>
                  <p><strong>Location:</strong> {todo.location}</p>
                  <p><strong>Description:</strong> {todo.description}</p>
                  <Space>
                    <Button onClick={() => handleUpdate(todo.id)}>Update</Button>
                    <Button danger onClick={() => handleDelete(todo.id)}>Delete</Button>
                  </Space>
                </div>
              ))}
            </Col>
          </Row>
        </main>
        <Register />
      </div>
    </>
  )
}

export default App



