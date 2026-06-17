import Section1 from './Components/Section1/Section1'
import Section2 from './Components/Section2/Section2'

const App = () => {
  const users = [
    {
      img: 'https://i.pinimg.com/736x/7a/ea/08/7aea08c5323513c0a4c28ff5cb4d5d14.jpg',
      intro: 'Prime customes that have access to bank credit  and are satisfied with the current service',
      tag: 'Satisfied ',
      color: 'red'
    },
    {
      img: 'https://i.pinimg.com/736x/0a/97/a1/0a97a1a47c7048184e64ca95777d82b5.jpg',
      intro: 'Prime customes that have access to bank credit  and are  not satisfied with the current service',
      tag: 'Underserved ',
      color: 'lightskyblue'

    },
    {
      img: 'https://i.pinimg.com/736x/f8/6c/9c/f86c9c22d4fb31dbda4dda0d27b8de7a.jpg',
      intro: 'Customers from near-prime and sub-prime segments with no access to bank credit can access only',
      tag: 'Underbanked ',
      color: 'orange'


    },
    {
      img: 'https://i.pinimg.com/736x/c7/20/e1/c720e1605f461ec104fff37c95ddb711.jpg',
      intro: 'Customers from near-prime and sub-prime segments with no access to bank credit can access only.',
      tag: 'Unreserved ',
      color: 'lightpink'

    }
  ]
  return (
    <div >
      <Section1 users={users} />
      <Section2 />
    </div>
  )
}

export default App