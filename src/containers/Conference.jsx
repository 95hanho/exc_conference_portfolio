import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import NotPage from "../components/NotPage";
import AppNormal from "../components/application/AppNormal";
import NoticeNormal from "../components/notice/NoticeNormal";
import Footer from "../components/Footer";
import { getConference } from "../services/conference";
import Admin from "../components/Admin";

export default function Conference() {
	const { cName } = useParams();
	const navigate = useNavigate();
	console.log(cName);

	const location = useLocation();
	useEffect(() => {
		console.log(location.pathname);
	}, [location.pathname]);

	const [conferenceInfo, set_conferenceInfo] = useState({});

	const mainType = 1;
	const [formType, set_formType] = useState(1);
	/*  */
	// 텍스트나 모양이 다르면 버전 1, 2, 3... 으로 추가해서 사용하기
	/* 2024 */
	/*  */
	const [formAddObj, set_formAddObj] = useState({
		managerRegion: false, // 담당자 지역선택
		usePlace: false, // 활용용도
		payInfo: false, // 결제정보
		nosaExperience: false, // 노사경험
		advanceQuestion: false, // 추가질문
		hrmQuestion: false, // 공정채용질문
		scheduleField: false, // 계획분야
	});
	const change_formAddObj = (name, value) => {
		set_formAddObj({
			...formAddObj,
			[name]: value,
		});
	};

	useEffect(() => {
		getConference(cName).then(({ data }) => {
			console.log(data, data.data);
			if (data.data) set_conferenceInfo(data.data);
			else navigate("/notPage", { replace: true });
		});
	}, []);

	if (formType && mainType) {
		return (
			<>
				<main
					style={{
						backgroundImage: `url(https://conference.exc.co.kr/images/${cName}/main_bg.jpg?v=${new Date().getTime()})`,
					}}
				>
					{/* 컨퍼런스정보 */}
					<div>{mainType == 1 && <NoticeNormal cName={cName} />}</div>
					{/* 신청세션 */}
					<div>{formType == 1 && <AppNormal formAddObj={formAddObj} conferenceInfo={conferenceInfo} />}</div>
				</main>
				<Footer conferenceInfo={conferenceInfo} />
				{conferenceInfo?.remote_status && (
					<Admin
						formAddObj={formAddObj}
						set_formAddObj={set_formAddObj}
						change_formAddObj={change_formAddObj}
						code={cName}
						conferenceInfo={conferenceInfo}
					/>
				)}
			</>
		);
	} else {
		return <NotPage />;
	}
}
