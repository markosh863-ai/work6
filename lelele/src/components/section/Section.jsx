import React from 'react'
import './section.css'
import Blog from '../blog/Blog'
import foto1 from './../../assets/photo1.svg'
import foto2 from '../../assets/photo2.svg'
import foto3 from './../../assets/photo3.svg'

function Section() {
  return (
    <div className='section'>
        <Blog text={"offline course"} color={"black"} image={foto1} />
        <Blog text={"online course"} color={"blue"} image={foto2} />
        <Blog text={"course"} color={"green"} image={foto3} />
    </div>
  )
}

export default Section