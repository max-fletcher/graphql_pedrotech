import './App.css'
import { gql } from '@apollo/client';
import { useMutation, useQuery } from '@apollo/client/react';
import { useState } from 'react';

// define query
const GET_USERS = gql`
  query GetUsers {
    getUsers {
      id
      age
      name
      isMarried
    }
  }
`;

const GET_USER_BY_ID = gql`
  query GetUserById($id: ID!) {
    getUserById(id: $id) {
      id
      age
      name
      isMarried
    }
  }
`;

const CREATE_USER = gql`
  mutation CreateUser($name: String!, $age: Int!, $isMarried: Boolean!) {
    createUser(name: $name, age: $age, isMarried: $isMarried) {
      id
      age
      name
      isMarried
    }
  }
`;

function App() {
  const [newUser, setNewUser] = useState({ name: '', age: 0 })
  // GRAPHQL FUNCTIONS
  const { 
    data: getUsersData, 
    error: getUsersError, 
    loading: getUsersLoading 
  } = useQuery(GET_USERS)

  const { 
    data: getUserByIdData, 
    error, error: getUserErrorById, 
    loading: getUserLoadingById 
  } = useQuery(GET_USER_BY_ID, {variables: { id: "1"} })

  // We get a function as the return here
  const [createUser] = useMutation(CREATE_USER)

  if(getUsersLoading)
    return <p>Loading users data...</p>;

  if(getUsersError)
    return <p>Error loading users: {getUsersError.message}</p>

  const handleCreateUser = async () => {
    console.log(newUser)
    await createUser({ variables: { name: newUser.name, age: Number(newUser.age), isMarried: false } })
  }

  return (
    <>
      <h1>Create User</h1>
      <div>
        <input 
          type="text"
          placeholder="Name"
          onChange={(e) => setNewUser((prev) => ({ ...prev, name: e.target.value }))}  value={newUser.name} 
        />
        <br />
        <input 
          type="number" 
          placeholder="Age" 
          onChange={(e) => setNewUser((prev) => ({ ...prev, age: e.target.value }))}  value={newUser.age} 
        />

        <br />
        <button onClick={() => handleCreateUser()}>Create User</button>
      </div>
      <div>-------------------------------------------------------------------</div>
      <h1>Users</h1>
      <div>
        {getUsersData.getUsers.map((user) =>
          <div>
            <p>ID: {user.id}</p>
            <p>Name: {user.name}</p>
            <p>Age: {user.age}</p>
            <p>Married: {user.isMarried ? 'Yes' : 'No'}</p>
            <br />
          </div>
        )}
      </div>
      <div>-------------------------------------------------------------------</div>
      { getUserLoadingById ? (
          <h1> Loading user data... </h1>
        ) : getUserErrorById ? (
          <p>Error loading user: {getUserErrorById.message}</p>
        ) : 
        <div>
          <div>
            <p>ID: {getUserByIdData.getUserById.id}</p>
            <p>Name: {getUserByIdData.getUserById.name}</p>
            <p>Age: {getUserByIdData.getUserById.age}</p>
            <p>Married: {getUserByIdData.getUserById.isMarried ? 'Yes' : 'No'}</p>
            <br />
          </div>
        </div>
      }
    </>
  )
}

export default App
