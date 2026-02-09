import { useContext, useEffect, useState } from "react";
import { setConferenceAdmin } from "../../services/conference";
import { useParams } from "react-router-dom";
import "./admin.css";
import { ConferenceContext } from "../../context/ConferenceProvider";
import { ApplyInfoContext } from "../../context/ApplyInfoProvider";
import styled from "@emotion/styled";
import TwoRadio from "./TwoRadio";
import AskNTwoText from "./AskNTwoText";
import AddTextQuestion from "./AddTextQuestion";
import ListTypeQuestion from "./ListTypeQuestion";
import TableTypeQuestion from "./TableTypeQuestion";
import AddCommon from "./AddCommon";
import TestOn from "./TestOn";
import ButtonRadio from "./ButtonRadio";

const AdminViewButton = styled.button`
	position: fixed;
    bottom: 5px;
    left: 16px;
    width: 70px;
    height: 70px;
    border: 1px solid #797979;
    border-radius: 50px;
    background-color: #f5b1b1;
    box-shadow: 4px 3px 4px #666;
    font-size: 17px;
    font-weight: 600;
    z-index: 10;
	&:active {
		background-color:rgba(241, 138, 138, 1);
		box-shadow:none;
		transform: translate3d(2px, 2px, 0);
	}
}
`;

export default function Admin() {
	const { cName } = useParams();
	const { conferenceInfo, setConferenceInfo, tableTypeQuestionJson, view, setView } = useContext(ConferenceContext);

	const setConferenceAdminBefore = () => {
		console.log({
			conferenceCode: cName,
			conferenceInnerTitle: conferenceInfo.conferenceAdditionTitle || "",
			conferenceBackgroundColor: conferenceInfo.conferenceBackgroundColor || "",
			conferenceAddition: conferenceInfo.conferenceAdditionInputInfo,
			conferenceAdditionValue: JSON.stringify(conferenceInfo.addJson),
			conferenceAdditionOrigin: conferenceInfo.addJson,
		});
		// return;
		if (tableTypeQuestionJson) {
			let ordering = [];
			tableTypeQuestionJson.table[2].map((v) => {
				v.map((v2) => {
					v2.map((v3) => {
						ordering.push(v3);
					});
				});
			});
			const orderingSet = [...new Set(ordering)];
			if (ordering.length > orderingSet.length) {
				alert("중복 이름의 선택은 불가능합니다.");
				return;
			}
		}
		if (confirm("관리자 저장 완료 확인")) {
			setConferenceAdmin({
				conference_code: cName,
				conference_inner_title: conferenceInfo.conferenceAdditionTitle || "",
				conference_background_color: conferenceInfo.conferenceBackgroundColor || "",
				conference_addition: conferenceInfo.conferenceAdditionInputInfo,
				conference_addition_value: JSON.stringify(conferenceInfo.addJson),
			})
				.then(({ data }) => {
					alert("관리자 저장완료!");
					console.log(data);
				})
				.catch((err) => {
					alert("오류!\nIT전략실 문의바람.");
				});
		}
	};

	return (
		<>
			<AdminViewButton
				onClick={() => {
					if (!view) localStorage.setItem("adminView", "on");
					else localStorage.removeItem("adminView");
					setView(!view);
				}}
			>
				관리자 {view ? "닫기" : "오픈"}
			</AdminViewButton>
			{view && (
				<div className="admin-set">
					<h2>관리자 설정(허가된 IP로만 저장가능)</h2>
					<h3>- 기본설정</h3>
					<div>
						<label>신청제목 : </label>
						<input
							type="text"
							style={{ width: "500px" }}
							placeholder="신청 폼의 제목을 입력해주세요."
							value={conferenceInfo.conferenceAdditionTitle || ""}
							onChange={(e) => {
								setConferenceInfo({
									...conferenceInfo,
									conferenceAdditionTitle: e.target.value,
								});
							}}
						/>
					</div>
					<div>
						<label>배경색 : </label>
						<input
							type="text"
							style={{ width: "500px" }}
							placeholder="컨퍼런스소개 배경색을 입력해주세요. 기본 #fff(흰색)"
							value={conferenceInfo.conferenceBackgroundColor || ""}
							onChange={(e) => {
								setConferenceInfo({
									...conferenceInfo,
									conferenceBackgroundColor: e.target.value,
								});
							}}
						/>
					</div>
					<h3>- 추가입력</h3>
					<div>
						{conferenceInfo.conferencePersonReserveCount > 0 && <h4 className="c_red">* 신청자가 존재합니다.(추가입력 수정불가)</h4>}
						<h4>○ 공통</h4>
						<article className="set-compo common">
							<AddCommon />
						</article>
						<h4>○ 2024년도</h4>
						<article className="set-compo">
							<TwoRadio />
							<AskNTwoText />
							<AddTextQuestion />
							<ListTypeQuestion />
							<TableTypeQuestion />
						</article>
						<h4>○ 2025년도</h4>
						<article className="set-compo">
							<ButtonRadio />
						</article>
					</div>
					<div className="admin-btn-wrap">
						<TestOn />
						<button className="btn btn-success" onClick={setConferenceAdminBefore}>
							관리자설정 저장하기
						</button>
					</div>
				</div>
			)}
		</>
	);
}
