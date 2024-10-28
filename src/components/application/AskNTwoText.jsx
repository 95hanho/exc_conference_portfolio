import { useContext } from "react";
import { ApplyInfoContext } from "../../context/ApplyInfoProvider";
import { ConferenceContext } from "../../context/ConferenceProvider";

export default function AskNTwoText() {
	const { get_addJson } = useContext(ConferenceContext);
	const { askNTwoText, set_askNTwoText } = useContext(ApplyInfoContext);

	const jsonData = get_addJson("askNTwoText") || [];

	return (
		<tr>
			<td style={{ fontSize: "19px" }}>{jsonData[1]}</td>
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
					{jsonData[2]}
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
					{jsonData[3]}
				</label>
			</td>
		</tr>
	);
}
