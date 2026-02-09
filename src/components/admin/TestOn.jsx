import { useContext, useState } from "react";
import { ConferenceContext } from "../../context/ConferenceProvider";
import { ApplyInfoContext } from "../../context/ApplyInfoProvider";

// 테스트 입력
export default function TestOn() {
	const { conferenceAddListCheck, adminOn, setAdminOn } = useContext(ConferenceContext);
	const { appInfo, setAppInfo, payInfoObj, setPayInfoObj } = useContext(ApplyInfoContext);

	const [testPutOn, setTestPutOn] = useState(false);
	// 테스트용 텍스트 입력
	const testTextput = () => {
		if (testPutOn) {
			setTestPutOn(false);
			setAppInfo({
				...appInfo,
				c2giCompany: "", // 회사명
				c2giPost: "", // 우편번호
				c2giAddress: "", // 회사주소
				c2giAddressDetail: "", // 상세주소
				c2piName1: "", // 이름
				c2piTeam1: "", // 부서명
				c2piPosition1: "", // 직급
				c2piCellphone1: "", // 연락처
				c2piEmail1: "", // 이메일 주소입력
				privacyCheck: false, // 개인정보 수집, 이용 동의
			});
			if (conferenceAddListCheck("payInfo")) {
				setPayInfoObj({
					...payInfoObj,
					c2piPaymethod1: 0, // 결제방법
					c2piPayname1: "", // 입금자명
					c2piPaydate1: "", // 입금예정일
					c2piProof1: 0, // 증빙선택
					c2piCashphone1: "", // 휴대폰번호
					c2piSauplicense1: null, // 사업자 등록증 사진
					c2piProof2: 0, // 신용카드 증빙
				});
			}
		} else {
			setTestPutOn(true);
			setAppInfo({
				...appInfo,
				c2giCompany: "엑스퍼트test", // 회사명
				c2giPost: "05718", // 우편번호
				c2giAddress: "서울 송파구 중대로 121", // 회사주소
				c2giAddressDetail: "2층", // 상세주소
				c2piName1: "테스트이름", // 이름
				c2piTeam1: "테스트부서", // 부서명
				c2piPosition1: "테스트직급", // 직급
				c2piCellphone1: "010-1234-1234", // 연락처
				c2piEmail1: "test@exc.co.kr", // 이메일 주소입력
				privacyCheck: true, // 개인정보 수집, 이용 동의
			});
			if (conferenceAddListCheck("payInfo")) {
				setPayInfoObj({
					...payInfoObj,
					c2piPaymethod1: 1, // 결제방법
					c2piPayname1: "테스트입금자", // 입금자명
					c2piPaydate1: new Date().toISOString().substring(0, 10), // 입금예정일
					c2piProof1: 1, // 증빙선택
				});
			}
		}
	};

	return (
		<>
			<button className="btn btn-warning" style={{ color: "#fff" }} onClick={testTextput}>
				{testPutOn ? "테스트 입력취소" : "테스트 입력"}
			</button>{" "}
			<button
				className="btn btn-info"
				style={{ color: "#fff" }}
				onClick={() => {
					let result = !adminOn;
					if (result) localStorage.removeItem("noAdmin");
					else localStorage.setItem("noAdmin", "on");
					setAdminOn(!adminOn);
				}}
			>
				{adminOn ? "사용자로 보기" : "관리자로 보기"}
			</button>{" "}
		</>
	);
}
