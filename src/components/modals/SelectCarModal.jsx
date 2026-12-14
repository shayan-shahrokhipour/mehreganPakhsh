import React, { useContext, useEffect, useState } from "react";
import styles from "../modals/modals.module.css";
//icons
import { IoClose } from "react-icons/io5";
import { ProductContext } from "../../context/ContextProvider";
const SelectCarModal = ({ state, modalHandeler }) => {

  

  //Context
   const {products,Model,setModel,setFilterInfo,getModel,setError}=useContext(ProductContext)
   
   //functions
     const chooseModel=(event)=>{
   

      setModel(event.target.value)
      
  }


 const showInformation=()=>{
    let filteredProducts =[]

      if(Model==="همه خودرو ها"){
          filteredProducts=products
                  setFilterInfo(products)

        
      }else{
      filteredProducts = products.filter(item=> item.cars.includes(Model))
         setFilterInfo(filteredProducts)
      }

       
           
      if(filteredProducts.length===0){
        setError("محصولات موردنیاز شما یافت نشد در صفحات بعد هم تلاش کنید")
      }else{
        setError(null)
      }
      
     modalHandeler()

    
 }
  
  return (
    <>
      {state === true ? (
        <div className={styles.SelectCarModal}>
          <div className={styles.CardModalHolder}>
            <h4>ماشینت رو انتخاب کن </h4>

            <IoClose onClick={modalHandeler} className={styles.closeIcon} />
          </div>
          <p className={styles.description}>
            برای انتخاب بهتر محصولی که مد نظرتون هست میتوانید در این قسمت مدل
            ماشین خود را انتخاب کنید تا سایت برای شما شخصی سازی شود{" "}
          </p>
          <div className={styles.selectedcartInfo}>
            <div className={styles.firstLine}></div>
            <div className={styles.title}>
              <p>مدل ماشینت رو انتخاب کن </p>
            </div>
            <div className={styles.secondLine}></div>
          </div>
          <div className={styles.optionHolder}>
            <select id="cars" name="cars" value={Model} onChange={chooseModel}>
              {getModel.map(item => <option key={item.id} value={item.name}>{item.name}</option>)}
          </select>
          </div>
          <button onClick={showInformation} className={styles.signIn}>کلیک کنید !</button>
        </div>
      ) : null}
    </>
  );
};

export default SelectCarModal;
