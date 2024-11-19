import { useContext } from "react";
import { ApplyInfoContext } from "../../context/ApplyInfoProvider";
import { ConferenceContext } from "../../context/ConferenceProvider";

export default function AskNTwoText() {
	const { askNTwoText_json } = useContext(ConferenceContext);
	const { askNTwoText, set_askNTwoText } = useContext(ApplyInfoContext);

	if (askNTwoText_json)
		return (
			<tr>
				<td style={{ fontSize: "19px" }}>{askNTwoText_json[1]}</td>
				<td colSpan="4">
					<label style={{ fontSize: "18px", fontWeight: "700" }}>
						<input
							type="radio"
							id="askNTwoText"
							name="askNTwoText"
							value="참여 경험 있다"
							checked={askNTwoText == "참여 경험 있다"}
							onChange={(e) => set_askNTwoText(e.target.value)}
						/>{" "}
						{askNTwoText_json[2]}
					</label>{" "}
					<label style={{ fontSize: "18px", fontWeight: "700" }}>
						<input
							type="radio"
							id="askNTwoText2"
							name="askNTwoText"
							value="참여 경험 없다"
							checked={askNTwoText == "참여 경험 없다"}
							onChange={(e) => set_askNTwoText(e.target.value)}
						/>{" "}
						{askNTwoText_json[3]}
					</label>
				</td>
			</tr>
		);
}
