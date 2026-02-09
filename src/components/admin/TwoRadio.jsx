import { useContext } from "react";
import { ConferenceContext } from "../../context/ConferenceProvider";

// 2택1 라디오버튼
export default function TwoRadio() {
	const { changeConferenceAdditionInputInfo, conferenceAddListCheck, twoRadioJson, changeCInfoTwoRadio } = useContext(ConferenceContext);

	return (
		<section>
			<div className="form-check form-switch mb-2">
				<input
					className="form-check-input"
					type="checkbox"
					id="adminTwoRadio"
					checked={conferenceAddListCheck("twoRadio")}
					value={"twoRadio"}
					onChange={changeConferenceAdditionInputInfo}
				/>
				<label className="form-check-label" htmlFor="adminTwoRadio">
					2택1
				</label>
			</div>
			{twoRadioJson && (
				<>
					<div className="row">
						<div className="col-md-12">
							<div className="form-floating mb-3 mb-md-0">
								<input
									type="email"
									className="form-control fs-15px"
									id="floatingInput"
									placeholder="name@example.com"
									value={twoRadioJson[0] || ""}
									onChange={(e) => {
										twoRadioJson[0] = e.target.value;
										changeCInfoTwoRadio();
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
									value={twoRadioJson[1] || ""}
									onChange={(e) => {
										twoRadioJson[1] = e.target.value;
										changeCInfoTwoRadio();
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
									value={twoRadioJson[2] || ""}
									onChange={(e) => {
										twoRadioJson[2] = e.target.value;
										changeCInfoTwoRadio();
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
