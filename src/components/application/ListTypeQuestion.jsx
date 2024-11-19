import React, { useContext } from "react";
import { ApplyInfoContext } from "../../context/ApplyInfoProvider";
import { ConferenceContext } from "../../context/ConferenceProvider";
import "./listTypeQuestion.css";

export default function ListTypeQuestion() {
	const { adminOn, listTypeQuestion_json, change_cInfo_listTypeQuestion } = useContext(ConferenceContext);
	const {
		listTypeQuestionObj,
		change_listTypeQuestionObj,
		listTypeQuestionEtc,
		change_listTypeQuestionEtc,
	} = useContext(ApplyInfoContext);

	const shiftNenter = (e) => e.shiftKey && e.keyCode === 13;
	const shiftNbackSpace = (e) => {
		if (e.shiftKey) e.preventDefault();
		return e.shiftKey && e.keyCode === 8;
	};

	if (listTypeQuestion_json)
		return (
			<>
				{!adminOn ? (
					<>
						<tr>
							<td colSpan="5" style={{ padding: "25px 0 0 15px" }}>
								<p style={{ color: "red", textAlign: "right" }}>* 는 필수입력사항 입니다.</p>
							</td>
						</tr>
						{listTypeQuestion_json.map((q, i) => {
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
													{q.type == 1 && (
														<>
															<li className="application_checkbox_line2">
																<div
																	className="application_checkbox_area2"
																	style={{
																		display: "flex",
																		alignItems: "center",
																	}}
																>
																	<input
																		type="text"
																		style={{
																			border: "1px solid rgb(90, 89, 96)",
																			height: "24px",
																			width: "180px",
																			float: "left",
																			marginLeft: "0px",
																			padding: "0px 5px",
																		}}
																		id={"listTypeEtc_" + i}
																		name={"listTypeEtc_" + i}
																		value={listTypeQuestionEtc[i] || ""}
																		onChange={(e) =>
																			change_listTypeQuestionEtc(e)
																		}
																	/>
																	{q.data}
																</div>
															</li>
														</>
													)}
													{q.type == 2 && (
														<>
															{q.data.map((opt, i2) => {
																return (
																	<li
																		key={"opt" + i2}
																		className="application_checkbox_line2"
																	>
																		<div className="application_checkbox_area2">
																			<input
																				type="radio"
																				className="chk_op"
																				id={
																					"listTypeOpt_" +
																					i +
																					"-" +
																					i2
																				}
																				name={"listTypeOpt_" + i}
																				value={
																					q.question + "--" + opt
																				}
																				checked={
																					listTypeQuestionObj[i] ==
																						q.question +
																							"--" +
																							opt || false
																				}
																				onChange={(e) => {
																					change_listTypeQuestionObj(
																						e
																					);
																				}}
																			/>
																			<label
																				htmlFor={
																					"listTypeOpt_" +
																					i +
																					"-" +
																					i2
																				}
																			>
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
					</>
				) : (
					<>
						<tr>
							<td colSpan="5" style={{ padding: "25px 0 0 15px", textAlign: "right" }}>
								<p className="c_red">
									* 제목 및 리스트텍스트에서 shift + Enter 밑으로 한 행 생성, shift +
									BackSpace 현재 행 지우기, 한 개 행은 불가
								</p>
							</td>
						</tr>

						{listTypeQuestion_json.map((q, i) => {
							return (
								<React.Fragment key={"q" + i}>
									<tr>
										<td>
											<label htmlFor={"required_" + i}>필수값</label>
											<input
												id={"required_" + i}
												type="checkbox"
												className="chk_op"
												checked={q.required}
												onChange={(e) => {
													q.required = e.target.checked;
													if (q.required) q.alert = q.question;
													else q.alert = "";
													change_cInfo_listTypeQuestion();
												}}
											/>
											{q.required && (
												<div className="form-floating mb-3 mb-md-0">
													<input
														type="email"
														className="form-control fs-15px"
														id="floatingInput"
														placeholder="name@example.com"
														value={q.alert}
														onChange={(e) => {
															q.alert = e.target.value;
															change_cInfo_listTypeQuestion();
														}}
													/>
													<label
														htmlFor="floatingInput"
														className="d-flex align-items-center fs-13px"
													>
														알람
													</label>
												</div>
											)}
											<select
												name=""
												id=""
												value={q.type}
												onChange={(e) => {
													q.type = e.target.value;
													if (q.type == 1) {
														q.data = "";
													} else if (q.type == 2) {
														q.data = [""];
													}
													change_cInfo_listTypeQuestion();
												}}
												className="form-control"
												style={{ backgroundColor: "#fff", color: "#555" }}
											>
												<option value="1">텍스트</option>
												<option value="2">선택</option>
											</select>
											<input
												type="text"
												value={q.question}
												onChange={(e) => {
													q.question = e.target.value;
													change_cInfo_listTypeQuestion();
												}}
												onKeyDown={(e) => {
													if (shiftNenter(e)) {
														listTypeQuestion_json.splice(i + 1, 0, {
															alert: "",
															data: "",
															question: "",
															required: false,
															type: "1",
														});
													}
													if (shiftNbackSpace(e)) {
														if (listTypeQuestion_json.length > 1)
															listTypeQuestion_json.splice(i, 1);
													}
													change_cInfo_listTypeQuestion();
												}}
											/>
										</td>
										<td colSpan="4">
											<div className="application_checkbox_holder">
												<div className="application_checkbox_area">
													<ul>
														{q.type == 1 && (
															<>
																<li className="application_checkbox_line2">
																	<div
																		className="application_checkbox_area2"
																		style={{
																			display: "flex",
																			alignItems: "center",
																		}}
																	>
																		(텍스트)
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
																			value={q.data}
																			onChange={(e) => {
																				q.data = e.target.value;
																				change_cInfo_listTypeQuestion();
																			}}
																		/>
																	</div>
																</li>
															</>
														)}
														{q.type == 2 && (
															<>
																{q.data.map((opt, i2) => {
																	return (
																		<li
																			key={"opt" + i2}
																			className="application_checkbox_line2"
																		>
																			<div className="application_checkbox_area2">
																				<input
																					type="text"
																					value={opt}
																					onChange={(e) => {
																						q.data[i2] =
																							e.target.value;
																						change_cInfo_listTypeQuestion();
																					}}
																					onKeyDown={(e) => {
																						if (shiftNenter(e)) {
																							q.data.splice(
																								i2 + 1,
																								0,
																								""
																							);
																						}
																						if (
																							shiftNbackSpace(e)
																						) {
																							q.data.splice(
																								i2,
																								1
																							);
																						}
																						change_cInfo_listTypeQuestion();
																					}}
																				/>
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
									<tr className="hr-line">
										<td colSpan={3}></td>
									</tr>
								</React.Fragment>
							);
						})}
					</>
				)}
			</>
		);
}
