import { useContext } from "react";
import { ConferenceContext } from "../../context/ConferenceProvider";

export default function ButtonRadio() {
	const { changeConferenceAdditionInputInfo, conferenceAddListCheck, buttonRadioJson, changeCInfoButtonRadio } = useContext(ConferenceContext);

	return (
		<section>
			<div className="form-check form-switch mb-2">
				<input
					className="form-check-input"
					type="checkbox"
					id="adminTwoRadio"
					checked={conferenceAddListCheck("buttonRadio")}
					value={"buttonRadio"}
					onChange={changeConferenceAdditionInputInfo}
				/>
				<label className="form-check-label" htmlFor="adminTwoRadio">
					라디오버튼
				</label>
			</div>
			{buttonRadioJson && (
				<>
					<div className="row">
						<div className="col-md-6">
							<div className="form-floating mb-3 mb-md-0">
								<input
									id="buttonRadioCount"
									type="number"
									className="form-control fs-15px"
									value={buttonRadioJson.count || ""}
									onChange={(e) => {
										buttonRadioJson.count = e.target.value;
										let value = Number(e.target.value);
										if (value <= 0 || !value) value = 1;
										buttonRadioJson.contents = new Array(value).fill("");
										changeCInfoButtonRadio();
									}}
								/>
								<label htmlFor="buttonRadioCount" className="d-flex align-items-center fs-13px">
									질문 갯수
								</label>
							</div>
						</div>
						<div className="col-md-6">
							<div className="form-floating mb-3 mb-md-0">
								<input
									id="buttonRadioAlert"
									type="text"
									className="form-control fs-15px"
									value={buttonRadioJson.alert || ""}
									onChange={(e) => {
										buttonRadioJson.alert = e.target.value;
										changeCInfoButtonRadio();
									}}
								/>
								<label htmlFor="buttonRadioAlert" className="d-flex align-items-center fs-13px">
									알림
								</label>
							</div>
						</div>
					</div>
					<div className="row">
						{buttonRadioJson.contents instanceof Array &&
							buttonRadioJson.contents.map((content, contentIdx) => {
								return (
									<div key={"buttonRadio" + contentIdx} className="col-md-6">
										<div className="form-floating mb-3 mb-md-0">
											<textarea
												id={"buttonRadioContent" + contentIdx}
												className="form-control fs-15px"
												style={{
													resize: "none",
													height: `${content.split("\n").length * 37}px`,
												}}
												value={content || ""}
												onChange={(e) => {
													buttonRadioJson.contents[contentIdx] = e.target.value;
													changeCInfoButtonRadio();
												}}
											/>
											<label
												htmlFor={"buttonRadioContent" + contentIdx}
												className="d-flex align-items-center fs-13px"
												style={{ height: "auto" }}
											>
												{contentIdx + 1}번 째 radio질문
											</label>
										</div>
									</div>
								);
							})}
					</div>
				</>
			)}
		</section>
	);
}
