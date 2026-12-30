import Hero from "../components/Hero";
import Home_About from "../components/Home_About";
import Home_Products from "../components/Home_Products";
import Home_our_Experties from "../components/Home_our_Experties";
import Home_Projects from "../components/Home_Projects";
import Home_CTA from "../components/Home_CTA";
// import Products from "./Products";

const Home = () => {
  return (
    <div>
      <Hero />
      <Home_About />
      {/* <Products/> */}
      <Home_Products />
      <Home_CTA />
      <Home_our_Experties />
      <Home_Projects />
      <Home_CTA />
    </div>
  );
};

export default Home;