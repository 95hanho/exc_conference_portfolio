import { useContext } from "react";
import { ApplyInfoContext } from "../../context/ApplyInfoProvider";
import { ConferenceContext } from "../../context/ConferenceProvider";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { ko } from "date-fns/locale";
import moment from "moment";

export default function PayInfo() {
	const { conferenceInfo } = useContext(ConferenceContext);
	const { payInfoObj, set_payInfoObj, change_payInfoObj, phoneFormat } = useContext(ApplyInfoContext);

	return (
		<>
			<table width="100%" className="form_table pay">
				<caption>결제 정보</caption>
				<tbody>
					<tr>
						<td className="title">결제금액</td>
						<td colSpan="3" className="m-right">
							<span style={{ color: "#ff0", fontWeight: "bold" }}>{conferenceInfo?.conference_entry_fee}</span>원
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
										locale={ko}
										id="payDate"
										name="c2pi_paydate1"
										selected={payInfoObj.c2pi_paydate1 ? new Date(payInfoObj.c2pi_paydate1) : new Date()}
										onChange={(date) =>
											set_payInfoObj({
												...payInfoObj,
												c2pi_paydate1: moment(date).format("YYYY-MM-DD"),
											})
										}
										dateFormat={"YYYY-MM-dd"}
									/>
									<label htmlFor="payDate" style={{ verticalAlign: "-webkit-baseline-middle" }}>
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
														!["image/jpeg", "image/png", "application/pdf"].includes(fileType)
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
	);
}
