import { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import NotPage from "../components/NotPage";
import AppNormal from "../components/application/AppNormal";
import NoticeNormal from "../components/notice/NoticeNormal";
import Footer from "../components/Footer";
import Admin from "../components/admin/Admin";
import { ConferenceContext } from "../context/ConferenceProvider";

export default function Conference() {
  const { cName } = useParams();
  const { conferenceInfo } = useContext(ConferenceContext);

  return (
    <>
      <main>
        {/* 컨퍼런스정보 */}
        <div
          className="notice-img"
          style={{
            backgroundImage: `url(https://conference.exc.co.kr/images/${cName}/main_bg.jpg?v=${new Date().getTime()})`,
            backgroundColor:
              conferenceInfo.conference_background_color || "#fff"
          }}
        >
          <NoticeNormal cName={cName} />
        </div>
        {/* 신청세션 */}
        <div>
          <AppNormal />
        </div>
      </main>
      <Footer />
      {conferenceInfo?.remote_status && <Admin />}
    </>
  );
}
