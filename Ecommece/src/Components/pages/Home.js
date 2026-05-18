import HeroArea from "../home/HeroArea";
import FeaturedPromo from "../home/FeaturedPromo";
import CategoriesList from "../home/CategoriesList";
import DiscountOffers from "../home/DiscountOffers";
import CustomerReviews from "../home/Testimononial";

const Home = () => {
  return (
    <div className="">
      <HeroArea />
      <FeaturedPromo />
      <CategoriesList />
      <DiscountOffers />
      <CustomerReviews />
      {/* <ProductCard />
      <ProductCard3 /> */}
      {/* <ChocolatePage />
      <Mithai /> */}
      {/* <HighlightedPromo/> */}
      {/* {productItems.map((products, i) => (
        <ProductsRow key={i} {...products} />
      ))} */}
    </div>
  );
};

export default Home;
