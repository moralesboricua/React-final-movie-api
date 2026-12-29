
import React from 'react'



const API_KEY = import.meta.env.MY_OMDB_API_KEY



 const Nav = () => {
  return (
    <nav>
        <div className="container nav__container nav__back-ground" style={{ backgroundImage: "url('https://t3.ftcdn.net/jpg/05/00/81/96/240_F_500819621_7bRfuKkKyaRYU6aJ1Sa9RBCPdscka6Iq.jpg')"}}>
            <div className="row nav__row">
                <div className="nav__top">
                    <ul className="nav__links">
                        <li className="nav__link link__hover-effect">
                            <a href="">Home</a>
                        </li>
                        <li className="nav__link link__hover-effect">
                            <a href="">Find Your Movie</a>
                        </li>
                        <li>
                        <button className="nav__link nav__link--btn">
                            <a href="" className="nav__btn">Contact</a></button>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    </nav>
  )
}

export default Nav