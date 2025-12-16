import { useQuery } from "@tanstack/react-query"


function App() {
   const { isPending, error, data } = useQuery({
    queryKey: ['getTodos'],
    queryFn: () =>
      fetch('https://jsonplaceholder.typicode.com/todos').then((res) =>
        res.json(),
      ),
  })


  return (
    <>
      {data?.map((item) => (
        <div key={item.id}>
          {item.title}
        </div>
      ))}
    </>
  )
}

export default App
