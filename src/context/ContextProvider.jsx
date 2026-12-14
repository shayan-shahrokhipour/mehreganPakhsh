import axios from "axios";
import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { useLocation } from "react-router-dom";
import { slug } from "../services/api";
import { cars } from "../services/api";
import { searchandpagination } from "../services/api";
//--------//
//context//
//------//

export const ProductContext = createContext();
//custom hook
export const useValidate = () => {
  const [errors, setErrors] = useState("");

  const isvalidate = (data) => {
    if (
      ((data.name || data.family) && /[A-Za-z]/.test(data.name)) ||
      /[A-Za-z]/.test(data.family)
    ) {
      return "از حروف بزرگ و کوچک انگلیسی استفاده نشود";
    }
    if (data.name.length < 3 && data.name.length > 0) {
      return "اسم کاربر کمتر از سه حرف نباشد ";
    }
    if (data.mobile && !/^09\d{9}$/.test(data.mobile)) {
      return "شماره همراه نباید کمتر از یازده رقم باشد ";
    }
    if (
      ((data.name || data.family || data.mobile) && data.name.length === 0) ||
      data.family.length === 0 ||
      data.mobile.length === 0
    ) {
      return "لطفا نام و نام خانوادگی و تلفن همراه خود را بنویسید";
    }
    return "";
  };
  return { errors, isvalidate, setErrors };
};

//Product Context
const ContextProvider = ({ children, descriptions, descriptionHandler }) => {
  const [currentpage, setCurrentpage] = useState(1);

  //-----------------------//
  //------useLocation-----//
  //---------------------//
  const routes = useLocation();

  //--------------------//
  //states for car model//
  //-------------------//
  const [products, setProducts] = useState([]);
  const [Model, setModel] = useState("همه خودرو ها");
  const [getModel, setGetModel] = useState([]);
  const [filterInfo, setFilterInfo] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchquery, setSearchquery] = useState("");

  //--------------------//
  //states for pagination//
  //-------------------//

  const [next, setNext] = useState([]);

  //-----------------------------//
  //-----------useRef-----------//
  //---------------------------//
  const firstscrollDone = useRef(false);

  //search with input
  const [value, setValue] = useState("");

  //--------------------------//
  //---------saveOrder-------//
  //------------------------//
  const [saveOrders, setSaveOrders] = useState(
    () => JSON.parse(localStorage.getItem("keepOrder")) || [],
  );

  //---------------------//
  //functions for input//
  //------------------//

  const getValue = (event) => {
    const inputValue = event.target.value;

    if (inputValue.length === 0) {
      setSearchquery("");
      setCurrentpage(1);
      setError("");
    }
    setValue(inputValue);
  };

  //------------------------//
  //use effect for fetching//
  //-----------------------//

  useEffect(() => {
    const productdata = async () => {
      try {
        setLoading(true);
        const response = await searchandpagination.get(
          `/api/catalog/products/`,

          {
            params: {
              ...(searchquery.trim() && {
                search: searchquery.trim(),
              }),
              page: currentpage,
            },
          },
        );

        setNext(response.data.next);

        setProducts(response.data.results);
        if (response.data.results.length === 0 && searchquery.trim()) {
          setError("محصول مورد نظر شما پیدا نشد");
        } else {
          setError("");
        }
      } catch (error) {
        setError("خطا در برقراری ارتباط");
        setLoading(false);
      } finally {
        setLoading(false);
      }
    };
    productdata();
  }, [currentpage, searchquery]);

  const globalsearch = () => {
    setSearchquery(value);
    setCurrentpage(1);
  };

  const handleKey = (event) => {
    if (event.key === "Enter") {
      globalsearch();
    }
  };

  useEffect(() => {
    const getcarsModel = async () => {
      try {
        const response = await cars.get("/api/catalog/cars/");

        setGetModel(response.data);
      } catch (error) {
        setError("دریافت مدل های خودرو با مشکل مواجه شد");
      }
    };
    getcarsModel();
  }, []);

  //slug
  const getSlug = async (productSlug) => {
    try {
      const response = await slug.get(`/api/catalog/products/${productSlug}/`);

      return response.data;
    } catch (error) {
      setError(
        error.response?.data?.detail ||
          "دریافت اطلاعات محصول با مشکل مواجه شد.",
      );
    }
  };

  //------------------------------//
  //use effect for set filter info//
  //-----------------------------//

  useEffect(() => {
    setFilterInfo(products);
  }, [products]);

  //------------------------------//
  //use effect for scrollModal//
  //-----------------------------//
  useEffect(() => {
    if (routes.pathname === "/") {
      const scrollHandler = () => {
        if (!firstscrollDone.current) {
          descriptionHandler();
          firstscrollDone.current = true;
        }
      };
      document.addEventListener("scroll", scrollHandler);
      return () => {
        document.removeEventListener("scroll", scrollHandler);
      };
    }
  }, [routes.pathname]);

  return (
    <>
      <ProductContext
        value={{
          products,
          setProducts,
          Model,
          setModel,
          filterInfo,
          setFilterInfo,
          value,
          setValue,
          getValue,
          error,
          loading,
          descriptionHandler,
          descriptions,
          saveOrders,
          setSaveOrders,
          next,
          currentpage,
          setCurrentpage,
          getSlug,
          getModel,
          globalsearch,
          handleKey,
          setError,
        }}
      >
        {children}
      </ProductContext>
    </>
  );
};

export default ContextProvider;
