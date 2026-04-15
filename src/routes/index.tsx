import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({ component: App });

function App() {
	return (
		<div className="flex min-h-svh p-6">
			<div className="flex max-w-md min-w-0 flex-col gap-4 text-sm leading-loose">
				<div>
					<h1 className="font-medium">Blue Void</h1>
					<p>Powodzenia na maturze</p>
					<p>
						Materiały SQL:{" "}
						<Button asChild variant={"link"}>
							<a href="https://github.com/bluevoid-pl/kurs-mysql-materialy/blob/main/Readme.md">
								Github
							</a>
						</Button>
					</p>
				</div>
			</div>
		</div>
	);
}
