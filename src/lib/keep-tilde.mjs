// "8시~3시 … 6~9시"처럼 한 문단에 물결표(~)가 두 번 나오면 마크다운이 그 사이를 취소선(<del>)으로 바꿔요.
// 우리 글은 취소선을 쓰지 않으니, 취소선을 원래 물결표로 되돌려요(2026-12-16, 공개된 글 8편에서 발견).
const plugin = {
	name: 'keep-tilde',
	delete(node, ctx) {
		const tilde = { type: 'text', value: '~' };
		ctx.replaceNode(node, [tilde, ...node.children, { ...tilde }]);
	},
};

export default function keepTilde() {
	return {
		name: 'keep-tilde',
		hooks: {
			'astro:config:setup': ({ config }) => {
				const options = config.markdown?.processor?.options;
				if (!options) throw new Error('keep-tilde: Markdown processor not found — check after an Astro upgrade');
				options.mdastPlugins = [...(options.mdastPlugins ?? []), plugin];
			},
		},
	};
}
