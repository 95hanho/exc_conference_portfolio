// 파일 존재여부 확인
export const checkFileExists = async (candidateUrl) => {
	const result = await fetch(candidateUrl, { method: "HEAD" })
		.then((res) => res.ok)
		.catch(() => false);
	return result;
};
export const imagePreload = (src) => {
	const img = new Image();
	img.src = src;
};
