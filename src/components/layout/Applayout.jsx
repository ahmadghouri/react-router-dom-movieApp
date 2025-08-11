import React from "react";
import Footer from "./Footer";
import Header from "./Header";
import { Outlet, useNavigation } from "react-router-dom";
import Loading from "./Loading";

function Applayout() {
  const Navigation = useNavigation();
  console.log(Navigation);
  if (Navigation.state === "loading") return <Loading />;

  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  );
}

export default Applayout;
