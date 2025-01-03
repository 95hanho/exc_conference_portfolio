import { createContext, useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getConference } from "../services/conference";

export const ConferenceContext = createContext();

export const ConferenceProvider = ({ children }) => {
  const { cName } = useParams();
  const navigate = useNavigate();
  const [conferenceInfo, set_conferenceInfo] = useState({
    conference_addition_title: "",
    conference_addition_input_info: [],
    addJson: {}
  });
  let [curAddInput, set_curAddInput] = useState(null);
  const change_conference_addition_input_info = (e) => {
    if (conferenceInfo.conference_person_reserve_count > 0) {
      alert("신청자가 존재합니다.(추가입력 수정불가)");
    } else {
      let list = [...conferenceInfo.conference_addition_input_info];
      if (e.target.checked) {
        list.push(e.target.value);
      } else {
        list = list.filter((v) => v !== e.target.value);
      }
      set_curAddInput(e.target.value);
      set_conferenceInfo({
        ...conferenceInfo,
        conference_addition_input_info: list
      });
    }
  };
  // 추가입력사항 체크
  const conference_addListCheck = (add) =>
    conferenceInfo.conference_addition_input_info.includes(add);
  // conferenceInfo의 addJSON 빨리 가져오기
  const get_addJson = (key) => {
    return conferenceInfo.addJson[key];
  };
  // conferenceInfo의 addJSON 변경하기
  const change_cInfo_addJson = (key, value) => {
    set_conferenceInfo({
      ...conferenceInfo,
      addJson: {
        ...conferenceInfo.addJson,
        [key]: value
      }
    });
  };

  useEffect(() => {
    // 추가
    if (conferenceInfo.conference_addition_input_info.includes(curAddInput)) {
      let result = conferenceInfo.conference_addition_input_info.find((v) => {
        const normal_addition = ["managerRegion", "payInfo"];
        return (
          !Object.keys(conferenceInfo.addJson).includes(v) &&
          !normal_addition.includes(v)
        );
      });
      // conferenceInfo.addJson[result] = {};
      // 기본값 세팅
      if (result == "twoRadio") {
        conferenceInfo.addJson[result] = ["활용 용도", "기업용", "공공조직용"];
      }
      if (result == "askNTwoText") {
        conferenceInfo.addJson[result] = [
          "참여 경험 여부",
          "노사발전재단 주관 재취업지원서비스 컨설팅 참여 경험",
          "경험 있다",
          "경험 없다"
        ];
      }
      if (result == "addTextQuestion") {
        conferenceInfo.addJson[result] = [
          "HR 컨설팅 관련 사전 질문",
          "HR 컨설팅 관련 사전 질문(질문사항이 없을 경우 '없음'으로 표기)"
        ];
      }
      if (result == "listTypeQuestion") {
        conferenceInfo.addJson[result] = [
          {
            alert: "'기업규모'를 선택해주세요.",
            question: "기업규모",
            type: "2", // type 1 : text, type 2 : radio
            required: true,
            data: [
              "50인 미만",
              "50~100명 미만",
              "100~300명 미만",
              "300~500명 미만",
              "500명 이상"
            ]
          },
          {
            alert: "'기업업종'을 선택해주세요.",
            question: "기업업종",
            type: "2", // type 1 : text, type 2 : radio
            required: true,
            data: [
              "제조업",
              "유통업",
              "IT/정보통신",
              "금융/보험업",
              "서비스업",
              "도/소매업",
              "공공기관",
              "병원",
              "기타"
            ]
          },
          {
            alert: "'인사팀 인원'을 입력해주세요.",
            question: "인사팀 인원",
            type: "1", // type 1 : text, type 2 : radio
            required: false,
            data: "명"
          },
          {
            alert:
              "'채용 및 교육을 위한 직무기술서를 보유 여부'를 입력해주세요.",
            question:
              "채용 및 교육을 위한<br />직무기술서를 보유하고 있습니까?",
            type: "2", // type 1 : text, type 2 : radio
            required: false,
            data: ["예", "아니오"]
          },
          {
            alert: "'직무별 평가 역량을 보유 여부'를 선택해주세요.",
            question: "직무별 평가 역량을 보유하고 있습니까?",
            type: "2", // type 1 : text, type 2 : radio
            required: false,
            data: ["예", "아니오"]
          },
          {
            alert:
              "컨설팅 대상 기업으로 선정 시 희망하는 착수 일정을 표기해주십시오.",
            question:
              "컨설팅 대상 기업으로 선정 시<br />희망하는 착수 일정을 표기해주십시오.",
            type: "2", // type 1 : text, type 2 : radio
            required: false,
            data: ["2분기 (3~6월)", "3분기 (6~9월)"]
          }
        ];
      }
      if (result == "tableTypeQuestion") {
        conferenceInfo.addJson[result] = {
          text: [
            "궁금하신 내용",
            "계획 분야",
            "아래의 항목 중, 궁금하신 내용을 선택해 주세요.",
            "(복수 선택 가능)"
          ],
          table: [
            ["공통역량", "직무역량", "리더십역량", "기타역량"],
            [
              ["조직문화", "신규입사자"],
              ["공통직무", "전문직무"],
              ["계층별, 승진자 핵심인재", "계층별", "승진자"],
              ["커리어개발", "의무교육"]
            ],
            [
              [
                [
                  "AR 체험 프로그램|NEW",
                  "조직문화 심층진단",
                  "팀단위 맞춤워크숍",
                  "임직원 힐링프로그램",
                  "한마음연수",
                  "저연차 리텐션|HOT"
                ],
                ["신입사원 온보딩", "경력직 입사자"]
              ],
              [
                [
                  "AI/AX/DT 교육|NEW",
                  "ART 솔루션|NEW",
                  "공통직무 Skill UP",
                  "경영 시뮬레이션|HOT"
                ],
                ["AI활용 세일즈 상담", "악성 민원 대응"]
              ],
              [
                [
                  "리더십 텐트 진단",
                  "신임 팀장 리더십",
                  "원온원 소통법|HOT",
                  "면접관역량",
                  "MBA플러스"
                ],
                ["저성과자 과정"],
                ["승진자 과정"]
              ],
              [["생애 주기별 미래 설계", "재취업 지원"], ["법정의무교육"]]
            ]
          ]
        };
      }
    }
    // 삭제
    else if (
      !conferenceInfo.conference_addition_input_info.includes(curAddInput) &&
      Object.keys(conferenceInfo.addJson).includes(curAddInput)
    ) {
      delete conferenceInfo.addJson[curAddInput];
    }
    set_conferenceInfo({ ...conferenceInfo });
  }, [conferenceInfo.conference_addition_input_info]);

  const addJsonObj = useMemo(() => {
    if (conferenceInfo.addJson)
      return Object.entries(conferenceInfo.addJson).reduce((acc, cur) => {
        acc[cur[0] + "_json"] = cur[1];
        acc["change_cInfo_" + cur[0]] = () => {
          change_cInfo_addJson("" + cur[0], cur[1]);
        };
        return acc;
      }, {});
    else return {};
  });
  /* -------------------------- */

  // 리스트, 테이블 만들기 위한
  // 관리자로 보기, 사용자로 보기 전환
  const [adminOn, set_adminOn] = useState(false);
  useEffect(() => {
    if (conferenceInfo.remote_status) {
      set_adminOn(true);
    }
    let status = localStorage.getItem("noAdmin");
    if (status) set_adminOn(false);
  }, [conferenceInfo.remote_status]);

  useEffect(() => {
    if (cName) {
      console.log('cName', cName);
      getConference(cName)
        .then(({ data }) => {
          // console.log(data.data);
          if (data.data.conference_addition_input_info_value_JSON) {
            data.data.conference_addition_input_info_value = JSON.parse(
              data.data.conference_addition_input_info_value_JSON
            );
          }
          if (!data.data.conference_addition_input_info) {
            data.data.conference_addition_input_info = [];
          }
          const now = new Date();
          const start = new Date(
            data.data.conference_recv_startdate + " 00:00:00"
          );
          if (!data.data.remote_status && now < start) {
            alert("컨퍼런스 기간이 아닙니다.\n감사합니다.");
            if (
              /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
                navigator.userAgent
              )
            ) {
              location.href = "https://m.exc.co.kr/";
            } else {
              location.href = "https://www.exc.co.kr/";
            }
            return;
          }
          if (data.data) {
            const obj = {
              ...conferenceInfo,
              addJson: data.data.conference_addition_input_info_value || {},
              ...data.data
            };
            set_conferenceInfo(obj);
          } else navigate("/notPage", { replace: true });
        })
        .catch((err) => {
          navigate("/notPage", { replace: true });
        });
    } else {
      navigate("/notPage", { replace: true });
    }
  }, []);

  return (
    <ConferenceContext.Provider
      value={{
        conferenceInfo,
        set_conferenceInfo,
        change_conference_addition_input_info,
        conference_addListCheck,
        get_addJson,
        change_cInfo_addJson,
        adminOn,
        set_adminOn,
        ...addJsonObj
      }}
    >
      {children}
    </ConferenceContext.Provider>
  );
};
