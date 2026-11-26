import  {useReducer} from 'react'
function reducer(state,action)
{

    console.log(state,action)
    return Number(state * action)
}

const Reduce=() =>
{
    const [count,dispatch]=useReducer(reducer,0)
    function handleClick() {
      dispatch(5);
    }
  return (
    <div onClick={handleClick}>count {count}</div>
  )
}

export default Reduce