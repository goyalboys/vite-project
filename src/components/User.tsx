import { useParams } from 'react-router-dom';

export  function User() {
    const {id} = useParams();
  return <h1>User Page:{id}</h1>;
}
