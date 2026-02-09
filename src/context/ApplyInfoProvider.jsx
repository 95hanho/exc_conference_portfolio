import { createContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export const ApplyInfoContext = createContext();

// 연락처 입력검사
const phoneFormat = (e, change_fnc) => {
	let number = e.target.value.replace(/[^0-9]/g, "");
	let phone = "";
	if (number.length < 4) {
		change_fnc(e);
		return;
	} else if (number.length < 7) {
		phone += number.substring(0, 3);
		phone += "-";
		phone += number.substring(3);
	} else if (number.length < 11) {
		phone += number.substring(0, 3);
		phone += "-";
		phone += number.substring(3, 6);
		phone += "-";
		phone += number.substring(6);
	} else {
		phone += number.substring(0, 3);
		phone += "-";
		phone += number.substring(3, 7);
		phone += "-";
		phone += number.substring(7);
	}
	e.target.value = phone;
	change_fnc(e);
};

export const ApplyInfoProvider = ({ children }) => {
	const { cName } = useParams();

	const [appInfo, setAppInfo] = useState({
		conference_code: cName,
		c2gi_company: "", // 회사명
		c2gi_post: "", // 우편번호
		c2gi_address: "", // 회사주소
		c2gi_address_detail: "", // 상세주소
		c2pi_name1: "", // 이름
		c2pi_team1: "", // 부서명
		c2pi_position1: "", // 직급
		c2pi_cellphone1: "", // 연락처
		c2pi_email1: "", // 이메일 주소입력
		privacy_check: false, // 개인정보 수집, 이용 동의
	});
	const change_appInfo = (e, value) => {
		if (value)
			setAppInfo({
				...appInfo,
				[e.target.name]: value,
			});
		else
			setAppInfo({
				...appInfo,
				[e.target.name]: e.target.value,
			});
	};
	// 주소 API
	const daumPostCode = () => {
		new window.kakao.Postcode({
			oncomplete: (data) => {
				if (data.userSelectedType === "R") {
					// 사용자가 도로명 주소를 선택했을 경우
					appInfo.c2gi_address = data.roadAddress;
				} else {
					// 사용자가 지번 주소를 선택했을 경우(J)
					// appInfo.c2gi_address = data.jibunAddress;
					appInfo.c2gi_address = data.roadAddress;
				}
				// 우편번호를 입력한다.
				appInfo.c2gi_post = data.zonecode;
				setAppInfo({ ...appInfo });
			},
		}).open({
			popupKey: "addpopup1",
		});
	};
	const [managerRegionObj, setManagerRegionObj] = useState({
		sido: "", // 시도
		sigungu: "", // 시구
	});
	const [twoRadio, setTwoRadio] = useState("");
	//
	const [payInfoObj, setPayInfoObj] = useState({
		c2pi_paymethod1: 0, // 결제방법
		c2pi_payname1: "", // 입금자명
		c2pi_paydate1: "", // 입금예정일
		c2pi_proof1: 0, // 증빙선택
		c2pi_cashphone1: "", // 휴대폰번호
		c2pi_sauplicense1: null, // 사업자 등록증 사진
		c2pi_proof2: 0, // 신용카드 증빙
	});
	const change_payInfoObj = (e, value) => {
		if (value)
			setPayInfoObj({
				...payInfoObj,
				[e.target.name]: value,
			});
		else
			setPayInfoObj({
				...payInfoObj,
				[e.target.name]: e.target.value,
			});
	};
	/* -------- 추가 입력 사항 -------- */
	// 2024년 =======================
	//
	const [askNTwoText, setAskNTwoText] = useState("");
	//
	const [addTextQuestion, setAddTextQuestion] = useState("");
	//
	const [listTypeQuestionEtc, setListTypeQuestionEtc] = useState({});
	const change_listTypeQuestionEtc = (e) => {
		setListTypeQuestionEtc({
			...listTypeQuestionEtc,
			[e.target.name.replace("listTypeEtc_", "")]: e.target.value,
		});
	};
	const [listTypeQuestionObj, setListTypeQuestionObj] = useState({});
	const change_listTypeQuestionObj = (e, cancel) => {
		setListTypeQuestionObj({
			...listTypeQuestionObj,
			[e.target.name.replace("listTypeOpt_", "")]: e.target.value,
		});
	};
	//
	const [tableTypeQuestionList, setTableTypeQuestionList] = useState([]);
	const change_tableTypeQuestionList = (e, ordering) => {
		let list = [...tableTypeQuestionList];
		let storeIdx = 0;
		let findIdx = ordering.findIndex((v) => v.startsWith(e.target.value));
		if (list.length >= 1) {
			for (let idx in list) {
				storeIdx = idx;
				let value = list[idx];
				let position = ordering.findIndex((v) => v.startsWith(value));
				if (findIdx < position) break;
				else if (idx == list.length - 1) storeIdx++;
			}
		}
		if (e.target.checked) list.splice(storeIdx, 0, e.target.value);
		else list = list.filter((v) => v !== e.target.value);
		setTableTypeQuestionList([...list]);
	};
	// 2025년 =======================
	//
	const [buttonRadioResponse, setButtonRadioResponse] = useState("");
	/* -------- 추가 입력 사항 -------- */
	//
	useEffect(() => {
		setPayInfoObj({
			...payInfoObj,
			c2pi_payname1: "", // 입금자명
			c2pi_paydate1: "", // 입금예정일
			c2pi_proof1: 0, // 증빙선택
			c2pi_cashphone1: "", // 휴대폰번호
			c2pi_sauplicense1: null, // 사업자 등록증 사진
			c2pi_proof2: 0, // 신용카드 증빙
		});
	}, [payInfoObj.c2pi_paymethod1]);
	//
	useEffect(() => {
		setPayInfoObj({
			...payInfoObj,
			c2pi_cashphone1: "",
			c2pi_sauplicense1: null,
		});
	}, [payInfoObj.c2pi_proof1]);
	// 개인정보 수집, 이용동의 내용보기
	const [privacyView, setPrivacyView] = useState(false);

	return (
		<ApplyInfoContext.Provider
			value={{
				appInfo,
				setAppInfo,
				change_appInfo,
				managerRegionObj,
				setManagerRegionObj,
				twoRadio,
				setTwoRadio,
				payInfoObj,
				setPayInfoObj,
				change_payInfoObj,
				//
				askNTwoText,
				setAskNTwoText,
				addTextQuestion,
				setAddTextQuestion,
				listTypeQuestionObj,
				setListTypeQuestionObj,
				change_listTypeQuestionObj,
				listTypeQuestionEtc,
				change_listTypeQuestionEtc,
				tableTypeQuestionList,
				setTableTypeQuestionList,
				change_tableTypeQuestionList,
				buttonRadioResponse,
				setButtonRadioResponse,
				//
				privacyView,
				setPrivacyView,
				daumPostCode,
				phoneFormat,
			}}
		>
			{children}
			<div id="daumPost" style={{ display: "none" }}></div>
		</ApplyInfoContext.Provider>
	);
};
