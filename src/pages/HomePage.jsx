import MainContent from "../Component/MainContent";
import SignUp from "../Component/SignUp";
import Footerr from "../Component/Footerr";
import Features from "../Component/Features";
import VerticalTabs from "../Component/VerticalTabs";
function HomePage() {
  return (
    <div>
      <MainContent></MainContent>
      <hr />
      <VerticalTabs></VerticalTabs>
      <hr />
      <SignUp></SignUp>
      <hr />
      <Features></Features>
    </div>
  );
}

export default HomePage;
