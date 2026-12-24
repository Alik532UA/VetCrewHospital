import { logService } from '../services/logService.svelte';

const FEEDBACK_MS = 2500;

/** Копіює текст у буфер і на кілька секунд вмикає позначку «Скопійовано». */
export class CopyFeedback {
	copied = $state(false);
	#what: string;
	#timer: ReturnType<typeof setTimeout> | undefined;

	constructor(what: string) {
		this.#what = what;
	}

	async copy(text: string): Promise<void> {
		try {
			await navigator.clipboard.writeText(text);
			this.copied = true;
			clearTimeout(this.#timer);
			this.#timer = setTimeout(() => (this.copied = false), FEEDBACK_MS);
		} catch (err) {
			logService.warn('brand', `Clipboard copy failed: ${this.#what}`, err);
		}
	}
}
