import React, { useContext, useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { ProductContext } from "../context/ContextProvider";
import styles from "../Pages/productDetails.module.css";
import { FaBox } from "react-icons/fa6";
import { BsClockHistory } from "react-icons/bs";
import { MdVerified } from "react-icons/md";
import { IoIosWarning } from "react-icons/io";
import ProductCards from "../components/cards/ProductCards";
import { BuyContext } from "../context/CartContext";
import Loading from "../Loading/Loading";

const ProductDetails = () => {


  const {slug:productSlug} = useParams();

  const [product, setProduct] = useState(null);



  //context
  const { products,getSlug } = useContext(ProductContext);

  const { showInfo } = useContext(BuyContext);

  //useEffect
  
  useEffect(()=>{
  const fetchProduct = async () =>{
  const data = await getSlug(productSlug);
    setProduct(data);
  }
    fetchProduct();

},[productSlug])

  if (!product) {
    return <Loading />;
  }

  const sameProd = products.filter(
    (item) =>
      item.id != product.id &&
      item.cars.some((car) => product.cars.includes(car)),
  );

  const { name, img, brand, category, description, cars, price, stock } =
    product;

  return (
    <>
<title>{`مهرگان پخش | ${name}`}</title>
<meta name="description" content={`خرید ${name} | ${description}`} />
<link
  rel="canonical"
  href={`https://www.mehreganpakhshpart.ir/productDetails/${productSlug}`}
/>
 <section className={styles.trust}>
        <div className={styles.trustHolder}>
          <div className={styles.backgroundParagraph}>
            <p>
              مورد <span className={styles.acceptParagraph}>تایید</span> فروشگاه
              های لوازم یدکی |{" "}
              <a className={styles.trustNumber} href="tel:+989190873814">
                برای <span className={styles.acceptParagraph}>اطمینان</span> از
                سازگاری قطعه با خودرو تماس بگیرید
              </a>
            </p>
          </div>
        </div>
      </section>
      <section className={styles.topLayoutHolder}>
        <div className={`${styles.sameStyleLayout} ${styles.rightSide}`}>
          <img src={img} alt={name} />
        </div>
        <div className={styles.leftHolder}>
          <h1>{name}</h1>

          <div className={`${styles.sameStyleLayout} ${styles.leftSide}`}>
            <p>
              <span>نام برند :</span>
              {brand}
            </p>
            <p>
              <span>دسته بندی :</span> {category}
            </p>
            <p>
              <span>توضیحات : </span> {description}
            </p>
            <p>
              <span>مورد استفاده : </span> {cars?.join(" ")}
            </p>
            <p className={`${stock ? styles.true : styles.false}`}>
              <span>وضعیت : </span>
              {stock ? "موجود در انبار" : "موجود نیست"}
            </p>
            <p className={styles.priceHolder}>
              <span>قیمت : </span>
              {price.toLocaleString("fa-IR")}
              <span>تومان</span>
            </p>
            <button
              onClick={() => showInfo(product.id)}
              className={styles.buyNow}
            >
              {" "}
              افزودن به سبد خرید
            </button>
          </div>
        </div>
      </section>
      <hr className={styles.middleBorder} />
      <section className={styles.middleLayoutHolder}>
        <div className={styles.iconHolder}>
          <FaBox className={styles.Icons} />
          <p className={styles.deliveryparagraph}>امکان تحویل فوری</p>
        </div>
        <div className={styles.iconHolder}>
          <BsClockHistory className={styles.Icons} />
          <p className={styles.deliveryparagraph}>24 ساعته هفت روز هفته </p>
        </div>
        <div className={styles.iconHolder}>
          <MdVerified className={styles.Icons} />
          <p className={styles.deliveryparagraph}>کیفیت مناسب</p>
        </div>
      </section>
      <hr className={styles.middleBorder} />
      {sameProd.length > 0 && (
        <section className={styles.sameStyleAbout}>
          <h3>موارد مشابه</h3>
          <div className={styles.detailsHolder}>
            {sameProd.map((item) => (
              <ProductCards key={item.id} item={item} />
            ))}
          </div>
        </section>
      )}
      <hr className={styles.middleBorder} />
      <section className={`${styles.sameStyleAbout} ${styles.aboutMehregan}`}>
        <h3>چرا محصولات مهرگان پخش ؟</h3>
        <div className={styles.reasonHolder}>
          <div className={`${styles.styleForBackground} ${styles.firstReason}`}>
            <p>به خاطر کیفیت محصولات و برند مهرگان پخش </p>
            <p>قیمت گزاری مناسب و منصفانه مجموعه مهرگان پخش</p>
          </div>
          <div
            className={`${styles.styleForBackground} ${styles.secondReason}`}
          >
            <p>مرجوعی پایین</p>
            <p>معمولا خیلی کم پیش میاد خریدار جنس رو مرجوع کنه</p>
          </div>
          <div className={`${styles.styleForBackground} ${styles.thirdReason}`}>
            <p>پس گرفتن مرجوعی ها</p>
            <p> در صورت اثبات این که اجناس متعلق به مهرگان پخش هست و شرایط مرجوع رو داره پس گرفته میشه  </p>
          </div>
        </div>
        <div className={styles.warningHolder}>
          <div className={styles.warningBackground}>
            <div className={styles.lightBackgrounding}>
              <p>
                <IoIosWarning className={styles.warningIcon} />
                اشتباه در <span className={styles.warningParagraph}>
                  بستن
                </span>{" "}
                شلنگ هیدرولیک و{" "}
                <span className={styles.warningParagraph}>آب بندی</span> میتواند
                باعث خورده شدن اورینگ های دو سر شلنگ , نشت روغن و آسیب به پمپ
                هیدرولیک شود{" "}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
export default ProductDetails;
