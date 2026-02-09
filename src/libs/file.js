//
/** 파일 존재여부 확인 */
export const checkFileExists = async (candidateUrl) => {
	try {
		const res = await fetch(candidateUrl, {
			method: "HEAD",
			cache: "no-store",
		});

		if (!res.ok) return false;

		const contentType = res.headers.get("content-type") || "";

		// 진짜 이미지인지 확인
		if (!contentType.startsWith("image/")) {
			// 서버가 HTML로 "없음" 페이지를 돌려주는 케이스
			return false;
		}

		// 필요하면 크기도 추가 체크 가능
		const len = res.headers.get("content-length");
		if (len !== null && Number(len) < 50) {
			// 14바이트 같은 건 거의 에러 문구일 가능성이 높음
			return false;
		}

		return true;
	} catch (e) {
		return false;
	}
};
/** 이미지 미리 로딩하기 */
export const imagePreload = (src) => {
	const img = new Image();
	img.src = src;
};
