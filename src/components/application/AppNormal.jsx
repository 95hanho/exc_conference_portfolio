import { useEffect, useRef, useState } from "react";
import "./appNormal.css";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import moment from "moment";
import { ui } from "../../assets/js/ui";
import { applyConference } from "../../services/conference";
import { useParams } from "react-router-dom";

// 주소 API
const daumPostCode = (state) => {
	new window.daum.Postcode({
		oncomplete: (data) => {
			if (data.userSelectedType === "R") {
				// 사용자가 도로명 주소를 선택했을 경우
				state[0].c2gi_address = data.roadAddress;
			} else {
				// 사용자가 지번 주소를 선택했을 경우(J)
				state[0].c2gi_address = data.jibunAddress;
			}
			// 우편번호를 입력한다.
			state[0].c2gi_post = data.zonecode;
			state[1]({ ...state[0] });
		},
	}).open();
};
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

export default function AppNormal({ formAddObj, conferenceInfo }) {
	const [formOpen, set_formOpen] = useState(true);
	const { cName } = useParams();

	useEffect(() => {
		if (conferenceInfo.conference_recv_startdate && conferenceInfo.conference_recv_enddate) {
			const now = new Date();
			const start = new Date(conferenceInfo.conference_recv_startdate + " 00:00:00");
			const end = new Date(conferenceInfo.conference_recv_enddate + " 23:59:59");
			if (now < start || end < now) {
				set_formOpen(false);
			}
		}
	}, [conferenceInfo]);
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
	const [managerRegionObj, set_managerRegionObj] = useState({
		sido: "", // 시도
		sigungu: "", // 시구
	});
	const [usePlace, set_usePlace] = useState("");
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
	const [nosaExperience, set_nosaExperience] = useState("");
	//
	const [advanceQuestion, set_advanceQuestion] = useState("");
	//
	const [hrmQuestionObj, set_hrmQuestionObj] = useState({
		op1: "",
		op2: "",
		op3: "",
		op4: "",
		op5: "",
	});
	const change_hrmQuestionObj = (e) => {
		set_hrmQuestionObj({
			...hrmQuestionObj,
			[e.target.name.replace("hrmQuestion-", "")]: e.target.value,
		});
	};
	const [hrmQuestionEtc, set_hrmQuestionEtc] = useState("");
	//
	const [scheduleFieldList, set_scheduleFieldList] = useState([]);
	const change_scheduleFieldList = (e) => {
		let list = [...scheduleFieldList];
		if (e.target.checked) list.push(e.target.value);
		else list = list.filter((v) => v !== e.target.value);
		set_scheduleFieldList([...list]);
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
	// 신청하기
	const applyConference_before = () => {
		// console.log(appInfo);
		// console.log(usePlace);
		// console.log(scheduleFieldList);
		const fEle = document.messageForm;
		const scrAndFocus = (target, ment) => {
			alert(ment);
			window.scrollTo({
				top: ui.scrollTop(target),
				behavior: "instant",
			});
			ui.checkAndFocus(target);
		};
		// 입력값 검사
		const form_check = (key, ment, reg, obj = appInfo) => {
			const target = fEle[key];
			if (!target) return true;
			if (!obj[key] || (reg && !reg.test(obj[key]))) {
				scrAndFocus(target, ment);
				return false;
			} else return true;
		};
		/* 기본입력값 */
		if (!form_check("c2gi_company", "'회사명'을 입력해주세요.")) return;
		if (!form_check("c2gi_address", "'회사주소'을 입력해주세요.")) return;
		if (!form_check("c2gi_address_detail", "'상세주소'을 입력해주세요.")) return;
		if (!form_check("c2pi_name1", "'이름'을 입력해주세요.")) return;
		if (!form_check("c2pi_team1", "'부서명'을 입력해주세요.")) return;
		if (!form_check("c2pi_position1", "'직급'을 입력해주세요.")) return;
		if (!form_check("c2pi_cellphone1", "'연락처'을 입력해주세요.")) return;
		if (!form_check("c2pi_cellphone1", "'연락처' 형식에 맞지 않습니다.", /^01([0|1|6|7|8|9])-?([0-9]{3,4})-?([0-9]{4})$/))
			return;
		if (!form_check("c2pi_email1", "'이메일'을 입력해주세요.")) return;
		if (
			!form_check(
				"c2pi_email1",
				"이메일' 형식에 맞지 않습니다.",
				/^[0-9a-zA-Z]([-_.]?[0-9a-zA-Z])*@[0-9a-zA-Z]([-_.]?[0-9a-zA-Z])*.[a-zA-Z]{2,3}$/i
			)
		)
			return;
		/*  */
		if (formAddObj.managerRegion) {
			if (!managerRegionObj.sido) {
				scrAndFocus(fEle["sido"], "'지역 시, 도'를 선택해주세요.");
				return;
			}
			if (conferenceInfo.sigu_area_info.some((v) => v.parent_code == managerRegionObj.sido)) {
				if (!managerRegionObj.sigungu) {
					scrAndFocus(fEle["sigungu"], "'지역 시, 구'를 선택해주세요.");
					return;
				}
			}
		}
		//
		if (formAddObj.usePlace) {
			if (!usePlace) {
				scrAndFocus(fEle["usePlace"], "활용 용도를 선택해주세요.");
				return;
			}
		}
		//
		if (formAddObj.payInfo) {
			if (!form_check("c2pi_paymethod1", "'결제방법'을 입력해주세요.", undefined, payInfoObj)) return;
			if (payInfoObj.c2pi_paymethod1 == 1) {
				if (!form_check("c2pi_payname1", "'입금자명'을 입력해주세요.", undefined, payInfoObj)) return;
				if (!form_check("c2pi_paydate1", "'입금예정일'을 입력해주세요.", undefined, payInfoObj)) return;
				if (!form_check("c2pi_proof1", "'증빙선택'을 입력해주세요.", undefined, payInfoObj)) return;
				if (payInfoObj.c2pi_proof1 == 2) {
					if (!form_check("c2pi_cashphone1", "'휴대폰번호(개인)'을 입력해주세요.", undefined, payInfoObj)) return;
					if (
						!form_check(
							"c2pi_cashphone1",
							"'휴대폰번호(개인)' 형식에 맞지 않습니다.",
							/^01([0|1|6|7|8|9])-?([0-9]{3,4})-?([0-9]{4})$/,
							payInfoObj
						)
					)
						return;
				} else if (payInfoObj.c2pi_proof1 == 3) {
					if (!form_check("c2pi_sauplicense1", "'사업자 등록증'을 등록해주세요.", undefined, payInfoObj)) return;
				}
			} else if (payInfoObj.c2pi_paymethod1 == 2) {
				if (!form_check("c2pi_proof2", "'증빙선택'을 입력해주세요.", undefined, payInfoObj)) return;
			}
		}
		//
		if (formAddObj.nosaExperience) {
			if (!nosaExperience) {
				scrAndFocus(fEle["nosaExperience"], "'노사발전재단 주관 재취업지원서비스 컨설팅 참여 경험'을 선택해주세요.");
				return;
			}
		}
		//
		if (formAddObj.advanceQuestion) {
			if (!advanceQuestion) {
				scrAndFocus(fEle["advanceQuestion"], "'HR 컨설팅 관련 사전 질문'을 입력해주세요.");
				return;
			}
		}
		//
		if (formAddObj.hrmQuestion) {
			if (!hrmQuestionObj.op1) {
				scrAndFocus(fEle["hrmQuestion-op1"], "'기업규모'를 선택해주세요.");
				return;
			}
			if (!hrmQuestionObj.op2) {
				scrAndFocus(fEle["hrmQuestion-op2"], "'기업업종'을 선택해주세요.");
				return;
			}
			if (!hrmQuestionEtc) {
				scrAndFocus(fEle["hrmQuestionEtc"], "'인사팀 인원'을 입력해주세요.");
				return;
			}
			if (!hrmQuestionObj.op3) {
				scrAndFocus(fEle["hrmQuestion-op3"], "'채용 및 교육을 위한 직무기술서를 보유 여부'를 입력해주세요.");
				return;
			}
			if (!hrmQuestionObj.op4) {
				scrAndFocus(fEle["hrmQuestion-op4"], "'직무별 평가 역량을 보유 여부'를 선택해주세요.");
				return;
			}
			if (!hrmQuestionObj.op5) {
				scrAndFocus(fEle["hrmQuestion-op5"], "컨설팅 대상 기업으로 선정 시 희망하는 착수 일정을 표기해주십시오.");
				return;
			}
		}
		//
		if (formAddObj.scheduleField) {
			if (scheduleFieldList.length === 0) {
				alert("'궁금하신 내용'을 한 개 이상 선택헤주세요.");
				return;
			}
		}
		/*  */
		if (!form_check("privacy_check", " 개인정보 수집, 이용 동의'를 해주세요.")) return;

		// 성공 시 파라미터값 세팅
		let submitObj = {
			...appInfo,
		};
		const options = []; // 테마로 들어갈 내용들
		const etcs = []; // 기타 내용들
		if (formAddObj.managerRegion) {
			submitObj = {
				...submitObj,
				...managerRegionObj,
			};
		}
		if (formAddObj.usePlace) {
			options.push(usePlace);
		}
		if (formAddObj.payInfo) {
			submitObj = {
				...submitObj,
				...payInfoObj,
			};
		}
		if (formAddObj.nosaExperience) {
			options.push(nosaExperience);
		}
		if (formAddObj.advanceQuestion) {
			etcs.push(advanceQuestion);
		}
		if (formAddObj.hrmQuestion) {
			options.push(...Object.values(hrmQuestionObj));
			etcs.push(hrmQuestionEtc);
		}
		if (formAddObj.scheduleField) {
			etcs.push(...scheduleFieldList);
		}
		if (options.length > 0) submitObj.options = options;
		if (etcs.length > 0) submitObj.etcs = etcs;
		// 파일 없을 시 보내지않기
		if (!submitObj.c2pi_sauplicense1) delete submitObj.c2pi_sauplicense1;
		const confirmCheck = confirm("신청완료 하시겠습니까??");
		if (confirmCheck)
			applyConference(submitObj)
				.then(({ data }) => {
					alert("신청 완료되었습니다.\n감사합니다.");
					location.reload();
				})
				.catch((res) => {
					if (res.data.msg) {
						alert(res.data.msg + `\n하단 문의처에 문의해주세요.`);
					}
				});
	};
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
			if (formAddObj.payInfo) {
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
			if (formAddObj.payInfo) {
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
		<div className="application-area">
			<h3 className="mdl_01_h3">프로그램 종합 안내책자 신청하기</h3>
			{!formOpen ? (
				<div className="close_content">
					<div className="no_contents">
						<h3 className="no_contents_tit">신청이 모두 마감되었습니다.</h3>
						<p className="no_contents_info long">보여주신 뜨거운 관심에 감사드립니다.</p>
					</div>
				</div>
			) : (
				<>
					<h2 className="mdl_01_h2">*지금 바로 신청하세요.</h2>
					<form name="messageForm" method="post">
						<div className="inquiry_con">
							<table width="100%" className="form_table form_table_company" style={{ marginBottom: "30px" }}>
								<tbody>
									<tr>
										<th>회사명</th>
										<td>
											<input
												type="text"
												id="c2gi_company"
												name="c2gi_company"
												className="input"
												size="30"
												title="text"
												placeholder="회사명"
												maxLength="50"
												value={appInfo.c2gi_company}
												onChange={change_appInfo}
											/>
										</td>
										<th>회사주소</th>
										<td colSpan="3">
											<table width="100%" className="company_add">
												<tbody>
													<tr>
														<td width="80px">
															<input
																type="button"
																id="postSearch"
																name="postSearch"
																value="우편번호찾기"
																className="btn_post"
																onClick={() => daumPostCode([appInfo, set_appInfo])}
															/>
															<input
																type="hidden"
																name="c2gi_post"
																id="c2gi_post"
																className="input"
																title="text"
																placeholder="회사우편번호"
																defaultValue={appInfo.c2gi_post}
															/>
														</td>
														<td>
															<input
																type="text"
																name="c2gi_address"
																id="c2gi_address"
																className="input"
																title="text"
																placeholder="회사주소"
																readOnly
																onClick={() => daumPostCode([appInfo, set_appInfo])}
																defaultValue={appInfo.c2gi_address}
															/>
														</td>
														<td>
															<input
																type="text"
																name="c2gi_address_detail"
																id="c2gi_address_detail"
																className="input"
																title="text"
																placeholder="상세주소"
																maxLength="50"
																value={appInfo.c2gi_address_detail}
																onChange={change_appInfo}
															/>
															<input type="hidden" name="chk_system_type" />
														</td>
													</tr>
												</tbody>
											</table>
										</td>
									</tr>
									{formAddObj.managerRegion && (
										<tr id="location_area">
											<th>지역</th>
											<td colSpan="5">
												<div className="sido-name">
													<span>
														지역 선택 <span style={{ color: "#f00" }}>*담당자 지정을 위해 필요</span>
													</span>
												</div>
												<div style={{ display: "flex" }}>
													<select
														name="sido"
														id="slt_sido_code"
														value={managerRegionObj.sido}
														onChange={(e) =>
															set_managerRegionObj({
																...managerRegionObj,
																sido: e.target.value,
															})
														}
														placeholder="지역"
													>
														<option value="">--- 시,도 선택 ---</option>
														{conferenceInfo.sido_area_info &&
															conferenceInfo.sido_area_info.map((v) => {
																return (
																	<option key={"sido_area_info" + v.code} value={v.code}>
																		{v.name}
																	</option>
																);
															})}
														{/* <option value="<%=arrSidoCode(0,g)%>"<%if arrSidoCode(0,g)=me_sido_code then%> selected<%end if%>><%=arrSidoCode(1,g)%></option> */}
													</select>
													{conferenceInfo.sigu_area_info.some(
														(v) => v.parent_code == managerRegionObj.sido
													) && (
														<>
															<span className="gap"></span>
															<select
																name="sigungu"
																id="slt_sigu_code"
																value={managerRegionObj.sigungu}
																onChange={(e) =>
																	set_managerRegionObj({
																		...managerRegionObj,
																		sigungu: e.target.value,
																	})
																}
																style={{ display: "block" }}
																placeholder="지역의 시, 구"
															>
																<option value="">--- 시,구 선택 ---</option>
																{conferenceInfo.sigu_area_info &&
																	conferenceInfo.sigu_area_info.map((v) => {
																		if (v.parent_code == managerRegionObj.sido)
																			return (
																				<option
																					key={"sigu_area_info" + v.code}
																					value={v.code}
																				>
																					{v.name}
																				</option>
																			);
																	})}
															</select>
														</>
													)}
												</div>
											</td>
										</tr>
									)}
								</tbody>
							</table>
							<table width="100%" className="form_table">
								<caption>신청자</caption>
								<tbody>
									<tr>
										<th>이름</th>
										<td>
											<input
												type="text"
												id="c2pi_name1"
												name="c2pi_name1"
												className="input"
												title="text"
												placeholder="이름"
												maxLength="50"
												value={appInfo.c2pi_name1}
												onChange={change_appInfo}
											/>
										</td>
										<th>부서명</th>
										<td>
											<input
												type="text"
												id="c2pi_team1"
												name="c2pi_team1"
												className="input"
												title="text"
												placeholder="부서명"
												maxLength="50"
												value={appInfo.c2pi_team1}
												onChange={change_appInfo}
											/>
										</td>
										<th>직급</th>
										<td>
											<input
												type="text"
												id="c2pi_position1"
												name="c2pi_position1"
												className="input"
												title="text"
												placeholder="직급"
												maxLength="50"
												value={appInfo.c2pi_position1}
												onChange={change_appInfo}
											/>
										</td>
									</tr>
									<tr>
										<th>연락처 *</th>
										<td>
											{/* <!-- 모바일 이슈 keyup event만 있으면, 모바일에서 복/붙 또는 자동완성 시 함수 작동 안함 onChange 추가 --> */}
											<input
												type="tel"
												id="c2pi_cellphone1"
												name="c2pi_cellphone1"
												onKeyUp={(e) => phoneFormat(e, change_appInfo)}
												onChange={(e) => phoneFormat(e, change_appInfo)}
												value={appInfo.c2pi_cellphone1}
												maxLength="13"
												className="input"
												title="text"
												placeholder="연락처"
											/>
										</td>
										<th>이메일 *</th>
										<td colSpan="3">
											<input
												type="email"
												id="c2pi_email1"
												name="c2pi_email1"
												className="input"
												title="주소입력"
												placeholder="이메일 주소입력"
												maxLength="50"
												value={appInfo.c2pi_email1}
												onChange={change_appInfo}
											/>
										</td>
									</tr>
									{formAddObj.nosaExperience && (
										<tr>
											<td style={{ fontSize: "19px" }}>
												노사발전재단 주관 재취업지원서비스 컨설팅 참여 경험
											</td>
											<td colSpan="4">
												<label style={{ fontSize: "18px", fontWeight: "700" }}>
													<input
														type="radio"
														id="nosaExperience"
														name="nosaExperience"
														value="참여 경험 있다"
														checked={nosaExperience == "참여 경험 있다"}
														onChange={(e) => set_nosaExperience(e.target.value)}
													/>{" "}
													있다
												</label>{" "}
												<label style={{ fontSize: "18px", fontWeight: "700" }}>
													<input
														type="radio"
														id="nosaExperience2"
														name="nosaExperience"
														value="참여 경험 없다"
														checked={nosaExperience == "참여 경험 없다"}
														onChange={(e) => set_nosaExperience(e.target.value)}
													/>{" "}
													없다
												</label>
											</td>
										</tr>
									)}
									{formAddObj.advanceQuestion && (
										<tr>
											<td colSpan="3">
												<input
													type="text"
													id="advanceQuestion"
													name="advanceQuestion"
													className="input"
													title="추가질문"
													placeholder="HR 컨설팅 관련 사전 질문(질문사항이 없을 경우 '없음'으로 표기)"
													maxLength="50"
													value={advanceQuestion}
													onChange={(e) => set_advanceQuestion(e.target.value)}
												/>
											</td>
										</tr>
									)}
									{formAddObj.usePlace && (
										<tr>
											<td colSpan="4">
												<label style={{ fontSize: "18px", fontWeight: "700" }}>
													<input
														type="radio"
														id="usePlace"
														name="usePlace"
														value="기업용"
														onChange={(e) => {
															set_usePlace(e.target.value);
														}}
													/>{" "}
													기업용
												</label>
												<img src="" style={{ width: "60px", height: "1px" }} />
												<label style={{ fontSize: "18px", fontWeight: "700" }}>
													<input
														type="radio"
														id="usePlace2"
														name="usePlace"
														value="공공조직용"
														onChange={(e) => {
															set_usePlace(e.target.value);
														}}
													/>{" "}
													공공조직용
												</label>
											</td>
										</tr>
									)}
									{formAddObj.hrmQuestion && (
										<>
											<tr>
												<td>
													<span style={{ color: "#f00" }}>*</span> 기업규모
												</td>
												<td colSpan="4">
													<div className="application_checkbox_holder">
														<label className="application_checkbox_title" style={{ margin: "0" }}>
															<span className="span_bold"> </span>
														</label>
														<div className="application_checkbox_area">
															<ul>
																<li className="application_checkbox_line2">
																	<div className="application_checkbox_area2">
																		<input
																			type="radio"
																			className="chk_op"
																			id="op1-1"
																			name="hrmQuestion-op1"
																			value="[기업규모]50인 미만"
																			checked={hrmQuestionObj.op1 == "[기업규모]50인 미만"}
																			onChange={change_hrmQuestionObj}
																		/>
																		<label htmlFor="op1-1">
																			<span>50인 미만 </span>
																		</label>
																	</div>
																</li>
																<li className="application_checkbox_line2">
																	<div className="application_checkbox_area2">
																		<input
																			type="radio"
																			className="chk_op"
																			id="op1-2"
																			name="hrmQuestion-op1"
																			value="[기업규모]50~100명 미만"
																			checked={
																				hrmQuestionObj.op1 == "[기업규모]50~100명 미만"
																			}
																			onChange={change_hrmQuestionObj}
																		/>
																		<label htmlFor="op1-2">
																			<span>50~100명 미만</span>
																		</label>
																	</div>
																</li>
																<li className="application_checkbox_line2">
																	<div className="application_checkbox_area2">
																		<input
																			type="radio"
																			className="chk_op"
																			id="op1-3"
																			name="hrmQuestion-op1"
																			value="[기업규모]100~300명 미만"
																			checked={
																				hrmQuestionObj.op1 == "[기업규모]100~300명 미만"
																			}
																			onChange={change_hrmQuestionObj}
																		/>
																		<label htmlFor="op1-3">
																			<span>100~300명 미만</span>
																		</label>
																	</div>
																</li>
																<li className="application_checkbox_line2">
																	<div className="application_checkbox_area2">
																		<input
																			type="radio"
																			className="chk_op"
																			id="op1-4"
																			name="hrmQuestion-op1"
																			value="[기업규모]300~500명 미만"
																			checked={
																				hrmQuestionObj.op1 == "[기업규모]300~500명 미만"
																			}
																			onChange={change_hrmQuestionObj}
																		/>
																		<label htmlFor="op1-4">
																			<span>300~500명 미만</span>
																		</label>
																	</div>
																</li>
																<li className="application_checkbox_line2">
																	<div className="application_checkbox_area2">
																		<input
																			type="radio"
																			className="chk_op"
																			id="op1-5"
																			name="hrmQuestion-op1"
																			value="[기업규모]500명 이상"
																			checked={hrmQuestionObj.op1 == "[기업규모]500명 이상"}
																			onChange={change_hrmQuestionObj}
																		/>
																		<label htmlFor="op1-5">
																			<span>500명 이상</span>
																		</label>
																	</div>
																</li>
															</ul>
														</div>
													</div>
												</td>
											</tr>
											<tr>
												<td>
													<span style={{ color: "red" }}>*</span> 기업업종
												</td>
												<td colSpan="4">
													<div className="application_checkbox_holder">
														{/* <label className="application_checkbox_title" style={{ margin: "0" }}>
															<span className="span_bold"> </span>
														</label> */}
														<div className="application_checkbox_area">
															<ul>
																<li className="application_checkbox_line2">
																	<div className="application_checkbox_area2">
																		<input
																			type="radio"
																			className="chk_op"
																			id="op2-1"
																			name="hrmQuestion-op2"
																			value="[기업업종]제조업"
																			checked={hrmQuestionObj.op2 == "[기업업종]제조업"}
																			onChange={change_hrmQuestionObj}
																		/>
																		<label htmlFor="op2-1">
																			<span>제조업</span>
																		</label>
																	</div>
																</li>
																<li className="application_checkbox_line2">
																	<div className="application_checkbox_area2">
																		<input
																			type="radio"
																			className="chk_op"
																			id="op2-2"
																			name="hrmQuestion-op2"
																			value="[기업업종]유통업"
																			checked={hrmQuestionObj.op2 == "[기업업종]유통업"}
																			onChange={change_hrmQuestionObj}
																		/>
																		<label htmlFor="op2-2">
																			<span>유통업</span>
																		</label>
																	</div>
																</li>
																<li className="application_checkbox_line2">
																	<div className="application_checkbox_area2">
																		<input
																			type="radio"
																			className="chk_op"
																			id="op2-3"
																			name="hrmQuestion-op2"
																			value="[기업업종]IT/정보통신"
																			checked={
																				hrmQuestionObj.op2 == "[기업업종]IT/정보통신"
																			}
																			onChange={change_hrmQuestionObj}
																		/>
																		<label htmlFor="op2-3">
																			<span>IT/정보통신</span>
																		</label>
																	</div>
																</li>
																<li className="application_checkbox_line2">
																	<div className="application_checkbox_area2">
																		<input
																			type="radio"
																			className="chk_op"
																			id="op2-4"
																			name="hrmQuestion-op2"
																			value="[기업업종]금융/보험업"
																			checked={
																				hrmQuestionObj.op2 == "[기업업종]금융/보험업"
																			}
																			onChange={change_hrmQuestionObj}
																		/>
																		<label htmlFor="op2-4">
																			<span>금융/보험업</span>
																		</label>
																	</div>
																</li>
																<li className="application_checkbox_line2">
																	<div className="application_checkbox_area2">
																		<input
																			type="radio"
																			className="chk_op"
																			id="op2-5"
																			name="hrmQuestion-op2"
																			value="[기업업종]서비스업"
																			checked={hrmQuestionObj.op2 == "[기업업종]서비스업"}
																			onChange={change_hrmQuestionObj}
																		/>
																		<label htmlFor="op2-5">
																			<span>서비스업</span>
																		</label>
																	</div>
																</li>
																<li className="application_checkbox_line2">
																	<div className="application_checkbox_area2">
																		<input
																			type="radio"
																			className="chk_op"
																			id="op2-6"
																			name="hrmQuestion-op2"
																			value="[기업업종]도/소매업"
																			checked={hrmQuestionObj.op2 == "[기업업종]도/소매업"}
																			onChange={change_hrmQuestionObj}
																		/>
																		<label htmlFor="op2-6">
																			<span>도/소매업</span>
																		</label>
																	</div>
																</li>
																<li className="application_checkbox_line2">
																	<div className="application_checkbox_area2">
																		<input
																			type="radio"
																			className="chk_op"
																			id="op2-7"
																			name="hrmQuestion-op2"
																			value="[기업업종]공공기관"
																			checked={hrmQuestionObj.op2 == "[기업업종]공공기관"}
																			onChange={change_hrmQuestionObj}
																		/>
																		<label htmlFor="op2-7">
																			<span>공공기관</span>
																		</label>
																	</div>
																</li>
																<li className="application_checkbox_line2">
																	<div className="application_checkbox_area2">
																		<input
																			type="radio"
																			className="chk_op"
																			id="op2-8"
																			name="hrmQuestion-op2"
																			value="[기업업종]병원"
																			checked={hrmQuestionObj.op2 == "[기업업종]병원"}
																			onChange={change_hrmQuestionObj}
																		/>
																		<label htmlFor="op2-8">
																			<span>병원</span>
																		</label>
																	</div>
																</li>
																<li className="application_checkbox_line2">
																	<div className="application_checkbox_area2">
																		<input
																			type="radio"
																			className="chk_op"
																			id="op2-9"
																			name="hrmQuestion-op2"
																			value="[기업업종]기타"
																			checked={hrmQuestionObj.op2 == "[기업업종]기타"}
																			onChange={change_hrmQuestionObj}
																		/>
																		<label htmlFor="op2-9">
																			<span>기타</span>
																		</label>
																	</div>
																</li>
															</ul>
														</div>
													</div>
												</td>
											</tr>
											<tr>
												<td>인사팀 인원</td>
												<td colSpan="4">
													<div className="application_checkbox_holder">
														{/* <label className="application_checkbox_title" style={{ margin: "0" }}>
															<span className="span_bold"> </span>
														</label> */}
														<div className="application_checkbox_area">
															<ul>
																<li className="application_checkbox_line2">
																	<div
																		className="application_checkbox_area2"
																		style={{ display: "flex", alignItems: "center" }}
																	>
																		<input
																			type="text"
																			name="hrmQuestionEtc"
																			style={{
																				border: "1px solid rgb(90, 89, 96)",
																				height: "24px",
																				width: "180px",
																				float: "left",
																				marginLeft: "0px",
																				padding: "0px 5px",
																			}}
																			value={hrmQuestionEtc}
																			onChange={(e) => set_hrmQuestionEtc(e.target.value)}
																		/>
																		명
																	</div>
																</li>
															</ul>
														</div>
													</div>
												</td>
											</tr>
											<tr>
												<td>
													채용 및 교육을 위한 <br />
													직무기술서를 보유하고 있습니까?
												</td>
												<td colSpan="4">
													<div className="application_checkbox_holder">
														{/* <label className="application_checkbox_title" style={{ margin: "0" }}>
															<span className="span_bold"> </span>
														</label> */}
														<div className="application_checkbox_area">
															<ul>
																<li className="application_checkbox_line2">
																	<div className="application_checkbox_area2">
																		<input
																			type="radio"
																			className="chk_op"
																			id="op4-1"
																			name="hrmQuestion-op3"
																			value="채용 및 교육을 위한 직무기술서를 보유"
																			checked={
																				hrmQuestionObj.op3 ==
																				"채용 및 교육을 위한 직무기술서를 보유"
																			}
																			onChange={change_hrmQuestionObj}
																		/>
																		<label htmlFor="op4-1">
																			<span>예</span>
																		</label>
																	</div>
																</li>
																<li className="application_checkbox_line2">
																	<div className="application_checkbox_area2">
																		<input
																			type="radio"
																			className="chk_op"
																			id="op4-2"
																			name="hrmQuestion-op3"
																			value="채용 및 교육을 위한 직무기술서를 보유 안함"
																			checked={
																				hrmQuestionObj.op3 ==
																				"채용 및 교육을 위한 직무기술서를 보유 안함"
																			}
																			onChange={change_hrmQuestionObj}
																		/>
																		<label htmlFor="op4-2">
																			<span>아니오</span>
																		</label>
																	</div>
																</li>
															</ul>
														</div>
													</div>
												</td>
											</tr>
											<tr>
												<td>직무별 평가 역량을 보유하고 있습니까?</td>
												<td colSpan="4">
													<div className="application_checkbox_holder">
														{/* <label className="application_checkbox_title" style={{ margin: "0" }}>
															<span className="span_bold"> </span>
														</label> */}
														<div className="application_checkbox_area">
															<ul>
																<li className="application_checkbox_line2">
																	<div className="application_checkbox_area2">
																		<input
																			type="radio"
																			className="chk_op"
																			id="op5-1"
																			name="hrmQuestion-op4"
																			value="직무별 평가 역량을 보유"
																			checked={
																				hrmQuestionObj.op4 == "직무별 평가 역량을 보유"
																			}
																			onChange={change_hrmQuestionObj}
																		/>
																		<label htmlFor="op5-1">
																			<span>예</span>
																		</label>
																	</div>
																</li>
																<li className="application_checkbox_line2">
																	<div className="application_checkbox_area2">
																		<input
																			type="radio"
																			className="chk_op"
																			id="op5-2"
																			name="hrmQuestion-op4"
																			value="직무별 평가 역량을 보유 안함"
																			checked={
																				hrmQuestionObj.op4 ==
																				"직무별 평가 역량을 보유 안함"
																			}
																			onChange={change_hrmQuestionObj}
																		/>
																		<label htmlFor="op5-2">
																			<span>아니오</span>
																		</label>
																	</div>
																</li>
															</ul>
														</div>
													</div>
												</td>
											</tr>
											<tr>
												<td>
													컨설팅 대상 기업으로 선정 시 <br />
													희망하는 착수 일정을 표기해주십시오.
												</td>
												<td colSpan="4">
													<div className="application_checkbox_holder">
														{/* <label className="application_checkbox_title" style={{ margin: "0" }}>
															<span className="span_bold"> </span>
														</label> */}
														<div className="application_checkbox_area">
															<ul>
																<li className="application_checkbox_line2">
																	<div className="application_checkbox_area2">
																		<input
																			type="checkbox"
																			className="chk_op"
																			id="op6-1"
																			name="hrmQuestion-op5"
																			value="[희망하는 착수 일정]2분기 (3~6월)"
																			checked={
																				hrmQuestionObj.op5 ==
																				"[희망하는 착수 일정]2분기 (3~6월)"
																			}
																			onChange={change_hrmQuestionObj}
																		/>
																		<label htmlFor="op6-1">
																			<span>2분기 (3~6월)</span>
																		</label>
																	</div>
																</li>
																<li className="application_checkbox_line2">
																	<div className="application_checkbox_area2">
																		<input
																			type="checkbox"
																			className="chk_op"
																			id="op6-2"
																			name="hrmQuestion-op5"
																			value="[희망하는 착수 일정]3분기 (6~9월)"
																			checked={
																				hrmQuestionObj.op5 ==
																				"[희망하는 착수 일정]3분기 (6~9월)"
																			}
																			onChange={change_hrmQuestionObj}
																		/>
																		<label htmlFor="op6-2">
																			<span>3분기 (6~9월)</span>
																		</label>
																	</div>
																</li>
															</ul>
														</div>
													</div>
												</td>
											</tr>
											<tr>
												<td colSpan="5">
													<p style={{ color: "red" }}>
														* 개인정보 및 기업규모, 기업업종은 필수 입력사항입니다.
													</p>
												</td>
											</tr>
										</>
									)}
									{formAddObj.scheduleField && (
										<tr className="schedule-field">
											<td>계획 분야</td>
											<td colSpan="4">
												<div className="application_checkbox_holder">
													<label className="application_checkbox_title">
														<span className="span_bold">
															아래의 항목 중, 궁금하신 내용을 선택해 주세요.
														</span>
														<span style={{ display: "block", marginTop: "0.1em" }}>
															(복수 선택 가능)
														</span>
													</label>
													<table
														width="100%"
														style={{ border: "1px solid #fff", borderCollapse: "collapse" }}
													>
														<tbody>
															<tr>
																<td rowSpan="3" className="line line_right">
																	HRD 트랙
																</td>
																<td className="line line_right">공통직무 역량</td>
																<td className="line line_right">
																	<div className="application_checkbox_area">
																		<ul>
																			<li className="application_checkbox_line2">
																				<div className="application_checkbox_area">
																					<input
																						type="checkbox"
																						className="chk_op"
																						id="op1"
																						name="op1"
																						value="공통직무 아카데미"
																						onChange={change_scheduleFieldList}
																					/>{" "}
																					<label htmlFor="op1">
																						<span>공통직무 아카데미</span>
																					</label>
																				</div>
																			</li>
																			<li className="application_checkbox_line2">
																				<div className="application_checkbox_area">
																					<input
																						type="checkbox"
																						className="chk_op"
																						id="op2"
																						name="op2"
																						value="신규자 육성 솔루션"
																						onChange={change_scheduleFieldList}
																					/>{" "}
																					<label htmlFor="op2">
																						<span>신규자 육성 솔루션</span>
																					</label>
																				</div>
																			</li>
																		</ul>
																	</div>
																</td>
															</tr>
															<tr>
																<td className="line line_right">리더십 역량</td>
																<td className="line line_right">
																	<div className="application_checkbox_area">
																		<ul>
																			<li className="application_checkbox_line2">
																				<div className="application_checkbox_area">
																					<input
																						type="checkbox"
																						className="chk_op"
																						id="op3"
																						name="op3"
																						value="리더십 아카데미"
																						onChange={change_scheduleFieldList}
																					/>{" "}
																					<label htmlFor="op3">
																						<span>리더십 아카데미</span>
																					</label>
																				</div>
																			</li>
																			<li className="application_checkbox_line2">
																				<div className="application_checkbox_area">
																					<input
																						type="checkbox"
																						className="chk_op"
																						id="op4"
																						name="op4"
																						value="코칭 통합 프로그램"
																						onChange={change_scheduleFieldList}
																					/>{" "}
																					<label htmlFor="op4">
																						<span>코칭 통합 프로그램</span>
																					</label>
																				</div>
																			</li>
																		</ul>
																	</div>
																</td>
															</tr>
															<tr>
																<td className="line line_right">조직활성화</td>
																<td className="line line_right">
																	<div className="application_checkbox_area">
																		<ul>
																			<li className="application_checkbox_line2">
																				<div className="application_checkbox_area">
																					<input
																						type="checkbox"
																						className="chk_op"
																						id="op5"
																						name="op5"
																						value="팀 단위 워크숍"
																						onChange={change_scheduleFieldList}
																					/>{" "}
																					<label htmlFor="op5">
																						<span>팀 단위 워크숍</span>
																					</label>
																				</div>
																			</li>
																			<li className="application_checkbox_line2">
																				<div className="application_checkbox_area">
																					<input
																						type="checkbox"
																						className="chk_op"
																						id="op6"
																						name="op6"
																						value="힐링 워크숍"
																						onChange={change_scheduleFieldList}
																					/>{" "}
																					<label htmlFor="op6">
																						<span>힐링 워크숍</span>
																					</label>
																				</div>
																			</li>
																		</ul>
																	</div>
																</td>
															</tr>
															<tr>
																<td rowSpan="3" className="line line_right">
																	HRM 트랙
																</td>
																<td className="line line_right">채용솔루션</td>
																<td className="line line_right">
																	<div className="application_checkbox_area">
																		<ul>
																			<li className="application_checkbox_line2">
																				<div className="application_checkbox_area">
																					<input
																						type="checkbox"
																						className="chk_op"
																						id="op7"
																						name="op7"
																						value="채용시스템 리크루트온"
																						onChange={change_scheduleFieldList}
																					/>{" "}
																					<label htmlFor="op7">
																						<span>채용시스템 리크루트온</span>
																					</label>
																				</div>
																			</li>
																			<li className="application_checkbox_line2">
																				<div className="application_checkbox_area">
																					<input
																						type="checkbox"
																						className="chk_op"
																						id="op8"
																						name="o8"
																						value="BDPI 성격진단도구"
																						onChange={change_scheduleFieldList}
																					/>{" "}
																					<label htmlFor="op8">
																						<span>BDPI 성격진단도구</span>
																					</label>
																				</div>
																			</li>
																		</ul>
																	</div>
																</td>
															</tr>
															<tr>
																<td className="line line_right">HR 컨설팅</td>
																<td className="line line_right">
																	<div className="application_checkbox_area">
																		<ul>
																			<li className="application_checkbox_line2">
																				<div className="application_checkbox_area">
																					<input
																						type="checkbox"
																						className="chk_op"
																						id="op9"
																						name="op9"
																						value="교육체계수립"
																						onChange={change_scheduleFieldList}
																					/>{" "}
																					<label htmlFor="op9">
																						<span>교육체계수립</span>
																					</label>
																				</div>
																			</li>
																			<li className="application_checkbox_line2">
																				<div className="application_checkbox_area">
																					<input
																						type="checkbox"
																						className="chk_op"
																						id="op10"
																						name="op10"
																						value="직무분석 컨설팅"
																						onChange={change_scheduleFieldList}
																					/>{" "}
																					<label htmlFor="op10">
																						<span>직무분석 컨설팅</span>
																					</label>
																				</div>
																			</li>
																		</ul>
																	</div>
																</td>
															</tr>
															<tr>
																<td className="line line_right">면접관 과정</td>
																<td className="line line_right">
																	<div className="application_checkbox_area">
																		<ul>
																			<li className="application_checkbox_line2">
																				<div className="application_checkbox_area">
																					<input
																						type="checkbox"
																						className="chk_op"
																						id="op11"
																						name="op11"
																						value="평가도구개발 솔루션"
																						onChange={change_scheduleFieldList}
																					/>{" "}
																					<label htmlFor="op11">
																						<span>평가도구개발 솔루션</span>
																					</label>
																				</div>
																			</li>
																			<li className="application_checkbox_line2">
																				<div className="application_checkbox_area">
																					<input
																						type="checkbox"
																						className="chk_op"
																						id="op12"
																						name="op12"
																						value="면접관 과정"
																						onChange={change_scheduleFieldList}
																					/>{" "}
																					<label htmlFor="op12">
																						<span>면접관 과정</span>
																					</label>
																				</div>
																			</li>
																		</ul>
																	</div>
																</td>
															</tr>
															<tr>
																<td rowSpan="2" className="line line_right">
																	원격 트랙
																</td>
																<td className="line line_right">신규개발 이러닝</td>
																<td className="line line_right">
																	<div className="application_checkbox_area">
																		<ul>
																			<li className="application_checkbox_line2">
																				<div className="application_checkbox_area">
																					<input
																						type="checkbox"
																						className="chk_op"
																						id="op13"
																						name="op13"
																						value="온라인 법정의무 ON-AIR"
																						onChange={change_scheduleFieldList}
																					/>{" "}
																					<label htmlFor="op13">
																						<span>온라인 법정의무 ON-AIR</span>
																					</label>
																				</div>
																			</li>
																			<li className="application_checkbox_line2">
																				<div className="application_checkbox_area">
																					<input
																						type="checkbox"
																						className="chk_op"
																						id="op14"
																						name="op14"
																						value="직책자를 위한 리더랜드"
																						onChange={change_scheduleFieldList}
																					/>{" "}
																					<label htmlFor="op14">
																						<span>직책자를 위한 리더랜드</span>
																					</label>
																				</div>
																			</li>
																		</ul>
																	</div>
																</td>
															</tr>
															<tr>
																<td className="line line_right">스마트훈련</td>
																<td className="line line_right">
																	<div className="application_checkbox_area">
																		<ul>
																			<li className="application_checkbox_line2">
																				<div className="application_checkbox_area">
																					<input
																						type="checkbox"
																						className="chk_op"
																						id="op15"
																						name="op15"
																						value="요즘 팀장의 조직관리"
																						onChange={change_scheduleFieldList}
																					/>{" "}
																					<label htmlFor="op15">
																						<span>요즘 팀장의 조직관리</span>
																					</label>
																				</div>
																			</li>
																			<li className="application_checkbox_line2">
																				<div className="application_checkbox_area">
																					<input
																						type="checkbox"
																						className="chk_op"
																						id="op16"
																						name="op16"
																						value="리버스 멘토링"
																						onChange={change_scheduleFieldList}
																					/>{" "}
																					<label htmlFor="op16">
																						<span>리버스 멘토링</span>
																					</label>
																				</div>
																			</li>
																		</ul>
																	</div>
																</td>
															</tr>
														</tbody>
													</table>
												</div>
											</td>
										</tr>
									)}
								</tbody>
							</table>
							<br />
							{formAddObj.payInfo && (
								<>
									<table width="100%" className="form_table pay">
										<caption>결제 정보</caption>
										<tbody>
											<tr>
												<td className="title">결제금액</td>
												<td colSpan="3" className="m-right">
													<span style={{ color: "#ff0", fontWeight: "bold" }}>
														{conferenceInfo?.conference_entry_fee}
													</span>
													원
													{/* <input type="hidden" name="c2pi_entryfee" id="c2pi_entryfee" value="<%=entryFee%>" /> */}
												</td>
											</tr>
											<tr>
												<td className="title">결제방법</td>
												<td colSpan="3">
													<input
														name="c2pi_paymethod1"
														type="radio"
														id="mutong"
														value="1"
														checked={payInfoObj.c2pi_paymethod1 == 1}
														onChange={change_payInfoObj}
													/>{" "}
													<label htmlFor="mutong">무통장입금</label>{" "}
													<input
														name="c2pi_paymethod1"
														type="radio"
														id="sinyong"
														value="2"
														checked={payInfoObj.c2pi_paymethod1 == 2}
														onChange={change_payInfoObj}
													/>{" "}
													<label htmlFor="sinyong">신용카드</label>
												</td>
											</tr>
											{payInfoObj.c2pi_paymethod1 == 1 && (
												<>
													<tr className="mutong-input">
														<td className="title">입금자명</td>
														<td className="in-input">
															<input
																name="c2pi_payname1"
																type="text"
																className="input"
																placeholder="입금자명 입력"
																value={payInfoObj.c2pi_payname1}
																onChange={change_payInfoObj}
															/>
														</td>
														<td className="title">입금예정일</td>
														<td className="in-input">
															<DatePicker
																// selected={new Date(appInfo.c2pi_paydate1)}
																id="payDate"
																name="c2pi_paydate1"
																selected={
																	payInfoObj.c2pi_paydate1
																		? new Date(payInfoObj.c2pi_paydate1)
																		: new Date()
																}
																onChange={(date) =>
																	set_payInfoObj({
																		...payInfoObj,
																		c2pi_paydate1: moment(date).format("YYYY-MM-DD"),
																	})
																}
																dateFormat={"YYYY-MM-dd"}
															/>
															<label
																htmlFor="payDate"
																style={{ verticalAlign: "-webkit-baseline-middle" }}
															>
																<span className="material-symbols-outlined">calendar_month</span>
															</label>
														</td>
													</tr>
													<tr className="mutong-input">
														<td className="title">입금 계좌</td>
														<td>(KEB하나은행) 191-890005-76004</td>
														<td className="title">입금계좌 예금자명</td>
														<td>주식회사엑스퍼트컨설팅</td>
													</tr>
													<tr className="mutong-input">
														<td rowSpan="3" className="title">
															증빙선택
														</td>
														<td colSpan="3" className="in-input" style={{ padding: "20px 15px" }}>
															<span className="inline-block">
																<input
																	type="radio"
																	id="nobal"
																	name="c2pi_proof1"
																	checked={payInfoObj.c2pi_proof1 == 1}
																	onChange={change_payInfoObj}
																	value="1"
																/>{" "}
																<label htmlFor="nobal">발행 안함</label>
															</span>{" "}
															<span className="inline-block">
																<input
																	type="radio"
																	id="hyenguem"
																	name="c2pi_proof1"
																	checked={payInfoObj.c2pi_proof1 == 2}
																	onChange={change_payInfoObj}
																	value="2"
																/>{" "}
																<label htmlFor="hyenguem">현금영수증</label>
															</span>{" "}
															<span className="inline-block">
																<input
																	type="radio"
																	id="gesan"
																	name="c2pi_proof1"
																	checked={payInfoObj.c2pi_proof1 == 3}
																	onChange={change_payInfoObj}
																	value="3"
																/>{" "}
																<label htmlFor="gesan">계산서 발행</label>
															</span>
														</td>
													</tr>
													{payInfoObj.c2pi_proof1 == 2 && (
														<tr className="gesan-input">
															<td colSpan="3">
																휴대폰 번호(개인){" "}
																<input
																	type="text"
																	name="c2pi_cashphone1"
																	style={{ width: "auto" }}
																	className="input"
																	placeholder="000-0000-0000"
																	value={payInfoObj.c2pi_cashphone1}
																	onChange={(e) => phoneFormat(e, change_payInfoObj)}
																	onKeyUp={(e) => phoneFormat(e, change_payInfoObj)}
																	maxLength="13"
																/>
															</td>
														</tr>
													)}
													{payInfoObj.c2pi_proof1 == 3 && (
														<tr className="licence-tr">
															<td colSpan="3">
																<label htmlFor="">사업자 등록증 </label>
																<input
																	type="file"
																	style={{ padding: "0" }}
																	name="c2pi_sauplicense1"
																	id="c2pi_sauplicense1"
																	accept=".jpg, .png, .pdf"
																	onChange={(e) => {
																		const file = e.target.files[0];
																		let maxSize = 10 * 1024 * 1024;
																		if (file) {
																			let fileSize = file.size;
																			let fileType = file.type;
																			if (fileSize > maxSize) {
																				alert("첨부파일은 10MB 이내로 해주세요.");
																				e.target.value = "";
																				return false;
																			} else if (
																				![
																					"image/jpeg",
																					"image/png",
																					"application/pdf",
																				].includes(fileType)
																			) {
																				alert("잘못된 파일 형식입니다.");
																				e.target.value = "";
																				return false;
																			} else change_payInfoObj(e, file);
																		} else change_payInfoObj(e, null);
																	}}
																/>
															</td>
														</tr>
													)}
												</>
											)}
											{payInfoObj.c2pi_paymethod1 == 2 && (
												<tr className="sinyong-input">
													<td rowSpan="3" className="title">
														증빙선택
													</td>
													<td colSpan="3" className="in-input" style={{ padding: "20px 15px" }}>
														<input
															type="radio"
															id="sinyongNobal"
															name="c2pi_proof2"
															checked={payInfoObj.c2pi_proof2 == 1}
															onChange={change_payInfoObj}
															value="1"
														/>{" "}
														<label htmlFor="sinyongNobal">발행 안함</label>{" "}
														<input
															type="radio"
															id="mechul"
															name="c2pi_proof2"
															checked={payInfoObj.c2pi_proof2 == 2}
															onChange={change_payInfoObj}
															value="2"
														/>{" "}
														<label htmlFor="mechul">매출전표</label>{" "}
													</td>
												</tr>
											)}
										</tbody>
									</table>
									{payInfoObj.c2pi_paymethod1 == 2 && (
										<p className="sinyong-alert" style={{ padding: "10px", color: "#f00" }}>
											* 작성하신 휴대폰 연락처로 빠른 시일 내에 결제 문자를 보내드립니다.
										</p>
									)}
								</>
							)}

							{/* 개인정보 수집, 이용 동의 */}
							<div className="privacy-item toggle-item toggle-open" style={{ clear: "both" }}>
								<div className="privacy_head agree">
									<div style={{ display: "inline-block", width: "180px", position: "relative" }}>
										<div className="application_checkbox_area2">
											<input
												type="checkbox"
												id="privacyCheck"
												name="privacy_check"
												value="Y"
												onChange={(e) => {
													set_appInfo({
														...appInfo,
														privacy_check: e.target.checked,
													});
												}}
											/>
											<label htmlFor="privacyCheck">
												<span style={{ fontSize: "0.8em" }}>개인정보 수집,이용 동의</span>
											</label>
										</div>
									</div>
									<span
										className="option"
										onClick={() => set_privacyView(!privacyView)}
										style={{ lineHeight: "19px", verticalAlign: "top", cursor: "pointer" }}
									>
										[내용보기]
									</span>
								</div>
								{privacyView && (
									<div className="privacy_agree">
										<textarea
											name="textarea"
											rows="10"
											className="textarea"
											readOnly
											defaultValue={
												"■ 개인정보 수집목적 및 이용목적\n 교육 세미나 접수에 따른 신청 및 취소에 관한 확인 및 관리, 정보 및 콘텐츠 제공을 위한 이메일 및 우편물 발송\n\n" +
												"■ 수집하는 개인정보 항목\n 직장명, 주소, 성명, 부서명, 직위, 연락처, 이메일\n\n" +
												"■ 개인정보의 보유 및 이용기간\n 신청자의 개인정보는 추후 이력관리 및 원활한 서비스 지원을 위해 계속 보유합니다. 다만 이용자가 메일/전화 등을 통해 정보삭제를 요청한 경우 수집된 개인정보는 재생할 수 없는 방법에 의하여 하드디스크에서 완전히 삭제되며 어떠한 용도로도 열람 또는 이용할 수 없도록 처리됩니다."
											}
										/>
									</div>
								)}
							</div>

							<input type="button" value="신청하기" className="btn_confirm" onClick={applyConference_before} />
						</div>
					</form>
				</>
			)}
			{conferenceInfo?.remote_status && (
				<div>
					<button className="btn btn-warning" onClick={testTextput}>
						{testPutOn ? "취소" : "테스트 입력"}
					</button>
				</div>
			)}
		</div>
	);
}
