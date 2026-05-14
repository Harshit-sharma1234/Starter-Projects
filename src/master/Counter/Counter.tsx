import { useState } from 'react';

export default function Counter() {
  const [count, setcount] = useState(0);

  function increment() {
    setcount(count + 1);
  }

  function decrement() {
    setcount(count - 1);
  }

  return (
    <div className='p-8 text-center'>
      <h1 className='text-6xl font-bold mb-4'>{count}</h1>
      <div className='space-x-4'>
        <button onClick={increment} className='bg-indigo-600 text-white px-6 py-2 rounded-xl text-2xl font-bold hover:bg-indigo-700 transition'>+</button>
        <button onClick={decrement} className='bg-slate-200 text-slate-800 px-6 py-2 rounded-xl text-2xl font-bold hover:bg-slate-300 transition'>-</button>
      </div>
    </div>
  );
}
