import React, { useEffect, useState }from 'react';
import users from './users';
import './index.css'

export default function DataTable() {
    const [message, setMessage] = useState('Data Table');
    const [pageCount, setPageCount] = useState(5);
    const [currentPage, setCurrentPage] = useState(1);
    const [endPage, setendPage] = useState(8);
    const [userData, setUserData] = useState(users);
    const [sortedData, setSortedData] = useState(users);
    const [order, setOrder] = useState({
      id: true,
      name: true,
      occupation: true,
      age: true
    });

    useEffect(()=> {
        console.log({sortedData});
        // console.log({pageCount})
        let dataLength = users.length;
        // console.log({dataLength});
        setendPage(Math.ceil(dataLength/pageCount));
        setCurrentPage(1);
        const arr = sortedData.slice(0, pageCount);
        setUserData([...arr]);
    },[pageCount, sortedData])

    useEffect(()=> {
        if(currentPage > 1){
            let temp = (currentPage-1)*pageCount;
            const arr = users.slice(temp, temp+pageCount);
            setUserData([...arr]);
        }else{
            const arr = users.slice(0, pageCount);
            setUserData([...arr]);
        }
        
    }, [currentPage])

    const sortByField = (field, ascending = true) => {
      return users.sort((a,b) => {
        if( typeof a[field] === 'string'){
          return ascending ? a[field].localeCompare(b[field]) : b[field].localeCompare(a[field]) 
        }else{
          return ascending ? a[field]-b[field] : b[field]-a[field];
        }
      })
    }

    const sortById = () => {
      console.log("here")
      const res = sortByField('id', !order['id']);
      setOrder({...order, id: !order.id})
      console.log({res});
      setSortedData([...res]);
    }
    const sortByName = () => {
      const res = sortByField('name', !order['name']);
      setOrder({...order, name: !order.name})
      setSortedData([...res]);
    }
    const sortByOccupation = () => {
      const res = sortByField('occupation', !order['occupation']);
      setOrder({...order, occupation: !order.occupation})
      setSortedData([...res]);
    }


    const sortByage = () => {
      const res = sortByField('age', !order['age']);
      setOrder({...order, age: !order.age})
      setSortedData(res);
    }
 
    const clickObj = {
      id: sortById,
      age: sortByage,
      occupation: sortByOccupation,
      name: sortByName
    }
    return (
      <div className='data_wrapper'>
        <div>
        <h1>{message}</h1>
        <table>
          <thead>
            <tr>
              {[
                { label: 'ID', key: 'id' },
                { label: 'Name', key: 'name' },
                { label: 'Age', key: 'age' },
                { label: 'Occupation', key: 'occupation' },
              ].map(({ label, key }) => (
                <th key={key} onClick={clickObj[key]}>{label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {userData.map(({ id, name, age, occupation }) => (
              <tr key={id}>
                <td >{id}</td>
                <td >{name}</td>
                <td >{age}</td>
                <td>{occupation}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className='pagination'>
            <select onChange={(event)=> {
                console.log(typeof event.target.value); 
                const val = parseInt(event.target.value);
                setPageCount(val)
                }}>
                <option value="5" >Show 5</option>
                <option value="10" >Show 10</option>
                <option value="20" >Show 20</option>
            </select>
            <div className='holder'>
                <button disabled={ currentPage === 1} onClick={() => {
                    setCurrentPage(prev => prev-1)
                }}>Prev</button>
                <p>Page {currentPage} of {endPage}</p>
                <button disabled={ currentPage === endPage } onClick={() => {
                    setCurrentPage(prev => prev+1)
                }}>Next</button>
            </div>
        </div>
        </div>
      </div>
    );
}
