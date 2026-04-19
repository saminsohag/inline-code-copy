import { Notice, Plugin } from "obsidian";

const WRAPPER_CLASS = "inline-code-copy-wrap";
const BUTTON_CLASS = "inline-code-copy-btn";
const ICON_CLASS = "inline-code-copy-icon";
const COPIED_CLASS = "is-copied";

export default class InlineCodeCopyPlugin extends Plugin {
	async onload(): Promise<void> {
		this.registerMarkdownPostProcessor((element) => {
			this.decorateInlineCodeBlocks(element);
		});
	}

	private decorateInlineCodeBlocks(container: HTMLElement): void {
		const doc = activeDocument;
		const inlineCodeElements = container.querySelectorAll<HTMLElement>("code");

		inlineCodeElements.forEach((codeEl) => {
			if (codeEl.closest("pre")) {
				return;
			}

			const currentParent = codeEl.parentElement;
			if (!currentParent) {
				return;
			}

			if (currentParent.classList.contains(WRAPPER_CLASS)) {
				this.ensureCopyButton(currentParent, codeEl);
				return;
			}

			const wrapper = doc.createElement("span");
			wrapper.className = WRAPPER_CLASS;

			currentParent.insertBefore(wrapper, codeEl);
			wrapper.appendChild(codeEl);

			this.ensureCopyButton(wrapper, codeEl);
		});
	}

	private ensureCopyButton(wrapper: HTMLElement, codeEl: HTMLElement): void {
		if (wrapper.querySelector(`.${BUTTON_CLASS}`)) {
			return;
		}

		const doc = activeDocument;
		const copyButton = doc.createElement("button");
		copyButton.className = BUTTON_CLASS;
		copyButton.type = "button";
		copyButton.ariaLabel = "Copy inline code";
		copyButton.appendChild(this.createCopyIconFromLucide(doc));

		copyButton.addEventListener("click", (event) => {
			event.preventDefault();
			event.stopPropagation();

			void this.copyInlineCode(codeEl.textContent ?? "", copyButton);
		});

		wrapper.prepend(copyButton);
	}

	private createCopyIconFromLucide(doc: Document): SVGElement {
		const svgNs = "http://www.w3.org/2000/svg";
		const svg = doc.createElementNS(svgNs, "svg");
		svg.setAttribute("viewBox", "0 0 24 24");
		svg.setAttribute("aria-hidden", "true");
		svg.setAttribute("focusable", "false");
		svg.classList.add(ICON_CLASS);
		svg.setAttribute("fill", "none");
		svg.setAttribute("stroke", "currentColor");
		svg.setAttribute("stroke-width", "2");
		svg.setAttribute("stroke-linecap", "round");
		svg.setAttribute("stroke-linejoin", "round");

		// Icon source: Lucide "copy" (MIT), adapted as inline SVG nodes.
		const frontSheet = doc.createElementNS(svgNs, "rect");
		frontSheet.setAttribute("x", "9");
		frontSheet.setAttribute("y", "9");
		frontSheet.setAttribute("width", "13");
		frontSheet.setAttribute("height", "13");
		frontSheet.setAttribute("rx", "2");
		frontSheet.setAttribute("ry", "2");

		const backSheetPath = doc.createElementNS(svgNs, "path");
		backSheetPath.setAttribute(
			"d",
			"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"
		);

		svg.appendChild(frontSheet);
		svg.appendChild(backSheetPath);

		return svg;
	}

	private async copyInlineCode(text: string, button: HTMLButtonElement): Promise<void> {
		if (!text) {
			return;
		}

		try {
			await navigator.clipboard.writeText(text);
			button.classList.add(COPIED_CLASS);
			activeWindow.setTimeout(() => button.classList.remove(COPIED_CLASS), 900);
			new Notice("Inline code copied");
		} catch {
			new Notice("Unable to copy inline code");
		}
	}
}
