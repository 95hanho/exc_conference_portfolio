import { useContext } from "react";
import { ApplyInfoContext } from "../../context/ApplyInfoProvider";
import { ConferenceContext } from "../../context/ConferenceProvider";

export default function AddTextQuestion() {
	const { addTextQuestion_json } = useContext(ConferenceContext);
	const { addTextQuestion, set_addTextQuestion } = useContext(ApplyInfoContext);

	if (addTextQuestion_json)
		return (
			<tr>
				<td colSpan="3">
					<input
						type="text"
						id="addTextQuestion"
						name="addTextQuestion"
						className="input"
						title="추가질문"
						placeholder={addTextQuestion_json[1]}
						maxLength="50"
						value={addTextQuestion}
						onChange={(e) => set_addTextQuestion(e.target.value)}
					/>
				</td>
			</tr>
		);
}
