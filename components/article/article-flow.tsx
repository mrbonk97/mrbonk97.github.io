import { ArrowDown } from "lucide-react";

interface Props {
  title: string;
  steps: string[];
}

export function ArticleFlow({ title, steps }: Props) {
  return (
    <figure className="mt-8">
      <div className="p-4 rounded border">
        <ol>
          {steps.map((step, index) => (
            <li key={step}>
              {index > 0 && (
                <ArrowDown
                  className="mx-auto my-2 h-4 w-4 text-custom-200"
                  aria-hidden="true"
                />
              )}
              <div className="px-4 py-2 rounded border bg-secondary text-center">
                {step}
              </div>
            </li>
          ))}
        </ol>
      </div>
      <figcaption className="mt-2 text-center font-medium text-muted-foreground">
        [{title}]
      </figcaption>
    </figure>
  );
}
