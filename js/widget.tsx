import * as React from "react";
import { createRender, useModelState } from "@anywidget/react";
import Button from "@mui/material/Button";
import "./widget.css";

const render = createRender(() => {
	const [value, setValue] = useModelState<number>("value");
	return (
		<div className="bundled_anywidget">
			<Button variant="contained" color="secondary" onClick={() => setValue(value + 1)}>
				count is {value}
			</Button>
		</div>
	);
});

export default { render };
