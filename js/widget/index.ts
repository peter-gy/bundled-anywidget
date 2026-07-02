import type { InitializeProps, RenderProps } from "@anywidget/types";
import { loadApp } from "virtual:anywidget-bundle";
import type { AnyWidgetApp, AnyWidgetState } from "../anywidget-bundle/runtime";

type WidgetModel = AnyWidgetState & {
	value: number;
};

export default {
	initialize(_props: InitializeProps<WidgetModel> & { signal?: AbortSignal }) {},
	async render(props: RenderProps<WidgetModel> & { signal?: AbortSignal }) {
		const signal = props.signal ?? new AbortController().signal;
		if (signal.aborted) return;
		const app = await load(props.model, signal);
		if (!signal.aborted) await app.initialize?.({ ...props, signal });
		if (!signal.aborted) await app.render({ ...props, signal });
	},
} satisfies AnyWidgetApp<WidgetModel>;

function load(
	model: RenderProps<WidgetModel>["model"],
	signal: AbortSignal,
): Promise<AnyWidgetApp<WidgetModel>> {
	return loadApp<WidgetModel>(model, signal);
}
