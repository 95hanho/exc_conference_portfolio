import React, { useContext } from "react";
import "./tableTypeQuestion.css";
import { ApplyInfoContext } from "../../context/ApplyInfoProvider";
import { ConferenceContext } from "../../context/ConferenceProvider";

export default function TableTypeQuestion() {
	const { adminOn, tableTypeQuestion_json, change_cInfo_tableTypeQuestion } = useContext(ConferenceContext);
	const { change_tableTypeQuestionList } = useContext(ApplyInfoContext);

	let text = tableTypeQuestion_json?.text || [];
	let depth1 = tableTypeQuestion_json?.table[0] || [];
	let depth2 = tableTypeQuestion_json?.table[1] || [];
	let depth3 = tableTypeQuestion_json?.table[2] || [];
	const change_cInfo_tableTypeQuestion_table = () => {
		tableTypeQuestion_json.table = [[...depth1], [...depth2], [...depth3]];
		change_cInfo_tableTypeQuestion();
	};

	const shiftNenter = (e) => e.shiftKey && e.keyCode === 13;
	const shiftNbackSpace = (e) => {
		if (e.shiftKey) e.preventDefault();
		return e.shiftKey && e.keyCode === 8;
	};

	let id_num = 0;

	let ordering = [];
	if (tableTypeQuestion_json) {
		depth3.map((v) => {
			v.map((v2) => {
				v2.map((v3) => {
					ordering.push(v3);
				});
			});
		});
	}

	if (tableTypeQuestion_json)
		return (
			<>
				{!adminOn ? (
					<>
						<tr className="schedule-field">
							<td
								colSpan="3"
								style={{ fontSize: "18px", fontWeight: "bold", paddingLeft: "20px" }}
							>
								{text[1]}
							</td>
						</tr>
						<tr className="schedule-field">
							<td colSpan="3">
								<div className="application_checkbox_holder">
									<label className="application_checkbox_title">
										<span className="span_bold">{text[2]}</span>
										<span style={{ display: "block", marginTop: "0.1em" }}>
											{text[3]}
										</span>
									</label>
									<table
										width="100%"
										className="schedule-table"
										style={{ border: "1px solid #fff", borderCollapse: "collapse" }}
									>
										<tbody>
											{depth1.length > 0 &&
												depth1.map((v1, i1) => {
													let key1 = v1;
													return (
														<React.Fragment key={"entry1" + i1}>
															{depth2[i1].map((v2, i2, arr2) => {
																let key2 = v2;
																let value2 = depth3[i1][i2];
																return (
																	<tr key={"entry2" + i2}>
																		{i2 === 0 && (
																			<td
																				rowSpan={arr2.length}
																				className="line line_right depth1"
																			>
																				{key1}
																			</td>
																		)}
																		<td className="line line_right depth2">
																			{key2}
																		</td>
																		<td className="line line_right">
																			<div className="application_checkbox_area">
																				<ul>
																					{value2.map(
																						(value3, i3) => {
																							id_num++;
																							const tagSplit =
																								value3.split(
																									"|"
																								);
																							value3 =
																								tagSplit[0];
																							const tag =
																								tagSplit[1] ||
																								undefined;
																							return (
																								<li
																									key={
																										"value3" +
																										i3
																									}
																									className="application_checkbox_line2 depth3"
																								>
																									<div className="application_checkbox_area">
																										<input
																											type="checkbox"
																											className="chk_op"
																											style={{
																												width: "20px",
																												height: "20px",
																											}}
																											id={
																												id_num
																											}
																											name={
																												id_num
																											}
																											value={
																												value3
																											}
																											onChange={(
																												e
																											) => {
																												change_tableTypeQuestionList(
																													e,
																													ordering
																												);
																											}}
																										/>{" "}
																										<label
																											htmlFor={
																												id_num
																											}
																										>
																											{tag && (
																												<span
																													className={
																														"tag " +
																														(tag ==
																														"NEW"
																															? "purple "
																															: "") +
																														(tag ==
																														"HOT"
																															? "bg-danger "
																															: "")
																													}
																												>
																													{
																														tag
																													}
																												</span>
																											)}
																											<span
																												className={
																													tag
																														? "fw-bold "
																														: ""
																												}
																												style={{
																													color: "#efefef",
																												}}
																											>
																												{
																													value3
																												}
																											</span>
																										</label>
																									</div>
																								</li>
																							);
																						}
																					)}
																				</ul>
																			</div>
																		</td>
																	</tr>
																);
															})}
														</React.Fragment>
													);
												})}
										</tbody>
									</table>
								</div>
							</td>
						</tr>
					</>
				) : (
					<tr className="schedule-field">
						<td>
							<input
								type="text"
								value={tableTypeQuestion_json.text[1] || ""}
								onChange={(e) => {
									tableTypeQuestion_json.text[1] = e.target.value;
									change_cInfo_tableTypeQuestion();
								}}
							/>
						</td>
						<td colSpan="4">
							<div className="application_checkbox_holder">
								<label className="application_checkbox_title">
									<span className="span_bold">
										<input
											type="text"
											style={{ width: "300px" }}
											value={tableTypeQuestion_json.text[2] || ""}
											onChange={(e) => {
												tableTypeQuestion_json.text[2] = e.target.value;
												change_cInfo_tableTypeQuestion();
											}}
										/>
									</span>
									<span style={{ display: "block", marginTop: "0.1em" }}>
										<input
											type="text"
											style={{ width: "250px", fontSize: "12px" }}
											value={tableTypeQuestion_json.text[3] || ""}
											onChange={(e) => {
												tableTypeQuestion_json.text[3] = e.target.value;
												change_cInfo_tableTypeQuestion();
											}}
										/>
									</span>
								</label>
								<p className="c_red">
									* 3열 줄에서 '|NEW', '|HOT' 로 끝나면 NEW, HOT 뱃지 붙여짐.
								</p>
								<p className="c_red">
									* shift + Enter 밑으로 한 행 생성, shift + BackSpace 현재 행 지우기, 한 개
									행은 불가
								</p>
								<hr />
								<table
									width="100%"
									className="schedule-table"
									style={{ border: "1px solid #fff", borderCollapse: "collapse" }}
								>
									<tbody>
										{depth1.length > 0 &&
											depth1.map((v1, i1, arr1) => {
												let key1 = v1;
												return (
													<React.Fragment key={"entry1" + i1}>
														{depth2[i1].map((v2, i2, arr2) => {
															let key2 = v2;
															let value2 = depth3[i1][i2];
															return (
																<tr key={"entry2" + i2}>
																	{i2 === 0 && (
																		<td
																			rowSpan={arr2.length}
																			className="line line_right depth1"
																		>
																			<input
																				type="text"
																				value={key1}
																				onChange={(e) => {
																					depth1[i1] =
																						e.target.value;
																					change_cInfo_tableTypeQuestion_table();
																				}}
																				onKeyDown={(e) => {
																					if (shiftNenter(e)) {
																						depth1.splice(
																							i1 + 1,
																							0,
																							""
																						);
																						depth2.splice(
																							i1 + 1,
																							0,
																							[""]
																						);
																						depth3.splice(
																							i1 + 1,
																							0,
																							[[""]]
																						);
																					}
																					if (shiftNbackSpace(e)) {
																						if (
																							depth1.length > 1
																						) {
																							depth1 =
																								depth1.filter(
																									(v, i) =>
																										i1 !=
																										i
																								);
																							depth2 =
																								depth2.filter(
																									(v, i) =>
																										i1 !=
																										i
																								);
																							depth3 =
																								depth3.filter(
																									(v, i) =>
																										i1 !=
																										i
																								);
																						}
																					}
																					change_cInfo_tableTypeQuestion_table();
																				}}
																			/>
																		</td>
																	)}
																	<td className="line line_right depth2">
																		<input
																			type="text"
																			value={key2}
																			onChange={(e) => {
																				depth2[i1][i2] =
																					e.target.value;
																				change_cInfo_tableTypeQuestion_table();
																			}}
																			onKeyDown={(e) => {
																				if (shiftNenter(e)) {
																					depth2[i1].splice(
																						i2 + 1,
																						0,
																						""
																					);
																					depth3[i1].splice(
																						i2 + 1,
																						0,
																						[""]
																					);
																				}
																				if (shiftNbackSpace(e)) {
																					if (
																						depth2[i1].length > 1
																					) {
																						depth2[i1] = depth2[
																							i1
																						].filter(
																							(v, i) => i2 != i
																						);
																						depth3[i1] = depth3[
																							i1
																						].filter(
																							(v, i) => i2 != i
																						);
																					}
																				}
																				change_cInfo_tableTypeQuestion_table();
																			}}
																		/>
																	</td>
																	<td className="line line_right">
																		<div className="application_checkbox_area">
																			<ul>
																				{value2.map((v3, i3) => {
																					return (
																						<li
																							key={
																								"value3" + i3
																							}
																							className="application_checkbox_line2 depth3"
																						>
																							<div className="application_checkbox_area">
																								{" "}
																								<label>
																									<input
																										type="text"
																										value={
																											v3
																										}
																										onChange={(
																											e
																										) => {
																											depth3[
																												i1
																											][
																												i2
																											][
																												i3
																											] =
																												e.target.value;
																											change_cInfo_tableTypeQuestion_table();
																										}}
																										onKeyDown={(
																											e
																										) => {
																											if (
																												shiftNenter(
																													e
																												)
																											) {
																												depth3[
																													i1
																												][
																													i2
																												].splice(
																													i3 +
																														1,
																													0,
																													[
																														"",
																													]
																												);
																											}
																											if (
																												shiftNbackSpace(
																													e
																												)
																											) {
																												if (
																													depth3[
																														i1
																													][
																														i2
																													]
																														.length >
																													1
																												) {
																													depth3[
																														i1
																													][
																														i2
																													] =
																														depth3[
																															i1
																														][
																															i2
																														].filter(
																															(
																																v,
																																i
																															) =>
																																i3 !=
																																i
																														);
																												}
																											}
																											change_cInfo_tableTypeQuestion_table();
																										}}
																									/>
																								</label>
																							</div>
																						</li>
																					);
																				})}
																			</ul>
																		</div>
																	</td>
																</tr>
															);
														})}
													</React.Fragment>
												);
											})}
									</tbody>
								</table>
							</div>
						</td>
					</tr>
				)}
			</>
		);
}
