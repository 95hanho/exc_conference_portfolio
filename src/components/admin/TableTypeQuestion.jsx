import { useContext } from "react";
import { ConferenceContext } from "../../context/ConferenceProvider";

// 테이블형 지문
export default function TableTypeQuestion() {
	const { conferenceInfo, changeConferenceAdditionInputInfo, tableTypeQuestionJson, changeCInfoTableTypeQuestion } = useContext(ConferenceContext);

	return (
		<section>
			<div className="form-check form-switch mb-2">
				<input
					className="form-check-input"
					type="checkbox"
					id="adminTableTypeQuestion"
					checked={conferenceInfo.conferenceAdditionInputInfo.includes("tableTypeQuestion")}
					value={"tableTypeQuestion"}
					onChange={changeConferenceAdditionInputInfo}
				/>
				<label className="form-check-label" htmlFor="adminTableTypeQuestion">
					테이블형 질문
				</label>
			</div>
			{tableTypeQuestionJson && (
				<>
					<div className="row">
						<div className="col-md-12">
							<div className="form-floating mb-3 mb-md-0">
								<input
									type="email"
									className="form-control fs-15px"
									id="floatingInput"
									placeholder="name@example.com"
									value={tableTypeQuestionJson?.text[0] || ""}
									onChange={(e) => {
										tableTypeQuestionJson.text[0] = e.target.value;
										changeCInfoTableTypeQuestion();
									}}
								/>
								<label htmlFor="floatingInput" className="d-flex align-items-center fs-13px">
									알람('XXX'를(을) 입력해주세요.)
								</label>
							</div>
						</div>
					</div>
				</>
			)}
		</section>
	);
}
