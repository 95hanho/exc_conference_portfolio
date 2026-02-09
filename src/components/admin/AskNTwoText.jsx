import { useContext } from "react";
import { ConferenceContext } from "../../context/ConferenceProvider";

// 질문 후 2개중1개 radio 답변
export default function AskNTwoText() {
	const { changeConferenceAdditionInputInfo, conferenceAddListCheck, askNTwoTextJson, changeCInfoAskNTwoText } = useContext(ConferenceContext);

	return (
		<section>
			<div className="form-check form-switch mb-2">
				<input
					className="form-check-input"
					type="checkbox"
					id="adminAskNTwoText"
					checked={conferenceAddListCheck("askNTwoText")}
					value={"askNTwoText"}
					onChange={changeConferenceAdditionInputInfo}
				/>
				<label className="form-check-label" htmlFor="adminAskNTwoText">
					질문과 2택1
				</label>
			</div>
			{askNTwoTextJson && (
				<>
					<div className="row">
						<div className="col-md-12">
							<div className="form-floating mb-3 mb-md-0">
								<input
									type="email"
									className="form-control fs-15px"
									id="floatingInput"
									placeholder="name@example.com"
									value={askNTwoTextJson[0] || ""}
									onChange={(e) => {
										askNTwoTextJson[0] = e.target.value;
										changeCInfoAskNTwoText();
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
									value={askNTwoTextJson[1] || ""}
									onChange={(e) => {
										askNTwoTextJson[1] = e.target.value;
										changeCInfoAskNTwoText();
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
									value={askNTwoTextJson[2] || ""}
									onChange={(e) => {
										askNTwoTextJson[2] = e.target.value;
										changeCInfoAskNTwoText();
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
									value={askNTwoTextJson[3] || ""}
									onChange={(e) => {
										askNTwoTextJson[3] = e.target.value;
										changeCInfoAskNTwoText();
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
}
