import { useState, useEffect } from 'react'
import React from 'react'
import './App.css'
import { nanoid } from 'nanoid'

function App() {
  const [string, setString] = useState("")
  const [filterString, setFilterString] = useState("")
  const [bookmarks, setBookmarks] = useState([])
  const [filteredBookmarks, setFilteredBookmarks] = useState([])

useEffect(() => {
  setFilteredBookmarks(bookmarks.filter((el) => el.name.includes(filterString)))
}, [filterString, bookmarks])


  const categories = {
    movies: "Фильмы",
    music: "Музыка",
    site: "Сайты" 
  }
  const [category, setCategory] = useState(Object.entries(categories)[0][0])

  
  const hendleCheng = (E) => {
    setString(E.target.value)
  }
  
  const hendleAdd = () => {
      const bookmark = {
        name: string,
        id: nanoid(),
        date: new Date(),
        ready: false,
        category: category
      }
      
      
      setBookmarks((val) => [bookmark, ...val])
      console.log(bookmark);
      
      
    }
    const handleCatChange = (e) => {
      setCategory(e.target.value)
    }

    const handleToggle = (id) => {
        setBookmarks((old) => old.map((el) => (el.id == id ? { ...el, ready: !el.ready} : el)))
    }

    const handleDelete = (id) => {
        setBookmarks((old) => old.filter((el) => el.id != id))
    }
    return (

      <div className='bookmarks'>
        <div className='input'>
              <input onChange={hendleCheng} value={string} type="text"  />
              <select onChange={handleCatChange} name="" id="">
                  {Object.entries(categories).map((el) => (
                    <option value={el[0]} key={(el[0])} >{el[1]}</option>
                  ))}
              </select>
              <button onClick={hendleAdd}>Add bookmark</button>
        </div>
                <dir className="bookmark__filter">
                  <span>Поиск:</span>
                  <input type="text" name="" id="" value={filterString} onChange={(el) => setFilterString(el.target.value)} />
                </dir>
        
        <div className='bookmark-list'>
            {filteredBookmarks.map((el) => (
              
                <div className="bookmark" key={el.id}>
                <input className='bookmark__ready' type="checkbox" checked={el.ready} onChange={() => handleToggle(el.id)}/>
                <span className="bookmark">{el.name}</span>
                <span className="bookmark__cat">{categories[el.category]}</span>
                <span className="bookmark__date">{el.date.toISOString()}</span>
                <button className="bookmark__delete" onClick={() => handleDelete(el.id)}>X</button>
                </div>
              
            ))}
        </div>
      </div>
    )
}




export default App
