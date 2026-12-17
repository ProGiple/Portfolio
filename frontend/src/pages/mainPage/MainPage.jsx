import styles from './MainPage.module.scss'
import PersonalCard from "./objects/PersonalCard.jsx";
import MyStacksBox from "@pages/mainPage/objects/MyStacksBox.jsx";

export default function MainPage() {
  return (
    <>
      <div className={styles.informationBlock}>
          <PersonalCard />
          <MyStacksBox />
      </div>
    </>
  )
}
