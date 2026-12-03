
import { createBrowserRouter, Link } from "react-router";
import i18n from "./i18n";
import Layout from "./Layout";
import Home from "./pages/Home";
import StaticPage from "./pages/StaticPage";
import NewArrialspage from "./pages/NewArrials";
import Shop from "./pages/Shop";
import LoginForm from "./features/auth/components/LoginForm";
import RegisterForm from "./features/auth/components/RegisterForm";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Favorites from "./pages/Favorites";
import Checkout from "./pages/Checkout";
import Orders from "./pages/Orders";
import MyAccount from "./pages/MyAccount";
import CheckoutSuccess from "./pages/CheckoutSuccess";
import ReturnPage from "./pages/ReturnPage";
import NotFound from "./pages/NotFound";
import ProtectedRoute from "./ProtectedRoute";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    handle: {
      breadcrumb: () => <Link to="/">{i18n.t("breadcrumb.home")}</Link>,
    },
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "about",
        element: <StaticPage page="about" />,
        handle: {
          breadcrumb: () => <Link to="/about">{i18n.t("breadcrumb.about")}</Link>,
        },
      },
      {
        path: "contact",
        element: <StaticPage page="contact" />,
        handle: {
          breadcrumb: () => <Link to="/contact">{i18n.t("breadcrumb.contact")}</Link>,
        },
      },
      {
        path: "faq",
        element: <StaticPage page="faq" />,
        handle: {
          breadcrumb: () => <Link to="/faq">{i18n.t("breadcrumb.faq")}</Link>,
        },
      },
      {
        path: "terms",
        element: <StaticPage page="terms" />,
        handle: {
          breadcrumb: () => <Link to="/terms">{i18n.t("breadcrumb.terms")}</Link>,
        },
      },
      {
        path: "shop",
        element: <Shop />,
        handle: {
          breadcrumb: () => {
            
         return <>  
            <Link to="/shop">{i18n.t("breadcrumb.shop")}</Link></>
          },
        },
      },
      {
        path: "newArrials",
        element: <NewArrialspage />,
        handle: {
          breadcrumb: () => (
            <Link to="/newArrials">{i18n.t("breadcrumb.newArrivals")}</Link>
          ),
        },
        
      },
      {
        path: "productdetails/:slug/:id",
        element: <ProductDetails />,
        handle: {
          breadcrumb: () => (
            <Link to="/shop">{i18n.t("breadcrumb.shop")}</Link>
          ),
        }
      },
               {
        path: "cart",
        element: <Cart />,
        handle: {
          breadcrumb: () => (
            <Link to="/cart">{i18n.t("breadcrumb.cart")}</Link>
          ),
        }
      },
      {
        path: "favorites",
        element: <Favorites />,
        handle: {
          breadcrumb: () => (
            <Link to="/favorites">{i18n.t("breadcrumb.favorites")}</Link>
          ),
        },
      },
      {
        path: "return",
        element: <ReturnPage />,
    
      },
      {
        path: "checkout/success",
        element: <CheckoutSuccess />,
        handle: {
          breadcrumb: () => {
            const params = new URLSearchParams(window.location.search);
            const orderId = params.get("order_id")?.trim() ?? "";
            const sessionId = params.get("session_id")?.trim() ?? "";
            const label = orderId && !sessionId
              ? i18n.t("breadcrumb.codSuccess")
              : i18n.t("breadcrumb.checkoutSuccess");
            return <Link to="/checkout/success">{label}</Link>;
          },
        },
      },
      {
        path: "account",
        element: <ProtectedRoute><MyAccount /></ProtectedRoute>,
        handle: {
          breadcrumb: () => (
            <Link to="/account">{i18n.t("breadcrumb.account")}</Link>
          ),
        },
      },
      {
        path: "orders",
        element: <ProtectedRoute><Orders /></ProtectedRoute>,
        handle: {
          breadcrumb: () => (
            <Link to="/orders">{i18n.t("breadcrumb.orders")}</Link>
          ),
        },
      },
      {
        path: "checkout",
        element: <ProtectedRoute ><Checkout /></ProtectedRoute>,
        handle: {
          breadcrumb: () => (
            <Link to="/checkout">{i18n.t("breadcrumb.checkout")}</Link>
          ),
        },
      },
      {
        path: "*",
        element: <NotFound />,
        handle: {
          breadcrumb: () => <Link to="/">{i18n.t("breadcrumb.notFound")}</Link>,
        },
      },
    ],
  },
  {
    path: "/login",
    element: <LoginForm />,
    handle: {
      breadcrumb: () => <Link to="/login">{i18n.t("breadcrumb.login")}</Link>,
    },
  },
  {
    path: "/register",
    element: <RegisterForm />,
    handle: {
      breadcrumb: () => <Link to="/register">{i18n.t("breadcrumb.register")}</Link>,
    },
  },
]);
