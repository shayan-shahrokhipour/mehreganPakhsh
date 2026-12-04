import React, { useContext } from 'react'
import styles from '../footer/footer.module.css'
import { Link, useParams } from 'react-router-dom'
import { ProductContext } from '../../context/ContextProvider'
const Footer = () => {
  const getProducts=useContext(ProductContext)
  const {products}=getProducts
  


  return (
    <footer className={styles.footerHolder}>
      <div className={styles.aboutMehreganPakhsh}>
        <h4>معرفی کوتاه</h4>
           <p>مهرگان پخش با سابقه ای 40 ساله از فروش قطعات گلف , پاسات , ایودی شروع به کار کرد و امروز با فروش لوازم یدکی و پخش لوازم پژو و پراید داره ادامه میده و در تمام این سال ها هدفش این بوده که کالای با کیفیت به تمام مردم ایران ارائه بده </p>
           <div className={styles.mehreganpakhshDes}>
            <div className={styles.imgHolder}>
              <img src='/mehreganPakhsh.png' alt="" />
                            <h4>چرا مهرگان پخش</h4>

            </div>
              <p>مهرگان پخش تامین کننده اجناس  با کیفیت با قیمت های منصفانه است که به شما کمک میکنه در سریع ترین زمان به اقلام یدکی مورد نیاز خودتون دست پیدا کنید .</p>
            </div> 
      </div>
         <div className={styles.categoryHolder}>
          <h4>محصولات</h4>
           <div className={styles.categorySides}>
            <div className={styles.categoryFirstRow}>
            {products.slice(0,12).map(item=> <Link key={item.id} to={`/productDetails/${item.slug}`}>{item.name.slice(0,25)}</Link>)}
           </div>
           <div className={styles.categorySecondRow}>
            {products.slice(12,22).map(item=> <Link key={item.id} to={`/productDetails/${item.slug}`}>{item.name.slice(0,25)}</Link>)}
           </div>
           </div>
         </div>
         <div className={styles.callTous}>
          <h4>تماس با ما</h4>
          <ul className={styles.callHolder}>
             <li><a className={styles.footerLinks} href="tel:+989190873814">شماره تماس :09190873814</a></li>
             <li><a className={styles.emailLink} href="mailto:eshahrokhipour@gmail.com">ایمیل:eshahrokhipour@gmail.com</a></li>
             <li><p>تهران , خیابان آزادی , خیابان حبیب الهی,بلوار تیموری شرقی ,پلاک 42</p></li>
          </ul> 
         </div>
         <div className={styles.enamadLogo}>
          <a referrerPolicy='origin' target='_blank' href='https://trustseal.enamad.ir/?id=8632156&Code=0lLNt24WMrZJ5WJYSK7ocKmdeFFDEn9a'><img referrerPolicy='origin' src='https://trustseal.enamad.ir/logo.aspx?id=8632156&Code=0lLNt24WMrZJ5WJYSK7ocKmdeFFDEn9a' alt='' style={{ cursor: "pointer" }} code='0lLNt24WMrZJ5WJYSK7ocKmdeFFDEn9a'/></a>
          <a href="https://gateway.zibal.ir/trustMe/mehreganpakhshpart.ir" target="_blank" rel="noopener">
          <img style={{height: "85px"}} src="https://zibal.ir/trust/assets/2.png" alt="پرداخت آنلاین زیبال" />
           </a>
         </div>
    </footer>
  )
}

export default Footer