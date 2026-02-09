import { useContext } from "react";
import { ApplyInfoContext } from "../../context/ApplyInfoProvider";
import { ConferenceContext } from "../../context/ConferenceProvider";

export default function AddTextQuestion() {
	const { addTextQuestionJson } = useContext(ConferenceContext);
	const { addTextQuestion, setAddTextQuestion } = useContext(ApplyInfoContext);

	if (addTextQuestionJson)
		return (
			<tr>
				<td colSpan="3">
					<input
						type="text"
						id="addTextQuestion"
						name="addTextQuestion"
						className="input"
						title="추가질문"
						placeholder={addTextQuestionJson[1]}
						maxLength="50"
						value={addTextQuestion}
						onChange={(e) => setAddTextQuestion(e.target.value)}
					/>
				</td>
			</tr>
		);
}
