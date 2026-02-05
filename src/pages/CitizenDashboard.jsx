import styles from "./CitizenDashboard.module.css";
import { IoIosNotifications } from "react-icons/io";
import QuickActions from "../Component/QuickActions";
import ComplaintStatCardContainer from "../Component/ComplaintStatCardContainer";
import ComplaintCardContainer from "../Component/ComplaintCardContainer";
import ComplaintAnalysis from "../Component/ComplaintAnalysis";
function CitizenDashboard() {
  return (
    <>
      <div className={styles.welcome}>
        <div>
          <h1>Welcome Back, Mahendrasing</h1>
          <p>Track your civic complaints and their resolution progress</p>
        </div>
        <div>
          <IoIosNotifications className={styles.icon} />
        </div>
      </div>
      <QuickActions></QuickActions>

      <div style={{ margin: "14px 6%" }}>
        <ComplaintAnalysis
          data={[
            { department: "Electrical" },
            { department: "Roads" },
            { department: "Sanitation" },
            { department: "Roads" },
            { department: "Electrical" },
            { department: "Roads" },
            { department: "Sanitation" },
            { department: "Electrical" },
            { department: "Roads" },
            { department: "Sanitation" },
            { department: "Roads" },
          ]}
          size={180}
          stroke={30}
          large={true}
        />
      </div>

      <ComplaintStatCardContainer></ComplaintStatCardContainer>

      <br />
      <br />
      <ComplaintCardContainer></ComplaintCardContainer>
    </>
  );
}

export default CitizenDashboard;
