import { useContext, useEffect, useState } from "react";
import { setConferenceAdmin } from "../../services/conference";
import { useParams } from "react-router-dom";
import "./admin.css";
import { ConferenceContext } from "../../context/ConferenceProvider";
import { ApplyInfoContext } from "../../context/ApplyInfoProvider";

// 공통
const AddCommon = () => {
	const { conferenceInfo, change_conference_addition_input_info } = useContext(ConferenceContext);

	return (
		<>
			<section>
				<div className="form-check form-switch mb-2">
					<input
						className="form-check-input"
						type="checkbox"
						id="admin_managerRegion"
						checked={conferenceInfo.conference_addition_input_info.includes("managerRegion")}
						value={"managerRegion"}
						onChange={change_conference_addition_input_info}
					/>
					<label className="form-check-label" htmlFor="admin_managerRegion">
						담당자 지역 선택
					</label>
				</div>
			</section>
			<section>
				<div className="form-check form-switch mb-2">
					<input
						className="form-check-input"
						type="checkbox"
						id="admin_payInfo"
						checked={conferenceInfo.conference_addition_input_info.includes("payInfo")}
						value={"payInfo"}
						onChange={change_conference_addition_input_info}
					/>
					<label className="form-check-label" htmlFor="admin_payInfo">
						결제 정보
					</label>
				</div>
			</section>
		</>
	);
};
// 2택1 라디오버튼
const TwoRadio = () => {
	const { change_conference_addition_input_info, conference_addListCheck, get_addJson, change_cInfo_addJson } =
		useContext(ConferenceContext);

	const jsonData = get_addJson("twoRadio") || [];
	const set_jsonData = () => change_cInfo_addJson("twoRadio", jsonData);

	return (
		<section>
			<div className="form-check form-switch mb-2">
				<input
					className="form-check-input"
					type="checkbox"
					id="admin_twoRadio"
					checked={conference_addListCheck("twoRadio")}
					value={"twoRadio"}
					onChange={change_conference_addition_input_info}
				/>
				<label className="form-check-label" htmlFor="admin_twoRadio">
					2택1
				</label>
			</div>
			{conference_addListCheck("twoRadio") && (
				<>
					<div className="row">
						<div className="col-md-12">
							<div className="form-floating mb-3 mb-md-0">
								<input
									type="email"
									className="form-control fs-15px"
									id="floatingInput"
									placeholder="name@example.com"
									value={jsonData[0] || ""}
									onChange={(e) => {
										jsonData[0] = e.target.value;
										set_jsonData();
									}}
								/>
								<label htmlFor="floatingInput" className="d-flex align-items-center fs-13px">
									알람('XXX'를(을) 선택해주세요.)
								</label>
							</div>
						</div>
					</div>
					<div className="row">
						<div className="col-md-6">
							<div className="form-floating mb-3 mb-md-0">
								<input
									type="email"
									className="form-control fs-15px"
									id="floatingInput"
									placeholder="name@example.com"
									value={jsonData[1] || ""}
									onChange={(e) => {
										jsonData[1] = e.target.value;
										set_jsonData();
									}}
								/>
								<label htmlFor="floatingInput" className="d-flex align-items-center fs-13px">
									왼쪽
								</label>
							</div>
						</div>
						<div className="col-md-6">
							<form className="form-floating">
								<input
									type="email"
									className="form-control fs-15px"
									id="floatingInputValue"
									placeholder="name@example.com"
									value={jsonData[2] || ""}
									onChange={(e) => {
										jsonData[2] = e.target.value;
										set_jsonData();
									}}
								/>
								<label htmlFor="floatingInputValue" className="d-flex align-items-center fs-13px">
									오른쪽
								</label>
							</form>
						</div>
					</div>
				</>
			)}
		</section>
	);
};
// 질문 후 2개중1개 radio 답변
const AskNTwoText = () => {
	const { conferenceInfo, change_conference_addition_input_info, conference_addListCheck, get_addJson, change_cInfo_addJson } =
		useContext(ConferenceContext);

	const jsonData = get_addJson("askNTwoText") || [];
	const set_jsonData = () => change_cInfo_addJson("askNTwoText", jsonData);

	return (
		<section>
			<div className="form-check form-switch mb-2">
				<input
					className="form-check-input"
					type="checkbox"
					id="admin_askNTwoText"
					checked={conference_addListCheck("askNTwoText")}
					value={"askNTwoText"}
					onChange={change_conference_addition_input_info}
				/>
				<label className="form-check-label" htmlFor="admin_askNTwoText">
					질문과 2택1
				</label>
			</div>
			{conference_addListCheck("askNTwoText") && (
				<>
					<div className="row">
						<div className="col-md-12">
							<div className="form-floating mb-3 mb-md-0">
								<input
									type="email"
									className="form-control fs-15px"
									id="floatingInput"
									placeholder="name@example.com"
									value={jsonData[0] || ""}
									onChange={(e) => {
										jsonData[0] = e.target.value;
										set_jsonData();
									}}
								/>
								<label htmlFor="floatingInput" className="d-flex align-items-center fs-13px">
									알람('XXX'를(을) 선택해주세요.)
								</label>
							</div>
						</div>
					</div>
					<div className="row">
						<div className="col-md-12">
							<div className="form-floating mb-3 mb-md-0">
								<input
									type="email"
									className="form-control fs-15px"
									id="floatingInput"
									placeholder="name@example.com"
									value={jsonData[1] || ""}
									onChange={(e) => {
										jsonData[1] = e.target.value;
										set_jsonData();
									}}
								/>
								<label htmlFor="floatingInput" className="d-flex align-items-center fs-13px">
									질문
								</label>
							</div>
						</div>
					</div>
					<div className="row">
						<div className="col-md-6">
							<div className="form-floating mb-3 mb-md-0">
								<input
									type="email"
									className="form-control fs-15px"
									id="floatingInput"
									placeholder="name@example.com"
									value={jsonData[2] || ""}
									onChange={(e) => {
										jsonData[2] = e.target.value;
										set_jsonData();
									}}
								/>
								<label htmlFor="floatingInput" className="d-flex align-items-center fs-13px">
									왼쪽
								</label>
							</div>
						</div>
						<div className="col-md-6">
							<form className="form-floating">
								<input
									type="email"
									className="form-control fs-15px"
									id="floatingInputValue"
									placeholder="name@example.com"
									value={jsonData[3] || ""}
									onChange={(e) => {
										jsonData[3] = e.target.value;
										set_jsonData();
									}}
								/>
								<label htmlFor="floatingInputValue" className="d-flex align-items-center fs-13px">
									오른쪽
								</label>
							</form>
						</div>
					</div>
				</>
			)}
		</section>
	);
};
// 추가 텍스트 지문
const AddTextQuestion = () => {
	const { conference_addListCheck, change_conference_addition_input_info, get_addJson, change_cInfo_addJson } =
		useContext(ConferenceContext);

	const jsonData = get_addJson("addTextQuestion") || [];
	const set_jsonData = () => change_cInfo_addJson("askNTwoText", jsonData);

	return (
		<section>
			<div className="form-check form-switch mb-2">
				<input
					className="form-check-input"
					type="checkbox"
					id="admin_addTextQuestion"
					checked={conference_addListCheck("addTextQuestion")}
					value={"addTextQuestion"}
					onChange={change_conference_addition_input_info}
				/>
				<label className="form-check-label" htmlFor="admin_addTextQuestion">
					추가 테스트 질문
				</label>
			</div>
			{conference_addListCheck("addTextQuestion") && (
				<>
					<div className="row">
						<div className="col-md-12">
							<div className="form-floating mb-3 mb-md-0">
								<input
									type="email"
									className="form-control fs-15px"
									id="floatingInput"
									placeholder="name@example.com"
									value={jsonData[0] || ""}
									onChange={(e) => {
										jsonData[0] = e.target.value;
										set_jsonData();
									}}
								/>
								<label htmlFor="floatingInput" className="d-flex align-items-center fs-13px">
									알람('XXX'를(을) 입력해주세요.)
								</label>
							</div>
						</div>
					</div>
					<div className="row">
						<div className="col-md-12">
							<div className="form-floating mb-3 mb-md-0">
								<input
									type="email"
									className="form-control fs-15px"
									id="floatingInput"
									placeholder="name@example.com"
									value={jsonData[1] || ""}
									onChange={(e) => {
										jsonData[1] = e.target.value;
										set_jsonData();
									}}
								/>
								<label htmlFor="floatingInput" className="d-flex align-items-center fs-13px">
									placeholder
								</label>
							</div>
						</div>
					</div>
				</>
			)}
		</section>
	);
};
//
const ListTypeQuestion = () => {
	const { conferenceInfo, change_set_conferenceInfo, change_conference_addition_input_info } = useContext(ConferenceContext);

	return (
		<section>
			<div className="form-check form-switch mb-2">
				<input
					className="form-check-input"
					type="checkbox"
					id="admin_listTypeQuestion"
					checked={conferenceInfo.conference_addition_input_info.includes("listTypeQuestion")}
					value={"listTypeQuestion"}
					onChange={change_conference_addition_input_info}
				/>
				<label className="form-check-label" htmlFor="admin_listTypeQuestion">
					리스트형 질문
				</label>
			</div>
		</section>
	);
};
//
const TableTypeQuestion = () => {
	const { conferenceInfo, change_set_conferenceInfo, change_conference_addition_input_info } = useContext(ConferenceContext);

	return (
		<section>
			<div className="form-check form-switch mb-2">
				<input
					className="form-check-input"
					type="checkbox"
					id="admin_tableTypeQuestion"
					checked={conferenceInfo.conference_addition_input_info.includes("tableTypeQuestion")}
					value={"tableTypeQuestion"}
					onChange={change_conference_addition_input_info}
				/>
				<label className="form-check-label" htmlFor="admin_tableTypeQuestion">
					테이블형 질문
				</label>
			</div>
		</section>
	);
};
// 테스트 입력
const TestOn = () => {
	const { conference_addListCheck, adminOn, set_adminOn } = useContext(ConferenceContext);
	const { appInfo, set_appInfo, payInfoObj, set_payInfoObj } = useContext(ApplyInfoContext);

	const [testPutOn, set_testPutOn] = useState(false);
	// 테스트용 텍스트 입력
	const testTextput = () => {
		if (testPutOn) {
			set_testPutOn(false);
			set_appInfo({
				...appInfo,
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
			if (conference_addListCheck("payInfo")) {
				set_payInfoObj({
					...payInfoObj,
					c2pi_paymethod1: 0, // 결제방법
					c2pi_payname1: "", // 입금자명
					c2pi_paydate1: "", // 입금예정일
					c2pi_proof1: 0, // 증빙선택
					c2pi_cashphone1: "", // 휴대폰번호
					c2pi_sauplicense1: null, // 사업자 등록증 사진
					c2pi_proof2: 0, // 신용카드 증빙
				});
			}
		} else {
			set_testPutOn(true);
			set_appInfo({
				...appInfo,
				c2gi_company: "엑스퍼트test", // 회사명
				c2gi_post: "05718", // 우편번호
				c2gi_address: "서울 송파구 중대로 121", // 회사주소
				c2gi_address_detail: "2층", // 상세주소
				c2pi_name1: "테스트이름", // 이름
				c2pi_team1: "테스트부서", // 부서명
				c2pi_position1: "테스트직급", // 직급
				c2pi_cellphone1: "010-1234-1234", // 연락처
				c2pi_email1: "test@exc.co.kr", // 이메일 주소입력
				privacy_check: false, // 개인정보 수집, 이용 동의
			});
			if (conference_addListCheck("payInfo")) {
				set_payInfoObj({
					...payInfoObj,
					c2pi_paymethod1: 1, // 결제방법
					c2pi_payname1: "테스트입금자", // 입금자명
					c2pi_paydate1: new Date().toISOString().substring(0, 10), // 입금예정일
					c2pi_proof1: 1, // 증빙선택
				});
			}
		}
	};

	return (
		<>
			<button className="btn btn-warning" style={{ color: "#fff" }} onClick={testTextput}>
				{testPutOn ? "취소" : "테스트 입력"}
			</button>{" "}
			<button className="btn btn-info" style={{ color: "#fff" }} onClick={() => set_adminOn(!adminOn)}>
				{adminOn ? "사용자로 보기" : "관리자로 보기"}
			</button>{" "}
		</>
	);
};

export default function Admin() {
	const { cName } = useParams();
	const { conferenceInfo, set_conferenceInfo, get_addJson } = useContext(ConferenceContext);

	const setConferenceAdmin_before = () => {
		// return;
		console.log({
			conference_code: cName,
			conference_inner_title: conferenceInfo.conference_addition_title || "",
			conference_background_color: conferenceInfo.conference_background_color || "",
			conference_addition: conferenceInfo.conference_addition_input_info,
			conference_addJson: conferenceInfo.addJson,
		});
		return;
		setConferenceAdmin({
			conference_code: cName,
			conference_inner_title: conferenceInfo.conference_addition_title || "",
			conference_background_color: conferenceInfo.conference_background_color || "",
			conference_addition: conferenceInfo.conference_addition_input_info,
		})
			.then(({ data }) => {
				alert("관리자 저장완료!");
				console.log(data);
			})
			.catch((err) => {
				alert("오류!\nIT전략실 문의바람.");
			});
	};

	return (
		<div className="admin-set">
			<h2>관리자 설정(허가된 IP로만 저장가능)</h2>
			<h3>- 기본설정</h3>
			<div>
				<label>신청제목 : </label>
				<input
					type="text"
					style={{ width: "500px" }}
					placeholder="신청 폼의 제목을 입력해주세요."
					value={conferenceInfo.conference_addition_title || ""}
					onChange={(e) => {
						set_conferenceInfo({
							...conferenceInfo,
							conference_addition_title: e.target.value,
						});
					}}
				/>
			</div>
			<div>
				<label>배경색 : </label>
				<input
					type="text"
					style={{ width: "500px" }}
					placeholder="컨퍼런스소개 배경색을 입력해주세요. 기본 #fff(흰색)"
					value={conferenceInfo.conference_background_color || ""}
					onChange={(e) => {
						set_conferenceInfo({
							...conferenceInfo,
							conference_background_color: e.target.value,
						});
					}}
				/>
			</div>
			<h3>- 추가입력</h3>
			<div>
				{conferenceInfo.conference_person_reserve_count > 0 ? (
					<>
						<h4 className="c_red">* 신청자가 존재합니다.(추가입력 수정불가)</h4>
					</>
				) : (
					<>
						<h4>○ 공통</h4>
						<article className="set-compo common">
							<AddCommon />
						</article>
						<h4>○ 2024년도</h4>
						<article className="set-compo">
							<TwoRadio />
							<AskNTwoText />
							<AddTextQuestion />
							<ListTypeQuestion />
							<TableTypeQuestion />
						</article>
					</>
				)}
			</div>
			<div className="admin-btn-wrap">
				<TestOn />
				<button className="btn btn-success" onClick={setConferenceAdmin_before}>
					관리자설정 저장하기
				</button>
			</div>
		</div>
	);
}
