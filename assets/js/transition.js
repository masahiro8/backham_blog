// ページ遷移のアニメーション。
// リンク先のHTMLを先に取り、今の画面(.sheet)をその場でぼかし、次の画面を少し大きい状態で下から重ね、通常の大きさに縮める。
// 取得に失敗したとき、または記事に <script> が含まれるときは、通常のページ移動に任せる。
(() => {
	const SPEED = 1; // 1 が標準。大きくすると遅く、小さくすると速くなる
	const INERTIA = 0.08; // スクロールの慣性。小さくすると長く滑り、大きくするとすぐ止まる
	const SCALE = 0.9; // 元の画面の縮小。1 で縮小なし
	const LIFT = 40; // 元の画面が上がる距離(px)
	const ZOOM = 1.1; // 次の画面の、出始めの大きさ。1 で拡大なし
	const BLUR = 10; // 元の画面のぼかしの強さ(px)
	const ms = (n) => n * SPEED;

	const root = document.documentElement;
	const calm = matchMedia('(prefers-reduced-motion: reduce)');
	const cache = new Map();
	const pathOf = (u) => u.pathname + u.search;

	let busy = false;
	let here = pathOf(location);

	// 戻る・進むでスクロール位置を復元する
	const KEY = 'scroll-positions';
	let spots = {};
	try { spots = JSON.parse(sessionStorage.getItem(KEY)) || {}; } catch {}
	const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
	history.scrollRestoration = 'manual';
	let id = history.state?.id;
	if (id) {
		if (spots[id] !== undefined) scrollTo(0, spots[id]);
	} else {
		id = newId();
		history.replaceState({ id }, '');
	}
	// マウスホイールとトラックパッドに慣性をつける。スマホは端末標準の慣性のまま。
	// 「視差効果を減らす」を設定している人には、Lenis が自動で慣性を切る
	const lenis = new Lenis({ lerp: INERTIA, autoRaf: true });
	const jump = (to) => {
		lenis.resize();
		lenis.scrollTo(to, { immediate: true, force: true });
	};
	const anchorOf = (url) => url.hash && document.getElementById(decodeURIComponent(url.hash.slice(1)));

	const remember = () => {
		spots[id] = scrollY;
		try { sessionStorage.setItem(KEY, JSON.stringify(spots)); } catch {}
	};
	addEventListener('pagehide', remember);

	const load = (url) => {
		const key = pathOf(url);
		if (!cache.has(key)) {
			const page = fetch(key).then((r) => {
				if (!r.ok || !(r.headers.get('content-type') || '').includes('text/html')) throw new Error(r.status);
				return r.text();
			});
			page.catch(() => cache.delete(key));
			cache.set(key, page);
		}
		return cache.get(key);
	};

	const linkFrom = (e) => {
		const a = e.target.closest?.('a[href]');
		if (!a || a.target || a.hasAttribute('download')) return null;
		const url = new URL(a.href);
		if (url.origin !== location.origin || /\.(?!html?$)[a-z0-9]+$/i.test(url.pathname)) return null;
		return url;
	};

	// 元の画面を、見えている位置のまま固定してぼかす。
	// 長い記事でも重くならないように、画面の大きさの枠に入れて枠ごとぼかす
	const blurAway = (old) => {
		const top = old.getBoundingClientRect().top;
		const pinned = [...old.querySelectorAll('.post__sticky')].map((el) => [el, el.getBoundingClientRect().top]);

		const behind = document.createElement('div');
		behind.className = 'behind';
		behind.inert = true;
		const lens = document.createElement('div');
		lens.className = 'behind__lens';
		behind.append(lens);
		old.before(behind);
		lens.append(old);
		old.style.cssText = `position: absolute; inset: ${top}px 0 auto;`;
		// 追従中の左カラムがずれないように、元の位置へ戻す
		for (const [el, y] of pinned) {
			el.style.position = 'relative';
			el.style.top = '0';
			el.style.top = `${y - el.getBoundingClientRect().top}px`;
		}

		lens.animate(
			{ filter: ['blur(0px)', `blur(${BLUR}px)`], transform: ['translateY(0) scale(1)', `translateY(${-LIFT}px) scale(${SCALE})`], opacity: [1, 0.55] },
			{ duration: ms(900), easing: 'cubic-bezier(.16, 1, .3, 1)', fill: 'both' },
		);
		return behind;
	};

	// 次の画面を、少し大きい状態で下から重ね、通常の大きさに縮める
	const rise = async (el) => {
		const y = el.getBoundingClientRect().top;
		const middle = innerHeight / 2;
		const from = middle + ZOOM * middle; // 拡大した状態で、上端がちょうど画面の下に隠れる距離
		el.style.transformOrigin = `50% ${middle - y}px`;
		el.style.clipPath = `inset(${-y}px 0 0 0)`; // 画面の上端で切る。ヘッダーの分の余白(.sheet::before)は残す
		const moves = [
			el.animate({ translate: [`0 ${from}px`, '0 0'] }, { duration: ms(800), easing: 'cubic-bezier(.2, .8, .2, 1)', fill: 'both' }),
			el.animate({ scale: [ZOOM, 1] }, { duration: ms(900), easing: 'cubic-bezier(.4, 0, .15, 1)', fill: 'both' }),
		];
		await Promise.all(moves.map((m) => m.finished));
		moves.forEach((m) => m.cancel());
		el.style.transformOrigin = '';
		el.style.clipPath = '';
	};
	const wait = (n) => new Promise((done) => setTimeout(done, ms(n)));

	const go = async (url, nextId, back) => {
		busy = true;
		remember();
		lenis.stop();
		const old = document.querySelector('.sheet');
		const animated = !calm.matches;
		try {
			const page = load(url);
			let behind;
			let blurred;
			if (animated) {
				root.classList.add('is-moving'); // ヘッダーを画面の外へ
				behind = blurAway(old);
				blurred = wait(220);
			}
			const doc = new DOMParser().parseFromString(await page, 'text/html');
			const next = doc.querySelector('.sheet');
			if (!next || next.querySelector('script')) throw new Error('full load');
			await blurred;

			document.title = doc.title;
			root.lang = doc.documentElement.lang;
			document.querySelector('.site-header').innerHTML = doc.querySelector('.site-header').innerHTML;
			if (!back) history.pushState({ id: nextId }, '', url);
			id = nextId;
			here = pathOf(url);

			(behind || old).after(document.adoptNode(next));
			if (!behind) old.remove();
			jump(back ? spots[id] || 0 : anchorOf(url) || 0);
			next.focus({ preventScroll: true });
			if (behind) {
				await rise(next);
				behind.remove();
				root.classList.remove('is-moving'); // ヘッダーを戻す
			}
			lenis.start();
			busy = false;
		} catch {
			if (back) location.reload();
			else location.href = url.href;
		}
	};

	document.addEventListener('click', (e) => {
		if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
		const url = linkFrom(e);
		if (!url) return;
		if (pathOf(url) === here) {
			e.preventDefault();
			if (busy) return;
			const target = anchorOf(url);
			if (url.hash && !target) return;
			if (target) {
				// 記事の中の目次リンク
				remember();
				id = newId();
				history.pushState({ id }, '', url);
			}
			lenis.scrollTo(target || 0);
			return;
		}
		e.preventDefault();
		if (!busy) go(url, newId(), false);
	});

	addEventListener('popstate', (e) => {
		const url = new URL(location.href);
		if (busy) { location.reload(); return; }
		if (pathOf(url) === here) {
			// 同じ記事の中の目次リンク
			if (e.state?.id) {
				id = e.state.id;
				jump(spots[id] || 0);
			} else {
				id = newId();
				history.replaceState({ id }, '');
			}
			return;
		}
		go(url, e.state?.id || newId(), true);
	});

	// リンクに重ねた時点で、リンク先を先読みする
	document.addEventListener('pointerover', (e) => {
		if (busy) return;
		const url = linkFrom(e);
		if (url && pathOf(url) !== here) load(url).catch(() => {});
	});
})();
