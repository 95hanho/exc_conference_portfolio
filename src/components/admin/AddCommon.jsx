import { useContext } from "react";
import { ConferenceContext } from "../../context/ConferenceProvider";

// 공통
export default function AddCommon() {
	const { conferenceInfo, changeConferenceAdditionInputInfo } = useContext(ConferenceContext);

	return (
		<>
			<section>
				<div className="form-check form-switch mb-2">
					<input
						className="form-check-input"
						type="checkbox"
						id="adminManagerRegion"
						checked={conferenceInfo.conferenceAdditionInputInfo.includes("managerRegion")}
						value={"managerRegion"}
						onChange={changeConferenceAdditionInputInfo}
					/>
					<label className="form-check-label" htmlFor="adminManagerRegion">
						담당자 지역 선택
					</label>
				</div>
			</section>
			<section>
				<div className="form-check form-switch mb-2">
					<input
						className="form-check-input"
						type="checkbox"
						id="adminPayInfo"
						checked={conferenceInfo.conferenceAdditionInputInfo.includes("payInfo")}
						value={"payInfo"}
						onChange={changeConferenceAdditionInputInfo}
					/>
					<label className="form-check-label" htmlFor="adminPayInfo">
						결제 정보
					</label>
				</div>
			</section>
		</>
	);
}
