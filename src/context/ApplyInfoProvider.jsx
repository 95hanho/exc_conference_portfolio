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

	const [appInfo, set_appInfo] = useState({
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
			set_appInfo({
				...appInfo,
				[e.target.name]: value,
			});
		else
			set_appInfo({
				...appInfo,
				[e.target.name]: e.target.value,
			});
	};
	// 주소 API
	const daumPostCode = () => {
		new window.daum.Postcode({
			oncomplete: (data) => {
				console.log(data);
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
				set_appInfo({ ...appInfo });
			},
		}).open({
			popupKey: "addpopup1",
		});
	};
	const [managerRegionObj, set_managerRegionObj] = useState({
		sido: "", // 시도
		sigungu: "", // 시구
	});
	const [twoRadio, set_twoRadio] = useState("");
	//
	const [payInfoObj, set_payInfoObj] = useState({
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
			set_payInfoObj({
				...payInfoObj,
				[e.target.name]: value,
			});
		else
			set_payInfoObj({
				...payInfoObj,
				[e.target.name]: e.target.value,
			});
	};
	//
	const [askNTwoText, set_askNTwoText] = useState("");
	//
	const [addTextQuestion, set_addTextQuestion] = useState("");
	//
	const [listTypeQuestionEtc, set_listTypeQuestionEtc] = useState({});
	const change_listTypeQuestionEtc = (e) => {
		set_listTypeQuestionEtc({
			...listTypeQuestionEtc,
			[e.target.name.replace("listTypeEtc_", "")]: e.target.value,
		});
	};
	const [listTypeQuestionObj, set_listTypeQuestionObj] = useState({});
	const change_listTypeQuestionObj = (e, cancel) => {
		set_listTypeQuestionObj({
			...listTypeQuestionObj,
			[e.target.name.replace("listTypeOpt_", "")]: e.target.value,
		});
	};
	//
	const [tableTypeQuestionList, set_tableTypeQuestionList] = useState([]);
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
		set_tableTypeQuestionList([...list]);
	};
	//
	useEffect(() => {
		set_payInfoObj({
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
		set_payInfoObj({
			...payInfoObj,
			c2pi_cashphone1: "",
			c2pi_sauplicense1: null,
		});
	}, [payInfoObj.c2pi_proof1]);
	// 개인정보 수집, 이용동의 내용보기
	const [privacyView, set_privacyView] = useState(false);

	return (
		<ApplyInfoContext.Provider
			value={{
				appInfo,
				set_appInfo,
				change_appInfo,
				managerRegionObj,
				set_managerRegionObj,
				twoRadio,
				set_twoRadio,
				payInfoObj,
				set_payInfoObj,
				change_payInfoObj,
				askNTwoText,
				set_askNTwoText,
				addTextQuestion,
				set_addTextQuestion,
				listTypeQuestionObj,
				set_listTypeQuestionObj,
				change_listTypeQuestionObj,
				listTypeQuestionEtc,
				change_listTypeQuestionEtc,
				tableTypeQuestionList,
				set_tableTypeQuestionList,
				change_tableTypeQuestionList,
				privacyView,
				set_privacyView,
				daumPostCode,
				phoneFormat,
			}}
		>
			{children}
			<div id="daumPost" style={{ display: "none" }}></div>
		</ApplyInfoContext.Provider>
	);
};
