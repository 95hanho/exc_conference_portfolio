import { useContext } from "react";
import { ApplyInfoContext } from "../../context/ApplyInfoProvider";
import { ConferenceContext } from "../../context/ConferenceProvider";

export default function ListTypeQuestion() {
	const { adminOn, get_addJson, change_cInfo_addJson } = useContext(ConferenceContext);
	const { listTypeQuestionObj, change_listTypeQuestionObj, listTypeQuestionEtc, set_listTypeQuestionEtc } =
		useContext(ApplyInfoContext);

	const jsonData = get_addJson("listTypeQuestion") || [];

	return (
		<>
			<tr>
				<td colSpan="5" style={{ padding: "25px 0 0 15px" }}>
					<p style={{ color: "red", textAlign: "right" }}>* 는 필수입력사항 입니다.</p>
				</td>
			</tr>
			{jsonData.length > 0 &&
				jsonData.map((q, i) => {
					return (
						<tr key={"q" + i}>
							<td>
								{q.required && (
									<>
										<span style={{ color: "#f00" }}>*</span>{" "}
									</>
								)}
								<span dangerouslySetInnerHTML={{ __html: q.question }}></span>
							</td>
							<td colSpan="4">
								<div className="application_checkbox_holder">
									<div className="application_checkbox_area">
										<ul>
											{q.type === 1 && (
												<>
													<li className="application_checkbox_line2">
														<div
															className="application_checkbox_area2"
															style={{ display: "flex", alignItems: "center" }}
														>
															<input
																type="text"
																name="listTypeQuestionEtc"
																style={{
																	border: "1px solid rgb(90, 89, 96)",
																	height: "24px",
																	width: "180px",
																	float: "left",
																	marginLeft: "0px",
																	padding: "0px 5px",
																}}
																value={listTypeQuestionEtc}
																onChange={(e) => set_listTypeQuestionEtc(e.target.value)}
															/>
															{q.data}
														</div>
													</li>
												</>
											)}
											{q.type === 2 && (
												<>
													{q.data.map((opt, i2) => {
														return (
															<li key={"opt" + i2} className="application_checkbox_line2">
																<div className="application_checkbox_area2">
																	<input
																		type="radio"
																		className="chk_op"
																		id={opt + "-" + i2}
																		name="listTypeQuestion-op1"
																		value={opt}
																		checked={listTypeQuestionObj[q.question] == opt}
																		onChange={(e) => {
																			change_listTypeQuestionObj(e, q.question);
																		}}
																	/>
																	<label htmlFor={opt + "-" + i2}>
																		<span>{opt}</span>
																	</label>
																</div>
															</li>
														);
													})}
												</>
											)}
										</ul>
									</div>
								</div>
							</td>
						</tr>
					);
				})}
			{/* <tr>
				<td>
					<span style={{ color: "#f00" }}>*</span> 기업규모
				</td>
				<td colSpan="4">
					<div className="application_checkbox_holder">
						<div className="application_checkbox_area">
							<ul>
								<li className="application_checkbox_line2">
									<div className="application_checkbox_area2">
										<input
											type="radio"
											className="chk_op"
											id="op1-1"
											name="listTypeQuestion-op1"
											value="[기업규모]50인 미만"
											checked={listTypeQuestionObj.op1 == "[기업규모]50인 미만"}
											onChange={change_listTypeQuestionObj}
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
											name="listTypeQuestion-op1"
											value="[기업규모]50~100명 미만"
											checked={listTypeQuestionObj.op1 == "[기업규모]50~100명 미만"}
											onChange={change_listTypeQuestionObj}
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
											name="listTypeQuestion-op1"
											value="[기업규모]100~300명 미만"
											checked={listTypeQuestionObj.op1 == "[기업규모]100~300명 미만"}
											onChange={change_listTypeQuestionObj}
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
											name="listTypeQuestion-op1"
											value="[기업규모]300~500명 미만"
											checked={listTypeQuestionObj.op1 == "[기업규모]300~500명 미만"}
											onChange={change_listTypeQuestionObj}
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
											name="listTypeQuestion-op1"
											value="[기업규모]500명 이상"
											checked={listTypeQuestionObj.op1 == "[기업규모]500명 이상"}
											onChange={change_listTypeQuestionObj}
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
			</tr> */}
			{/* <tr>
				<td>
					<span style={{ color: "red" }}>*</span> 기업업종
				</td>
				<td colSpan="4">
					<div className="application_checkbox_holder">
						<div className="application_checkbox_area">
							<ul>
								<li className="application_checkbox_line2">
									<div className="application_checkbox_area2">
										<input
											type="radio"
											className="chk_op"
											id="op2-1"
											name="listTypeQuestion-op2"
											value="[기업업종]제조업"
											checked={listTypeQuestionObj.op2 == "[기업업종]제조업"}
											onChange={change_listTypeQuestionObj}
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
											name="listTypeQuestion-op2"
											value="[기업업종]유통업"
											checked={listTypeQuestionObj.op2 == "[기업업종]유통업"}
											onChange={change_listTypeQuestionObj}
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
											name="listTypeQuestion-op2"
											value="[기업업종]IT/정보통신"
											checked={listTypeQuestionObj.op2 == "[기업업종]IT/정보통신"}
											onChange={change_listTypeQuestionObj}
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
											name="listTypeQuestion-op2"
											value="[기업업종]금융/보험업"
											checked={listTypeQuestionObj.op2 == "[기업업종]금융/보험업"}
											onChange={change_listTypeQuestionObj}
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
											name="listTypeQuestion-op2"
											value="[기업업종]서비스업"
											checked={listTypeQuestionObj.op2 == "[기업업종]서비스업"}
											onChange={change_listTypeQuestionObj}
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
											name="listTypeQuestion-op2"
											value="[기업업종]도/소매업"
											checked={listTypeQuestionObj.op2 == "[기업업종]도/소매업"}
											onChange={change_listTypeQuestionObj}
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
											name="listTypeQuestion-op2"
											value="[기업업종]공공기관"
											checked={listTypeQuestionObj.op2 == "[기업업종]공공기관"}
											onChange={change_listTypeQuestionObj}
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
											name="listTypeQuestion-op2"
											value="[기업업종]병원"
											checked={listTypeQuestionObj.op2 == "[기업업종]병원"}
											onChange={change_listTypeQuestionObj}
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
											name="listTypeQuestion-op2"
											value="[기업업종]기타"
											checked={listTypeQuestionObj.op2 == "[기업업종]기타"}
											onChange={change_listTypeQuestionObj}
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
						<div className="application_checkbox_area">
							<ul>
								<li className="application_checkbox_line2">
									<div className="application_checkbox_area2" style={{ display: "flex", alignItems: "center" }}>
										<input
											type="text"
											name="listTypeQuestionEtc"
											style={{
												border: "1px solid rgb(90, 89, 96)",
												height: "24px",
												width: "180px",
												float: "left",
												marginLeft: "0px",
												padding: "0px 5px",
											}}
											value={listTypeQuestionEtc}
											onChange={(e) => set_listTypeQuestionEtc(e.target.value)}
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
						<div className="application_checkbox_area">
							<ul>
								<li className="application_checkbox_line2">
									<div className="application_checkbox_area2">
										<input
											type="radio"
											className="chk_op"
											id="op4-1"
											name="listTypeQuestion-op3"
											value="채용 및 교육을 위한 직무기술서를 보유"
											checked={listTypeQuestionObj.op3 == "채용 및 교육을 위한 직무기술서를 보유"}
											onChange={change_listTypeQuestionObj}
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
											name="listTypeQuestion-op3"
											value="채용 및 교육을 위한 직무기술서를 보유 안함"
											checked={listTypeQuestionObj.op3 == "채용 및 교육을 위한 직무기술서를 보유 안함"}
											onChange={change_listTypeQuestionObj}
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
						<div className="application_checkbox_area">
							<ul>
								<li className="application_checkbox_line2">
									<div className="application_checkbox_area2">
										<input
											type="radio"
											className="chk_op"
											id="op5-1"
											name="listTypeQuestion-op4"
											value="직무별 평가 역량을 보유"
											checked={listTypeQuestionObj.op4 == "직무별 평가 역량을 보유"}
											onChange={change_listTypeQuestionObj}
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
											name="listTypeQuestion-op4"
											value="직무별 평가 역량을 보유 안함"
											checked={listTypeQuestionObj.op4 == "직무별 평가 역량을 보유 안함"}
											onChange={change_listTypeQuestionObj}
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
						<div className="application_checkbox_area">
							<ul>
								<li className="application_checkbox_line2">
									<div className="application_checkbox_area2">
										<input
											type="checkbox"
											className="chk_op"
											id="op6-1"
											name="listTypeQuestion-op5"
											value="[희망하는 착수 일정]2분기 (3~6월)"
											checked={listTypeQuestionObj.op5 == "[희망하는 착수 일정]2분기 (3~6월)"}
											onChange={change_listTypeQuestionObj}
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
											name="listTypeQuestion-op5"
											value="[희망하는 착수 일정]3분기 (6~9월)"
											checked={listTypeQuestionObj.op5 == "[희망하는 착수 일정]3분기 (6~9월)"}
											onChange={change_listTypeQuestionObj}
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
			</tr> */}
		</>
	);
}
