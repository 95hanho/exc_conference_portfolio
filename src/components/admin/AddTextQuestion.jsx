import { useContext } from "react";
import { ConferenceContext } from "../../context/ConferenceProvider";

// 추가 텍스트 지문
export default function AddTextQuestion() {
	const { conferenceAddListCheck, changeConferenceAdditionInputInfo, addTextQuestionJson, changeCInfoAddTextQuestion } =
		useContext(ConferenceContext);

	return (
		<section>
			<div className="form-check form-switch mb-2">
				<input
					className="form-check-input"
					type="checkbox"
					id="adminAddTextQuestion"
					checked={conferenceAddListCheck("addTextQuestion")}
					value={"addTextQuestion"}
					onChange={changeConferenceAdditionInputInfo}
				/>
				<label className="form-check-label" htmlFor="adminAddTextQuestion">
					추가 테스트 질문
				</label>
			</div>
			{addTextQuestionJson && (
				<>
					<div className="row">
						<div className="col-md-12">
							<div className="form-floating mb-3 mb-md-0">
								<input
									type="email"
									className="form-control fs-15px"
									id="floatingInput"
									placeholder="name@example.com"
									value={addTextQuestionJson[0] || ""}
									onChange={(e) => {
										addTextQuestionJson[0] = e.target.value;
										changeCInfoAddTextQuestion();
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
									value={addTextQuestionJson[1] || ""}
									onChange={(e) => {
										addTextQuestionJson[1] = e.target.value;
										changeCInfoAddTextQuestion();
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
}
