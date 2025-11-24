import React from 'react'

function Blog({ text, color, image }) {
  return (
    <div style={{
        width: '300px',
        height: '300px',
        borderRadius: '10px',
        background: color
    }}>
       <img src={image} alt={text} style={{ paddingLeft: '30px', paddingTop: '20px' }} />  
       
       <h1 style={{ paddingLeft: '30px', paddingTop: '20px', color: 'white' }}>
          {text}   
       </h1>
    </div>
  )
}

export default Blog