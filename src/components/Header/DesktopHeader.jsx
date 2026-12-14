import React, { useContext, useState } from 'react'
//module css
import styles from "../Header/headerstyles/header.module.css";



//Icons
import { GiHamburgerMenu } from "react-icons/gi";
import { IoIosSearch } from "react-icons/io";
import { GiShoppingCart } from "react-icons/gi";
import { MdAccountCircle } from "react-icons/md";
import { IoClose } from "react-icons/io5";
//import Context
import { ProductContext } from '../../context/ContextProvider';
import {BuyContext} from '../../context/CartContext'
import { Link } from 'react-router-dom';
const DesktopHeader = ({drawerHandeler,state,modalHandeler,onmouseEnter,onmouseLeave}) => {
      //Context
         const {Model,value,getValue,globalsearch,handleKey}=useContext(ProductContext)
          const {selectedItems}=useContext(BuyContext)
          
         
  return (
      <>
      <div className={styles.logo}>
          <span  onClick={drawerHandeler} className={styles.hamburgerIcon}>
            <GiHamburgerMenu />
          </span>
          <Link to={'/'}><img src="/mehreganPakhsh.png" alt="mehreganPakhsh" /></Link>
        </div>
        <div onClick={modalHandeler} className={`${styles.hoverAnimation} ${styles.selectCar}`}>
            <span className={styles.topText}>انتخاب خودرو:</span> <br />
            <span className={styles.car}>{Model}</span>
        </div>
        <div className={styles.inputHolder}>
          <input value={value} onChange={getValue} onKeyDown={handleKey} type="text" className={styles.searchInput} placeholder="جست و جو در مهرگان پخش ..."/>
          <button onClick={globalsearch}  className={styles.searchButton}>
            <IoIosSearch className={styles.searchIcon}/>
          </button>
        </div>
        
        <div onMouseEnter={onmouseEnter} onMouseLeave={onmouseLeave}  className={`${styles.hoverAnimation} ${styles.signinboxforDesktop}`}>
          <div className={styles.signinLinksDesktop}>
            <span className={styles.signInTextDesktop}> سلام , ثبت نام</span>
            <br />
            <span className={styles.signinAccountsdesktop}>
              اکانت ها و لیست ها
            </span>
          </div>
          <a href=""></a>
        </div>
        <div className={`${styles.hoverAnimation} ${styles.returnBox}`}>
          <div className={styles.returnsLink}>
            <span className={styles.returns}>مرجوعی ها</span>
            <br /> <span className={styles.orders}>و سفارشات</span>
          </div>
        </div>
        <div className={`${styles.hoverAnimation} ${styles.shoppingCart}`}>
          
          <Link to={'/Basket'}>
          <span className={styles.countOfproduct}>{selectedItems.length}</span>
          <GiShoppingCart className={styles.shopiconDesk} />
          </Link>

        </div>
      </>
  )
}

export default DesktopHeader