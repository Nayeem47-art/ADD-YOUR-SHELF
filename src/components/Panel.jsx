import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

// Reusable: data via props (title, description, footer), nested content via children.
export default function Panel({ title, description, footer, children }) {
  return (
    <Card className="border-t-2 border-t-primary">
      <CardHeader>
        <CardTitle className="font-display text-xl font-bold tracking-tight">{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <CardContent>{children}</CardContent>
      {footer && <CardFooter>{footer}</CardFooter>}
    </Card>
  );
}
