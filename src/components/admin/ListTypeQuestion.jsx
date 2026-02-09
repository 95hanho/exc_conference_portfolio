import { useContext } from "react";
import { ConferenceContext } from "../../context/ConferenceProvider";

// 리스트형 지문
export default function ListTypeQuestion() {
	const { conferenceInfo, changeSetConferenceInfo, changeConferenceAdditionInputInfo } = useContext(ConferenceContext);

	return (
		<section>
			<div className="form-check form-switch mb-2">
				<input
					className="form-check-input"
					type="checkbox"
					id="adminListTypeQuestion"
					checked={conferenceInfo.conferenceAdditionInputInfo.includes("listTypeQuestion")}
					value={"listTypeQuestion"}
					onChange={changeConferenceAdditionInputInfo}
				/>
				<label className="form-check-label" htmlFor="adminListTypeQuestion">
					리스트형 질문
				</label>
			</div>
		</section>
	);
}
